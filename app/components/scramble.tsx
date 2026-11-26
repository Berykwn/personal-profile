"use client";

import { useEffect, useRef } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-+";

/**
 * Mono label that "decodes" itself: random glyphs settle into the real text
 * left → right. Runs once when it scrolls into view and again on hover.
 * The real text is always in the DOM for screen readers and no-JS.
 */
export default function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const run = useRef<() => void>(() => {});

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;

    run.current = () => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const duration = 450 + text.length * 18;
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const settled = Math.floor(progress * text.length);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          const c = text[i];
          out += i < settled || c === " " ? c : CHARS[(Math.random() * CHARS.length) | 0];
        }
        el.textContent = out;
        if (progress < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run.current();
          io.disconnect();
        }
      },
      { threshold: 1 }
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [text]);

  return (
    <span className={className} onPointerEnter={() => run.current()}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
