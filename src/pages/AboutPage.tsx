import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePageMeta } from "../hooks/usePageMeta";
import { useReducedMotion } from "../hooks/useReducedMotion";
import Colophon from "../components/Colophon";

const LOGO_SRC = "/logo/zkr.jpg";
const LINKS = [
  { label: "X", href: "https://x.com/zkr_ad" },
  { label: "INSTAGRAM", href: "https://www.instagram.com/zkr_ad" },
  { label: "GITHUB", href: "https://github.com/zr7791474-blip" },
];

// The same sentence the page always had — nothing invented, nothing added
// — just given room to breathe instead of being said all at once. A
// reflection is read slowly; this lets each clause land on its own beat
// as you scroll, then settles into a plain, permanent line underneath.
const LINES = [
  "ZKR VERANO is a personal archive",
  "of the things I watched,",
  "listened to,",
  "and wanted to remember.",
];

export default function AboutPage() {
  usePageMeta(
    "About — ZKR VERANO",
    "ZKR VERANO is a personal archive of the things Zakaria watched, listened to, and wanted to remember."
  );
  const [logoOk, setLogoOk] = useState(true);
  const reduced = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });

  return (
    <>
      <section className="relative px-6 md:px-12 pt-40 bg-[var(--ink)]">
        <div className="flex items-center gap-5 mb-24 md:mb-32">
          {logoOk && (
            <img
              src={LOGO_SRC}
              alt="ZKR"
              onError={() => setLogoOk(false)}
              className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover grayscale shrink-0"
            />
          )}
          <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)] pb-1 border-b border-[var(--foam)]/10 flex-1">
            06 — ABOUT
          </span>
        </div>

        {/* a reflection read line by line, not delivered as one paragraph —
            each clause holds its own weight as it scrolls through view */}
        <div ref={scrollRef} className="relative" style={{ height: reduced ? "auto" : `${LINES.length * 70}vh` }}>
          <div className={reduced ? "space-y-2 pb-24" : "sticky top-0 h-[100svh] flex flex-col justify-center"}>
            {LINES.map((line, i) => (
              <RevealLine
                key={line}
                text={line}
                index={i}
                total={LINES.length}
                progress={scrollYProgress}
                reduced={reduced}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 pt-10 pb-32 border-t border-[var(--foam)]/10 max-w-2xl">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-draw font-mono text-[10px] tracking-[0.2em] text-[var(--foam-dim)] hover:text-[var(--foam)] pb-1"
            >
              {l.label}
            </a>
          ))}
        </div>
      </section>

      {/* the site's name held back until now — the way you'd learn who
          kept a diary only after finishing reading it */}
      <Colophon />
    </>
  );
}

function RevealLine({
  text,
  index,
  total,
  progress,
  reduced,
}: {
  text: string;
  index: number;
  total: number;
  progress: import("framer-motion").MotionValue<number>;
  reduced: boolean;
}) {
  const start = index / total;
  const mid = (index + 0.5) / total;
  const end = (index + 1) / total;

  const opacity = useTransform(progress, [start, mid, end], [0.16, 1, 0.16]);
  const x = useTransform(progress, [start, mid], [index % 2 === 0 ? -24 : 24, 0]);

  return (
    <motion.p
      style={reduced ? undefined : { opacity, x }}
      className="font-display italic text-[10vw] md:text-[4.2vw] leading-[1.15] text-[var(--foam)]"
    >
      {text}
    </motion.p>
  );
}
