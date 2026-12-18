import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Every other site puts its name in 15vw type before you've read a word.
 * This one holds it back until the end — you get the name once you've
 * already spent time here, the way you'd learn who kept a diary only
 * after finishing it.
 */
export default function Colophon() {
  const reduced = useReducedMotion();

  return (
    <section className="relative min-h-[70svh] flex items-center justify-center px-6 py-32 text-center">
      <motion.div
        initial={reduced ? undefined : { opacity: 0, y: 12 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-display italic text-3xl md:text-5xl text-[var(--foam)] leading-tight">
          Summer, 2026.
        </p>
        <p className="font-mono text-[11px] tracking-[0.3em] text-[var(--foam-faint)] mt-6">
          ZKR VERANO — still adding to it
        </p>
      </motion.div>
    </section>
  );
}
