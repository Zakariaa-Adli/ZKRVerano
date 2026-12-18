import { useState } from "react";

const LOGO_SRC = "/logo/zkr.jpg";

export default function About() {
  const [logoOk, setLogoOk] = useState(true);

  return (
    <section
      id="about"
      aria-label="About"
      className="relative px-6 md:px-10 py-28 md:py-36 bg-[var(--ink)]"
    >
      <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-16">
        {logoOk && (
          <img
            src={LOGO_SRC}
            alt="ZKR"
            onError={() => setLogoOk(false)}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover ring-1 ring-[var(--foam)]/15 shrink-0"
          />
        )}
        <div>
          <span className="font-mono text-[11px] tracking-[0.25em] text-[var(--foam-dim)] block mb-6">
            ABOUT
          </span>
          <p className="font-display italic text-[8vw] md:text-[3vw] leading-[1.15] max-w-2xl text-[var(--foam)]">
            ZKR VERANO is a personal archive of the things I watched,
            listened to, and wanted to remember.
          </p>
        </div>
      </div>
    </section>
  );
}
