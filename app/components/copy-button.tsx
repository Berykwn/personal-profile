"use client";

import { useEffect, useRef, useState } from "react";

/** Small "copy" button with inline confirmation. */
export default function CopyButton({ text, label = "copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${text}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${text}`}
      className={`shrink-0 text-[11.5px] font-mono border rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
        copied ? "border-accent bg-accent text-bg" : "border-line text-subtle hover:text-fg hover:border-accent/40"
      }`}
    >
      <span aria-live="polite">{copied ? "copied ✓" : label}</span>
    </button>
  );
}
