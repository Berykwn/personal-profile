import Link from "next/link";
import type { Metadata } from "next";
import Scramble from "./components/scramble";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-20 md:py-28">
      <div className="max-w-lg">
        <p className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em] mb-3">
          <Scramble text="Error 404" />
        </p>

        <h1 className="text-[32px] md:text-[40px] font-light text-fg tracking-[-0.04em] leading-[1.12] mb-4">
          This page doesn&apos;t
          <br />
          <strong className="font-medium">exist.</strong>
        </h1>

        <p className="text-[15px] text-muted leading-[1.7] mb-8">
          The link may be broken, or the page has moved. Try one of these instead
          — or press <kbd className="font-mono text-[12px] border border-line-strong rounded px-1.5 py-0.5 text-fg">/</kbd> to
          search.
        </p>

        <div className="border-t border-line">
          {[
            { href: "/", label: "About", hint: "Who I am" },
            { href: "/my-work", label: "What I do", hint: "Work, projects, skills, education" },
            { href: "/contact", label: "Contact", hint: "Get in touch" },
          ].map(({ href, label, hint }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center justify-between py-4 border-b border-line"
            >
              <span className="flex flex-col gap-0.5">
                <span className="text-[14.5px] text-fg group-hover:underline underline-offset-4 decoration-fg/30">
                  {label}
                </span>
                <span className="text-[12.5px] text-subtle">{hint}</span>
              </span>
              <span
                aria-hidden="true"
                className="text-faint group-hover:text-fg group-hover:translate-x-0.5 transition-all"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
