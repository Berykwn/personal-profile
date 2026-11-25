"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL, GithubIcon, LinkedinIcon, MailIcon } from "./socials";

const itemClass =
  "group relative flex items-center justify-center w-8 h-8 text-subtle hover:text-fg focus-visible:text-fg transition-colors duration-200 outline-none";

const iconClass =
  "w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:scale-110";

const labelClass =
  "pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-[4px] border border-line bg-bg px-2 py-1 text-[11px] font-mono text-fg-2 shadow-sm transition-all duration-200 ease-out";

const hiddenLabel = "opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0";

/** Fixed vertical social links on the left edge (wide screens only). */
export default function SocialRail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <aside
      aria-label="Social links"
      className="hidden xl:flex fixed left-8 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2"
    >
      <span className="w-px h-16 bg-line-strong mb-2" aria-hidden="true" />

      <a href="https://github.com/Berykwn" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={itemClass}>
        <span className={iconClass}><GithubIcon /></span>
        <span className={`${labelClass} ${hiddenLabel}`}>github.com/berykwn</span>
      </a>

      <a href="https://linkedin.com/in/berrykwn" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={itemClass}>
        <span className={iconClass}><LinkedinIcon /></span>
        <span className={`${labelClass} ${hiddenLabel}`}>linkedin.com/in/berrykwn</span>
      </a>

      <button type="button" onClick={copyEmail} aria-label={`Copy email address ${EMAIL}`} className={`${itemClass} cursor-pointer`}>
        <span className={iconClass}><MailIcon /></span>
        <span
          className={`${labelClass} ${copied ? "opacity-100 translate-x-0 text-fg" : hiddenLabel}`}
          aria-live="polite"
        >
          {copied ? "Copied ✓" : `${EMAIL} · click to copy`}
        </span>
      </button>

      <span className="w-px h-16 bg-line-strong mt-2" aria-hidden="true" />
    </aside>
  );
}
