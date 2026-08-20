"use client";

import { useEffect, useRef } from "react";
import { makeRng, range } from "@/lib/random";

type Petal = {
  x: number;
  y: number;
  size: number;
  drift: number;
  speed: number;
  spin: number;
  angle: number;
  alpha: number;
  hue: number;
};

/**
 * A slow drift of rose petals across the whole page. Canvas rather than DOM
 * nodes so a hundred of them cost almost nothing.
 */
export default function Petals({ count = 34 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rng = makeRng(20260820);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let petals: Petal[] = [];
    let raf = 0;

    const spawn = (initial: boolean): Petal => ({
      x: range(rng, 0, width || window.innerWidth),
      y: initial
        ? range(rng, 0, height || window.innerHeight)
        : (height || window.innerHeight) + range(rng, 20, 160),
      size: range(rng, 5, 15),
      drift: range(rng, -0.35, 0.35),
      speed: range(rng, 0.18, 0.62),
      spin: range(rng, -0.012, 0.012),
      angle: range(rng, 0, Math.PI * 2),
      alpha: range(rng, 0.14, 0.5),
      hue: range(rng, 336, 358),
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    petals = Array.from({ length: count }, () => spawn(true));

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;
      const grad = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
      grad.addColorStop(0, `hsl(${p.hue} 62% 82%)`);
      grad.addColorStop(1, `hsl(${p.hue - 12} 48% 62%)`);
      ctx.fillStyle = grad;
      // A simple two-arc petal shape.
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size, -p.size * 0.5, p.size * 0.7, p.size * 0.8, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.8, -p.size, -p.size * 0.5, 0, -p.size);
      ctx.fill();
      ctx.restore();
    };

    let last = performance.now();
    const tick = (now: number) => {
      // Normalise to 60fps so the drift speed is display-independent.
      const dt = Math.min((now - last) / 16.6667, 3);
      last = now;

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.y -= p.speed * dt;
        p.x += Math.sin(p.y * 0.008 + p.angle) * 0.5 * dt + p.drift * dt;
        p.angle += p.spin * dt;
        if (p.y < -40 || p.x < -60 || p.x > width + 60) {
          petals[i] = spawn(false);
        } else {
          drawPetal(p);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
