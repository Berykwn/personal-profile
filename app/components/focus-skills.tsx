"use client";

import Link from "next/link";
import { useState, type FocusEvent, type PointerEvent } from "react";
import { trackSpotlight } from "./spotlight";
import Scramble from "./scramble";
import { WORKJOURNEY } from "../my-work/data/work-journey";

const FOCUS: { title: string; body: string; skills: string[] }[] = [
  {
    title: "Enterprise & IBM Maximo",
    body: "Maximo modules, workflows, and integrations for the energy sector.",
    skills: ["IBM Maximo", "MAXREST & OSLC APIs", "BIRT Reporting", "Java", "SQL", "IBM DB2", "React", "Express", "Node.js", "TypeScript"],
  },
  {
    title: "Retail & POS",
    body: "Cashier and self-checkout POS for AEON outlets in Malaysia.",
    skills: ["Laravel", "PHP", "Angular", "Ionic", "TypeScript", "MySQL", "SQL", "RESTful APIs"],
  },
  {
    title: "Web interfaces",
    body: "Responsive frontends for international platforms.",
    skills: ["React", "Next.js", "Vue.js", "Angular", "Mantine UI", "Tailwind CSS", "CSS/SCSS", "JavaScript", "TypeScript"],
  },
];

// Same order as the CV (languages, frontend, backend, enterprise, databases, tools).
const SKILLS = [
  "PHP", "Java", "JavaScript", "TypeScript", "Go", "SQL",
  "React", "Next.js", "Angular", "Vue.js", "Ionic", "Tailwind CSS", "Mantine UI", "CSS/SCSS",
  "Laravel", "Node.js", "Express", "RESTful APIs",
  "IBM Maximo", "MAXREST & OSLC APIs", "BIRT Reporting",
  "MySQL", "PostgreSQL", "IBM DB2",
  "Git", "Figma",
];

/** Where skills that aren't tied to one focus area come from. */
const NOTES: Record<string, string> = {
  Go: "Hacktiv8 Golang Backend program",
  PostgreSQL: "personal projects on Supabase",
  Git: "everyday tooling",
  Figma: "everyday tooling",
};

/** Home skill names that are spelled differently in the Work page's role tags. */
const ROLE_TAG_ALIAS: Record<string, string> = {
  "IBM DB2": "SQL DB2",
  "BIRT Reporting": "BIRT",
  "MAXREST & OSLC APIs": "MAXREST",
};

const roleTag = (s: string) => ROLE_TAG_ALIAS[s] ?? s;
const rolesUsing = (s: string) => WORKJOURNEY.filter((j) => j.skills.includes(roleTag(s))).length;

/** Run `fn` only for real mouse pointers (touch uses click instead). */
const mouseOnly = (fn: () => void) => (e: PointerEvent) => {
  if (e.pointerType === "mouse") fn();
};

/**
 * Run `fn` only for keyboard focus. A tap also focuses the button (on Android)
 * right before its click, which would otherwise fight the click's toggle.
 */
const keyboardOnly = (fn: () => void) => (e: FocusEvent<HTMLElement>) => {
  if (e.currentTarget.matches(":focus-visible")) fn();
};

/**
 * "What I do" cards + skills, linked both ways:
 * - hover/focus/tap a card → its skills light up
 * - hover/focus a skill → the areas that use it light up
 * - click a skill → pin it, with a link to the roles that used it
 */
