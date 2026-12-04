"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { WORKJOURNEY } from "./data/work-journey";
import { PROJECTS } from "./data/projects";
import { EDUCATION } from "./data/education";
import { trackSpotlight } from "../components/spotlight";
import Scramble from "../components/scramble";
import Stats from "../components/stats";
import FocusSkills, { SKILL_COUNT } from "../components/focus-skills";
import SkillIcon from "../components/skill-icon";
import EducationTab from "./education-tab";
import ProjectGallery from "../components/project-gallery";

const TABS = ["work", "projects", "skills", "education"] as const;
const COUNTS: Record<(typeof TABS)[number], number> = {
  work: WORKJOURNEY.length,
  projects: PROJECTS.length,
  skills: SKILL_COUNT,
  education: EDUCATION.length,
};
type Tab = (typeof TABS)[number];

/** Timeline dot: hollow until scrolled past, then filled (with a pop). */
function TimelineDot({ current }: { current: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const passed = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const on = passed || current;
  return (
    <span ref={ref} className="relative flex w-1.5 h-1.5 shrink-0" aria-hidden="true">
      {current && <span className="absolute inset-0 rounded-full bg-accent/50 motion-safe:animate-ping" />}
      <span
        className={`relative w-1.5 h-1.5 rounded-full border transition-all duration-500 ${
          current ? "bg-accent border-accent" : on ? "bg-fg border-fg scale-100" : "bg-bg border-faint scale-75"
        } ${passed && !current ? "motion-safe:animate-[dot-pop_0.5s_ease-out]" : ""}`}
      />
    </span>
  );
}

/**
 * The role list with its timeline rail; the accent part fills as you scroll
 * down the roles. The list owns its ref and the scroll tracking in the same
 * component (framer needs the ref ready when tracking starts), and it mounts
 * with the Work tab, so tracking is fresh every time — tracking from the page
 * kept measuring the old, removed list and showed the rail already full.
 */
function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  // Full once the list's end reaches the bottom of the screen, so the rail is
  // complete when you've scrolled to the last role.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end end"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <ol ref={ref} className="relative">
      <span aria-hidden="true" className="absolute left-[2.5px] top-8 bottom-8 w-px bg-line" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : fill }}
        className="absolute left-[2.5px] top-8 bottom-8 w-px bg-accent/70 origin-top"
      />
      {children}
    </ol>
  );
}

const tagClass =
  "inline-flex items-center gap-1.5 text-[11px] font-mono border px-[7px] py-[2px] rounded-[3px] transition-colors";

