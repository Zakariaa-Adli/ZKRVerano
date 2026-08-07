import { useRef } from "react";
import { useScroll } from "framer-motion";
import { FRAGMENTS } from "../data/memoryFragments";
import MemoryFragmentDesktop from "./MemoryFragmentDesktop";

/**
 * A single sentence about one real summer, told across ~4 screens of
 * scroll instead of a hero + a table of contents. Nothing here fades,
 * slides, or zooms uniformly — every word has its own arrival point on
 * the scrollbar, so reading down the page is what assembles the memory.
 */
export default function MemorySequenceDesktop() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  return (
    <section ref={trackRef} className="relative" style={{ height: "440vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {FRAGMENTS.map((f) => (
          <MemoryFragmentDesktop key={f.id} fragment={f} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
