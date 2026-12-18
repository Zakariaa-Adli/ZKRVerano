import { chromium, firefox, webkit } from "playwright-core";

const BASE = process.env.QA_BASE || "http://127.0.0.1:4173";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";

const ANIME = [
  "aot", "berserk-1997", "cowboy-bebop", "evangelion", "fullmetal-alchemist", "gto",
  "hunter-x-hunter", "jujutsu-kaisen", "monster", "one-piece", "vinland-saga",
  "frieren", "death-note", "steins-gate", "erased",
];
const TRACKS = [
  "barbade", "bayen-habeit", "bebe", "bella", "besoin-damour", "binga", "bouh",
  "despues-de-la-playa", "el-apagon", "hips-dont-lie", "hot", "la-selha",
  "leavemealone-remix", "mientras-me-curo-del-cora", "provenza", "qusad-einy",
  "slowly", "speed-demon", "spre-mare", "sun-is-up", "teadar-tetkalem",
];
const STATIC = ["/", "/anime", "/music", "/gallery", "/favorites", "/about"];
const ALL = [...STATIC, ...ANIME.map((s) => `/anime/${s}`), ...TRACKS.map((s) => `/music/${s}`), "/does-not-exist"];
const CORE = ["/", "/anime", "/anime/frieren", "/anime/erased", "/music", "/music/barbade", "/gallery", "/favorites", "/about", "/does-not-exist"];

const results = [];
function log(engine, ok, name, detail = "") {
  results.push({ engine, ok, name, detail });
  if (!ok) console.log(`  FAIL [${engine}] ${name}${detail ? " — " + detail : ""}`);
}

async function newPage(browser, { ms = false } = {}) {
  const context = await browser.newContext({
    viewport: ms ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    hasTouch: ms,
    isMobile: ms,
  });
  await context.addInitScript(() => {
    try { sessionStorage.setItem("zkr-intro-shown", "true"); } catch {}
  });
  return { context, page: await context.newPage() };
}

async function auditRoute(page, engine, path, ms = false) {
  const pageErrors = [];
  const consoleErrors = [];
  const onPageError = (e) => pageErrors.push(String(e));
  const onConsole = (m) => {
    if (m.type() === "error") consoleErrors.push(m.text());
  };
  page.on("pageerror", onPageError);
  page.on("console", onConsole);
  await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("main h1", { timeout: 15000 });
  await page.waitForTimeout(350);

  const data = await page.evaluate(() => {
    const meta = (sel) => document.querySelector(sel)?.getAttribute("content") ?? null;
    const abs = (u) => { try { return new URL(u, location.origin).href; } catch { return u; } };
    const imgs = Array.from(document.images);
    const broken = imgs.filter((i) => i.complete && i.currentSrc && i.naturalWidth === 0).map((i) => i.currentSrc);
    const noAlt = imgs.filter((i) => !i.hasAttribute("alt")).length;
    const unnamed = Array.from(document.querySelectorAll("button, a[href]")).filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false;
      const name = (el.getAttribute("aria-label") || el.innerText || el.getAttribute("title") || "").trim();
      return !name;
    }).map((el) => el.outerHTML.slice(0, 100));
    const h1s = document.querySelectorAll("h1").length;
    const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    return {
      title: document.title,
      description: meta('meta[name="description"]'),
      robots: meta('meta[name="robots"]'),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
      ogTitle: meta('meta[property="og:title"]'),
      ogDesc: meta('meta[property="og:description"]'),
      ogUrl: meta('meta[property="og:url"]'),
      ogImage: meta('meta[property="og:image"]'),
      ogType: meta('meta[property="og:type"]'),
      twitterCard: meta('meta[name="twitter:card"]'),
      twitterImage: meta('meta[name="twitter:image"]'),
      h1s, broken, noAlt, unnamed, overflow,
      scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
    };
  });

  const expectedUrl = new URL(path, BASE).href;
  const expectedCanonical = expectedUrl;
  const problems = [];
  if (pageErrors.length) problems.push(`pageerror: ${pageErrors[0]}`);
  const realConsole = consoleErrors.filter((t) => !/ERR_ABORTED|favicon/.test(t));
  if (realConsole.length) problems.push(`console: ${realConsole[0]}`);
  if (data.h1s < 1) problems.push("no h1");
  if (data.broken.length) problems.push(`broken images: ${data.broken.length}`);
  if (data.noAlt) problems.push(`images without alt: ${data.noAlt}`);
  if (data.unnamed.length) problems.push(`unnamed controls: ${data.unnamed[0]}`);
  if (data.overflow) problems.push(`overflow ${data.scrollW}>${data.innerW}`);
  if (!data.description || data.description.length < 20) problems.push("bad description");
  if (!data.ogTitle || data.ogTitle !== data.title) problems.push("og:title mismatch");
  if (!data.ogDesc || data.ogDesc !== data.description) problems.push("og:desc mismatch");
  if (path === "/does-not-exist") {
    if (data.robots !== "noindex, nofollow") problems.push(`404 robots: ${data.robots}`);
  } else if (data.robots !== "index, follow") problems.push(`robots: ${data.robots}`);
  if (data.canonical !== expectedCanonical) problems.push(`canonical ${data.canonical} != ${expectedCanonical}`);
  if (data.ogUrl !== expectedCanonical) problems.push(`og:url ${data.ogUrl}`);
  if (!data.ogImage || !data.ogImage.startsWith(BASE)) problems.push(`og:image ${data.ogImage}`);
  if (!data.twitterImage || !data.twitterImage.startsWith(BASE)) problems.push(`twitter:image ${data.twitterImage}`);
  if (data.twitterCard !== "summary_large_image") problems.push("twitter card");
  log(engine, problems.length === 0, `${path}${ms ? " [mobile]" : ""}`, problems.join("; "));
  page.off("pageerror", onPageError);
  page.off("console", onConsole);
  return data;
}

