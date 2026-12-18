import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export type TideMode = "ocean" | "story" | "wave" | "grid";

const MODE_COLOR: Record<TideMode, string> = {
  ocean: "#2fe0f0", // cover — ocean swell
  story: "#b58cff", // anime — projector violet
  wave: "#ff6b4a", // music — coral waveform
  grid: "#c2452d", // daylight rooms — print red
};

/**
 * TideLine — the signature of ZKR VERANO.
 * One quiet line fixed to the bottom of the viewport. Its shape and color
 * belong to the room you are in, and the dot at its tip marks reading
 * progress. It draws a static frame for reduced motion, pauses when the
 * tab is hidden, and never uses blend modes.
 */
export default function TideLine({ mode = "ocean" }: { mode?: TideMode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = 0;
    let height = 0;

    function resize() {
      if (!canvas) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    }

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    const start = performance.now();
    const color = MODE_COLOR[mode];

    function draw(now: number) {
      if (!ctx) return;
      const t = (now - start) / 1000;
      const p = progressRef.current;
      ctx.clearRect(0, 0, width, height);

      const midY = height * 0.55;
      const segments = 140;

      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const xp = i / segments;
        const x = xp * width;
        let y = midY;

        if (mode === "ocean") {
          y += Math.sin(xp * 8 + t * 0.5) * 4.5 + Math.sin(xp * 17 - t * 0.3) * 1.5;
        } else if (mode === "story") {
          y += Math.sin(xp * 30) * 2.2 + Math.sin(xp * 5 + t * 0.4) * 2.5;
        } else if (mode === "wave") {
          y += Math.sin(xp * 90 + t * 1.4) * 3.2 * (0.4 + 0.6 * Math.abs(Math.sin(xp * Math.PI)));
        } else {
          const tick = Math.floor(xp * 72) % 2 === 0 ? 2.2 : -2.2;
          y += tick;
        }
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.25;
      ctx.globalAlpha = 0.8;
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p * width, midY, 2.6, 0, Math.PI * 2);
      ctx.fill();

      if (!reduced && !document.hidden) raf = requestAnimationFrame(draw);
    }

    if (reduced) {
      draw(start);
    } else {
      raf = requestAnimationFrame(draw);
    }

    const onVisibility = () => {
      if (!reduced && !document.hidden) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(raf);
    };
  }, [reduced, mode]);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-7 z-40 pointer-events-none" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
