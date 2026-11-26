"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import ThemeToggle from "./theme-toggle";
import { openCommandPalette } from "./command-palette";
import { ROLES } from "./socials";

const noopSubscribe = () => () => {};

const links = [
  { href: "/", label: "About" },
  { href: "/my-work", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

/**
 * "Open to opportunities" status. Hover (mouse), focus, or tap opens a small
 * popover with the roles Berry is open to and quick links.
 */
function OpenToWork({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex items-center gap-1.5 text-[11px] text-subtle hover:text-fg font-mono transition-colors cursor-pointer"
      >
        <span className="relative flex w-1.5 h-1.5">
          <span className="absolute inset-0 rounded-full bg-green-500/60 motion-safe:animate-ping" />
          <span className="relative w-1.5 h-1.5 rounded-full bg-green-500" />
        </span>
        {compact ? "Open to work" : "Open to opportunities"}
      </button>

      {/* pt-2 bridges the gap so the mouse can travel into the panel */}
      <div
        className={`absolute right-0 top-full pt-2 z-30 transition-all duration-200 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1 pointer-events-none"
        }`}
      >
        <div className="w-64 rounded-lg border border-line-strong bg-bg shadow-lg p-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-subtle mb-2">
            Open to
          </p>
          <ul className="space-y-1 mb-4">
            {ROLES.map((r) => (
              <li key={r} className="text-[13.5px] text-fg-2">
                {r}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 pt-3 border-t border-line text-[12.5px]">
            <Link href="/contact" onClick={() => setOpen(false)} className="text-fg hover:underline underline-offset-4">
              Get in touch →
            </Link>
            <a
              href="https://linkedin.com/in/berrykwn"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-fg"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const shortcut = useSyncExternalStore(
    noopSubscribe,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K"),
    () => "Ctrl K"
  );
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <nav className="sticky top-0 z-20 bg-bg/95 backdrop-blur-md border-b border-line h-12">
        <div className="max-w-5xl mx-auto px-5 md:px-8 h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-[13.5px] font-medium text-fg tracking-tight hover:opacity-60 transition-opacity"
            onClick={() => setOpen(false)}
          >
            Berry Kurniawan
          </Link>

          {/* Desktop links */}
          {/* A soft pill slides between hovered links; a line marks the current page */}
          <div className="hidden md:flex self-stretch items-center" onMouseLeave={() => setHovered(null)}>
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onMouseEnter={() => setHovered(href)}
                className={`relative isolate text-[12.5px] px-3 py-1.5 rounded-md transition-colors ${
                  isActive(href)
                    ? "text-fg font-medium"
                    : "text-subtle hover:text-fg"
                }`}
              >
                {hovered === href && (
                  <motion.span
                    layoutId="nav-hover"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-md bg-fg/[0.06]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                {isActive(href) && (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden="true"
                    className="absolute left-3 right-3 -bottom-[9px] h-[1.5px] bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {label}
              </Link>
            ))}
          </div>

          {/* Desktop: status + theme */}
          <div className="hidden md:flex items-center gap-3">
            <OpenToWork />
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette"
              title="Command palette"
              className="text-[10.5px] font-mono text-subtle border border-line rounded px-1.5 py-0.5 hover:text-fg hover:border-line-strong transition-colors cursor-pointer"
            >
              {shortcut}
            </button>
            <ThemeToggle />
          </div>

          {/* Mobile: status + theme + hamburger */}
          <div className="flex md:hidden items-center gap-1">
            <div className="mr-1 max-[360px]:hidden">
              <OpenToWork compact />
            </div>
            <ThemeToggle />
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="w-8 h-8 flex flex-col items-center justify-center gap-[5px]"
            >
              <span
                className={`block w-5 h-px bg-fg transition-all duration-200 origin-center ${
                  open ? "rotate-45 translate-y-[6px]" : ""
                }`}
              />
              <span
                className={`block w-5 h-px bg-fg transition-all duration-200 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-px bg-fg transition-all duration-200 origin-center ${
                  open ? "-rotate-45 -translate-y-[6px]" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Scroll progress */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute left-0 right-0 -bottom-px h-px bg-accent/70 origin-left"
        />
      </nav>

      {/* Mobile menu dropdown */}
      <div
        className={`md:hidden fixed top-12 left-0 right-0 z-10 bg-bg border-b border-line overflow-hidden transition-all duration-200 ${
          open ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={`flex items-center px-5 py-4 text-[14px] border-b border-line active:bg-fg/[0.04] ${
              isActive(href) ? "text-fg font-medium" : "text-subtle"
            }`}
          >
            {label}
          </Link>
        ))}
        {/* Touch users have no Ctrl K — give the palette a row of its own */}
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            openCommandPalette();
          }}
          className="w-full flex items-center justify-between px-5 py-4 text-[14px] text-subtle active:bg-fg/[0.04] cursor-pointer"
        >
          Quick actions
          <span className="text-[11px] font-mono">copy email · theme · links</span>
        </button>
      </div>
    </>
  );
}
