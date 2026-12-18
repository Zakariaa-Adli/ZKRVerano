import { motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * The last page of the letter: the archive's name held back until the end,
 * set on a deeper paper band.
 */
export default function Colophon() {
  const reduced = useReducedMotion();

  return (
    <section className="room-paper relative bg-paper2 text-inktext">
      <div className="shell py-24 md:py-32 flex flex-col items-center text-center">
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 12 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="display italic text-4xl md:text-6xl leading-tight">Summer, 2026.</p>
          <p className="label text-seablue mt-6">ZKR VERANO — still adding to it</p>
        </motion.div>
      </div>
    </section>
  );
}
