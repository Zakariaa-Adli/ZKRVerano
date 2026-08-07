import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export type TideMode = "ocean" | "story" | "wave" | "grid";

const MODE_COLOR: Record<TideMode, string> = {
  ocean: "#22d3ee", // home — ocean swell
  story: "#a855f7", // anime — story-arc zigzag
  wave: "#ffb454", // music — audio waveform
  grid: "#ff6b35", // gallery / favorites / about — archive ticks
};

/**
 * TideLine — the signature element of ZKR VERANO.
 * A fixed strip at the bottom of the viewport, present on every page. Its
 * shape and color reflect which part of the archive you're in (ocean swell
 * on Home, a story-arc zigzag on Anime, an audio waveform on Music, archive
 * ticks elsewhere), and its fill position doubles as that page's scroll
 * progress indicator.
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
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    function resize() {
      if (!canvas) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current = max > 0 ? window.scrollY / max : 0;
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
      const segments = 180;

      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const x = (i / segments) * width;
        const xp = i / segments;
        let y = midY;

        if (mode === "ocean") {
          y += Math.sin(xp * 10 + t * 0.6) * 6;
        } else if (mode === "story") {
          y += (Math.sin(xp * 26 + t * 0.3) > 0 ? 5 : -5) * Math.sin(xp * 3);
        } else if (mode === "wave") {
          const bar = Math.floor(xp * 40);
          const seed = Math.sin(bar * 12.9898 + Math.floor(t * 2)) * 43758.5453;
          const amp = (seed - Math.floor(seed)) * 10 - 5;
          y += amp;
        } else {
          const tick = Math.floor(xp * 60) % 2 === 0 ? 4 : -4;
          y += tick * 0.6;
        }
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.85;
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p * width, midY, 2.5, 0, Math.PI * 2);
      ctx.fill();

      if (!reduced) raf = requestAnimationFrame(draw);
    }

    if (reduced) {
      draw(start);
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced, mode]);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-10 z-40 pointer-events-none" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
