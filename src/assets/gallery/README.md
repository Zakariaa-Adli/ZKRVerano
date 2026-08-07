# Gallery content registry

Drop an image into the matching category folder and it appears on
`/gallery` (and the Home preview) automatically — no code or data file to
edit.

```
src/assets/gallery/
├── summer/        → category "Summer"
├── music/         → category "Music"
├── screenshots/   → category "Screenshots"
└── wallpapers/    → category "Wallpapers"
```

**"Anime" is not a folder here.** That category is built automatically from
the real per-anime galleries at `public/anime/<folder>/gallery/*` (see
`public/anime/README.md`) — so an anime screenshot only exists in one
place on disk, not duplicated into a second gallery folder. See
`src/lib/content.ts` for how the two sources get merged.

Supported formats: `.png .jpg .jpeg .webp .gif`

Discovery is build-time (`import.meta.glob` in `src/lib/content.ts`), which
is the correct mechanism for a static Vite/React site — there's no server
to scan the filesystem at runtime. A category with zero files simply
doesn't render a filter button or section — never a fake/placeholder tile.
