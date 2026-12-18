# QA Failure Analysis - ZKR VERANO Polishing Pass

## Overview
Previous polishing pass replaced low-res artwork with TMDB-sourced high-resolution assets (2000x3000px). This introduced 16 failures across 3 browsers (12 overflow + 4 touch target). Target: 140/140 passing.

## Failure Breakdown

### Overflow Issues (12 failures)

| Browser | Route | Overflow | Cause |
|---------|-------|----------|-------|
| Chromium | `/` | 1446 > 1440 (6px) | Hero Ken Burns translation + marquee |
| Chromium | `/anime/jujutsu-kaisen` | 1448 > 1440 (8px) | Cover asset width contributing |
| Chromium | `/anime/monster` | 2208 > 1440 (768px) | Cover `width: 2200` + `sizes="100vw"` |
| Chromium | `/anime/one-piece` | 1448 > 1440 (8px) | Cover asset width |
| Chromium | `/anime/erased` | 2208 > 1440 (768px) | Cover `width: 2200` + `sizes="100vw"` |
| Firefox | `/` | 1446 > 1440 (6px) | Same as Chromium |
| Firefox | `/anime/erased` | 2208 > 1440 (768px) | Same as Chromium |
| WebKit | `/` | 1446 > 1440 (6px) | Same as Chromium |
| WebKit | `/anime/erased` | 2208 > 1440 (768px) | Same as Chromium |
| WebKit | `/ [mobile]` | 1608 > 390 (1218px) | Mobile overflow from multiple sources |
| WebKit | `/anime [mobile]` | 948 > 390 (558px) | Mobile overflow |
| WebKit | `/gallery [mobile]` | 1424 > 390 (1034px) | Mobile overflow |
| WebKit | `/anime/frieren [mobile]` | 908 > 390 (518px) | Mobile overflow |

### Touch Target Issues (4 failures)

| Browser | Route | Failed Elements | Dimensions |
|---------|-------|-----------------|------------|
| Chromium | `/` | Multiple: "02Anime" 60x17, "03Music" 56x17, etc. | Height 17px |
| Chromium | `/anime` | "All" 31x21, "Dark Fantasy" 95x21, etc. | Height 21px |
| Chromium | `/music` | "Play Barbade" 28x21, "barbade" 51x17 | Height 17-21px |
| Chromium | `/gallery` | "All" 31x21, "Anime" 54x21, etc. | Height 21px |
| Firefox | Same patterns | Same dimensions | |
| WebKit | Same patterns | Same dimensions | |

### Root Causes Identified

1. **AnimeDetail hero `sizes="100vw"`** (AnimeDetail.tsx line): Combined with cover assets having `width: 2200px` (erased, monster), the browser lays out the image at its intrinsic width, causing 768px+ overflow on 1440px viewport.

2. **Home page hero Ken Burns animation** translates `translate(-0.8%, -0.6%)` which on 1440px is ~11.5px horizontal movement. Combined with the marquee and other elements, produces 6px overflow.

3. **Marquee `.marquee-track`** uses `width: max-content` on desktop. When total content width exceeds 1440px, overflow occurs.

4. **Touch targets too small**: Many buttons and links have height of 17-21px, well below the 40px accessibility minimum. This includes:
   - Navigation genre filter buttons (height: 17-22px)
   - Audio play buttons (height: 21px)
   - Link text in footers/aside (height: 17px)

5. **Cover asset `devWidth` values** (3840, 2560) indicate original TMDB resolution, but displayed `width` values (2200, 900, 1200) still cause overflow when `sizes="100vw"` is used.

## Assets with Large devWidth

| Anime | cover width | devWidth |
|-------|------------|----------|
| erased | 2200 | 3840 |
| monster | 2200 | 2560 |
| one-piece | 900 | 1200 |
| jujutsu-kaisen | 900 | 1179 |
| death-note | 900 | 1500 |