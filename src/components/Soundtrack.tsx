type Artist = { name: string; genre: string };

const ARTISTS: Artist[] = [
  { name: "KAROL G", genre: "LATIN" },
  { name: "Bad Bunny", genre: "LATIN" },
  { name: "PNL", genre: "FRENCH RAP" },
  { name: "Morphine", genre: "ALTERNATIVE" },
  { name: "Mobydick", genre: "MOROCCAN RAP" },
];

function spotifySearchUrl(name: string) {
  return `https://open.spotify.com/search/${encodeURIComponent(name)}`;
}

export default function Soundtrack() {
  return (
    <section
      id="sound"
      aria-label="Summer soundtrack"
      className="relative px-6 md:px-10 py-28 bg-[var(--tide)]/10"
    >
      <div className="mb-14 md:mb-20">
        <span className="font-mono text-xs tracking-[0.2em] text-[var(--foam-dim)]">
          SOUND
        </span>
        <h2 className="font-display italic text-[13vw] md:text-[6vw] leading-[0.9] text-[var(--foam)] mt-2">
          ON REPEAT
        </h2>
      </div>

      <ul role="list" className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
        {ARTISTS.map((artist, i) => (
          <li
            key={artist.name}
            className="border-t border-[var(--foam)]/15 py-6 md:py-8 flex items-baseline justify-between gap-4"
          >
            <a
              href={spotifySearchUrl(artist.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline gap-4 min-w-0"
              aria-label={`Search ${artist.name} on Spotify — opens in a new tab`}
            >
              <span className="font-mono text-xs text-[var(--foam-dim)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-[7vw] md:text-[2.6vw] leading-none text-[var(--foam)] group-hover:text-[var(--coral)] transition-colors duration-300 truncate">
                {artist.name}
              </span>
            </a>
            <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] shrink-0">
              {artist.genre}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
