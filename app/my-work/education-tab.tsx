"use client";

import Link from "next/link";
import { EDUCATION, type Education } from "./data/education";
import { trackSpotlight } from "../components/spotlight";
import { hashLink } from "../components/ui";
import CertThumb from "../components/cert-thumb";

/** "2019 – 2023 · Degree" — when and what kind, in one quiet line. */
function Meta({ e }: { e: Education }) {
  return (
    <p className="text-[12px] font-mono text-subtle">
      {e.period && (
        <>
          {e.period} <span className="text-faint">·</span>{" "}
        </>
      )}
      {e.kind}
    </p>
  );
}

/**
 * Education reads top to bottom as: what → where → when / kind → note.
 * The degree is a featured card; programs and training sit in a grid below.
 */
export default function EducationTab() {
  const [degree, ...rest] = EDUCATION;
  const card =
    "spotlight group relative flex flex-col h-full rounded-lg border border-line p-4 md:p-5 transition-all duration-300 hover:border-line-strong hover:-translate-y-0.5 hover:shadow-sm";

  return (
    <div className="mt-8 space-y-10">
      {/* Featured: the degree */}
      <article
        onMouseMove={trackSpotlight}
        className="spotlight relative overflow-hidden rounded-xl border border-line-strong p-5 md:p-7"
      >
        <span aria-hidden="true" className="absolute left-0 inset-y-0 w-[3px] bg-accent" />
        <h2 className="text-[19px] md:text-[22px] font-light text-fg tracking-[-0.02em]">{degree.title}</h2>
        <p className="text-[14.5px] text-fg-2 mt-1">{degree.place}</p>
        <div className="mt-1.5">
          <Meta e={degree} />
        </div>
        <p className="text-[13.5px] text-muted leading-[1.7] mt-4 max-w-2xl">{degree.note}</p>

        {/* Campus programs (MBKM) done as part of the degree */}
        {degree.during && (
          <div className="mt-5 pt-4 border-t border-line">
            <p className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em] mb-2.5">During the degree</p>
            <ul className="space-y-3">
              {degree.during.map((d) => (
                <li key={d.title} className="flex items-start gap-2.5 text-[13.5px] leading-[1.6]">
                  <span className="mt-[10px] w-2 h-px shrink-0 bg-accent" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="text-fg-2">{d.title}</span>
                    <span className="text-muted"> — {d.place}</span>
                    <span className="block text-[12px] font-mono text-subtle">
                      {d.period} <span className="text-faint">·</span> {d.kind}
                      {d.href && (
                        <>
                          {" "}
                          <span className="text-faint">·</span>{" "}
                          <Link href={d.href} onClick={hashLink(d.href)} className="text-accent hover:underline underline-offset-4">
                            see the role →
                          </Link>
                        </>
                      )}
                    </span>
                  </span>
                  {d.cert && <CertThumb src={d.cert} label={`${d.title} — ${d.place}`} />}
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>

      {/* Programs & training */}
      <section aria-labelledby="programs">
        <p id="programs" className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em] mb-3">
          Other education
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {rest.map((e) => {
            const body = (
              <>
                <h3 className="text-[15px] font-medium text-fg tracking-[-0.01em]">{e.title}</h3>
                <p className="text-[13.5px] text-fg-2 mt-0.5">{e.place}</p>
                <div className="mt-1">
                  <Meta e={e} />
                </div>
                <p className="text-[13px] text-muted leading-[1.65] mt-3">{e.note}</p>
                {/* A button can't sit inside a link, so certificates only show on non-link cards */}
                {e.cert && !e.href && (
                  <div className="mt-auto pt-4">
                    <CertThumb src={e.cert} label={`${e.title} — ${e.place}`} />
                  </div>
                )}
                {e.href && (
                  <span className="mt-auto pt-3 text-[12px] font-mono text-accent">
                    See the role{" "}
                    <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                )}
              </>
            );
            return (
              <li key={e.title}>
                {e.href ? (
                  <Link href={e.href} onClick={hashLink(e.href)} onMouseMove={trackSpotlight} className={card}>
                    {body}
                  </Link>
                ) : (
                  <div onMouseMove={trackSpotlight} className={card}>
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