export default function MyWork() {
  const [tab, setTab] = useState<Tab>("work");
  const [filter, setFilter] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabBarRef = useRef<HTMLDivElement>(null);

  // Focus: one role at a time gets a card behind it and the others step back.
  // - Mouse: the role under the pointer wins (hoverRole).
  // - Otherwise: the role under a "reading line" 40% down the screen. Roles
  //   sit edge to edge, so the line is always inside exactly one — no gaps,
  //   no flicker. Recomputed every scroll frame.
  const roleRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [scrollRole, setScrollRole] = useState(0);
  const [hoverRole, setHoverRole] = useState<number | null>(null);
  const activeRole = hoverRole ?? scrollRole;
  useEffect(() => {
    if (tab !== "work") return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const els = roleRefs.current.filter(Boolean) as HTMLLIElement[];
      if (!els.length) return;
      const doc = document.documentElement;
      // At the very bottom the last role may never reach the line — pick it.
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        setScrollRole(els.length - 1);
        return;
      }
      const line = window.innerHeight * 0.4;
      let pick = line < els[0].getBoundingClientRect().top ? 0 : els.length - 1;
      for (let i = 0; i < els.length; i++) {
        const r = els[i].getBoundingClientRect();
        if (r.top <= line && r.bottom > line) {
          pick = i;
          break;
        }
      }
      setScrollRole(pick);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [tab]);

  // Deep links: #work, #projects, #skills, #education, #skill=<tag> (filters
  // roles), #<job id> (scrolls to that role).
  useEffect(() => {
    const applyHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash) return;
      if (hash.startsWith("skill=")) {
        setTab("work");
        setFilter(hash.slice("skill=".length));
        // Coming from the Skills tab further down: bring the role list into view.
        requestAnimationFrame(() =>
          tabBarRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
        );
        return;
      }
      if ((TABS as readonly string[]).includes(hash)) {
        setTab(hash as Tab);
        return;
      }
      const i = WORKJOURNEY.findIndex((j) => j.id === hash);
      if (i === -1) return;
      setTab("work");
      requestAnimationFrame(() =>
        document.getElementById(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
      );
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [reduce]);

  // Switch tab and reflect it in the URL so the view can be shared.
  // If you switch tabs while scrolled down past the tab bar, jump back to the
  // top of the new tab instead of landing somewhere in its middle.
  const selectTab = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
    const bar = tabBarRef.current;
    if (bar && bar.getBoundingClientRect().top < 0) {
      requestAnimationFrame(() => bar.scrollIntoView({ behavior: "auto", block: "start" }));
    }
  };

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = TABS.indexOf(tab);
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    selectTab(TABS[next]);
    tabRefs.current[next]?.focus();
  };

  const matches = filter ? WORKJOURNEY.filter((j) => j.skills.includes(filter)).length : 0;

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-12 md:py-16">
      {/* Heading, with the highlight numbers alongside it (below it on phones) */}
      <div className="mb-10 md:mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em] mb-2">
            <Scramble text="What I do" />
          </p>
          <h1 className="text-[24px] md:text-[28px] font-light text-fg tracking-[-0.03em]">
            Things I&apos;ve been trusted with.
          </h1>
        </div>
        <Stats />
      </div>

      {/* Tab bar + work controls */}
      <div ref={tabBarRef} className="scroll-mt-16 flex items-end justify-between border-b border-line mb-6">
        <div role="tablist" aria-label="What I do sections" className="flex" onKeyDown={onTabKey}>
          {TABS.map((t, i) => (
            <button
              key={t}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              aria-selected={tab === t}
              tabIndex={tab === t ? 0 : -1}
              onClick={() => selectTab(t)}
              className={`relative text-[12px] font-mono uppercase tracking-[0.08em] pb-3 mr-4 sm:mr-7 last:mr-0 transition-colors duration-150 cursor-pointer ${
                tab === t ? "text-fg" : "text-subtle hover:text-fg-2"
              }`}
            >
              {t}
              {/* Counts only from sm up — four tabs plus counts don't fit a phone */}
              <span className="hidden sm:inline ml-1.5 text-faint">{COUNTS[t]}</span>
              {tab === t && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute left-0 right-0 -bottom-px h-[1.5px] bg-accent"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Work tab: timeline accordion */}
      {tab === "work" && (
        <>
          <div aria-live="polite">
            {filter && (
              <p className="text-[12px] font-mono text-fg-2 mb-4">
                {matches} of {WORKJOURNEY.length} roles used <span className="text-accent">{filter}</span>
                <button
                  type="button"
                  onClick={() => setFilter(null)}
                  className="ml-2 text-subtle hover:text-fg cursor-pointer"
                >
                  clear ×
                </button>
              </p>
            )}
          </div>

          <Timeline>
            {WORKJOURNEY.map((job, i) => {
              const dim = filter !== null && !job.skills.includes(filter);
              const active = activeRole === i;
              return (
                <li
                  key={job.id}
                  id={job.id}
                  ref={(el) => {
                    roleRefs.current[i] = el;
                  }}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHoverRole(i)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setHoverRole(null)}
                  className={`relative isolate scroll-mt-20 py-7 pl-5 md:pl-0 flex flex-col gap-3 md:grid md:grid-cols-[180px_1fr] md:gap-x-12 transition-opacity duration-300 ${
                    dim ? "opacity-30" : active ? "" : "opacity-55"
                  }`}
                >
                  {/* Focus card: fades and grows in behind the active role's content */}
                  <span
                    aria-hidden="true"
                    className={`absolute -z-10 inset-y-2 left-2 -right-3 md:left-[204px] md:-right-5 rounded-xl border transition-all duration-300 ease-out ${
                      active
                        ? "opacity-100 scale-100 border-line-strong bg-fg/[0.025] shadow-[0_8px_30px_-12px_rgb(0_0_0/0.12)]"
                        : "opacity-0 scale-[0.97] border-transparent"
                    }`}
                  />
                  {/* Period + Company. Stacked (mobile): content is indented so the
                      rail at the far left never runs through text; the dot sits on it. */}
                  <div className="-ml-5 md:ml-0 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 md:flex-col md:gap-0.5 md:pt-0.5">
                    <span className="flex items-center gap-[14px] md:gap-2 whitespace-nowrap text-[12px] text-subtle font-mono leading-[1.5]">
                      <TimelineDot current={i === 0} />
                      {job.period[0]} – {job.period[1]}
                    </span>
                    <span className="text-[12.5px] text-subtle basis-full md:basis-auto pl-5 md:pl-3.5">{job.company}</span>
                  </div>

                  {/* Role, summary, wins (title + one-line detail), tags — all visible, no clicks needed */}
                  <div>
                    <h2
                      className={`text-[14.5px] md:text-[15px] font-medium mb-1 tracking-[-0.01em] transition-colors duration-300 ${
                        active ? "text-accent" : "text-fg"
                      }`}
                    >
                      {job.role}
                    </h2>
                    <p className="text-[13.5px] text-muted leading-[1.7]">{job.summary}</p>

                    {/* Phones get the titles only; the one-line details join from md up */}
                    <ul className="mt-3 space-y-1 md:space-y-2">
                      {job.highlights.map((h) => (
                        <li key={h.title} className="flex gap-2.5">
                          <span className="mt-[10px] w-2 h-px shrink-0 bg-accent" aria-hidden="true" />
                          <span className="min-w-0 text-[13.5px] leading-[1.6]">
                            <span className="text-fg-2">{h.title}</span>
                            <span className="hidden md:block text-[12.5px] text-subtle">{h.detail}</span>
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Tags: plain spaced words on phones, boxed chips with logos from md up */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 md:gap-1.5 mt-3 md:mt-4">
                      {job.skills.map((skill) => {
                        const active = filter === skill;
                        return (
                          <span key={skill} className="inline-flex items-center">
                            <button
                              type="button"
                              aria-pressed={active}
                              onClick={() => setFilter(active ? null : skill)}
                              title={active ? "Clear filter" : `Show roles that used ${skill}`}
                              className={`inline-flex items-center gap-1.5 text-[11px] font-mono rounded-[3px] transition-colors cursor-pointer md:border md:px-[7px] md:py-[2px] ${
                                active
                                  ? "text-accent underline underline-offset-4 md:no-underline md:border-accent md:bg-accent md:text-bg"
                                  : "text-subtle md:text-muted md:border-line-strong hover:text-fg md:hover:border-fg/40"
                              }`}
                            >
                              <SkillIcon name={skill} className="hidden md:block w-3 h-3" />
                              {skill}
                            </button>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </li>
              );
            })}
          </Timeline>
        </>
      )}

      {/* Projects tab */}
      {tab === "projects" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-8">
          {PROJECTS.map((project) => (
            <div
              key={project.name}
              onMouseMove={trackSpotlight}
              className="spotlight group relative rounded-lg border border-line p-5 hover:border-line-strong hover:-translate-y-0.5 hover:shadow-sm transition-all duration-300"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 mb-2">
                <h2 className="text-[15px] font-medium text-fg tracking-[-0.01em]">{project.name}</h2>
                <span className="text-[11.5px] text-subtle font-mono whitespace-nowrap">
                  {project.type} · {project.year}
                </span>
              </div>
              <p className="text-[13.5px] text-muted leading-[1.7] mb-3">{project.description}</p>
              {project.gallery && (
                <div className="mb-4">
                  <ProjectGallery slides={project.gallery} name={project.name} />
                </div>
              )}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.skills.map((skill) => (
                  <span key={skill} className={`${tagClass} border-line-strong text-muted`}>
                    <SkillIcon name={skill} className="w-3 h-3" />
                    {skill}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-mono text-subtle hover:text-fg transition-colors flex items-center gap-1"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  Live
                </a>
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-mono text-subtle hover:text-fg transition-colors flex items-center gap-1"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills tab: focus areas + skill chips (moved here from the home page) */}
      {tab === "skills" && (
        <div className="mt-8">
          <FocusSkills />
        </div>
      )}

      {/* Education tab: featured degree + program cards */}
      {tab === "education" && <EducationTab />}
    </div>
  );
}
