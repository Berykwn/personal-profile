"use client";

import Link from "next/link";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { trackSpotlight } from "./spotlight";

type Stat = {
  to: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Where the number comes from — revealed on hover. */
  context: string;
  href: string;
};

const STATS: Stat[] = [
  { to: 2, suffix: "+", label: "years building production software", context: "4 roles since 2022", href: "/my-work#work" },
  { to: 3, label: "countries using what I've built", context: "Indonesia · Malaysia · US", href: "/my-work#atara" },
  { to: 50, label: "users on one paperless reporting app", context: "PLTU Keban Agung", href: "/my-work#priamanaya" },
  { to: 30, prefix: "~", label: "pages redesigned for a US auction platform", context: "Next.js · Mantine UI", href: "/my-work#softmedia" },
];

function CountUp({ to, prefix = "", suffix = "" }: Pick<Stat, "to" | "prefix" | "suffix">) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const final = `${prefix}${to}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => {
        el.textContent = `${prefix}${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, to, prefix, suffix]);

  // Server HTML carries the real number; the count-up only runs client-side.
  return <span ref={ref}>{final}</span>;
}

export default function Stats() {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-px bg-line border border-line rounded-lg overflow-hidden">
      {STATS.map(({ label, context, href, ...n }) => (
        <li key={label} className="bg-bg">
          <Link
            href={href}
            onMouseMove={trackSpotlight}
            className="spotlight group relative flex flex-col h-full p-4 md:p-5 outline-none focus-visible:bg-fg/[0.03] active:bg-fg/[0.04] transition-colors"
          >
            <span className="flex items-start justify-between">
              <span className="text-[28px] md:text-[32px] font-light text-fg tracking-[-0.04em] leading-none tabular-nums">
                <CountUp {...n} />
              </span>
              {/* Mouse: arrow slides in on hover. Touch: always shown as a tap hint. */}
              <span
                aria-hidden="true"
                className="text-[14px] text-subtle can-hover:opacity-0 can-hover:-translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200"
              >
                ↗
              </span>
            </span>
            <span className="text-[12.5px] text-muted leading-snug mt-2">{label}</span>
            <span className="text-[11.5px] font-mono text-subtle mt-auto pt-2 can-hover:opacity-0 can-hover:translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200">
              {context}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