async function testInteractions(page, engine, ms = false) {
  // --- Mobile menu focus trap (mobile only)
  if (ms) {
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("main h1");
    const toggle = page.locator('button[aria-controls="mobile-nav"]');
    await toggle.click();
    await page.waitForSelector("#mobile-nav a");
    await page.waitForTimeout(120);
    const dialog = page.locator("#mobile-nav");
    log(engine, (await dialog.getAttribute("role")) === "dialog", "menu role=dialog");
    const firstFocused = await page.evaluate(() => document.activeElement?.textContent?.trim());
    log(engine, /cover/i.test(firstFocused ?? ""), "menu initial focus", String(firstFocused));
    // Tab through all focusables: should wrap within menu + toggle
    const inside = [];
    for (let i = 0; i < 9; i++) {
      await page.keyboard.press("Tab");
      inside.push(await page.evaluate(() => {
        const el = document.activeElement;
        return Boolean(el && (el.closest("#mobile-nav") || el.getAttribute("aria-controls") === "mobile-nav"));
      }));
    }
    log(engine, inside.every(Boolean), "menu focus trap", JSON.stringify(inside));
    await page.keyboard.press("Escape");
    await page.waitForTimeout(400);
    log(engine, (await page.locator("#mobile-nav").count()) === 0, "menu Escape closes");
    const restored = await page.evaluate(() => document.activeElement?.getAttribute("aria-controls"));
    log(engine, restored === "mobile-nav", "menu focus restore", String(restored));

    // Touch target sizes on key mobile routes
    const targets = [];
    for (const path of ["/", "/anime", "/music", "/gallery", "/favorites", "/about", "/music/barbade"]) {
      await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
      await page.waitForSelector("main h1");
      await page.waitForTimeout(250);
      const small = await page.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll("main button, header button, main a[href], footer a[href]")) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          // inline text links inside sentences are exempt from the 44px rule
          const inlineInText = el.closest("p") && getComputedStyle(el).display === "inline";
          if (inlineInText) continue;
          if (r.width < 40 || r.height < 40) {
            out.push(`${el.tagName.toLowerCase()} "${(el.getAttribute("aria-label") || el.innerText || "").trim().slice(0, 30)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
          }
        }
        return out;
      });
      if (small.length) targets.push(`${path}: ${small.slice(0, 4).join(" | ")}`);
    }
    log(engine, targets.length === 0, "touch targets >= 40px", targets.join(" ;; "));
  }

  // --- Gallery viewer (desktop)
  if (!ms) {
    await page.goto(BASE + "/gallery", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("main h1");
    await page.waitForTimeout(600);
    const thumb = page.locator("main button[aria-label^='View ']").first();
    await thumb.scrollIntoViewIfNeeded();
    await thumb.click();
    const dialog = page.locator('[role="dialog"][aria-modal="true"]');
    await dialog.waitFor();
    await page.waitForTimeout(250);
    const focusedClose = await page.evaluate(() => document.activeElement?.textContent?.trim());
    log(engine, /close/i.test(focusedClose ?? ""), "viewer initial focus", String(focusedClose));
    const counter1 = await dialog.locator(".tabular").first().innerText();
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(150);
    const counter2 = await dialog.locator(".tabular").first().innerText();
    log(engine, counter1 !== counter2, "viewer arrow key", `${counter1} -> ${counter2}`);
    // Trap: shift+tab from close goes to last focusable inside dialog
    await page.keyboard.press("Shift+Tab");
    const inDialog = await page.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]')));
    log(engine, inDialog, "viewer focus trap");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(350);
    log(engine, (await dialog.count()) === 0, "viewer Escape closes");
    const restore = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
    log(engine, /^View /.test(restore ?? ""), "viewer focus restore", String(restore));

    // --- Audio playback
    await page.goto(BASE + "/music", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("main h1");
    await page.locator('main button[aria-label^="Play "]').first().click();
    await page
      .waitForFunction(() => {
        const a = document.querySelector("audio");
        return Boolean(a && a.currentTime > 0.1 && !a.paused);
      }, { timeout: 6000 })
      .catch(() => {});
    const audio = await page.evaluate(() => {
      const a = document.querySelector("audio");
      return a ? { t: a.currentTime, d: a.duration, paused: a.paused, err: a.error ? a.error.code : null, src: a.src } : null;
    });
    log(engine, Boolean(audio && audio.t > 0 && !audio.paused && !audio.err), "audio plays", JSON.stringify(audio));
    log(engine, (await page.locator('aside[aria-label="Now playing"]').count()) === 1, "mini player appears");
    await page.evaluate(() => document.querySelector("audio")?.pause());

    // --- Skip link is first Tab stop (WebKit skips links on Tab by default,
    // matching Safari's default keyboard setting, so this is checked elsewhere)
    if (engine !== "webkit") {
      await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
      await page.waitForSelector("main h1");
      await page.keyboard.press("Tab");
      const skip = await page.evaluate(() => document.activeElement?.textContent?.trim());
      log(engine, skip === "Skip to content", "skip link first", String(skip));
    }

    // --- Home hero, mobile menu not present on desktop
    await page.goto(BASE + "/anime", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("main h1");
    await page.waitForTimeout(500);
    const filterCount = await page.locator('main [role="group"] button').count();
    await page.locator('main [role="group"] button', { hasText: /^Fantasy$/ }).click();
    await page.waitForTimeout(300);
    const tiles = await page.locator("main ul[role='list'] > li").count();
    log(engine, filterCount > 3 && tiles === 1, "anime genre filter", `${filterCount} filters -> ${tiles} tile`);
    await page.locator('main [role="group"] button', { hasText: /^All$/ }).click();
    await page.waitForTimeout(300);
    const allTiles = await page.locator("main ul[role='list'] > li").count();
    log(engine, allTiles === 15, "anime filter reset", String(allTiles));
  }
}

async function testReducedMotion(browser, engine) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  await context.addInitScript(() => { try { sessionStorage.setItem("zkr-intro-shown", "true"); } catch {} });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  for (const path of ["/", "/anime/frieren", "/music/barbade", "/gallery", "/about"]) {
    await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("main h1");
    await page.waitForTimeout(300);
  }
  const state = await page.evaluate(() => ({
    marquee: document.querySelector(".marquee-track") ? getComputedStyle(document.querySelector(".marquee-track")).animationName : "none",
    htmlScroll: getComputedStyle(document.documentElement).scrollBehavior,
  }));
  log(engine, errors.length === 0, "reduced-motion routes error-free", errors[0] ?? "");
  log(engine, state.htmlScroll === "auto", "reduced-motion smooth scroll off", state.htmlScroll);
  await context.close();
}

async function runEngine(name, browser) {
  console.log(`\n== ${name} ==`);
  const count = results.length;
  const { context, page } = await newPage(browser);
  const routes = name === "chromium" ? ALL : CORE;
  for (const path of routes) await auditRoute(page, name, path);
  await testInteractions(page, name, false);
  await context.close();
  const mobile = await newPage(browser, { ms: true });
  for (const path of ["/", "/anime", "/music", "/gallery", "/favorites", "/about", "/music/barbade", "/anime/frieren"]) {
    await auditRoute(mobile.page, name, path, true);
  }
  await testInteractions(mobile.page, name, true);
  await mobile.context.close();
  await testReducedMotion(browser, name);
  const mine = results.slice(count);
  console.log(`${name}: ${mine.filter((r) => r.ok).length}/${mine.length} checks passed`);
}

const which = process.argv[2] || "all";
const engines = [];
if (which === "all" || which === "chromium") engines.push(["chromium", await chromium.launch({ executablePath: CHROME })]);
if (which === "all" || which === "firefox") engines.push(["firefox", await firefox.launch()]);
if (which === "all" || which === "webkit") engines.push(["webkit", await webkit.launch()]);

for (const [name, browser] of engines) {
  try {
    await runEngine(name, browser);
  } catch (err) {
    console.log(`ENGINE ${name} crashed: ${err.message}`);
    results.push({ engine: name, ok: false, name: "engine run", detail: err.message });
  } finally {
    await browser.close();
  }
}

const failed = results.filter((r) => !r.ok);
console.log(`\nTOTAL: ${results.length - failed.length}/${results.length} passed, ${failed.length} failed`);
if (failed.length) {
  for (const f of failed) console.log(`- [${f.engine}] ${f.name}: ${f.detail}`);
  process.exitCode = 1;
}
