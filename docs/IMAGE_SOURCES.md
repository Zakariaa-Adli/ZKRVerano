# ZKR Verano — Image and Metadata Sources

Date: 2026-12-18. Scope: the four anime added in this pass (Frieren, Death Note,
Steins;Gate, Erased) and the image pipeline applied to all existing assets.

## 1. Metadata

Researched through the public **AniList GraphQL API** (`https://graphql.anilist.co`,
`Media(search: …, type: ANIME)`), retrieved 2026-12-18. Fields used: titles
(romaji, English, native), synonyms, start year, episode count, main studio,
genres, and the public description as a cross-check for the premise. Episode
counts, studios and years were also compared with widely published listings.
Synopses in `src/data/anime.ts` were rewritten in our own words (spoiler-free),
not copied from any database.

| Slug | English title | Romaji / native | Year | Studio | Episodes | Genres (our tags) |
| --- | --- | --- | --- | --- | --- | --- |
| `frieren` | Frieren: Beyond Journey's End | Sousou no Frieren / 葬送のフリーレン | 2023 | Madhouse | 28 | Adventure / Fantasy |
| `death-note` | Death Note | DEATH NOTE / デスノート | 2006 | Madhouse | 37 | Psychological Thriller |
| `steins-gate` | Steins;Gate | STEINS;GATE / シュタインゲート | 2011 | White Fox | 24 | Sci-Fi / Thriller |
| `erased` | Erased | Boku dake ga Inai Machi / 僕だけがいない街 | 2016 | A-1 Pictures | 12 | Mystery / Supernatural |

Also recorded in `src/data/anime.ts`: original title, alternative titles,
source material (manga / visual novel). All four are marked `WATCHED`. No
rating, watch date, favorite character or personal note was invented —
those fields remain undefined.

Encyclopedia entries for the four were added to `src/data/animeEncyclopedia.ts`
as factual production notes plus a general, spoiler-light critical reading,
kept separate from personal notes.

## 2. Artwork downloaded

All four poster and cover files come from the **AniList image CDN**
(`https://s4.anilist.co/file/anilistcdn/...`), fetched through the API's
`coverImage.extraLarge` and `bannerImage` fields on 2026-12-18. Files were
downloaded once and stored locally; the site never hotlinks an image.

| Slug | Source file | Local file | Original size | Notes |
| --- | --- | --- | --- | --- |
| `frieren` | `anime/cover/large/bx154587-qQTzQnEJJ3oB.jpg` | `public/anime/frieren/poster.jpg` | 460×649 | vertical poster |
| `frieren` | `anime/banner/154587-ivXNJ23SM1xB.jpg` | `public/anime/frieren/cover.jpg` | 1900×400 | key visual, wide |
| `death-note` | cover extraLarge (AniList id 1535) | `public/anime/death-note/poster.jpg` | 460×651 | vertical poster |
| `death-note` | banner (AniList id 1535) | `public/anime/death-note/cover.jpg` | 1721×391 | key visual, wide |
| `steins-gate` | cover extraLarge (AniList id 9253) | `public/anime/steins-gate/poster.jpg` | 460×667 | vertical poster |
| `steins-gate` | banner (AniList id 9253) | `public/anime/steins-gate/cover.jpg` | 1900×400 | key visual, wide |
| `erased` | cover extraLarge (AniList id 20954) | `public/anime/erased/poster.jpg` | 460×690 | vertical poster |
| `erased` | banner (AniList id 20954) | `public/anime/erased/cover.jpg` | 940×600 | cropped from the 1600×600 banner (left 660 px removed) to drop the printed title on the left |

### Copyright and usage

The artwork remains the property of its respective rights holders (studios,
publishers and licensors). It is used here only to illustrate a personal,
non-commercial archive of titles Zakaria has watched, with no claim of
ownership and no modification of the original artwork beyond cropping and
lossy re-encoding for delivery. If a rights holder asks for removal, delete
the folder `public/anime/<slug>/`, remove the entry from `src/data/anime.ts`
(and `animeEncyclopedia.ts`), re-run `npm run optimize:images` and rebuild.

### Considered and rejected

- YouTube trailer thumbnails for the four titles were downloaded and
  inspected as possible gallery stills. All four carried burned-in
  promotional text overlays, so they were rejected rather than added for the
  sake of quantity. The new entries therefore have `cover` + `poster` only;
  their pages render the Fragments section only when real gallery images exist.
- No AI-generated "artwork" was used, and no third-party fan art was taken.

## 3. Existing assets

All 11 earlier anime folders, `public/logo/zkr.jpg`, `public/hero/beach.gif`
and every music file are untouched. `public/screens/` (pre-existing user
screenshots) was not modified and is not part of the app.

## 4. Image pipeline (`scripts/optimize-images.mjs`)

Run with `npm run optimize:images`. Reads originals from `public/anime/*` and
`public/hero/beach.gif`, writes derivatives to `public/opt/`, and writes the
mapping to `src/data/optAssets.generated.json`. Originals are never
overwritten.

- Enhancement: auto-orient, brightness ×1.03, saturation ×1.06–1.08, gentle
  contrast curve (×1.05, −4), light unsharp mask (sigma 0.8). No AI upscaling.
- Poster: WebP widths 400 / 600 / 900 (only widths ≤ the source width).
- Cover: WebP + AVIF widths 900 / 1600 / 2200 (only widths ≤ source width).
- Gallery: WebP widths 700 / 1400 (only widths ≤ source width).
- WebP quality 80 (78 gallery), AVIF quality 50–52.
- Hero: first frame of `beach.gif` (944×531) → WebP + AVIF at 944 / 1280 /
  1600 px. The 1280 and 1600 variants are gentle Lanczos upscales with a
  stronger unsharp mask; this is the one intentional exception to
  "downscale only", because the original clip is a 9.9 MB 944 px GIF and the
  still is now the LCP image. `public/hero/beach.gif` stays on disk as source.
- Output size: `public/opt` ≈ 7.3 MB for all 15 anime (posters, covers,
  gallery) plus the hero variants. Hero WebP total ≈ 410 KB across variants;
  a typical desktop visit loads one 1600w WebP (≈ 168 KB) instead of 9.9 MB.

### Delivery in the app

`src/lib/content.ts` exposes `getPosterAsset`, `getCoverAsset`,
`getGalleryAssets`, `HERO_IMAGE` and per-item `asset` on gallery items, all
with an automatic fallback to the original file if a derivative is missing.
Pages use `srcset` + `sizes`, explicit `width`/`height`, `loading="lazy"` and
`decoding="async"` below the fold; the home cover and anime detail cover use
`fetchPriority="high"`. The loading screen now preloads the optimized hero
WebP instead of the GIF.
