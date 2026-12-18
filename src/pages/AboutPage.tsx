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
// — given room to breathe line by line as you scroll.
const LINES = [
  "ZKR VERANO is a personal archive",
  "of the things I watched,",
  "listened to,",
  "and wanted to remember.",
];

/**
 * About — The Letter.
 * A quiet paper room with a sea-blue accent: a letterhead with the ZKR
 * stamp, the reflection revealed line by line, stamped social links and
 * a deeper-paper colophon that closes the site's name.
 */
export default function AboutPage() {
  usePageMeta({
    title: "About — ZKR VERANO",
    description:
      "ZKR VERANO is a personal archive of the things Zakaria watched, listened to, and wanted to remember.",
  });
  const [logoOk, setLogoOk] = useState(true);
  const reduced = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });

  return (
    <>
      <section className="room-paper relative bg-paper text-inktext pt-32 md:pt-40 pb-24 md:pb-32">
        <div className="shell">
          {/* Letterhead */}
          <div className="flex items-center gap-5 pb-6 border-b border-inktext/15">
            {logoOk && (
              <img
                src={LOGO_SRC}
                alt="ZKR mark"
                width={56}
                height={56}
                onError={() => setLogoOk(false)}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover ring-2 ring-seablue/50 shrink-0"
              />
            )}
            <div className="flex-1 min-w-0">
              <h1 className="display text-xl md:text-2xl leading-none">ZKR Verano</h1>
              <p className="label text-muted-light mt-1.5">A personal archive of summer</p>
            </div>
            <div className="text-right shrink-0">
              <p className="label text-seablue">06 — The letter</p>
              <p className="label text-muted-light mt-1.5">Summer, 2026</p>
            </div>
          </div>

          {/* The letter, revealed line by line */}
          <div
            ref={scrollRef}
            className="relative"
            style={{ height: reduced ? "auto" : `${LINES.length * 64}vh` }}
          >
            <div className={reduced ? "space-y-2 py-20 md:py-28" : "sticky top-0 h-[100svh] flex flex-col justify-center"}>
              <span className="label text-seablue mb-6 block">To whoever finds this —</span>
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

          {/* Sign-off + links */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pt-10 border-t border-inktext/15">
            <p className="display italic text-3xl md:text-4xl leading-tight max-w-md">
              Still adding to it.
            </p>
            <ul role="list" className="flex flex-wrap gap-3">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${l.label} — opens in a new tab`}
                    className="label inline-flex items-center min-h-11 rounded-full border border-inktext/25 px-5 py-2.5 hover:bg-inktext hover:text-paper hover:border-inktext transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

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

  const opacity = useTransform(progress, [start, mid, end], [0.34, 1, 0.34]);
  const y = useTransform(progress, [start, mid], [18, 0]);

  return (
    <motion.p
      style={reduced ? undefined : { opacity, y }}
      className="display italic text-[9.4vw] md:text-[4.1vw] leading-[1.16] text-inktext"
    >
      {text}
    </motion.p>
  );
}