export default function FocusSkills() {
  const [card, setCard] = useState<number | null>(null);
  const [hoverSkill, setHoverSkill] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);

  // A hovered card wins; otherwise a hovered skill, otherwise the pinned one.
  const skill = card === null ? (hoverSkill ?? pinned) : null;

  const pickCard = (i: number | null) => {
    setCard(i);
    setHoverSkill(null);
  };
  const clearAll = () => {
    setCard(null);
    setHoverSkill(null);
    setPinned(null);
  };

  const activeCard = card === null ? null : FOCUS[card];
  const areasForSkill = skill ? FOCUS.filter((f) => f.skills.includes(skill)).map((f) => f.title) : [];

  const caption = activeCard
    ? `${activeCard.title} · ${activeCard.skills.length} skills`
    : skill
      ? `${skill} → ${areasForSkill.length ? areasForSkill.join(" · ") : NOTES[skill] ?? ""}`
      : null;

  return (
    <>
      <section className="mb-16" aria-labelledby="what-i-do">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <p id="what-i-do" className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em]">
            <Scramble text="What I do" />
          </p>
          <p className="text-[11.5px] text-subtle font-mono">
            <span className="touch:hidden">hover a card or a skill · click a skill to pin it</span>
            <span className="can-hover:hidden">tap a card or a skill</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {FOCUS.map((f, i) => {
            const usesSkill = skill !== null && f.skills.includes(skill);
            const on = card === i || usesSkill;
            const dim = skill !== null && !usesSkill;
            return (
              <button
                key={f.title}
                type="button"
                aria-pressed={card === i}
                onMouseMove={trackSpotlight}
                onPointerEnter={mouseOnly(() => pickCard(i))}
                onPointerLeave={mouseOnly(() => pickCard(null))}
                onFocus={keyboardOnly(() => pickCard(i))}
                onBlur={keyboardOnly(() => pickCard(null))}
                onClick={(e) => {
                  // Mouse already selected it on hover; touch/keyboard taps toggle.
                  if ((e.nativeEvent as globalThis.PointerEvent).pointerType === "mouse") pickCard(i);
                  else pickCard(card === i ? null : i);
                }}
                className={`spotlight group relative overflow-hidden flex flex-col items-start text-left rounded-lg border p-5 transition-all duration-300 cursor-pointer outline-none active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg focus-visible:ring-line-strong ${
                  on ? "border-fg/25 bg-fg/[0.025] md:-translate-y-1 shadow-sm" : "border-line hover:border-line-strong"
                } ${dim ? "opacity-40" : ""}`}
              >
                <span
                  className={`absolute left-0 top-0 h-[2px] transition-all duration-500 ease-out ${
                    on ? "w-full bg-accent" : "w-10 bg-faint"
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-mono text-subtle">0{i + 1}</span>
                <h2 className="text-[15.5px] font-medium text-fg tracking-[-0.01em] mt-2 mb-2">{f.title}</h2>
                <p className="text-[13.5px] text-muted leading-[1.65]">{f.body}</p>
                <p className={`text-[11.5px] font-mono mt-auto pt-4 transition-colors ${on ? "text-fg" : "text-subtle"}`}>
                  {usesSkill
                    ? `uses ${skill}`
                    : card === i
                      ? `${f.skills.length} skills highlighted ↓`
                      : `${f.skills.length} skills →`}
                </p>
                {/* Stacked layout: the skill list is a screen away, so show it right here. */}
                <span
                  className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out w-full ${
                    card === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                  aria-hidden={card !== i}
                >
                  <span className="overflow-hidden">
                    <span className="flex flex-wrap gap-1 pt-3">
                      {f.skills.map((s) => (
                        <span key={s} className="text-[11.5px] font-mono text-fg-2 border border-line rounded px-1.5 py-0.5">
                          {s}
                        </span>
                      ))}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="skills">
        <div className="flex items-baseline justify-between gap-4 mb-3 min-h-[18px]">
          <p id="skills" className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em]">
            <Scramble text="Skills" />
          </p>
          <p aria-live="polite" className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-[11.5px] font-mono text-fg-2 text-right">
            {caption}
            {skill && rolesUsing(skill) > 0 && (
              <Link
                href={`/my-work#skill=${encodeURIComponent(roleTag(skill))}`}
                className="text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent"
              >
                see {rolesUsing(skill)} {rolesUsing(skill) === 1 ? "role" : "roles"} →
              </Link>
            )}
            {caption && (
              <button
                type="button"
                onClick={clearAll}
                aria-label="Clear highlight"
                className="text-subtle hover:text-fg cursor-pointer"
              >
                ×
              </button>
            )}
          </p>
        </div>

        <ul className="flex flex-wrap gap-1.5 border-t border-line pt-4">
          {SKILLS.map((s) => {
            const lit = activeCard ? activeCard.skills.includes(s) : skill === s;
            const dim = activeCard !== null && !lit;
            return (
              <li key={s}>
                <button
                  type="button"
                  aria-pressed={pinned === s}
                  // When a card lights its skills, they come on in a quick wave.
                  style={{ transitionDelay: lit && activeCard ? `${activeCard.skills.indexOf(s) * 35}ms` : "0ms" }}
                  onPointerEnter={mouseOnly(() => setHoverSkill(s))}
                  onPointerLeave={mouseOnly(() => setHoverSkill(null))}
                  onFocus={keyboardOnly(() => setHoverSkill(s))}
                  onBlur={() => setHoverSkill(null)}
                  onClick={() => {
                    setCard(null);
                    setPinned((p) => (p === s ? null : s));
                  }}
                  className={`text-[13px] px-2.5 py-1 rounded-md border transition-all duration-300 cursor-pointer outline-none active:scale-95 focus-visible:ring-1 focus-visible:ring-fg/40 ${
                    pinned === s && !activeCard
                      ? "border-accent bg-accent text-bg"
                      : lit
                      ? "border-accent/50 bg-accent/[0.07] text-fg -translate-y-px"
                      : dim
                        ? "border-line text-subtle opacity-40"
                        : "border-line text-fg-2 hover:border-line-strong"
                  }`}
                >
                  {s}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
