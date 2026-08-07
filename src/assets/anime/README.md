# Anime asset registry

Drop images here to attach them to a specific anime detail page — matched
by slug (see `slug` in `src/data/anime.ts`).

```
src/assets/anime/
└── <slug>/
    ├── poster.jpg      → tall cover, used in the collection index once added
    ├── cover.jpg        → wide/cinematic image, used as the detail page hero
    └── gallery/
        ├── 01.jpg
        └── 02.jpg
```

Example: `src/assets/anime/monster/cover.jpg` powers the hero image on
`/anime/monster` automatically. No component edits needed — `getAnimeCover`,
`getAnimePoster`, and `getAnimeGallery` in `src/lib/content.ts` do the
lookup by slug at build time. Missing assets simply mean that section of
the detail page doesn't render — never a placeholder image.
