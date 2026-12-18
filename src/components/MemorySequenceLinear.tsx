import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FRAGMENTS, type Tier } from "../data/memoryFragments";
import { usePlayer } from "../contexts/usePlayer";

const TIER_SIZE: Record<Tier, string> = {
  micro: "12px",
  small: "1.2rem",
  medium: "1.9rem",
  large: "2.6rem",
  huge: "3.4rem",
};

/**
 * The same sentence, same portals, same three movements — but read top
 * to bottom instead of assembled by scroll-pinned physics. Each line
 * still keeps its own scale, color and tilt, so it reads as one
 * composition rather than a plain paragraph.
 */
export default function MemorySequenceLinear() {
  const player = usePlayer();

  return (
    <section className="relative px-6 py-28 flex flex-col gap-9">
      {FRAGMENTS.map((f, i) => {
        const body = (
          <span
            className={`inline-block ${f.font === "display" ? "font-display" : "font-mono"} ${
              f.italic ? "italic" : ""
            }`}
            style={{
              fontSize: TIER_SIZE[f.tier],
              lineHeight: f.font === "display" ? 1.05 : 1.5,
              color: f.color,
            }}
          >
            {f.text}
          </span>
        );

        const isMusic = f.portal?.kind === "music";
        const playing = isMusic && Boolean(player.track && player.isPlaying);

        return (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: 16, rotate: f.rotate + 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: f.rotate }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.05 }}
            className={f.align === "right" ? "self-end text-right" : "self-start text-left"}
          >
            {f.portal ? (
              isMusic && f.portal.slug ? (
                <button onClick={() => player.play(f.portal!.slug!)} className="underline-draw">
                  {body}
                </button>
              ) : (
                <Link to={f.portal.to} className="underline-draw inline-block">
                  {body}
                </Link>
              )
            ) : (
              body
            )}
            {f.sublabel && (
              <span className="block mt-1.5 font-mono text-[10px] tracking-[0.15em] text-[var(--foam-faint)]">
                {f.sublabel}
                {isMusic && playing && <span className="ml-2 text-[var(--gold)]">II playing</span>}
              </span>
            )}
          </motion.div>
        );
      })}
    </section>
  );
}
