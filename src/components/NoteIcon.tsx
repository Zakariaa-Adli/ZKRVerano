import type { NoteCategory } from "../data/anime";

// Minimal 18x18 stroke icons, one per note category — kept geometric and
// restrained to match the site's hairline/mono visual language rather
// than illustrative or colorful icon-pack style.
const PATHS: Record<NoteCategory, React.ReactNode> = {
  Themes: (
    <>
      <path d="M9 2.5 2 6.5l7 4 7-4-7-4Z" />
      <path d="M2 10.5l7 4 7-4" />
    </>
  ),
  Symbolism: (
    <>
      <path d="M1.5 9S4.5 3.5 9 3.5 16.5 9 16.5 9 13.5 14.5 9 14.5 1.5 9 1.5 9Z" />
      <circle cx="9" cy="9" r="2" />
    </>
  ),
  Philosophy: (
    <>
      <circle cx="9" cy="9" r="6.5" />
      <path d="M9 5.5v3.8l2.6 1.6" />
    </>
  ),
  "Character Psychology": (
    <>
      <circle cx="9" cy="6" r="3" />
      <path d="M3 15.5c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
    </>
  ),
  "Moral Conflicts": (
    <>
      <path d="M9 2v13" />
      <path d="M3 6h4M11 6h4" />
      <path d="M3 6l-2 4h4l-2-4ZM15 6l-2 4h4l-2-4Z" />
      <path d="M5 15h8" />
    </>
  ),
  "Life Lessons": <path d="M9 2l2 4.6 5 .7-3.6 3.5.9 5-4.3-2.3L4.7 16l.9-5L2 7.3l5-.7L9 2Z" />,
  "Hidden Meanings": (
    <>
      <circle cx="6" cy="12" r="3" />
      <path d="M8.2 9.8 15 3M12 6l1.5 1.5M14.3 3.7 15.8 5.2" />
    </>
  ),
  "Memorable Scenes": (
    <>
      <rect x="2" y="3.5" width="14" height="11" rx="1" />
      <path d="M2 6.5h14M2 11h14M5.5 3.5v11M12.5 3.5v11" />
    </>
  ),
  "World-Building": (
    <>
      <circle cx="9" cy="9" r="6.5" />
      <path d="M2.5 9h13M9 2.5c2.2 1.7 2.2 11.3 0 13M9 2.5c-2.2 1.7-2.2 11.3 0 13" />
    </>
  ),
  "Fun Facts": (
    <>
      <path d="M9 2.5a4.5 4.5 0 0 1 2.6 8.2c-.5.4-.9 1-.9 1.7v.6H7.3v-.6c0-.7-.4-1.3-.9-1.7A4.5 4.5 0 0 1 9 2.5Z" />
      <path d="M7.3 15.5h3.4" />
    </>
  ),
  References: (
    <>
      <path d="M7.5 10.5a3 3 0 0 0 4.2.3l2-2a3 3 0 0 0-4.2-4.3l-1 1" />
      <path d="M10.5 7.5a3 3 0 0 0-4.2-.3l-2 2a3 3 0 0 0 4.2 4.3l1-1" />
    </>
  ),
  "Personal Reflections": (
    <>
      <path d="M3 15 3.5 12l8-8 3 3-8 8L3 15Z" />
      <path d="M10 5.5l3 3" />
    </>
  ),
};

export default function NoteIcon({ category, className = "" }: { category: NoteCategory; className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[category]}
    </svg>
  );
}
