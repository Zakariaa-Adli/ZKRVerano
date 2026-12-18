/*
 * ZKR VERANO — Cover (Home hero)
 * One full-bleed photographic cover: the beach still, graded to dusk and
 * sharpened in the image pipeline (the 9.9 MB GIF is no longer loaded).
 * Type sits at the corners like a film poster, with the five rooms listed
 * bottom-right. No blend modes, no grain overlay.
 */
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { HERO_IMAGE } from "../lib/content";

const ROOMS = [
  { to: "/anime", label: "Anime", num: "02" },
  { to: "/music", label: "Music", num: "03" },
  { to: "/gallery", label: "Gallery", num: "04" },
  { to: "/favorites", label: "Favorites", num: "05" },
  { to: "/about", label: "About", num: "06" },
];

export default function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink text-foam"
    >
      {/* Background still — parallax layer + slow Ken Burns layer */}
      <motion.div style={reduced ? undefined : { y: bgY }} className="absolute inset-0">
        <div className="absolute inset-[-5%] animate-hero-kenburns">
          <picture>
            {HERO_IMAGE.avifSrcSet && (
              <source type="image/avif" srcSet={HERO_IMAGE.avifSrcSet} sizes="100vw" />
            )}
            <img
              src={HERO_IMAGE.src}
              srcSet={HERO_IMAGE.srcSet}
              sizes="100vw"
              width={HERO_IMAGE.width}
              height={HERO_IMAGE.height}
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-[center_42%] [filter:contrast(1.06)_saturate(0.82)_brightness(0.78)_hue-rotate(-8deg)]"
            />
          </picture>
        </div>

        {/* Dusk grade: ink top and bottom, a quiet sun-warm glow low right. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(60% 50% at 78% 78%, rgba(255,180,84,0.20) 0%, rgba(255,180,84,0) 70%), linear-gradient(180deg, rgba(11,15,20,0.72) 0%, rgba(11,15,20,0.16) 32%, rgba(11,15,20,0.28) 58%, rgba(11,15,20,0.94) 100%)",
          }}
        />
      </motion.div>

      <div className="relative z-10 shell min-h-[100svh] flex flex-col justify-between pt-28 pb-12 md:pb-16">
        {/* Top corner: who and when */}
        <div className="flex items-start justify-between gap-6">
          <motion.p
            initial={reduced ? undefined : { opacity: 0, y: -8 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="label text-foam/85 leading-relaxed"
          >
            A personal archive
            <br />
            of summer
          </motion.p>
          <span className="label text-foam/70">2026</span>
        </div>

        <div className="grid md:grid-cols-12 gap-10 md:gap-6 items-end">
          {/* Bottom-left: the wordmark */}
          <div className="md:col-span-8">
            <motion.h1
              initial={reduced ? undefined : { opacity: 0, y: 28 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="select-none"
            >
              <span className="block display italic text-[27vw] md:text-[13vw] leading-[0.78] -ml-[0.03em]">
                ZKR
              </span>
              <span className="flex items-center gap-4 md:gap-6 mt-5 md:mt-7">
                <span className="label text-foam tracking-[0.5em]">VERANO</span>
                <span className="h-px flex-1 max-w-[220px] bg-cyan/70" aria-hidden="true" />
              </span>
            </motion.h1>
            <p className="display italic text-lg md:text-2xl text-foam/85 mt-5 max-w-md">
              The things I watched, listened to, and wanted to keep.
            </p>
          </div>

          {/* Bottom-right: the rooms */}
          <motion.nav
            aria-label="Rooms in the archive"
            initial={reduced ? undefined : { opacity: 0, x: 16 }}
            animate={reduced ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="md:col-span-4 md:justify-self-end w-full md:max-w-[260px]"
          >
            <p className="label text-foam/65 mb-3">The rooms</p>
            <ul>
              {ROOMS.map((room) => (
                <li key={room.to}>
                  <Link
                    to={room.to}
                    className="group flex items-baseline gap-4 py-1.5 md:py-2 border-b border-white/10 last:border-b-0"
                  >
                    <span className="label text-foam/55 w-6 shrink-0 tabular group-hover:text-cyan transition-colors">
                      {room.num}
                    </span>
                    <span className="display text-[1.65rem] md:text-[1.8rem] leading-tight flex-1 transition-all duration-300 ease-[var(--ease-out)] group-hover:text-cyan group-hover:translate-x-1">
                      {room.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        </div>
      </div>
    </section>
  );
}
