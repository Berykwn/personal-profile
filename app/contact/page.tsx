import type { Metadata } from "next";
import { ROLES } from "../components/socials";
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
    type: "GitHub",
    value: "github.com/berykwn",
    href: "https://github.com/Berykwn",
  },
  {
    type: "LinkedIn",
    value: "linkedin.com/in/berrykwn",
    href: "https://linkedin.com/in/berrykwn",
  },
];

export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-12 md:py-16">
      <div className="max-w-lg">
        <p className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em] mb-3">
          <Scramble text="Contact" />
        </p>

        <h1 className="text-[26px] md:text-[32px] font-light text-fg tracking-[-0.04em] leading-[1.15] mb-4">
          Good work starts
          <br />
          with a conversation.
        </h1>

        <p className="text-[14px] md:text-[14.5px] text-muted leading-[1.7] mb-10">
          Open to full-time roles, freelance engagements, or an idea worth
          talking through. Remote-first, South Sumatera-based — distance has
          never been the issue.
        </p>

        <p className="text-[13px] text-muted leading-[1.7] -mt-6 mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-subtle mr-2">
            Roles
          </span>
          {ROLES.join(" · ")}
        </p>

        {/* Contact list */}
        <div>
          {contacts.map(({ type, value, href }) => (
            <div
              key={type}
              className="flex items-center gap-4 border-t border-line last:border-b last:border-line"
            >
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex flex-1 min-w-0 items-center justify-between py-4"
              >
                <div className="flex flex-col gap-1 min-w-0 mr-4">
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
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                  />
                </svg>
              </a>
              {type === "Email" && <CopyButton text={value} />}
            </div>
          ))}
        </div>

        <p className="text-[12px] text-subtle font-mono mt-8">
          {"// Usually respond within a day."}
        </p>

        <QuickMessage />
      </div>
    </div>
  );
}