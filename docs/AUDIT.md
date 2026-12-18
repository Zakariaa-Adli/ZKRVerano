# ZKR Verano — Phase 1 Audit Report

Date: 2026-12-18
Scope: read-only audit of the existing project. No site code changed.

## 1. Repository and stack

| Item | Finding |
| --- | --- |
| Framework | Vite 8 + React 19 + TypeScript 6 (client-side SPA) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) + custom CSS tokens in `src/index.css` |
| Motion | Framer Motion 12 |
| Routing | react-router-dom 7 (`BrowserRouter`) |
| Icons | lucide-react (installed; almost unused), `clsx`, `tailwind-merge` |
| Lint | oxlint (0 warnings expected) |
| Git | branch `main`, up to date with `origin/main`. Last commit `e700031 Add full music library`. Untracked: `public/screens/` (4 screenshots). Left untouched. |
| Assets | `public/anime/*` (11 titles: cover, poster, gallery), `public/hero/beach.gif`, `public/logo/zkr.jpg`, `public/Music/*` (21 tracks, 95 MB) |
| Routes | `/`, `/anime`, `/anime/:slug`, `/music`, `/music/:slug`, `/gallery`, `/favorites`, `/about`, `*` |

## 2. Current design (what exists)

The site is currently in a "Magazine Noir" dark editorial style:

- Colors: ink `#0a0a0a`, warm white `#f5f0e8`, sand `#c4b59a`, gold `#d4a574`, violet `#a855f7`, coral `#e85d4a`, ocean `#2563eb`. Each section uses one accent.
- Type: Instrument Serif italic (display), Inter Tight (body), JetBrains Mono (labels).
- Home: full-bleed GIF hero, marquee ticker, intro statement, magazine table-of-contents (`ArchiveIndex`), anime poster spotlight (`AnimeSpotlight`), spinning record + track list (`MusicSpotlight`), closing 3-column typographic index (`ClosingIndex`).
- Shared chrome: fixed nav (transparent → solid on scroll), canvas `TideLine` at bottom (shape changes per route), grain overlay, custom cursor, persistent `MiniPlayer`, `PageTransition`, `LoadingScreen` intro (once per session), footer.

## 3. Strengths to preserve

1. **Brand identity**: ZKR mark, "ZKR VERANO" name, "A Personal Archive of Summer", year 2026.
2. **Honest content**: real 11 anime, real 21 tracks, researched Encyclopedia, personal Notes left empty until written. Never invent data.
3. **Real functionality**: persistent `<audio>` player above the router, prev/next, seek, error state, gallery viewer with keyboard nav, per-page `<title>` + meta description.
4. **Editorial typographic instinct**: serif italic + mono contrast is strong and worth keeping in evolved form.
5. **Robustness work**: ErrorBoundary, LoadingScreen real progress + timeout, reduced-motion support, safe Vite manifest plugin, Focus outlines, skip link.
6. **Content architecture**: `src/data/*`, manifest generator, `getRelated*` derived honestly, `EncyclopediaSection` kept separate from personal `NotesSystem`.

## 4. Main weaknesses

### Design and visual consistency
- **Same template on every page**: every page opens with a tiny mono eyebrow ("02 — ARCHIVE"), a huge Instrument Serif italic headline, then hairline-separated rows. Anime, Music, Gallery, Favorites and About share one layout language. This is the exact "broadsheet + hairline rules" look that now reads as generic.
- **Low contrast and tiny text**: many labels are `10px` / `9px` mono in `--foam-faint` (`#5c5340`) on `#0a0a0a`. Contrast is about 2.6:1, below WCAG AA. Nav inactive links use opacity 40% (sand on black), also weak.
- **Too much empty black**: pages are long, sparse, and mostly text. Photography (the strongest asset) is under-used, often small thumbnails.
- **No real visual hierarchy on Home**: the hero is followed by five sections with equal visual weight.
- **Section numbering is decorative**: "01 / 06", "ENTRY 03 / 11" numbering is used on content that is not a real sequence (a known generic-design tell).
- **Typography hierarchy is flat**: same italic-serif treatment used for hero titles, list rows, paragraphs and quotes.

### Bugs found
- **Music record is squashed into an ellipse** (`public/screens/music.JPG`). `Record` is `md:w-full md:aspect-square` inside a `flex-col` sticky container, and the global `.flex { min-height: 0 }` lets flex shrink its height. It must be `shrink-0` with a locked aspect ratio (or a wrapper).
- **Hero grain uses `mix-blend-overlay`** in `Hero.tsx`, even though the README says `mix-blend-mode` caused a real black-screen bug on this project. Should be removed or replaced with a plain overlay.
- **Gallery viewer is a `role="dialog"` with no focus management**: no focus trap, focus is not returned to the thumbnail, and the close/prev/next buttons are behind the open overlay for keyboard users until tabbed to.

