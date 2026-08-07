import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function Intro() {
  const reduced = useReducedMotion();

  return (
    <section
      aria-label="Introduction"
      className="relative min-h-[60svh] flex items-center px-6 md:px-12 py-28 bg-[var(--ink)]"
    >
      <div className="w-full flex justify-between items-start gap-8 border-t border-[var(--foam)]/10 pt-10">
        <motion.p
          initial={reduced ? undefined : { clipPath: "inset(0 0 100% 0)" }}
          whileInView={reduced ? undefined : { clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display italic text-[8vw] md:text-[3.2vw] leading-[1.15] max-w-4xl text-[var(--foam)]"
        >
          A collection of things I watched,
          <br />
          listened to,
          <br />
          and remembered.
        </motion.p>
        <span className="hidden lg:block font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)]">
          01 / 06
        </span>
      </div>
    </section>
  );
}
