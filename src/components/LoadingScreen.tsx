import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { HERO_IMAGE } from "../lib/content";

const WORDMARK = "ZKR VERANO";
// Only the optimized cover still and the mark — the old 9.9 MB GIF is no
// longer on the critical path.
const PRELOAD = [HERO_IMAGE.src, "/logo/zkr.jpg"];
const SESSION_KEY = "zkr-intro-shown";
const FADE_MS = 520;

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

/**
 * A one-time intro on the first visit per session. Progress is real:
 * derived from actual image preload completion, with a hard timeout so a
 * slow or missing asset can never block the app.
 */
export default function LoadingScreen({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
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
    }, 3000);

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
            className="fixed inset-0 z-[200] bg-ink text-foam flex flex-col items-center justify-center"
            style={{ pointerEvents: ready ? "none" : "auto" }}
            initial={false}
            animate={{ opacity: ready ? 0 : 1 }}
            transition={{ duration: FADE_MS / 1000, ease: [0.23, 1, 0.32, 1] }}
            aria-hidden={ready}
          >
            <div className="flex flex-col items-center gap-7">
              <div className="display italic text-[13vw] md:text-[4.5vw] leading-none flex overflow-hidden" aria-hidden="true">
                {WORDMARK.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    initial={reduced ? undefined : { y: "110%" }}
                    animate={reduced ? undefined : { y: "0%" }}
                    transition={{
                      duration: 0.65,
                      delay: reduced ? 0 : 0.12 + i * 0.028,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </div>

              <div className="w-44 h-px bg-white/15 overflow-hidden">
                <motion.div
                  className="h-full bg-cyan"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </div>
              <span className="label text-muted-dark tabular" aria-hidden="true">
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
