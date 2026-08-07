import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Not Found — ZKR VERANO");
  return (
    <section className="relative px-6 md:px-12 pt-40 pb-32 min-h-[70svh] bg-[var(--ink)] flex flex-col justify-center">
      <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--foam-dim)]">404</span>
      <h1 className="font-display italic text-[13vw] md:text-[5vw] leading-[0.9] text-[var(--foam)] mt-3">
        This page isn't part of the archive.
      </h1>
      <Link
        to="/"
        className="inline-block mt-8 underline-draw font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--gold)] pb-1 w-fit"
      >
        ← BACK HOME
      </Link>
    </section>
  );
}