### Dead code and duplication
- Components with zero imports (not rendered anywhere): `About.tsx`, `AmbientWorld.tsx`, `AnimeArchive.tsx`, `ArchiveScrapbook.tsx`, `Favorites.tsx`, `Gallery.tsx`, `MemorySequence.tsx`, `MusicArchive.tsx`, `QuietPause.tsx`, `Soundtrack.tsx`.
- Components only used by dead files: `OceanCanvas.tsx`, `MemoryFragmentDesktop.tsx`, `MemorySequenceDesktop.tsx`, `MemorySequenceLinear.tsx`.
- Unused data file: `src/data/gallery.ts` (GalleryPage uses `src/lib/content.ts`).
- CSS duplicates: legacy A/B aliases (`.hairline-draw` + `.underline-draw`, `.grain` + `.grain-overlay`, etc.) and unused shadcn `oklch` theme variables.
- `README.md` is a 39 KB multi-pass changelog and no longer describes the site clearly.

### Performance
- **Hero GIF is 9.9 MB, 944×531**. It is stretched to full screen (blurry on 1440p/4K), is the LCP element, and `LoadingScreen` preloads the same 9.9 MB file before showing the app.
- Anime covers are 736 px wide (most), stretched to an 85svh full-bleed hero on desktop: visibly soft. Several oversized files: `monster/cover.jpg` 881 KB (2560×1440), `one-piece/cover.jpg` 615 KB, `one-piece/gallery/squad.jpeg` 772 KB, `monster/gallery/gohan.jpg` 267 KB, `monster/gallery/monster.jpg` 235 KB.
- No `srcset`/`sizes`, no WebP/AVIF versions, no `width`/`height` attributes, few `decoding="async"`.
- Gallery renders every image with `loading="lazy"` inside a horizontal scroller; 34 gallery images exist, all JPEG (two WebP).

### Accessibility and SEO
- `index.html` sets `maximum-scale=1` (blocks pinch zoom). Remove it.
- `theme-color` is `#0a0a0a` but no Open Graph image, no Twitter card, no canonical link.
- Many meaningful images use `alt=""` (posters, gallery fragments).
- Missing `font-variant-numeric: tabular-nums` on player time and counters.
- Custom cursor hides the OS cursor on all fine pointers; verify it stays keyboard-friendly (it does) but consider a smaller footprint.

## 5. Page-by-page opportunities

| Page | Current problem | Opportunity |
| --- | --- | --- |
| Home | Sparse dark, 5 similar-weight sections, GIF hero heavy | Make a confident photographic cover with sharper hero, clear vertical story: cover → archive index → anime → music → closing. Stronger type scale contrast. |
| Anime collection | Alternating rows on black, tiny metadata, 220px posters | Poster-led "night screening" identity; larger image moments, stronger hover, readable metadata, filter by genre/status. |
| Anime detail | Good immersive cover idea, but cover is low-res and detail body is one long dark column | Better image treatment (sharpened cover, poster overlap), editorial grid for long content, clearer section breaks, readable body measure. |
| Music collection | Record bug (ellipse), very long list, low contrast | Fix record, warm "sunset radio" palette, richer row states, sticky record with active track, tabular times. |
| Music detail | Similar structure to anime detail | Distinct "single sleeve" layout: huge title, waveform, vinyl accent, clean player controls. |
| Gallery | Black filmstrip, captions hidden until hover | Give it a light "contact sheet" identity, visible captions, better viewer with focus trap. |
| Favorites | Two long lists, same hairline style | Make it feel like a personal keepsake: split editorial columns with cover hover previews, real "now playing" row. |
| About | Good scroll-reveal lines, very dark and empty | Paper/light or warm dark "letter" page, centered measure, clearer sign-off and links. |
| 404 | Same pattern | Small, on-brand. |

## 6. Asset / image inventory summary

| Group | Count | Issues |
| --- | --- | --- |
| Anime covers | 11 | Mostly 736 px wide (too small for full-bleed). Monster and One Piece are heavy. One is `.webp`. |
| Anime posters | 11 | 462–736 px wide, mixed aspect ratios (not all 2:3). Jujutsu (462×664) and Monster (480×639) are small. |
| Anime gallery | 34 | Mixed sizes and aspect ratios (736×245 to 1920×1200). Several oversized files. |
| Hero GIF | 1 | 9.9 MB, 944×531. Main performance and sharpness problem. |
| Logo | 1 | 1170×1166 JPEG with square background. Fine for nav; needs a clean presentation. |
| Screenshots (`public/screens/`) | 4 | Untracked user files. Not part of the app. Do not delete. |

