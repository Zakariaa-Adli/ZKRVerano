// ZKR Verano — social preview card (1200×630).
// Composes the already-optimized hero still with the wordmark and tagline.
// Run: npm run generate:og   → writes public/og/zkr-verano.jpg

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const HERO = path.join(ROOT, "public", "opt", "hero", "cover-1600.webp");
const OUT_DIR = path.join(ROOT, "public", "og");
const OUT_FILE = path.join(OUT_DIR, "zkr-verano.jpg");

const W = 1200;
const H = 630;

const overlay = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="left" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0b0f14" stop-opacity="0.92"/>
      <stop offset="0.55" stop-color="#0b0f14" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#0b0f14" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="bottom" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.55" stop-color="#0b0f14" stop-opacity="0"/>
      <stop offset="1" stop-color="#0b0f14" stop-opacity="0.78"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#left)"/>
  <rect width="${W}" height="${H}" fill="url(#bottom)"/>
  <text x="80" y="112" fill="#a7a093" font-family="Arial, Helvetica, sans-serif" font-size="19" letter-spacing="4" font-weight="600">A PERSONAL ARCHIVE OF SUMMER</text>
  <text x="72" y="360" fill="#f7f2e8" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="210">ZKR</text>
  <line x1="80" y1="392" x2="420" y2="392" stroke="#2fe0f0" stroke-width="2" opacity="0.8"/>
  <text x="80" y="432" fill="#f7f2e8" font-family="Arial, Helvetica, sans-serif" font-size="26" letter-spacing="12" font-weight="600">VERANO</text>
  <text x="80" y="532" fill="#f7f2e8" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="30" opacity="0.9">The things I watched, listened to, and wanted to keep.</text>
  <text x="1120" y="566" text-anchor="end" fill="#a7a093" font-family="Arial, Helvetica, sans-serif" font-size="18" letter-spacing="4" font-weight="600">2026</text>
</svg>`;

fs.mkdirSync(OUT_DIR, { recursive: true });

const base = await sharp(HERO)
  .resize(W, H, { fit: "cover", position: "centre" })
  .modulate({ brightness: 0.82, saturation: 0.86 })
  .toBuffer();

await sharp(base)
  .composite([{ input: Buffer.from(overlay) }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(OUT_FILE);

const stat = fs.statSync(OUT_FILE);
console.log(`[og] wrote ${path.relative(ROOT, OUT_FILE)} (${Math.round(stat.size / 1024)} KB, ${W}x${H})`);
