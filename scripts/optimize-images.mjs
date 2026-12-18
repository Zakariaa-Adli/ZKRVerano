// ZKR Verano — image pipeline (Phase 4)
//
// Reads the untouched originals under /public/anime, /public/hero and
// writes enhanced, responsive WebP/AVIF derivatives into /public/opt.
// Originals are never modified or overwritten. A generated JSON manifest
// (src/data/optAssets.generated.json) tells the app which optimized file
// and srcset belong to each original asset.
//
// Run: npm run optimize:images
//
// Enhancement is deliberately mild and authentic: auto-orient, a small
// brightness/saturation lift, a gentle contrast curve and a light unsharp
// mask. No AI upscaling, no heavy denoise, no saturation blowout.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const ANIME_DIR = path.join(PUBLIC, "anime");
const OUT_DIR = path.join(PUBLIC, "opt");
const OUTPUT_JSON = path.join(ROOT, "src", "data", "optAssets.generated.json");

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

function slugify(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function toUrl(...segments) {
  return "/" + segments.map(encodeURIComponent).join("/");
}

function urlPath(...segments) {
  return "/" + segments.join("/");
}

function findFirstByBaseName(dir, baseName) {
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir);
  return (
    files.find((f) => {
      const ext = path.extname(f).toLowerCase();
      return IMAGE_EXT.has(ext) && path.basename(f, ext).toLowerCase() === baseName;
    }) ?? null
  );
}

async function writeVariant(pipeline, outFile, { quality = 80, format = "webp" } = {}) {
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  if (format === "avif") {
    await pipeline.avif({ quality: 52, effort: 5 }).toFile(outFile);
  } else {
    await pipeline.webp({ quality, effort: 5 }).toFile(outFile);
  }
}

function enhance(img, { saturation = 1.06, brightness = 1.03, contrast = 1.05 } = {}) {
  return img.rotate().modulate({ brightness, saturation }).linear(contrast, -4).sharpen({ sigma: 0.8 });
}

// Build { src, srcSet, width, height } for a set of width candidates.
// Only downscales; if the source is smaller than every candidate, one
// native-size file is written instead.
async function buildSet(srcFile, outBase, widths, { formats = ["webp"], quality = 80, enhanceOpts } = {}) {
  const meta = await sharp(srcFile).metadata();
  const srcWidth = meta.width ?? 0;
  const srcHeight = meta.height ?? 0;
  const picked = widths.filter((w) => w <= srcWidth);
  if (picked.length === 0) picked.push(Math.min(srcWidth, widths[widths.length - 1]) || srcWidth);

  const entries = [];
  for (const w of picked) {
    const h = Math.round((srcHeight / srcWidth) * w);
    for (const format of formats) {
      const ext = format === "avif" ? "avif" : "webp";
      const outFile = `${outBase}-${w}.${ext}`;
      const pipeline = enhance(sharp(srcFile), enhanceOpts).resize({ width: w, withoutEnlargement: true });
      await writeVariant(pipeline, outFile, { quality, format });
      const stat = fs.statSync(outFile);
      entries.push({ format, w, h, url: urlPath(...path.relative(PUBLIC, outFile).split(path.sep)), bytes: stat.size });
    }
  }

  const webp = entries.filter((e) => e.format === "webp").sort((a, b) => a.w - b.w);
  const largest = webp[webp.length - 1];
  const result = {
    src: largest.url,
    srcSet: webp.map((e) => `${e.url} ${e.w}w`).join(", "),
    width: largest.w,
    height: largest.h,
    devWidth: srcWidth,
    bytes: webp.reduce((sum, e) => sum + e.bytes, 0),
  };
  const avif = entries.filter((e) => e.format === "avif").sort((a, b) => a.w - b.w);
  if (avif.length > 0) {
    result.avifSrc = avif[avif.length - 1].url;
    result.avifSrcSet = avif.map((e) => `${e.url} ${e.w}w`).join(", ");
  }
  return result;
}

