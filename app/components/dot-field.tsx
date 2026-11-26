"use client";

import { useEffect, useRef } from "react";

const GAP = 22; // px between dots
const RADIUS = 130; // px of cursor influence
const PUSH = 7; // max px a dot is pushed away from the cursor
const RIPPLE_SPEED = 0.55; // px per ms
const RIPPLE_WIDTH = 60;

/**
 * Quiet grid of dots behind the hero. Near the mouse the dots swell, darken,
 * and lean away; a click or tap sends a ripple through them. Draws only while
 * something is moving, and stays static for reduced motion.
 */
export default function DotField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let rect = canvas.getBoundingClientRect();
    const readFg = () => getComputedStyle(document.documentElement).getPropertyValue("--fg").trim() || "#171717";
    let fg = readFg();
    const readAccent = () => getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || fg;
    let accent = readAccent();

    // Pointer, smoothed; `power` fades the effect in/out as the cursor comes and goes.
    const p = { x: -9999, y: -9999, tx: -9999, ty: -9999, power: 0, target: 0 };
    const ripples: { x: number; y: number; t: number }[] = [];
    let raf = 0;

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = fg;
      p.x += (p.tx - p.x) * 0.15;
      p.y += (p.ty - p.y) * 0.15;
      p.power += (p.target - p.power) * 0.08;
      while (ripples.length && (now - ripples[0].t) * RIPPLE_SPEED > Math.hypot(w, h)) ripples.shift();

      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          let dx = 0;
          let dy = 0;
          let lift = 0;

          const ddx = x - p.x;
          const ddy = y - p.y;
          const d = Math.hypot(ddx, ddy);
          if (p.power > 0.01 && d < RADIUS) {
            const f = (1 - d / RADIUS) ** 2 * p.power;
            dx += (ddx / (d || 1)) * PUSH * f;
            dy += (ddy / (d || 1)) * PUSH * f;
            lift = Math.max(lift, f);
          }
          for (const r of ripples) {
            const front = (now - r.t) * RIPPLE_SPEED;
            const rd = Math.hypot(x - r.x, y - r.y);
            const off = Math.abs(rd - front);
            if (off < RIPPLE_WIDTH) {
              const fade = Math.max(0, 1 - front / 600);
              const f = (1 - off / RIPPLE_WIDTH) * fade;
              dx += ((x - r.x) / (rd || 1)) * 4 * f;
              dy += ((y - r.y) / (rd || 1)) * 4 * f;
              lift = Math.max(lift, f * 0.8);
            }
          }

          // Dots the cursor/ripple is touching pick up the accent.
          ctx.fillStyle = lift > 0.25 ? accent : fg;
          ctx.globalAlpha = 0.13 + lift * 0.55;
          ctx.beginPath();
          ctx.arc(x + dx, y + dy, 0.85 + lift * 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      const moving = Math.abs(p.target - p.power) > 0.005 || p.power > 0.01 || ripples.length > 0;
      raf = moving && !reduce ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => {
      if (!raf && !reduce) raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x > -RADIUS && y > -RADIUS && x < w + RADIUS && y < h + RADIUS;
      if (inside && p.target === 0) {
        p.x = x;
        p.y = y;
      }
      p.tx = x;
      p.ty = y;
      p.target = inside ? 1 : 0;
      if (inside || p.power > 0.01) kick();
    };
    const onDown = (e: PointerEvent) => {
      rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > w || y > h) return;
      ripples.push({ x, y, t: performance.now() });
      kick();
    };
    const onScroll = () => (rect = canvas.getBoundingClientRect());

    const themeWatch = new MutationObserver(() => {
      fg = readFg();
      accent = readAccent();
      draw(performance.now());
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeWatch.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
