import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * A small dot + trailing ring, replacing the default cursor only on
 * fine-pointer, non-touch, non-reduced-motion devices. Deliberately no
 * mix-blend-mode (see Hero/grain — that CSS feature caused a real
 * black-screen bug on some GPUs) — plain colors only.
 *
 * The ring grows over anything clickable as a real affordance signal
 * (not decoration) — split into an outer element (position, via rAF) and
 * an inner element (scale, via a toggled class) so the two transforms
 * never fight over the same style property.
 *
 * `cursor: none` is applied to <body> only from inside this mounted
 * component's own effect, and removed on unmount/disable — so if this
 * component ever fails to mount for any reason, the OS cursor is
 * untouched. Nothing here is set via static CSS.
 */
export default function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringPosRef = useRef<HTMLDivElement>(null);
  const ringScaleRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setEnabled(mq.matches);
    const listener = (e: MediaQueryListEvent) => setEnabled(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    if (!enabled || reduced) return;

    document.body.style.cursor = "none";

    let raf = 0;
    function onMove(e: PointerEvent) {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    }

    function loop() {
      if (ringPosRef.current) {
        ringPosRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
      }
      raf = requestAnimationFrame(loop);
    }

    // Delegated on pointerover/out so it works for elements that
    // mount/unmount (route changes, accordions) without per-element
    // listeners.
    const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, [tabindex]';
    function onOver(e: PointerEvent) {
      if ((e.target as Element)?.closest?.(INTERACTIVE)) {
        ringScaleRef.current?.classList.add("scale-[1.8]");
      }
    }
    function onOut(e: PointerEvent) {
      if ((e.target as Element)?.closest?.(INTERACTIVE)) {
        ringScaleRef.current?.classList.remove("scale-[1.8]");
      }
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);
    window.addEventListener("pointerout", onOut);
    raf = requestAnimationFrame(loop);

    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerout", onOut);
      cancelAnimationFrame(raf);
    };
  }, [enabled, reduced]);

  if (!enabled || reduced) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[var(--gold)] pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
      />
      {/* outer: position only (rAF) */}
      <div ref={ringPosRef} aria-hidden="true" className="fixed top-0 left-0 pointer-events-none z-[9999]">
        {/* inner: scale only (class toggle), centered on the position above */}
        <div
          ref={ringScaleRef}
          className="w-8 h-8 rounded-full border border-[var(--foam)]/40 -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 ease-out"
        />
      </div>
    </>
  );
}
