/*
 * ZKR VERANO — Hero
 * Cinematic editorial hero: the footage is the full-bleed background of
 * the entire section (parallax + a very slow Ken Burns drift, a light
 * grade, grain, a soft top/bottom overlay and edge vignette for
 * legibility) — never a centered card. Identity (top-left → bottom-left)
 * and the archive nav (right, vertical-centered) float above it with the
 * same text, type, and spacing as before.
 */
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { useReducedMotion } from "../hooks/useReducedMotion";

const HERO_GIF_SRC = "/hero/beach.gif";

const SECTIONS = [
  { to: "/anime", label: "Anime", num: "02" },
  { to: "/music", label: "Music", num: "03" },
  { to: "/gallery", label: "Gallery", num: "04" },
  { to: "/favorites", label: "Favorites", num: "05" },
  { to: "/about", label: "About", num: "06" },
];

export default function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Slow parallax drift — the background moves a little slower/further
  // than the scroll itself, content stays put.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0a0a0a]"
    >
      {/* ============================================================
          BACKGROUND — full-bleed footage, never a framed/centered card
          ============================================================ */}
      <motion.div
        style={reduced ? undefined : { y: bgY }}
        className="absolute inset-0"
      >
        {/* Ken Burns wrapper — separate element from the parallax layer
            above so the two transforms don't fight each other. Extremely
            slow and subtle; prefers-reduced-motion disables it globally. */}
        <div className="absolute inset-[-4%] animate-hero-kenburns">
          <img
            src={HERO_GIF_SRC}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-[center_38%] [filter:contrast(1.05)_saturate(0.92)_brightness(0.96)_sepia(0.04)]"
          />
        </div>

        {/* Very subtle film grain */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.045] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")",
          }}
        />
      </motion.div>

      {/* Dark gradient overlay — keeps the floating text readable at the
          top and bottom edges without flattening the middle of the frame */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.12) 26%, rgba(0,0,0,0.16) 68%, rgba(0,0,0,0.48) 100%)",
        }}
      />

      {/* Soft edge vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ boxShadow: "inset 0 0 18vw 3vw rgba(0,0,0,0.45)" }}
      />

      {/* ============================================================
          CONTENT — floats above the background
          ============================================================ */}
      {/* Desktop: identity top-left → bottom-left, nav vertical-centered right */}
      <div className="hidden md:block relative h-full min-h-[100svh]">
        <div className="absolute top-16 left-0 lg:pl-14 xl:pl-20">
          <span className="editorial-label text-[var(--color-warm-white)]/70 block mb-2">
            2026
          </span>
          <div className="border-l border-[var(--color-warm-white)]/20 pl-4 mt-6">
            <p className="editorial-label text-[var(--color-warm-white)]/80 leading-relaxed max-w-[120px]">
              A PERSONAL
              <br />
              ARCHIVE OF
              <br />
              SUMMER
            </p>
          </div>
        </div>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 30 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="absolute bottom-16 left-0 lg:pl-14 xl:pl-20"
        >
          <h1 className="editorial-display text-[10vw] xl:text-[7.5vw] leading-[0.85] text-[var(--color-warm-white)] select-none">
            ZKR
          </h1>
          <p className="editorial-label text-[var(--color-warm-white)]/80 mt-4">VERANO</p>
        </motion.div>

        <nav
          aria-label="Archive sections"
          className="absolute top-1/2 right-0 -translate-y-1/2 lg:pr-14 xl:pr-20"
        >
          <ul className="space-y-8">
            {SECTIONS.map((item, i) => (
              <motion.li
                key={item.to}
                initial={reduced ? undefined : { opacity: 0, x: 20 }}
                animate={reduced ? undefined : { opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.6 + i * 0.1 }}
              >
                <Link
                  to={item.to}
                  className="group/link hairline-draw flex items-baseline gap-4 w-fit pb-1 text-[var(--color-warm-white)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1"
                >
                  <span className="editorial-label text-[var(--color-warm-white)]/50">
                    {item.num}
                  </span>
                  <span className="editorial-display text-[1.4rem] xl:text-[1.7rem] text-[var(--color-warm-white)]/70 opacity-90 group-hover/link:opacity-100 transition-all duration-500">
                    {item.label}
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Mobile: same stacked content flow as before, just no more framed
          image block in the middle — the footage is now the section's
          own background, showing through behind everything. */}
      <div className="md:hidden relative min-h-[100svh] flex flex-col px-6 py-24">
        <div className="mb-8">
          <span className="editorial-label text-[var(--color-warm-white)]/70 block mb-2">
            2026
          </span>
          <div className="border-l border-[var(--color-warm-white)]/20 pl-4">
            <p className="editorial-label text-[var(--color-warm-white)]/80 leading-relaxed text-xs">
              A PERSONAL
              <br />
              ARCHIVE OF
              <br />
              SUMMER
            </p>
          </div>
        </div>

        <nav aria-label="Archive sections" className="my-auto">
          <ul className="space-y-5">
            {SECTIONS.map((item, i) => (
              <motion.li
                key={item.to}
                initial={reduced ? undefined : { opacity: 0, x: 16 }}
                animate={reduced ? undefined : { opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 + i * 0.08 }}
              >
                <Link to={item.to} className="group flex items-center gap-3">
                  <span className="editorial-label text-[var(--color-warm-white)]/50 text-xs">
                    {item.num}
                  </span>
                  <span className="editorial-display text-lg text-[var(--color-warm-white)]/80 transition-all duration-500">
                    {item.label}
                  </span>
                  <span className="w-0 group-hover:w-6 h-px bg-[var(--color-warm-white)] transition-all duration-500" />
                </Link>
              </motion.li>
            ))}
          </ul>
        </nav>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 30 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="mt-auto pb-8"
        >
          <h1 className="editorial-display text-[22vw] leading-[0.85] text-[var(--color-warm-white)] select-none">
            ZKR
          </h1>
          <p className="editorial-label text-[var(--color-warm-white)]/80 mt-2">VERANO</p>
        </motion.div>
      </div>
    </section>
  );
}
