"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { EMAIL } from "./socials";
import { toggleTheme } from "./theme-toggle";

type Command = {
  id: string;
  group: "Pages" | "Actions" | "Links";
  label: string;
  hint?: string;
  run: (ctx: Ctx) => void | Promise<void>;
};

type Ctx = { push: (path: string) => void; flash: (msg: string) => void };

// Next's router.push with a hash on the same page doesn't fire `hashchange`,
// so announce it ourselves — the Work page listens for it.
const goHash = (ctx: Ctx, path: string) => {
  ctx.push(path);
  setTimeout(() => window.dispatchEvent(new HashChangeEvent("hashchange")), 50);
};

const openTab = (url: string) => void window.open(url, "_blank", "noopener");

const COMMANDS: Command[] = [
  { id: "about", group: "Pages", label: "About", hint: "/", run: (c) => c.push("/") },
  { id: "work", group: "Pages", label: "Work experience", hint: "/my-work", run: (c) => goHash(c, "/my-work#work") },
  { id: "projects", group: "Pages", label: "Personal projects", hint: "/my-work", run: (c) => goHash(c, "/my-work#projects") },
  { id: "skills", group: "Pages", label: "Focus areas & skills", hint: "/my-work", run: (c) => goHash(c, "/my-work#skills") },
  { id: "education", group: "Pages", label: "Education", hint: "/my-work", run: (c) => goHash(c, "/my-work#education") },
  { id: "contact", group: "Pages", label: "Contact", hint: "/contact", run: (c) => c.push("/contact") },
  {
    id: "email",
    group: "Actions",
    label: "Copy email address",
    hint: EMAIL,
    run: async (c) => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        c.flash("Email copied ✓");
      } catch {
        window.location.href = `mailto:${EMAIL}`;
      }
    },
  },
  { id: "theme", group: "Actions", label: "Toggle dark mode", run: () => toggleTheme() },
  { id: "github", group: "Links", label: "Open GitHub", hint: "github.com/berykwn", run: () => openTab("https://github.com/Berykwn") },
  { id: "linkedin", group: "Links", label: "Open LinkedIn", hint: "linkedin.com/in/berrykwn", run: () => openTab("https://linkedin.com/in/berrykwn") },
];

const OPEN_EVENT = "open-command-palette";

/** Open the palette from anywhere (e.g. the navbar button). */
export const openCommandPalette = () => window.dispatchEvent(new Event(OPEN_EVENT));

/**
 * Ctrl/⌘ + K (or "/") command palette: jump to pages, copy email, toggle
 * theme, open profiles. Fully keyboard-driven: ↑ ↓ to move, ↵ to run, Esc to close.
 */
export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openRef = useRef(false);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const flash = (msg: string) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1800);
  };

  const q = query.trim().toLowerCase();
  const results = q
    ? COMMANDS.filter((c) => `${c.label} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(q))
    : COMMANDS;

  const show = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setIndex(0);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    returnFocus.current?.focus?.();
  }, []);

  // Global shortcuts + external open requests.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (openRef.current) close();
        else show();
        return;
      }
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
      if (e.key === "/" && !typing && !openRef.current) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, show);
    };
  }, [show, close]);

  // Focus the input and lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function run(cmd: Command | undefined) {
    if (!cmd) return;
    setOpen(false);
    void cmd.run({ push: router.push, flash });
  }

  function onInputKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  }

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4">
          <div className="absolute inset-0 bg-bg/70 backdrop-blur-sm" onClick={close} aria-hidden="true" />

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative w-full max-w-md rounded-xl border border-line-strong bg-bg shadow-2xl overflow-hidden motion-safe:animate-[palette-in_150ms_ease-out]"
          >
            <div className="flex items-center gap-2.5 px-4 border-b border-line">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-subtle shrink-0" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="M20 20l-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIndex(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
                className="flex-1 bg-transparent py-3.5 text-[14px] text-fg placeholder:text-subtle outline-none"
              />
              <kbd className="text-[10px] font-mono text-subtle border border-line rounded px-1.5 py-0.5">esc</kbd>
            </div>

            <ul id="palette-list" role="listbox" className="max-h-80 overflow-y-auto py-2">
              {results.length === 0 && (
                <li className="px-4 py-6 text-center text-[12.5px] text-subtle">No results for “{query}”</li>
              )}
              {results.map((c, i) => (
                <li key={c.id} role="presentation">
                  {(i === 0 || results[i - 1].group !== c.group) && (
                    <p className="px-4 pt-2 pb-1 text-[10px] font-mono uppercase tracking-[0.08em] text-subtle">
                      {c.group}
                    </p>
                  )}
                  <div
                    id={`cmd-${c.id}`}
                    role="option"
                    aria-selected={i === index}
                    onMouseMove={() => setIndex(i)}
                    onClick={() => run(c)}
                    className={`mx-2 flex items-center justify-between gap-4 rounded-md px-2.5 py-2 text-[13px] cursor-pointer transition-colors ${
                      i === index ? "bg-fg/[0.06] text-fg" : "text-fg-2"
                    }`}
                  >
                    <span>{c.label}</span>
                    {c.hint && <span className="text-[11px] font-mono text-subtle truncate">{c.hint}</span>}
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4 px-4 py-2 border-t border-line text-[10.5px] font-mono text-subtle">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span className="ml-auto">/ or Ctrl K</span>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      <div
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-fg text-bg text-[12px] px-4 py-2 shadow-lg transition-all duration-300 ${
          toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        {toast}
      </div>
    </>
  );
}