async function optimizeAnime() {
  const out = {};
  if (!fs.existsSync(ANIME_DIR)) return out;

  const folders = fs
    .readdirSync(ANIME_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));

  for (const folder of folders) {
    const slug = slugify(folder);
    const dir = path.join(ANIME_DIR, folder);
    const entry = { poster: null, cover: null, gallery: [] };

    const posterFile = findFirstByBaseName(dir, "poster");
    if (posterFile) {
      entry.poster = await buildSet(path.join(dir, posterFile), path.join(OUT_DIR, "anime", slug, "poster"), [400, 600, 900], {
        quality: 80,
      });
    }

    const coverFile = findFirstByBaseName(dir, "cover");
    if (coverFile) {
      entry.cover = await buildSet(path.join(dir, coverFile), path.join(OUT_DIR, "anime", slug, "cover"), [900, 1600, 2200], {
        quality: 80,
        formats: ["webp", "avif"],
        enhanceOpts: { saturation: 1.07, brightness: 1.03, contrast: 1.05 },
      });
    }

    const galleryDir = path.join(dir, "gallery");
    if (fs.existsSync(galleryDir)) {
      const files = fs
        .readdirSync(galleryDir)
        .filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
        .sort((a, b) => a.localeCompare(b));
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const set = await buildSet(
          path.join(galleryDir, file),
          path.join(OUT_DIR, "anime", slug, `gallery-${String(i + 1).padStart(2, "0")}`),
          [700, 1400],
          { quality: 78 }
        );
        entry.gallery.push({ original: toUrl("anime", folder, "gallery", file), ...set });
      }
    }

    out[slug] = entry;
    console.log(`[opt] ${slug}: poster=${entry.poster?.src ?? "-"} cover=${entry.cover?.src ?? "-"} gallery=${entry.gallery.length}`);
  }
  return out;
}

async function optimizeHero() {
  const gif = path.join(PUBLIC, "hero", "beach.gif");
  if (!fs.existsSync(gif)) return null;

  // First frame of the original looping beach clip. The source is 944px
  // wide; larger widths are gentle Lanczos upscales with a stronger
  // unsharp mask, which is still far sharper than the 9.9 MB GIF was.
  const widths = [944, 1280, 1600];
  const webpEntries = [];
  const avifEntries = [];

  for (const w of widths) {
    const base = enhance(sharp(gif), { saturation: 1.08, brightness: 1.02, contrast: 1.06 }).resize({
      width: w,
      kernel: "lanczos3",
    });
    const webpFile = path.join(OUT_DIR, "hero", `cover-${w}.webp`);
    const avifFile = path.join(OUT_DIR, "hero", `cover-${w}.avif`);
    await writeVariant(base.clone(), webpFile, { quality: 82, format: "webp" });
    await writeVariant(base.clone().sharpen({ sigma: 1.1 }), avifFile, { quality: 50, format: "avif" });
    webpEntries.push({ w, url: urlPath("opt", "hero", `cover-${w}.webp`), bytes: fs.statSync(webpFile).size });
    avifEntries.push({ w, url: urlPath("opt", "hero", `cover-${w}.avif`) });
  }
  const meta = await sharp(gif).metadata();
  const largest = webpEntries[webpEntries.length - 1];
  return {
    src: largest.url,
    srcSet: webpEntries.map((e) => `${e.url} ${e.w}w`).join(", "),
    avifSrcSet: avifEntries.map((e) => `${e.url} ${e.w}w`).join(", "),
    width: largest.w,
    height: Math.round(((meta.height ?? 531) / (meta.width ?? 944)) * largest.w),
    bytes: webpEntries.reduce((s, e) => s + e.bytes, 0),
  };
}

async function main() {
  const [anime, hero] = [await optimizeAnime(), await optimizeHero()];
  const manifest = { anime, hero };
  fs.mkdirSync(path.dirname(OUTPUT_JSON), { recursive: true });
  fs.writeFileSync(OUTPUT_JSON, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`[opt] wrote ${Object.keys(anime).length} anime entries → src/data/optAssets.generated.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
