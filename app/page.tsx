import Image from "next/image";
import Link from "next/link";
import { SOCIALS } from "./components/socials";
import Stats from "./components/stats";
import FocusSkills from "./components/focus-skills";
import Reveal from "./components/reveal";
import Portrait from "./components/portrait";
import portrait from "../public/profile-picture.png";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-12 md:py-16">
      {/* ── Hero ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 lg:gap-20 items-center mb-16">
        <div>
          <div className="flex items-center gap-3 mb-5">
            {/* Small portrait on screens where the big one is hidden */}
            <Image
              src={portrait}
              alt=""
              width={40}
              height={40}
              className="lg:hidden w-10 h-10 rounded-full object-cover object-top grayscale"
              priority
            />
            <p className="text-[14px] text-subtle tracking-[0.01em]">
              Berry Kurniawan — Software Engineer
            </p>
          </div>

          <h1 className="text-[36px] md:text-[40px] lg:text-[48px] font-light text-fg leading-[1.12] tracking-[-0.04em] mb-6">
            Code that works.
            <br />
            Work that{" "}
            <strong className="font-medium">lasts.</strong>
          </h1>

          <p className="text-[15.5px] text-muted leading-[1.75] mb-8 max-w-lg">
            I turn manual business processes into reliable digital systems. Currently
            building IBM Maximo solutions at{" "}
            <Link
              href="/my-work#priamanaya"
              className="text-fg underline underline-offset-[3px] decoration-fg/20 hover:decoration-fg transition-[text-decoration-color]"
            >
              PT Priamanaya Energi
            </Link>
            .
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/my-work"
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-bg bg-fg rounded-full px-4 py-2 hover:opacity-85 transition-opacity"
            >
              See my work
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-fg border border-line-strong rounded-full px-4 py-2 hover:border-fg/40 transition-colors"
            >
              Get in touch
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </Link>

            {/* Social links (on xl+ screens these live in the left rail) */}
            <div className="flex items-center gap-5 ml-3 xl:hidden">
              {SOCIALS.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  title={label}
                  className="w-4 h-4 text-subtle hover:text-fg transition-colors"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Portrait: grayscale → color + 3D tilt on hover */}
        <Portrait />
      </div>

      {/* ── Highlights ── */}
      <Reveal className="mb-16">
        <Stats />
      </Reveal>

      {/* ── What I do + Skills ── */}
      <Reveal>
        <FocusSkills />
      </Reveal>
    </div>
  );
}
