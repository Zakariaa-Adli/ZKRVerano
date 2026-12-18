# ZKR VERANO

A personal archive of summer — anime, music, images and the things worth remembering. Kept by Zakaria.

Live routes: `/` (cover) · `/anime` (night screening) · `/music` (sunset radio) · `/gallery` (contact sheet) · `/favorites` (keepsake) · `/about` (the letter).

## Stack

- Vite 8, React 19, TypeScript 6 — a client-side single-page app
- Tailwind CSS v4 (`@tailwindcss/vite`) plus custom design tokens in `src/index.css`
- Framer Motion for route, reveal and player motion
- react-router-dom 7 (`BrowserRouter`)
- oxlint for linting
- Sharp (devDependency) for the image pipeline
- Fonts: Instrument Serif (display), Inter Tight (UI/body), JetBrains Mono (data), loaded from Google Fonts

## Commands

```bash
npm install          # install dependencies
npm run dev          # start the dev server (http://localhost:5173)
npm run build        # type-check and build to dist/
npm run preview      # preview the production build
npm run lint         # oxlint
npm run optimize:images   # regenerate /public/opt + src/data/optAssets.generated.json
npm run generate:anime    # regenerate src/data/animeAssets.generated.json
```

`npm run dev` and `npm run build` also regenerate the anime asset manifest automatically through the Vite plugin in `vite.config.ts`.

## The Tide Atlas design system

One archive, six rooms. Home, Anime and Music share a dark sea-ink spine; Gallery, Favorites and About are warm paper rooms. Each room has its own palette accent, typography treatment and one signature move.

| Room | Route | Base | Accent | Signature |
| --- | --- | --- | --- | --- |
| Cover | `/` | Sea ink `#0b0f14` | Cyan `#2fe0f0`, amber `#ffb454` | Full-bleed beach cover, corner typography |
| Night Screening | `/anime`, `/anime/:slug` | Midnight `#0d0b14` | Violet `#b58cff` | Featured film still + poster wall, sticky poster rail |
| Sunset Radio | `/music`, `/music/:slug` | Plum `#1a0f12` | Coral `#ff6b4a`, peach `#ffc48a` | Perfect-circle record that spins only while playing |
| Contact Sheet | `/gallery` | Paper `#f3ede2` | Print red `#c2452d` | Paper masonry with visible captions, focus-trapped viewer |
| Keepsake | `/favorites` | Cream `#f0e7d8` | Stamp red `#c2452d` | Editorial two-column shelf, hover cover previews |
| The Letter | `/about` | Paper `#f3ede2` | Sea blue `#274c77` | Letterhead, scroll-revealed lines, colophon |

Shared tokens, type roles and utility classes live in `src/index.css`. The signature `TideLine` (canvas, fixed to the bottom of the viewport) changes shape and color per room and marks scroll progress. There is no grain overlay, no glassmorphism and no card grid. Motion uses transform/opacity with short durations and is disabled for `prefers-reduced-motion`.

## Content and data

- `src/data/anime.ts` — the authoritative anime list (15 titles, all marked `WATCHED`), the Notes type and `getRelatedAnime`.
- `src/data/animeEncyclopedia.ts` — the Archive Record: factual production notes and a general critical reading, clearly separate from personal notes.
- `src/data/music.ts` — the 21 tracks, read from the real filenames in `public/Music`.
- `public/anime/<slug>/` — `cover.*`, `poster.*` and an optional `gallery/` folder. Drop a new folder there and the manifest picks it up; add the matching entry in `src/data/anime.ts`.
- Gallery images come from `public/anime/*/gallery/` plus `src/assets/gallery/<category>/`.

Honesty rules: never invent ratings, watch dates, favorite characters, notes or favorite songs. Personal fields stay `undefined` until Zakaria writes them; the UI has a designed empty state for each.

## Images

Originals under `public/anime/` and `public/hero/` are never modified. `scripts/optimize-images.mjs` produces enhanced responsive WebP files (and AVIF for covers and the hero) under `public/opt/`, plus `src/data/optAssets.generated.json`. The app reads optimized assets with `srcset`/`sizes`, falls back to the originals if a derivative is missing, and no longer loads the 9.9 MB `public/hero/beach.gif` (it stays on disk as the untouched source). Re-run `npm run optimize:images` after changing source images.

Image credits and sourcing notes: `docs/IMAGE_SOURCES.md`.

## Accessibility and performance

- Skip link, visible focus rings (cyan on dark rooms, print red on paper rooms), labeled controls.
- Gallery viewer: `role="dialog"`, `aria-modal`, initial focus, Tab trap, Escape and arrow keys, body scroll lock, focus restored to the thumbnail.
- Player: real `<audio>` element above the router, no autoplay, labeled play/pause/prev/next, tabular times.
- Reduced motion respected in CSS and components; the TideLine draws a static frame.
- No `maximum-scale` restriction; OG/Twitter meta tags in `index.html`.

## Docs

- `docs/AUDIT.md` — original audit plus a post-implementation update
- `docs/CREATIVE_DIRECTION.md` — Tide Atlas concept, tokens and page concepts
- `docs/DESIGN_SKILLS_AUDIT.md` — installed agent skills and why
- `docs/IMPLEMENTATION_LOG.md` — what was built, verified and what remains
- `docs/IMAGE_SOURCES.md` — where the new anime art and metadata came from
- `docs/screenshots/` — headless Chrome captures of every room (desktop and mobile)
