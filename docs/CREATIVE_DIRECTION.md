# ZKR Verano — Phase 3 Creative Direction

Date: 2026-12-18
Status: concept only. No implementation yet.

## 1. Brand preservation rules

Must stay:
- The ZKR mark (`/logo/zkr.jpg`) and the name **ZKR VERANO**.
- The concept: a personal summer archive — anime, music, gallery, favorites, about.
- The voice: first person, honest, no invented stats or opinions.
- The real content: 11 anime, 21 tracks, Encyclopedia, Notes system, Gallery images.
- The `TideLine` signature (it is already a memorable, ownable element) and the persistent player.

Changed:
- The visual language. The dark broadsheet-with-hairlines look is retired as the single look.

## 2. Directions explored

| | Direction | Summary | Verdict |
| --- | --- | --- | --- |
| A | **Sun-Archive / Editorial Almanac** | Warm paper-light pages, dark ink type, chapter dividers, numbered plates, archival captions. | Beautiful and readable, but loses the summer-night feeling and the brand's dark logo integration. |
| B | **Neon Riviera / Motion Studio** | Saturated gradients, big kinetic type, cursor-reactive scenes, WebGL ocean. | Memorable but heavy, risks fighting the photography, adds real GPU risk (the project already had a black-screen incident). Rejected. |
| C | **Tide Atlas (selected)** | One archive, six "rooms". A dark sea-ink spine shared by Home, Anime and Music; warm photographic "daylight" rooms for Gallery, Favorites and About. Photography becomes the hero on every page. Typography and color shift per room, while the ZKR mark, the TideLine and the mono index tie the whole site together. | Strongest: keeps the brand, gives each page its own personality, fixes contrast, uses the existing photos, stays fast and low-risk. |

## 3. The concept: "TIDE ATLAS"

ZKR Verano is a summer archive you can walk through. Each section is a **room** in the same house by the sea:

- **Cover (Home)** — dusk on the water. Full-bleed photographic cover with sharpened beach still, minimal type pinned to the corners, a "tide line" horizon, then the archive index.
- **Night Screening (Anime)** — the cinema room. Deep ink, projector-violet light, film-strip compositions, large posters and stills.
- **Sunset Radio (Music)** — warm dusk. Amber and rose light, a spinning record that is always a perfect circle, tactile track rows.
- **Contact Sheet (Gallery)** — the daylight room. Warm paper-white, dark ink type, photo captions visible like a printed contact sheet, full-screen light viewer.
- **Keepsake (Favorites)** — a personal album page. Warm cream + coral stamp accent, editorial two-column layout, hover cover previews.
- **The Letter (About)** — quiet and human. Paper-warm page, large serif letter, small colophon. 
- **404** — a single tide line and one sentence.

### Design principles
1. **Photography first.** Every page has at least one large image moment. Black is never empty filler.
2. **One memorable move per page.** Home: cover + tide reveal. Anime: poster wall with cover preview. Music: the physical record. Gallery: paper contact sheet. Favorites: hover covers. About: line-by-line letter reveal.
3. **Restraint around the bold part.** No glassmorphism, no random gradients, no card grids, no identical rounded boxes. Corners stay mostly square or 2–4 px.
4. **Color carries the room.** Each page has its own small palette; the shared ink, paper and coral/cyan brand notes keep it one site.
5. **Readable always.** Body text 16 px+, labels 12 px+ at 4.5:1 minimum, labels are labels (not decoration), no 9 px mono anywhere essential.
6. **Motion answers action, not decoration.** Short, ease-out, transform/opacity only, reduced-motion safe.

## 4. Design system (tokens)

### Core brand tokens (shared everywhere)
| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#0b0f14` | Deep sea ink (dark rooms) |
| `--ink-2` | `#121821` | Raised dark surface |
| `--paper` | `#f3ede2` | Warm paper (light rooms) |
| `--paper-2` | `#e9e0d0` | Paper shade |
| `--foam` | `#f7f2e8` | Text on dark |
| `--ink-text` | `#1a1c20` | Text on paper |
| `--muted-dark` | `#a7a093` | Secondary text on dark (7:1 on ink) |
| `--muted-light` | `#5e5a52` | Secondary text on paper (6:1 on paper) |
| `--brand-cyan` | `#2fe0f0` | From the ZKR mark. Small highlights, focus, links on dark |
| `--brand-coral` | `#ff6b4a` | Warm accent. Active states, stamps, the "now playing" dot |
| `--line-dark` | `rgba(247,242,232,0.14)` | Hairlines on dark |
| `--line-light` | `rgba(26,28,32,0.16)` | Hairlines on paper |

