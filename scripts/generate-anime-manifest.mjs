// Scans /public/anime/<folder>/ on disk and writes a JSON manifest that the
// app imports statically. This is the correct "build-time discovery"
// mechanism for /public assets: Vite's import.meta.glob only sees files
// inside the module graph (src/), never /public, so a real filesystem
// asset like /public/anime/monster/cover.jpg has to be discovered by a
// plain Node fs scan instead — which is exactly what this does, run
// automatically by the Vite plugin in vite.config.ts on every dev-server
// start/rebuild (and on file changes while dev is running).
//
// Adding a new anime is just: /public/anime/<any-folder-name>/ containing
// cover.*, poster.*, and/or a gallery/ folder of images. Nothing here
// needs to be edited — the slug, cover, poster, and gallery list are all
// derived from whatever is actually on disk.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ANIME_DIR = path.join(ROOT, "public", "anime");
const OUTPUT = path.join(ROOT, "src", "data", "animeAssets.generated.json");

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

function slugify(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

// Build a URL-safe path from raw filesystem segments — handles folder
// names with spaces (e.g. "vinland saga") correctly.
function toUrl(...segments) {
  return "/" + segments.map((s) => encodeURIComponent(s)).join("/");
}

function findFirstByBaseName(dir, baseName) {
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir);
  const match = files.find((f) => {
    const ext = path.extname(f).toLowerCase();
    return IMAGE_EXT.has(ext) && path.basename(f, ext).toLowerCase() === baseName;
  });
  return match ?? null;
}

export function generateAnimeManifest() {
  const manifest = {};

  if (fs.existsSync(ANIME_DIR)) {
    const folders = fs
      .readdirSync(ANIME_DIR, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name);

    for (const folder of folders) {
      try {
        const dir = path.join(ANIME_DIR, folder);
        const slug = slugify(folder);

        const coverFile = findFirstByBaseName(dir, "cover");
        const posterFile = findFirstByBaseName(dir, "poster");

        const galleryDir = path.join(dir, "gallery");
        let galleryFiles = [];
        if (fs.existsSync(galleryDir)) {
          galleryFiles = fs
            .readdirSync(galleryDir)
            .filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()))
            .sort((a, b) => a.localeCompare(b));
        }

        manifest[slug] = {
          folder,
          cover: coverFile ? toUrl("anime", folder, coverFile) : null,
          poster: posterFile ? toUrl("anime", folder, posterFile) : null,
          gallery: galleryFiles.map((f) => toUrl("anime", folder, "gallery", f)),
        };
      } catch (err) {
        // A single unreadable folder (permissions, a locked file from a
        // sync client, etc.) should never take down the whole scan.
        console.warn(`[anime-manifest] skipped "${folder}":`, err);
      }
    }
  }

  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, JSON.stringify(manifest, null, 2) + "\n");
  return manifest;
}

// Allow running directly: `node scripts/generate-anime-manifest.mjs`
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const manifest = generateAnimeManifest();
  console.log(
    `[anime-manifest] wrote ${Object.keys(manifest).length} entries to src/data/animeAssets.generated.json`
  );
}
