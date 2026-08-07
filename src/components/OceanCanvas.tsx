import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Procedural cinematic ocean field used as the hero's foundation.
 *
 * NOTE: the real hero visual is /public/hero/beach.gif (see Hero.tsx),
 * layered on top of this canvas. This canvas is the fallback shown while
 * that gif loads, fails, or isn't present yet — it's built to the same
 * art direction so there's no visual gap.
 */
export default function OceanCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      if (!canvas) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const start = performance.now();
    const layers = [
      { amp: 14, freq: 0.006, speed: 0.00012, y: 0.62, color: "#170f22" },
      { amp: 20, freq: 0.004, speed: 0.00009, y: 0.72, color: "#12263d" },
      { amp: 26, freq: 0.003, speed: 0.00006, y: 0.85, color: "#2a1a38" },
    ];

    function draw(now: number) {
      if (!ctx) return;
      const t = reduced ? 0 : now - start;

      // sky-to-water gradient
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, "#0b0710");
      grad.addColorStop(0.45, "#170f22");
      grad.addColorStop(1, "#050b13");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // low sun glare
      const sunY = height * 0.42;
      const sunGrad = ctx.createRadialGradient(
        width * 0.5,
        sunY,
        0,
        width * 0.5,
        sunY,
        width * 0.5
      );
      sunGrad.addColorStop(0, "rgba(254,222,112,0.18)");
      sunGrad.addColorStop(0.4, "rgba(255,122,89,0.07)");
      sunGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, width, height);

      // wave layers
      layers.forEach((layer) => {
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 8) {
          const y =
            height * layer.y +
            Math.sin(x * layer.freq + t * layer.speed) * layer.amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = layer.color;
        ctx.fill();
      });

      // sun glint on water
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = "#ffb454";
      ctx.lineWidth = 1;
      for (let i = 0; i < 18; i++) {
        const gx = width * 0.5 + (i - 9) * 6 + Math.sin(t * 0.0003 + i) * 10;
        const gy = height * 0.6 + i * 8;
        if (gy > height) continue;
        ctx.beginPath();
        ctx.moveTo(gx - 6, gy);
        ctx.lineTo(gx + 6, gy);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      if (!reduced) raf = requestAnimationFrame(draw);
    }

    if (reduced) {
      draw(start);
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    />
  );
}
