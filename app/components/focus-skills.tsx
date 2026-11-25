"use client";

import { useState, type PointerEvent } from "react";
import { trackSpotlight } from "./spotlight";

const FOCUS: { title: string; body: string; skills: string[] }[] = [
  {
    title: "Enterprise & IBM Maximo",
    body: "Custom modules, workflow automation, and integrations for the energy sector — including a field app for QR stock opname and work orders.",
    skills: ["IBM Maximo", "MAXREST & OSLC APIs", "BIRT Reporting", "Java", "SQL", "IBM DB2", "React", "Express", "Node.js", "TypeScript"],
  },
  {
    title: "Retail & POS",
    body: "Cashier and self-checkout POS used across AEON outlets in Malaysia, with promotions, vouchers, and real-time reporting.",
    skills: ["Laravel", "PHP", "Angular", "Ionic", "TypeScript", "MySQL", "SQL", "RESTful APIs"],
  },
  {
    title: "Web interfaces",
    body: "Responsive, maintainable frontends — like a 30-page redesign and multi-vendor checkout for a US auction platform.",
    skills: ["React", "Next.js", "Vue.js", "Angular", "Mantine UI", "Tailwind CSS", "CSS/SCSS", "JavaScript", "TypeScript"],
  },
];

const SKILLS: { cat: string; list: string[] }[] = [
  { cat: "Languages", list: ["PHP", "Java", "JavaScript", "TypeScript", "Go", "SQL"] },
  { cat: "Frontend", list: ["React", "Next.js", "Angular", "Vue.js", "Ionic", "Tailwind CSS", "Mantine UI", "CSS/SCSS"] },
  { cat: "Backend", list: ["Laravel", "Node.js", "Express", "RESTful APIs"] },
  { cat: "Enterprise", list: ["IBM Maximo", "MAXREST & OSLC APIs", "BIRT Reporting"] },
  { cat: "Databases", list: ["MySQL", "PostgreSQL", "IBM DB2"] },
  { cat: "Tools", list: ["Git", "Figma"] },
];

/** Where skills that aren't tied to one focus area come from. */
const NOTES: Record<string, string> = {
  Go: "Hacktiv8 Golang Backend program",
  PostgreSQL: "personal projects on Supabase",
  Git: "everyday tooling",
  Figma: "everyday tooling",
};

/** Run `fn` only for real mouse pointers (touch uses click instead). */
const mouseOnly = (fn: () => void) => (e: PointerEvent) => {
  if (e.pointerType === "mouse") fn();
};

/**
 * "What I do" cards + skills, linked both ways:
 * - hover/focus/tap a card → its skills light up
 * - hover/focus/tap a skill → the areas that use it light up
 */
export default function FocusSkills() {
  const [card, setCard] = useState<number | null>(null);
  const [skill, setSkill] = useState<string | null>(null);

  const pickCard = (i: number | null) => {
    setCard(i);
    setSkill(null);
  };
  const pickSkill = (s: string | null) => {
    setSkill(s);
    setCard(null);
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
      <section className="mb-14" aria-labelledby="what-i-do">
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <p id="what-i-do" className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em]">
            What I do
          </p>
          <p className="text-[11.5px] text-subtle font-mono hidden sm:block">
            hover a card or a skill — they&apos;re linked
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
                onFocus={() => pickCard(i)}
                onBlur={() => pickCard(null)}
                onClick={() => pickCard(i)}
                className={`spotlight group relative overflow-hidden flex flex-col items-start text-left rounded-lg border p-5 transition-all duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-bg focus-visible:ring-line-strong ${
                  on ? "border-fg/25 bg-fg/[0.025] md:-translate-y-1 shadow-sm" : "border-line hover:border-line-strong"
                } ${dim ? "opacity-40" : ""}`}
              >
                <span
                  className={`absolute left-0 top-0 h-[2px] transition-all duration-500 ease-out ${
                    on ? "w-full bg-fg" : "w-10 bg-faint"
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-mono text-subtle">0{i + 1}</span>
                <h2 className="text-[15.5px] font-medium text-fg tracking-[-0.01em] mt-2 mb-2">{f.title}</h2>
                <p className="text-[13.5px] text-muted leading-[1.65]">{f.body}</p>
                <p className={`text-[11.5px] font-mono mt-auto pt-4 transition-colors ${on ? "text-fg" : "text-subtle"}`}>
                  {usesSkill ? `uses ${skill}` : `${f.skills.length} skills ${card === i ? "highlighted ↓" : "→"}`}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="skills">
        <div className="flex items-baseline justify-between gap-4 mb-3 min-h-[18px]">
          <p id="skills" className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em]">
            Skills
          </p>
          <p aria-live="polite" className="flex items-center gap-2 text-[11.5px] font-mono text-fg-2 text-right">
            {caption}
            {caption && (
              <button
                type="button"
                onClick={() => pickCard(null)}
                aria-label="Clear highlight"
                className="text-subtle hover:text-fg cursor-pointer"
              >
                ×
              </button>
            )}
          </p>
        </div>

        <div className="border-t border-line">
          {SKILLS.map(({ cat, list }) => (
            <div
              key={cat}
              className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-0 py-3 border-b border-line"
            >
              <span className="sm:w-28 shrink-0 text-[11px] text-subtle font-mono uppercase tracking-[0.08em]">
                {cat}
              </span>
              <ul className="flex flex-wrap gap-1.5">
                {list.map((s) => {
                  const lit = activeCard ? activeCard.skills.includes(s) : skill === s;
                  const dim = activeCard !== null && !lit;
                  return (
                    <li key={s}>
                      <button
                        type="button"
                        aria-pressed={skill === s}
                        onPointerEnter={mouseOnly(() => pickSkill(s))}
                        onPointerLeave={mouseOnly(() => pickSkill(null))}
                        onFocus={() => pickSkill(s)}
                        onBlur={() => pickSkill(null)}
                        onClick={() => pickSkill(s)}
                        className={`text-[12.5px] px-2 py-[3px] rounded-md border transition-all duration-300 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-fg/40 ${
                          lit
                            ? "border-fg/40 bg-fg/[0.05] text-fg -translate-y-px"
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
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
