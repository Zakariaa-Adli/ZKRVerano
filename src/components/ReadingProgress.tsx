import { motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

/** A thin progress bar fixed under the nav, filling as the page is read. */
export default function ReadingProgress({ color = "var(--violet)" }: { color?: string }) {
  const { scrollYProgress } = useScroll();
  const smoothed = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const reduced = useReducedMotion();

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] bg-transparent" aria-hidden="true">
      <motion.div
        className="h-full origin-left"
        style={{ scaleX: reduced ? scrollYProgress : smoothed, background: color }}
      />
    </div>
  );
}
