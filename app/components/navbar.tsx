"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import ThemeToggle from "./theme-toggle";
import { openCommandPalette } from "./command-palette";

const links = [
  { href: "/", label: "About" },
  { href: "/my-work", label: "Work & Projects" },
  { href: "/contact", label: "Contact" },
];

function OpenToWork() {
  return (
    <div className="flex items-center gap-1.5 text-[11px] text-subtle font-mono">
      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
      Open to opportunities
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [shortcut, setShortcut] = useState("Ctrl K");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.userAgent)) setShortcut("⌘K");
  }, []);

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
          <div className="hidden md:flex">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`text-[12.5px] px-3 py-1.5 rounded transition-colors ${
                  isActive(href)
                    ? "text-fg font-medium"
                    : "text-subtle hover:text-fg"
                }`}
              >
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
            <div className="mr-1 max-[400px]:hidden">
              <OpenToWork />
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
          className="absolute left-0 right-0 -bottom-px h-px bg-fg/50 origin-left"
        />
      </nav>

      {/* Mobile menu dropdown */}
      <div
        className={`md:hidden fixed top-12 left-0 right-0 z-10 bg-bg border-b border-line overflow-hidden transition-all duration-200 ${
          open ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={`flex items-center px-5 py-4 text-[14px] border-b border-line last:border-b-0 ${
              isActive(href) ? "text-fg font-medium" : "text-subtle"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>
    </>
  );
}
