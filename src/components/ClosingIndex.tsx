import { Link } from "react-router-dom";
import { ANIME } from "../data/anime";
import { TRACKS } from "../data/music";
import { GALLERY_ITEMS } from "../lib/content";

const POSTCARDS = [
  {
    n: "04",
    to: "/gallery",
    label: "Contact sheet",
    title: "Visual archive",
    meta: `${GALLERY_ITEMS.length} frames`,
    note: "Anime, wallpapers and summer, printed as one sheet.",
  },
  {
    n: "05",
    to: "/favorites",
    label: "Keepsake",
    title: "My picks",
    meta: "what I return to",
    note: "Not a ranking. The anime and songs I keep coming back to.",
  },
  {
    n: "06",
    to: "/about",
    label: "The letter",
    title: "Who keeps this",
    meta: "about",
    note: "A short note on what ZKR Verano is, and why it exists.",
  },
];

/**
 * Home — daylight rooms teaser. A paper band that shifts the whole page
 * from the dark spine into the light rooms, with three editorial doors
 * and the archive totals set in serif.
 */
export default function ClosingIndex() {
  return (
    <section aria-label="The daylight rooms" className="room-paper relative bg-paper text-inktext">
      <div className="shell py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-inktext/15 pb-8 mb-4">
          <div>
            <span className="label text-printred block mb-2">The daylight rooms</span>
            <h2 className="display italic text-[11vw] md:text-[4.2vw] leading-[0.95]">
              Turn the page
            </h2>
          </div>
          <p className="display text-xl md:text-2xl text-muted-light max-w-sm">
            {ANIME.length} stories, {TRACKS.length} songs, {GALLERY_ITEMS.length} frames — and one letter.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-x-10">
          {POSTCARDS.map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className="group block py-9 border-b border-inktext/15"
            >
              <div className="flex items-baseline justify-between mb-5">
                <span className="label text-printred">{p.n}</span>
                <span className="label text-muted-light">{p.meta}</span>
              </div>
              <span className="label text-muted-light block mb-1">{p.label}</span>
              <span className="block display italic text-4xl md:text-[2.6rem] leading-none transition-colors duration-300 group-hover:text-printred">
                {p.title}
              </span>
              <p className="text-[15px] text-muted-light leading-relaxed mt-4 max-w-xs">{p.note}</p>
              <span className="inline-block mt-5 label text-printred">
                <span className="hairline-draw">Step in</span> →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