### Per-page palettes
| Page | Base | Accent A | Accent B | Atmosphere |
| --- | --- | --- | --- | --- |
| Home / Cover | `#0b0f14` sea ink | `#2fe0f0` cyan | `#ffb454` sun amber | Dusk, horizon |
| Anime / Night Screening | `#0d0b14` midnight | `#b58cff` projector violet | `#ffb454` lamp amber | Cinema dark |
| Music / Sunset Radio | `#1a0f12` plum ink | `#ff6b4a` coral | `#ffc48a` peach | Warm dusk |
| Gallery / Contact Sheet | `#f3ede2` paper | `#1a1c20` ink | `#c2452d` print red | Daylight, print |
| Favorites / Keepsake | `#f0e7d8` cream | `#c2452d` stamp red | `#0b0f14` ink | Scrapbook warm |
| About / The Letter | `#ece4d4` paper | `#274c77` sea blue | `#1a1c20` ink | Quiet morning |
| 404 | `#0b0f14` | `#2fe0f0` | — | Calm |

### Typography
Three families only (keeps load light and discipline high):
- **Instrument Serif** — editorial display and long-form voice. Italic for titles and letter text; roman for pull quotes.
- **Inter Tight** — UI and body. 400/500/600. Never below 400 weight under 18 px.
- **JetBrains Mono** — functional data only: index numbers, years, durations, the player. 12 px minimum, tabular numbers.

Per-room type treatment:
- **Home**: small spaced sans labels + oversized serif titles; vertical "VERANO" lettering on the cover edge; roman numerals for the index? No — simple 01–05 only where it is a real sequence (the archive rooms are a sequence of rooms, so keep them).
- **Anime**: all-caps condensed feel via tight tracking and large scale; Inter Tight semibold for titles on the wall? Keep serif for titles but set them in roman (not italic) on the night-screening room to distinguish it. Metadata in mono, 12 px.
- **Music**: lowercase, wide sans titles for tracks (Inter Tight 600, tight tracking) — distinct from anime's serif.
- **Gallery**: caption serif italic below/beside each image, small sans uppercase category labels 12 px.
- **Favorites**: serif italic large entries, stamp-red numerals, artist in mono.
- **About**: one centered serif letter, measure ≤ 65 characters, line-height 1.5; reveal line by line.
- **404**: single serif sentence.

Type scale (tokens): display `clamp(3rem, 9vw, 8.5rem)`, h1 `clamp(2.4rem, 6vw, 5.5rem)`, h2 `clamp(1.8rem, 3.6vw, 3rem)`, h3 `clamp(1.25rem, 2vw, 1.75rem)`, body `1rem/1.6`, small `0.875rem/1.5`, label `0.75rem` mono with `0.14em` tracking.

### Spacing and layout
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160 px (Tailwind 4 unit steps).
- Page shell: max width 1440 px, side padding 20 px mobile / 40 px tablet / 64 px desktop.
- Section rhythm: 96 px mobile, 160 px desktop.
- Grid: 12 columns desktop, 6 tablet, 2 mobile; asymmetric splits (5/7, 4/8) preferred over equal cards.
- Measure: body text ≤ 65ch.
- Borders: 1 px hairlines; radius 0 for images/plates, 2 px for inputs, pill only for tags and the player play button.
- Shadows: only on floating photographic objects (posters, record, mini-player): soft, dark, no colored glow.
- Breakpoints: 480, 640, 768, 1024, 1280, 1536.

### Motion principles
- Easing: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
- Durations: hover/press 120–180 ms, tabs/filters 180–250 ms, reveals 500–700 ms, route transitions 400 ms.
- Animate only `transform`, `opacity`, `clip-path` (and color for state). No layout-property animation except accordion height.
- One page-load sequence per page, staggered 40–60 ms. Scroll reveals: once, 15% threshold, rise 16–24 px + fade.
- Hover effects gated by `@media (hover: hover) and (pointer: fine)`.
- `prefers-reduced-motion`: no transforms, keep short fades.
- Keep the TideLine but simplify: one canvas, slower, thinner, and no animation loop when hidden or reduced-motion. Remove the grain overlay entirely (it was a source of `mix-blend-mode` risk and costs paint).

### Sound
- No ambient background music. The archive already has 21 tracks with a real player; autoplay/ambient sound would compete with it and can annoy.
- Keep sound strictly user-triggered: play buttons and the mini-player. Add an audible state change (icon + label) and respect the browser's autoplay rules.
- Optional follow-up: a subtle "record crackle" toggle in the player, off by default. Not in this pass.

