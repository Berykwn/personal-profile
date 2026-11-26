"use client";

import { useState } from "react";
import { EMAIL } from "./socials";

const TOPICS = ["Full-time role", "Freelance project", "Just saying hi"] as const;

/**
 * Tiny composer: pick a topic, write a line, and it opens the visitor's email
 * app with subject and body already filled in. No backend, nothing stored.
 */
export default function QuickMessage() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>(TOPICS[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const subject = `${topic} — via your portfolio`;
  const body = `Hi Berry,\n\n${message.trim() || "…"}\n\n${name.trim() ? `— ${name.trim()}` : ""}`;
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const ready = message.trim().length > 0;

  const field =
    "w-full bg-transparent border border-line rounded-md px-3 py-2.5 text-[14px] text-fg placeholder:text-subtle outline-none transition-colors focus:border-accent/60";

  return (
    <section aria-labelledby="quick-note" className="mt-14">
      <p id="quick-note" className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em] mb-4">
        Or write a quick note
      </p>

      <div role="radiogroup" aria-label="Topic" className="flex flex-wrap gap-1.5 mb-4">
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={topic === t}
            onClick={() => setTopic(t)}
            className={`text-[13px] px-3 py-1.5 rounded-full border transition-all duration-200 cursor-pointer active:scale-95 ${
              topic === t ? "border-accent bg-accent text-bg" : "border-line text-fg-2 hover:border-line-strong"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-2.5">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          aria-label="Your name"
          className={field}
        />
        <div className="relative">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 600))}
            placeholder="What would you like to talk about?"
            aria-label="Message"
            rows={4}
            className={`${field} resize-none leading-[1.6]`}
          />
          <span className="absolute right-3 bottom-2.5 text-[10.5px] font-mono text-subtle tabular-nums">
            {message.length}/600
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
        <p className="text-[11.5px] font-mono text-subtle truncate max-w-full" aria-live="polite">
          subject: <span className="text-fg-2">{subject}</span>
        </p>
        <a
          href={ready ? href : undefined}
          aria-disabled={!ready}
          className={`group inline-flex items-center gap-2 text-[14px] font-medium rounded-full px-4 py-2 transition-all duration-300 ${
            ready
              ? "text-bg bg-fg hover:opacity-85 active:scale-95"
              : "text-subtle border border-line cursor-not-allowed"
          }`}
        >
          Open in email app
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      </div>
    </section>
  );
}
