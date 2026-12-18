import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const WORDMARK = "ZKR VERANO";
// Real assets actually worth waiting for — the hero background and the
// identity mark. Progress below reflects these actually loading, not a
// fake animated number.
const PRELOAD = ["/hero/beach.gif", "/logo/zkr.jpg"];
const SESSION_KEY = "zkr-intro-shown";
const FADE_MS = 700;

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve(); // missing asset shouldn't block the intro
    img.src = src;
  });
}

/**
 * A one-time intro on first load per session (not on every internal
 * route change — that's what PageTransition is for). Progress is real:
 * derived from actual image preload completion, not a fabricated
 * animated counter. A hard timeout guarantees the app is never blocked
 * waiting on a slow/missing asset.
 *
 * The unmount is driven by a plain setTimeout matched to FADE_MS, not by
 * Framer Motion's onAnimationComplete callback — that callback turned
 * out not to fire reliably here, which would have silently left the
 * intro on screen forever. A timer is simple enough to trust.
 */
export default function LoadingScreen({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return sessionStorage.getItem(SESSION_KEY) !== "true";
  });
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!visible) return;

    let cancelled = false;
    let loaded = 0;

    const hardTimeout = setTimeout(() => {
      if (!cancelled) setReady(true);
    }, 4000);

    Promise.all(
      PRELOAD.map((src) =>
        preloadImage(src).then(() => {
          loaded += 1;
          if (!cancelled) setProgress(Math.round((loaded / PRELOAD.length) * 100));
        })
      )
    ).then(() => {
      if (!cancelled) {
        setProgress(100);
        setReady(true);
      }
    });

    return () => {
      cancelled = true;
      clearTimeout(hardTimeout);
    };
  }, [visible]);

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "true");
      setVisible(false);
    }, reduced ? 0 : FADE_MS);
    return () => clearTimeout(t);
  }, [ready, reduced]);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            className="fixed inset-0 z-[200] bg-[var(--ink)] flex flex-col items-center justify-center"
            style={{ pointerEvents: ready ? "none" : "auto" }}
            initial={false}
            animate={{ opacity: ready ? 0 : 1 }}
            transition={{ duration: FADE_MS / 1000, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col items-center gap-8">
              <h1 className="font-display italic text-[10vw] md:text-[3.5vw] leading-none text-[var(--foam)] flex overflow-hidden">
                {WORDMARK.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    initial={reduced ? undefined : { y: "110%" }}
                    animate={reduced ? undefined : { y: "0%" }}
                    transition={{
                      duration: 0.7,
                      delay: reduced ? 0 : 0.15 + i * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </h1>

              <div className="w-40 h-px bg-[var(--foam)]/15 overflow-hidden">
                <motion.div
                  className="h-full bg-[var(--gold)]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>
              <span className="font-mono text-[10px] tracking-[0.3em] text-[var(--foam-faint)]">
                {String(progress).padStart(3, "0")}%
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
