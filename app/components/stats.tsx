"use client";

import Link from "next/link";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { hashLink } from "./ui";

type Stat = {
  to: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Full sentence for screen readers / tooltip. */
  title: string;
  /** The role behind the number. */
  href: string;
};

const STATS: Stat[] = [
  { to: 2, suffix: "+", label: "years", title: "2+ years building production software", href: "/my-work#work" },
  { to: 3, label: "countries", title: "Used in 3 countries: Indonesia, Malaysia, US", href: "/my-work#atara" },
  { to: 50, label: "users, one app", title: "50 users on one paperless reporting app", href: "/my-work#priamanaya" },
  { to: 30, prefix: "~", label: "pages redesigned", title: "~30 pages redesigned for a US auction platform", href: "/my-work#softmedia" },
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

/**
 * Highlight numbers beside the page heading: small tinted cards with the
 * number in the accent color; each jumps to the role it comes from.
 */
export default function Stats() {
  return (
    <ul className="grid grid-cols-4 gap-1.5 sm:gap-2">
      {STATS.map(({ label, title, href, ...n }) => (
        <li key={label}>
          <Link
            href={href}
            onClick={hashLink(href)}
            title={title}
            className="group relative flex flex-col h-full rounded-lg border border-accent/15 bg-accent/[0.05] px-2.5 py-2 sm:px-3.5 sm:py-3 transition-all duration-200 hover:border-accent/40 hover:bg-accent/[0.09] hover:-translate-y-0.5 active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          >
            <span className="sr-only">{title}</span>
            <span aria-hidden="true" className="flex items-start justify-between gap-2">
              <span className="text-[20px] sm:text-[24px] md:text-[26px] font-light text-accent tracking-[-0.04em] leading-none tabular-nums">
                <CountUp {...n} />
              </span>
              <span className="hidden sm:inline text-[11px] text-accent/60 group-hover:text-accent transition-colors">↗</span>
            </span>
            <span aria-hidden="true" className="mt-1.5 text-[10px] sm:text-[11px] font-mono text-fg-2 leading-snug sm:whitespace-nowrap">
              {label}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
