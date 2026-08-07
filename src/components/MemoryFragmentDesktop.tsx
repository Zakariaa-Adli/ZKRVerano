import { Link } from "react-router-dom";
import { motion, useTransform, type MotionValue } from "framer-motion";
import type { Fragment, Tier } from "../data/memoryFragments";
import { usePlayer } from "../contexts/usePlayer";

const TIER_SIZE: Record<Tier, string> = {
  micro: "clamp(10px, 0.9vw, 12px)",
  small: "clamp(1rem, 2.2vw, 1.5rem)",
  medium: "clamp(1.7rem, 4.4vw, 3.1rem)",
  large: "clamp(2.6rem, 6.6vw, 5.2rem)",
  huge: "clamp(3.2rem, 9.4vw, 8vw)",
};

export default function MemoryFragmentDesktop({
  fragment,
  progress,
}: {
  fragment: Fragment;
  progress: MotionValue<number>;
}) {
  const player = usePlayer();
  const [start, end] = fragment.range;
  const reveal = useTransform(progress, [start, end], [0, 1], { clamp: true });

  const x = useTransform(reveal, [0, 1], [fragment.fromX, 0]);
  const y = useTransform(reveal, [0, 1], [fragment.fromY, 0]);
  const rotate = useTransform(reveal, [0, 1], [fragment.rotate + fragment.fromRotate, fragment.rotate]);
  const scale = useTransform(reveal, [0, 1], [0.86, 1]);

  // Fragments that aren't held to the end recede to a low, still-visible
  // resting opacity once the next movement arrives — the composition
  // layers rather than replaces, the way memories overlap instead of
  // erasing one another.
  const restOpacity = fragment.holdUntilEnd ? 1 : 0.22;
  const opacity = useTransform(progress, [start, end, Math.min(end + 0.22, 1), 1], [0, 1, restOpacity, restOpacity]);

  // Two hero portals keep a very small continuous drift once settled —
  // proof the moment is still alive, not a frozen frame.
  const driftY = useTransform(progress, [end, 1], fragment.holdUntilEnd ? [0, -10] : [0, 0]);

  const isMusic = fragment.portal?.kind === "music";
  const playing = isMusic && Boolean(player.track && player.isPlaying);
  const sublabelOpacity = useTransform(reveal, [0.5, 1], [0, 1]);
  const combinedY = useTransform([y, driftY], ([a, b]) => (a as number) + (b as number));

  const content = (
    <motion.span
      className={`inline-block select-none ${fragment.font === "display" ? "font-display" : "font-mono"} ${
        fragment.italic ? "italic" : ""
      } ${fragment.font === "mono" ? "tracking-[0.04em]" : ""}`}
      style={{
        fontSize: TIER_SIZE[fragment.tier],
        lineHeight: fragment.font === "display" ? 0.95 : 1.4,
        color: fragment.color,
      }}
    >
      {fragment.text}
    </motion.span>
  );

  const body = fragment.portal ? (
    fragment.portal.kind === "music" && fragment.portal.slug ? (
      <button onClick={() => player.play(fragment.portal!.slug!)} className="underline-draw text-left">
        {content}
      </button>
    ) : (
      <Link to={fragment.portal.to} className="underline-draw inline-block">
        {content}
      </Link>
    )
  ) : (
    content
  );

  return (
    <motion.div
      className="absolute"
      style={{
        top: `${fragment.top}%`,
        left: `${fragment.left}%`,
        textAlign: fragment.align === "right" ? "right" : "left",
        transform: fragment.align === "right" ? "translateX(-100%)" : undefined,
        x,
        y: combinedY,
        rotate,
        scale,
        opacity,
        maxWidth: fragment.tier === "huge" ? "72vw" : "48vw",
        zIndex: fragment.holdUntilEnd ? 10 : 1,
      }}
    >
      {body}
      {fragment.sublabel && (
        <motion.span
          style={{ opacity: sublabelOpacity }}
          className="block mt-2 font-mono text-[10px] tracking-[0.2em] text-[var(--foam-faint)] normal-case"
        >
          {fragment.sublabel}
          {isMusic && (
            <span className="inline-flex items-end gap-[2px] ml-3 h-3 align-middle">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-[2px] bg-[var(--gold)]"
                  style={{
                    height: playing ? undefined : "3px",
                    animation: playing ? `eq-bar 0.9s ease-in-out ${i * 0.15}s infinite` : "none",
                  }}
                />
              ))}
            </span>
          )}
        </motion.span>
      )}
    </motion.div>
  );
}