Enhancement plan (Phase 4): gentle contrast/black-point lift, light unsharp mask, mild warmth on washed-out frames, no saturation blowout. Export WebP (quality ~80–82) plus AVIF where useful, generate width variants for covers/posters, keep originals as fallback, and build a smaller optimized hero (sharpened still or optimized WebP/AVIF frame plus lightweight motion). Preserve subjects and authenticity.

## 7. Missing design capabilities

- No per-page visual identity or palette (one accent per section only, same structure).
- No type scale tokens or semantic typography roles.
- No spacing/layout system tokens beyond Tailwind defaults.
- No image optimization pipeline (Sharp is not installed yet).
- No visible focus states on some custom controls, no focus trap in modal viewer.
- No loading/placeholder treatment for images (no blur-up/LQIP).
- No ambient sound design (optional; see creative direction).

## 8. Recommended technical improvements

1. Remove dead components and unused data after redesign; keep the bundle small.
2. Add `sharp` as a devDependency and a reproducible `scripts/optimize-images.mjs` pipeline; output WebP/AVIF + responsive widths into `public/images/` (originals stay in place).
3. Fix the record bug, remove `mix-blend-mode` from the hero, remove `maximum-scale=1`.
4. Add `srcset`/`sizes`, `width`/`height`, `decoding="async"` and meaningful `alt` text.
5. Add an accessible modal pattern for the gallery viewer (focus trap, Escape, restore focus, body scroll lock).
6. Raise label contrast to at least 4.5:1 for normal text; avoid 9–10 px text for anything essential.
7. Replace the 9.9 MB GIF with an optimized hero asset.
8. Rewrite README to describe the current product, not the history; keep run and content instructions.
9. Keep ESLint/oxlint, TypeScript, build checks green after each phase.

---

## 9. Post-implementation update (same day)

Status after the Tide Atlas implementation pass:

| Finding | Status |
| --- | --- |
| Music record squashed into an ellipse | Fixed. Record lives in a fixed `w-full max-w-[340px]` wrapper with `aspect-square`; measured 340×340 in headless Chrome. |
| Hero grain via `mix-blend-overlay` | Removed. Grain overlay and `mix-blend-mode` are gone from the codebase. |
| Hero GIF 9.9 MB, blurry, preloaded | Fixed. Hero is now the enhanced first frame of `beach.gif` (WebP/AVIF, 944–1600w, 1600w WebP ≈ 168 KB). `LoadingScreen` preloads only the optimized still + logo. GIF remains on disk as untouched source. |
| Low-contrast tiny labels (9–10 px, `#5c5340`) | Fixed. Functional labels are 12 px mono at ≥ 4.5:1 (`--muted-dark #a7a093` on ink, `--muted-light #5e5a52` on paper); body copy on dark uses `#cbc5b8`. |
| Same template on every page | Fixed. Six rooms with distinct layouts, palettes, type treatment and signature elements (see `docs/CREATIVE_DIRECTION.md`). |
| Gallery viewer has no focus management | Fixed. Focus trap, initial focus on Close, Escape/←/→, scroll lock, focus restored to the thumbnail; verified in headless Chrome. |
| `maximum-scale=1` blocks zoom | Removed. OG/Twitter meta added, missing `favicon.svg` link removed, theme color updated. |
| No `srcset` / WebP / AVIF / lazy sizes | Fixed. Sharp pipeline writes `public/opt`; `src/lib/content.ts` serves optimized assets with originals as fallback. |
| Dead components and data | Removed 16 unused components (including `previews/`), unused `src/data/gallery.ts`, `NumberTicker`, `Magnetic`, `CustomCursor`. |
| `index.html` meta gaps | Partially addressed: OG/Twitter tags now present; canonical URL still needs the real production domain (see `docs/IMPLEMENTATION_LOG.md`, remaining tasks). |
| README was a 39 KB changelog | Rewritten as a current product guide. |

### Corrected inventory numbers

The Phase 1 audit estimated 34 gallery images. The real manifest merges **28**
gallery images (Anime category) — the Gallery page and Home index now compute
this count from data, so they show 28. The anime collection is now **15**
titles after adding Frieren, Death Note, Steins;Gate and Erased.

### Still open

- The music room only has two tracks with confirmed artist + genre tags, so
  Favorites lists two songs (honest data limit, not a UI bug).
- Anime posters for the four new titles are 460 px wide at source; they are
  shown at ≤ 340 px so they stay crisp, but a larger poster source would be
  better for very large displays.
- Browser QA was done in headless Chrome only (desktop 1440×900 + mobile
  390×844). Safari, Firefox, real touch devices, and screen-reader passes
  were not run.
