import type { Metadata } from "next";
import CopyButton from "../components/copy-button";
import Scramble from "../components/scramble";
import QuickMessage from "../components/quick-message";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Berry Kurniawan for full-time roles or freelance projects — email, GitHub, or LinkedIn.",
};

const contacts = [
  {
    type: "Email",
    value: "berykurniawan22@gmail.com",
    href: "mailto:berykurniawan22@gmail.com",
  },
  {
    type: "LinkedIn",
    value: "linkedin.com/in/berrykwn",
    href: "https://linkedin.com/in/berrykwn",
  },
  {
    type: "GitHub",
    value: "github.com/berykwn",
    href: "https://github.com/Berykwn",
  },
];

/**
 * Two columns from md up — who/how on the left, the quick-note composer on
 * the right — sized to fit one screen like the About page. Stacked on phones.
 */
export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-10 md:py-12 md:min-h-[calc(100svh-48px-53px)] flex flex-col justify-center">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-10 md:gap-14 items-start">
        {/* Left: heading + direct links */}
        <div>
          <p className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em] mb-3">
            <Scramble text="Contact" />
          </p>

          <h1 className="text-[26px] md:text-[32px] font-light text-fg tracking-[-0.04em] leading-[1.15] mb-4">
            Good work starts
            <br />
            with a conversation.
          </h1>

          <p className="text-[14px] md:text-[14.5px] text-muted leading-[1.7] max-w-md">
            Open to full-time roles, freelance work, or an idea worth talking through. Remote-first,
            based in South Sumatera.
          </p>
          <p className="text-[12px] text-subtle font-mono mt-3">{"// Usually respond within a day."}</p>

          {/* Contact list */}
          <div className="mt-8">
            {contacts.map(({ type, value, href }) => (
              <div
                key={type}
                className="flex items-center gap-4 border-t border-line last:border-b last:border-line"
              >
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex flex-1 min-w-0 items-center justify-between py-3.5"
                >
                  <div className="flex flex-col gap-0.5 min-w-0 mr-4">
                    <span className="text-[11px] text-subtle font-mono uppercase tracking-[0.08em] shrink-0">
                      {type}
                    </span>
                    <span className="text-[14px] text-fg truncate group-hover:underline underline-offset-4 decoration-fg/30">
                      {value}
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="w-4 h-4 shrink-0 text-faint group-hover:text-fg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
                {type === "Email" && <CopyButton text={value} />}
              </div>
            ))}
          </div>
        </div>

        {/* Right: quick-note composer */}
        <div className="rounded-xl border border-line-strong p-5 md:p-6">
          <QuickMessage />
        </div>
      </div>
    </div>
  );
}
