"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { WORKJOURNEY } from "./data/work-journey";
import { PROJECTS } from "./data/projects";
import { EDUCATION } from "./data/education";
import { trackSpotlight } from "../components/spotlight";
import Scramble from "../components/scramble";

const TABS = ["work", "projects", "education"] as const;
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

const tagClass =
  "text-[11px] font-mono border px-[7px] py-[2px] rounded-[3px] transition-colors";

export default function MyWork() {
  const [tab, setTab] = useState<Tab>("work");
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const [filter, setFilter] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const railFill = useSpring(timelineProgress, { stiffness: 120, damping: 30 });

  // Deep links: #work, #projects, #education, #skill=<tag> (filters roles),
  // #<job id> (opens and scrolls to that role).
  useEffect(() => {
    const applyHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash) return;
      if (hash.startsWith("skill=")) {
        setTab("work");
        setFilter(hash.slice("skill=".length));
        return;
      }
      if (hash === "projects" || hash === "work" || hash === "education") {
        setTab(hash);
        return;
      }
      const i = WORKJOURNEY.findIndex((j) => j.id === hash);
      if (i === -1) return;
      setTab("work");
      setOpen((prev) => new Set(prev).add(i));
      requestAnimationFrame(() =>
        document.getElementById(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
      );
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [reduce]);

  // Switch tab and reflect it in the URL so the view can be shared.
  const selectTab = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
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

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const allOpen = open.size === WORKJOURNEY.length;
  const matches = filter ? WORKJOURNEY.filter((j) => j.skills.includes(filter)).length : 0;

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-12 md:py-16">
      <div className="mb-10 md:mb-12">
        <p className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em] mb-2">
          <Scramble text="Experience" />
        </p>
        <h1 className="text-[24px] md:text-[28px] font-light text-fg tracking-[-0.03em]">
          Things I&apos;ve been trusted with.
        </h1>
      </div>

      {/* Tab bar + work controls */}
      <div className="flex items-end justify-between border-b border-line mb-6">
        <div role="tablist" aria-label="Experience sections" className="flex" onKeyDown={onTabKey}>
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
              className={`relative text-[12px] font-mono uppercase tracking-[0.08em] pb-3 mr-5 sm:mr-7 transition-colors duration-150 cursor-pointer ${
                tab === t ? "text-fg" : "text-subtle hover:text-fg-2"
              }`}
            >
              {t}
              <span className="ml-1.5 text-faint">
                {t === "work" ? WORKJOURNEY.length : t === "projects" ? PROJECTS.length : EDUCATION.length}
              </span>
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

        {tab === "work" && (
          <button
            type="button"
            onClick={() => setOpen(allOpen ? new Set() : new Set(WORKJOURNEY.map((_, i) => i)))}
            className="hidden sm:block text-[11.5px] font-mono text-subtle hover:text-fg transition-colors pb-3 cursor-pointer"
          >
            {allOpen ? "collapse all −" : "expand all +"}
          </button>
        )}
      </div>

      {/* Work tab: timeline accordion */}
      {tab === "work" && (
        <>
          <div className="min-h-[28px] mb-2 flex items-center" aria-live="polite">
            {filter ? (
              <p className="text-[12px] font-mono text-fg-2">
                {matches} of {WORKJOURNEY.length} roles used <span className="text-accent">{filter}</span>
                <button
                  type="button"
                  onClick={() => setFilter(null)}
                  className="ml-2 text-subtle hover:text-fg cursor-pointer"
                >
                  clear ×
                </button>
              </p>
            ) : (
              <p className="text-[11.5px] font-mono text-subtle">tip: click a tag to filter roles by skill</p>
            )}
          </div>

          <ol ref={timelineRef} className="relative">
            {/* Rail through the dots; fills as you scroll down the roles */}
            <span aria-hidden="true" className="absolute left-[2.5px] top-8 bottom-8 w-px bg-line" />
            <motion.span
              aria-hidden="true"
              style={{ scaleY: reduce ? 1 : railFill }}
              className="absolute left-[2.5px] top-8 bottom-8 w-px bg-accent/70 origin-top"
            />
            {WORKJOURNEY.map((job, i) => {
              const isOpen = open.has(i);
              const dim = filter !== null && !job.skills.includes(filter);
              return (
                <li
                  key={job.id}
                  id={job.id}
                  className={`scroll-mt-20 py-6 border-t border-line last:border-b flex flex-col gap-3 md:grid md:grid-cols-[180px_1fr] md:gap-x-12 transition-opacity duration-300 ${
                    dim ? "opacity-30" : ""
                  }`}
                >
                  {/* Period + Company */}
                  <div className="flex items-baseline gap-3 md:flex-col md:gap-0.5 md:pt-0.5">
                    <span className="flex items-center gap-2 text-[12px] text-subtle font-mono leading-[1.5]">
                      <TimelineDot current={i === 0} />
                      {job.period[0]} – {job.period[1]}
                    </span>
                    <span className="text-[12.5px] text-subtle md:pl-3.5">{job.company}</span>
                  </div>

                  {/* Role + summary (toggle) + details */}
                  <div>
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      aria-expanded={isOpen}
                      aria-controls={`${job.id}-details`}
                      className="group w-full text-left flex items-start justify-between gap-4 cursor-pointer"
                    >
                      <span>
                        <span className="block text-[14.5px] md:text-[15px] font-medium text-fg mb-1 tracking-[-0.01em] group-hover:underline underline-offset-4 decoration-fg/20">
                          {job.role}
                        </span>
                        <span className="block text-[13.5px] text-muted leading-[1.7]">{job.summary}</span>
                      </span>
                      <span
                        className={`mt-0.5 shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-line text-subtle group-hover:text-fg group-hover:border-line-strong transition-all duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
                          <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="details"
                          id={`${job.id}-details`}
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduce ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <ul className="space-y-2.5 pt-4">
                            {job.highlights.map((h, k) => (
                              <motion.li
                                key={h}
                                initial={reduce ? false : { opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.25, delay: 0.05 + k * 0.05 }}
                                className="flex gap-3 text-[13.5px] text-fg-2 leading-[1.7]"
                              >
                                <span className="mt-[9px] w-1 h-1 rounded-full shrink-0 bg-subtle" aria-hidden="true" />
                                {h}
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {job.skills.map((skill) => {
                        const active = filter === skill;
                        return (
                          <button
                            key={skill}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setFilter(active ? null : skill)}
                            title={active ? "Clear filter" : `Show roles that used ${skill}`}
                            className={`${tagClass} cursor-pointer ${
                              active
                                ? "border-accent bg-accent text-bg"
                                : "border-line-strong text-muted hover:text-fg hover:border-fg/40"
                            }`}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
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
              <div className="flex items-baseline justify-between mb-2">
                <h2 className="text-[15px] font-medium text-fg tracking-[-0.01em]">{project.name}</h2>
                <span className="text-[11.5px] text-subtle font-mono">
                  {project.type} · {project.year}
                </span>
              </div>
              <p className="text-[13.5px] text-muted leading-[1.7] mb-3">{project.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.skills.map((skill) => (
                  <span key={skill} className={`${tagClass} border-line-strong text-muted`}>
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

      {/* Education tab */}
      {tab === "education" && (
        <ol className="mt-8">
          {EDUCATION.map((e) => (
            <li
              key={e.title}
              className="py-6 border-t border-line last:border-b flex flex-col gap-2 md:grid md:grid-cols-[180px_1fr] md:gap-x-12"
            >
              <span className="text-[12px] text-subtle font-mono leading-[1.5] md:pt-0.5">{e.period}</span>
              <div>
                <h2 className="text-[14.5px] md:text-[15px] font-medium text-fg tracking-[-0.01em]">{e.title}</h2>
                <p className="text-[13.5px] text-muted mt-0.5">{e.place}</p>
                <p className="text-[13.5px] text-fg-2 leading-[1.7] mt-2">{e.note}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
