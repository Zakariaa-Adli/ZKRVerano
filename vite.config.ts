import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateAnimeManifest } from "./scripts/generate-anime-manifest.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;

// A filesystem hiccup here (locked file, odd permissions, a mid-sync
// OneDrive/Dropbox folder, etc.) must never take down the whole dev
// server or build — that would look exactly like an unrelated blank page
// with no clear cause. Regenerating the manifest is best-effort; a
// failure just means the anime asset registry keeps its last known state
// instead of crashing config evaluation entirely.
function safeGenerate() {
  try {
    generateAnimeManifest();
  } catch (err) {
    console.warn("[zkr-anime-manifest] failed to regenerate — continuing without it:", err);
  }
}

// Regenerates src/data/animeAssets.generated.json from whatever is
// actually on disk under /public/anime — on every dev-server start/build,
// and live while `vite dev` is running if files change.
function animeManifestPlugin() {
  return {
    name: "zkr-anime-manifest",
    buildStart() {
      safeGenerate();
    },
    configureServer(server: import("vite").ViteDevServer) {
      const watchDir = path.resolve(__dirname, "public/anime");
      safeGenerate();
      try {
        server.watcher.add(watchDir);
      } catch (err) {
        console.warn("[zkr-anime-manifest] could not watch public/anime:", err);
      }
      server.watcher.on("all", (_event, file) => {
        const normalized = file.split(path.sep).join("/");
        if (normalized.includes("/public/anime/")) {
          safeGenerate();
          server.ws.send({ type: "full-reload" });
        }
      });
    },
  };
}

function readSlugs(relPath: string): string[] {
  const source = fs.readFileSync(path.resolve(ROOT, relPath), "utf8");
  return Array.from(source.matchAll(/slug:\s*"([^"]+)"/g), (m) => m[1]);
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Production SEO without a hard-coded domain.
 * - With VITE_SITE_URL set: injects the origin into index.html and emits an
 *   absolute sitemap.xml plus robots.txt.
 * - Without it: strips the origin-dependent static tags (no false canonical)
 *   and emits a robots.txt without a Sitemap line. Route metadata in the app
 *   still uses the live window origin at runtime.
 */
function seoPlugin(origin: string): Plugin {
  return {
    name: "zkr-seo",
    transformIndexHtml(html) {
      if (origin) return html.replace(/__SITE_ORIGIN__/g, origin);
      return html
        .replace(/^[ \t]*<[^>]*data-seo-origin[^>]*>\r?\n/gm, "")
        .replace(/__SITE_ORIGIN__(?=\/)/g, "");
    },
    generateBundle() {
      const staticRoutes = ["/", "/anime", "/music", "/gallery", "/favorites", "/about"];
      const animeRoutes = readSlugs("src/data/anime.ts").map((slug) => `/anime/${slug}`);
      const musicRoutes = readSlugs("src/data/music.ts").map((slug) => `/music/${slug}`);

      if (origin) {
        const today = new Date().toISOString().slice(0, 10);
        const urls = [...staticRoutes, ...animeRoutes, ...musicRoutes]
          .map((route) => {
            const loc = route === "/" ? `${origin}/` : `${origin}${route}`;
            return `  <url><loc>${escapeXml(loc)}</loc><lastmod>${today}</lastmod></url>`;
          })
          .join("\n");
        const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
      }

      const robots = origin
        ? `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`
        : "User-agent: *\nAllow: /\n";
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteOrigin = (env.VITE_SITE_URL || "").trim().replace(/\/+$/, "");
  return {
    plugins: [react(), tailwindcss(), animeManifestPlugin(), seoPlugin(siteOrigin)],
  };
});
