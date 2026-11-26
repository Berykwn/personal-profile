"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useState } from "react";

/** Floating "back to top" with a ring that fills as you scroll. */
export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  // Half a screen down is enough — the home page is short on desktop.
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > window.innerHeight * 0.5));

  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
      className={`group fixed bottom-5 right-5 z-30 w-10 h-10 rounded-full bg-bg/90 backdrop-blur border border-line text-subtle hover:text-fg shadow-sm cursor-pointer transition-all duration-300 active:scale-90 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <svg viewBox="0 0 40 40" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden="true">
        <motion.circle
          cx="20"
          cy="20"
          r="19"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="relative mx-auto w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5"
        aria-hidden="true"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
