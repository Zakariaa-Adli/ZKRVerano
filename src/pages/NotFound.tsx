import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({
    title: "Not Found — ZKR VERANO",
    description: "This page is not part of the ZKR VERANO archive.",
    noindex: true,
  });
  return (
    <section className="relative min-h-[78svh] bg-ink text-foam flex items-center overflow-hidden">
      <div className="shell py-32">
        <span className="label text-cyan block mb-5">404 — gone with the tide</span>
        <h1 className="display italic text-[12vw] md:text-[6vw] leading-[0.95] max-w-4xl">
          This page isn&rsquo;t part of the archive.
        </h1>
        <p className="text-body-dark text-lg mt-6 max-w-md">
          It may have drifted off, or never existed. The cover is still there.
        </p>
        <Link
          to="/"
          className="inline-block mt-9 label text-foam border-b border-cyan/70 pb-1.5 hover:text-cyan transition-colors"
        >
          ← Back to the cover
        </Link>
      </div>
    </section>
  );
}