## 5. Page concepts (mockups in words)

### Home — Cover
```
+--------------------------------------------------------------+
| logo ZKR            HOME ANIME MUSIC GALLERY FAVORITES ABOUT  |
|                                                              |
|  A PERSONAL ARCHIVE                                  (photo) |
|  OF SUMMER 2026                     [full-bleed beach still]  |
|                                        soft top/bottom grade  |
|  ZKR                                                         |
|  VERANO  (vertical, right edge)                              |
|                                                              |
+--------------------------------------------------------------+
| marquee: titles · 2026 ·                                   |
+--------------------------------------------------------------+
| 01  THE ARCHIVE        (large serif statement, 3 lines)       |
|     Anime — 11 titles                  →                     |
|     Music — 21 tracks                  →                     |
|     Gallery — 34 images                →                     |
|     Favorites                          →                     |
+--------------------------------------------------------------+
| SPOTLIGHT (anime)  |  big poster bleeding left, title over    |
|                    |  the seam, small list of other titles    |
+--------------------------------------------------------------+
| SUNSET RADIO  | perfect circular record, 5 playable tracks,  |
|               | warm plum panel, "Now playing" pill           |
+--------------------------------------------------------------+
| Paper room teaser: Gallery / Favorites / About postcards      |
+--------------------------------------------------------------+
| footer: sign-off, socials, tide line                          |
```
Key moves: sharpened, optimized hero still (not the 9.9 MB GIF); text at the four corners like a film poster; the index is a real sequence of rooms; section backgrounds shift tone (ink → plum → paper) as you scroll.

### Anime — Night Screening
- Dark midnight base, violet/amber light.
- Header: huge roman serif "The stories I entered", real count, genre filter chips (working filter, no fake categories).
- Featured entry as a wide cinematic still (cover) with title overlay and a "Watch entry" link.
- Poster wall: 3/4 ratio cards with soft shadow; on hover the poster lifts 4 px, a violet underline draws, and the genre/year row brightens. Alternate sizes in a 12-col literary grid (not equal cards).
- Each tile links to its detail page.

### Anime detail — Screening notes
- 80svh cover hero, graded, sharpened; title overlapping the bottom edge in large roman serif; entry number in mono; back link.
- Sticky poster rail on desktop (2/3 poster object with shadow) beside a readable 65ch column.
- "On this page" nav as a sticky side index on desktop, horizontal scroll chips on mobile.
- Archive Record, Notes, Gallery, Related in clearly separated bands with generous spacing.
- Gallery fragments become a proper two-column magazine grid with captions and consistent aspect ratios instead of random rotations.

### Music — Sunset Radio
- Plum-ink base with a warm dusk gradient band at the top (not a rainbow).
- Header: lowercase "on repeat", count, "21 tracks".
- Left column (desktop sticky): perfect-circle record with subtle grooves, spins only while playing, center label shows track initial or mark. Now playing title + artist + coral dot.
- Right column: track rows 64 px tall. Hover fills a subtle warm wash and slides the title 4 px. Active row: coral dot, title in coral, waveform bars animate. Time/duration in tabular mono. Play button ≥ 40 px hit area.
- Mobile: record sits above the list, smaller (160 px), still circular.

### Music detail — Single sleeve
- Full-width top band in plum with large lowercase title, artist, genre, track number; big play control with magnetic hover.
- Waveform bars (48 bars) animate while playing.
- Seek bar restyled as a thin track with a coral thumb; timestamps tabular.
- Notes block in a paper-tinted panel to break the dark.

### Gallery — Contact Sheet (light)
- Paper `#f3ede2` background, ink text, print-red accent.
- Header: "Visual archive" in ink serif, count, category filter as underlined tabs with red active underline.
- Masonry-like contact grid (CSS columns) with white print borders? Keep simple: images in neat, varied aspect ratios, caption below each in 13 px italic serif + mono category. Hover: slight scale and caption darkens.
- Viewer: paper white overlay, image centered, caption + link to source anime, big prev/next zones, close button, Escape/←/→, focus trap and focus restore.

### Favorites — Keepsake (cream)
- Cream background, stamp-red accent.
- Two asymmetric columns: "Anime I return to" (numbered, serif italic, hover shows tilted cover thumbnail) and "Songs I keep playing" (play buttons, artist in mono, active state in coral).
- Small honest note at top: "Not a ranking — just what I keep coming back to."

