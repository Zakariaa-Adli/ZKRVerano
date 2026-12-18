import { useState } from "react";
import { Link } from "react-router-dom";

const LOGO_SRC = "/logo/zkr.jpg";

export default function AboutPreview() {
  const [logoOk, setLogoOk] = useState(true);

  return (
    <section className="relative px-6 md:px-12 py-24 md:py-32 bg-[var(--ink)]">
      <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12 border-t border-[var(--foam)]/10 pt-10">
        {logoOk && (
          <img
            src={LOGO_SRC}
            alt="ZKR"
            onError={() => setLogoOk(false)}
            className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover grayscale shrink-0"
          />
        )}
        <div className="flex-1">
          <p className="font-display italic text-[6.5vw] md:text-[2.2vw] leading-[1.25] max-w-2xl text-[var(--foam)]">
            ZKR VERANO is a personal archive of the things I watched,
            listened to, and wanted to remember.
          </p>
          <Link
            to="/about"
            className="underline-draw inline-block mt-6 font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--foam)] pb-1"
          >
            MORE ABOUT →
          </Link>
        </div>
      </div>
    </section>
  );
}
