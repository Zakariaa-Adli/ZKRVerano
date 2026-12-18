import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function Intro() {
  const reduced = useReducedMotion();

  return (
    <section aria-label="About this archive" className="relative bg-ink text-foam">
      <div className="shell py-24 md:py-36 grid md:grid-cols-12 gap-8 md:gap-6">
        <div className="md:col-span-3">
          <span className="label text-cyan block mb-2">The archive</span>
          <span className="label text-muted-dark">Kept by Zakaria</span>
        </div>

        <motion.p
          initial={reduced ? undefined : { clipPath: "inset(0 0 100% 0)" }}
          whileInView={reduced ? undefined : { clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-9 display italic text-[9vw] md:text-[3.9vw] leading-[1.08] max-w-4xl"
        >
          A collection of things I watched, listened to, and remembered — kept in one place so
          the summers don&rsquo;t blur together.
        </motion.p>
      </div>
    </section>
  );
}
