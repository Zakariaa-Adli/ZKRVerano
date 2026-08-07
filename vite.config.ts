import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { generateAnimeManifest } from "./scripts/generate-anime-manifest.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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

export default defineConfig({
  plugins: [react(), tailwindcss(), animeManifestPlugin()],
});