### About — The Letter (paper)
- Paper background, sea-blue accent.
- Letterhead: ZKR mark (as a circular stamp), "06 — ABOUT", date line.
- Scroll-revealed lines of the existing sentence in large serif, ending on a solid final line.
- Social links as stamped pill links (X, Instagram, GitHub).
- Colophon on a deeper paper band: "Summer, 2026. ZKR VERANO — still adding to it."
- Footer: shared dark or paper footer with socials.

### 404 — Gone with the tide
- Ink background, one cyan tide line, serif sentence, back home link.

## 6. Image transformation plan (Phase 4)

Use `sharp` (devDependency, run by `scripts/optimize-images.mjs`):
- **Enhancement**: auto-orient, gentle `modulate` (brightness ~1.03, saturation ~1.05–1.08), light linear contrast lift, `sharpen({ sigma: 1 })` mild only. No AI upscaling, no heavy denoise. Before/after comparison on representative images.
- **Formats**: WebP q80 primary + original JPEG fallback kept; AVIF optional for hero and covers. Never overwrite originals; write to `public/opt/...`.
- **Sizes**: covers → 1280w hero + 736w; posters → 600w + 400w; gallery → 1400w + 700w. Only downscale, never upscale.
- **Hero**: extract sharp frames / optimize motion. Options: (a) optimized WebP still of the same beach frame with a subtle CSS Ken Burns, (b) short WebM/MP4 loop if ffmpeg is available. Default: (a) — sharp, < 250 KB, no blur, LCP fast. Keep `beach.gif` in place as untouched source.
- **Delivery**: `<picture>` or `<img srcset sizes>` with `width`/`height`, `decoding="async"`, lazy below fold, `fetchpriority="high"` on hero, `alt` text that describes the subject.

## 7. Implementation order

1. Tokens + fonts + base CSS; remove grain; fix reduced motion.
2. Shared: Nav, Footer, TideLine simplification, MiniPlayer restyle, PageTransition, LoadingScreen (smaller preload), Gallery viewer a11y.
3. Home sections.
4. Anime collection + detail.
5. Music collection + detail (fix record bug).
6. Gallery (light), Favorites (cream), About (paper), 404.
7. Image pipeline + assets, wires into pages.
8. Dead code removal, README rewrite, QA (build, lint, typecheck, route sweep, skill-based review).
9. Handoff report.

---

## 8. Implementation status (2026-12-18)

Implemented in the first build pass:

- Tokens: `src/index.css` rewritten to the Tide Atlas palette and type roles
  (`--ink`, `--night`, `--plum`, `--paper`, `--cream`, `--cyan`, `--coral`,
  `--amber`, `--violet`, `--printred`, `--seablue`). Legacy variable names
  are mapped onto the new palette. Grain overlay removed.
- Home: Cover (real still, no GIF), ticker, Intro, Archive Index (rooms with
  accent wash + preview), Night Screening spotlight (new featured title:
  Frieren), Sunset Radio spotlight (record), "The daylight rooms" paper band.
- Anime: Night Screening collection with featured still and a working
  primary-genre filter; detail page with wide cover, sticky poster/facts
  rail, on-this-page index, magazine fragment grid, related posters and
  prev/next cards.
- Music: Sunset Radio collection (perfect-circle record, 64 px rows, coral
  active row with equalizer bars); detail as single sleeve with 44-bar
  waveform, real seek bar and a paper back-panel for notes.
- Gallery: Contact Sheet on paper, masonry with visible captions, accessible
  viewer.
- Favorites: Keepsake on cream with stamp seal and hover cover previews.
- About: The Letter on paper with sea-blue accent, lettering revealed line by
  line, stamped links, deeper-paper colophon.
- 404: "Gone with the tide".
- Shared: Nav adapts to dark/light rooms, MiniPlayer restyled (no nested
  button inside a link), TideLine simplified (thinner, slower, hidden-tab
  pause, static for reduced motion), Footer sign-off, simplified page
  transition with scroll reset.
- Images: `scripts/optimize-images.mjs` + `public/opt` + `optAssets.generated.json`.
- Four new anime added with researched metadata and Archive Record entries.

Deviations from the concept text, and why:

- No AVIF for posters/gallery (only covers and the hero) — keeps the pipeline
  and `srcset` simple; WebP covers all other images.
- Hero still is a gentle Lanczos upscale of the 944 px GIF frame (up to
  1600 px) instead of a blurry full-screen stretch. It is the only upscale.
- Anime detail cover height is 56svh on mobile / 68svh on desktop (not a flat
  80svh) because the wide key visuals are 16:5 and would otherwise crop the
  subject too hard.
- Year/future: keep the calendar accurate. The current date is December 2026;
  the footer still says "End of this summer's archive." (kept as the site's
  sign-off).
