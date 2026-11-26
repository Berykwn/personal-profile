"use client";

import { useEffect, useRef } from "react";

const LIFE = 420; // ms a trail point stays visible
const RING = 9; // ring radius at rest (px)
const INTERACTIVE = "a, button, input, textarea, select, summary, label, [role='option'], [role='tab']";

/**
 * Monochrome cursor trail + a soft ring that lags behind the pointer and
 * grows over anything clickable. Mouse only; skipped for reduced motion and
 * touch screens. Drawn on one fixed canvas that never takes pointer events.
 */
export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !fine.matches || reduce.matches) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Follow the theme: read --fg whenever the `dark` class flips.
    const readFg = () => getComputedStyle(document.documentElement).getPropertyValue("--fg").trim() || "#171717";
    const readAccent = () => getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || fg;
    let fg = readFg();
    let accent = readAccent();
    const themeWatch = new MutationObserver(() => {
      fg = readFg();
      accent = readAccent();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const pts: { x: number; y: number; t: number }[] = [];
    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100, r: RING, target: RING, alpha: 0, targetAlpha: 0, fill: 0, targetFill: 0 };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      // Coalesced events give a smoother line on fast moves.
      const events = e.getCoalescedEvents?.() ?? [e];
      const now = performance.now();
      for (const ev of events.length ? events : [e]) pts.push({ x: ev.clientX, y: ev.clientY, t: now });
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (ring.targetAlpha === 0) {
        ring.x = mouse.x;
        ring.y = mouse.y;
      }
      ring.targetAlpha = 1;
      const hit = (e.target as Element | null)?.closest?.(INTERACTIVE);
      ring.target = hit ? RING * 2.4 : RING;
      ring.targetFill = hit ? 1 : 0;
    };
    const onDown = () => (ring.r *= 0.6);
    const onLeave = () => (ring.targetAlpha = 0);

    let raf = 0;
    const tick = (now: number) => {
      while (pts.length && now - pts[0].t > LIFE) pts.shift();
      ctx.clearRect(0, 0, w, h);

      // Trail: tapered segments that fade with age.
      // Butt caps: round caps overlap at each joint and leave visible beads.
      ctx.lineCap = "butt";
      ctx.lineJoin = "round";
      ctx.strokeStyle = fg;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const life = 1 - (now - b.t) / LIFE;
        if (life <= 0) continue;
        ctx.globalAlpha = life * life * 0.32;
        ctx.lineWidth = 0.5 + life * 2.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Ring: eases toward the pointer, size and fill.
      ring.x += (mouse.x - ring.x) * 0.2;
      ring.y += (mouse.y - ring.y) * 0.2;
      ring.r += (ring.target - ring.r) * 0.18;
      ring.alpha += (ring.targetAlpha - ring.alpha) * 0.15;
      ring.fill += (ring.targetFill - ring.fill) * 0.15;
      if (ring.alpha > 0.01) {
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        // Over something clickable the ring takes the accent color.
        const c = ring.fill > 0.5 ? accent : fg;
        ctx.globalAlpha = ring.alpha * ring.fill * 0.1;
        ctx.fillStyle = c;
        ctx.fill();
        ctx.globalAlpha = ring.alpha * (0.35 + ring.fill * 0.25);
        ctx.strokeStyle = c;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      themeWatch.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-[60] print:hidden"
    />
  );
}
