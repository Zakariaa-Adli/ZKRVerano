import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * A deliberate breath in the scroll rhythm — no list, no CTA, no accent
 * color. Between the density of Anime/Music and the density of Gallery,
 * the site needs one quiet moment or every section reads at the same
 * volume.
 */
export default function QuietPause() {
  const reduced = useReducedMotion();
  return (
    <section
      aria-hidden="true"
      className="relative py-40 md:py-56 flex items-center justify-center bg-[var(--ink-deep)]"
    >
      <motion.p
        initial={reduced ? undefined : { opacity: 0, y: 12 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="font-display italic text-[7vw] md:text-[2.2vw] text-[var(--foam-dim)] text-center max-w-xl px-6"
      >
        Some summers you just want to keep.
      </motion.p>
    </section>
  );
}
