# Filling in the personal content

Nothing in this file is written by Claude on your behalf — every field
below is optional and empty right now. The pages are designed to look
complete either way; adding real content is what turns a title from a
record into a knowledge base entry.

## Anime notes — the categorized system

Open `src/data/anime.ts`. Each `AnimeEntry` has an optional `notes` array
of `{ category, content }` objects. Any subset of these 12 categories, in
any order:

```
Themes · Symbolism · Philosophy · Character Psychology · Moral Conflicts
Life Lessons · Hidden Meanings · Memorable Scenes · World-Building
Fun Facts · References · Personal Reflections
```

Example:

```ts
{
  slug: "monster",
  title: "Monster",
  status: "WATCHED",
  year: 2004,
  genre: "Psychological Thriller",

  notes: [
    {
      category: "Personal Reflections",
      content: "The pacing is what got me — it trusts you to sit with " +
               "dread for entire episodes before anything happens.",
    },
    {
      category: "Character Psychology",
      content: "Dr. Tenma's guilt isn't really about the choice he made " +
               "— it's about what he becomes trying to undo it.",
    },
    {
      category: "Fun Facts",
      content: "Only 74 episodes ever adapted from the manga, unusually " +
               "faithful to the source pacing for its era.",
    },
  ],

  charactersOfNote: [
    { name: "Dr. Tenma", note: "The whole show is really about what he " +
      "does with the guilt." },
  ],

  rating: { value: 9, outOf: 10 }, // any scale — just set outOf to match
}
```

You don't need all 12 categories, or even most of them — `NotesSystem.tsx`
shows the full 12-category structure regardless (so the page never looks
incomplete), and any category without content is labeled "NOT YET
WRITTEN" rather than hidden. Add one category to one anime and rebuild —
it shows up immediately, expandable, with its icon.

## Music notes

Same philosophy, simpler shape — `src/data/music.ts`, each `Track` has an
optional `notes` field:

```ts
{
  slug: "provenza",
  file: "PROVENZA.mp3",
  title: "PROVENZA",
  artist: "—",
  notes: "This one's a summer-night-driving track for me — the bassline " +
         "kicks in right when you need it to.",
}
```

Undefined by default. `MusicDetail.tsx` shows a "No notes yet — coming
soon" moment until you add one.
