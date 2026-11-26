import Link from "next/link";
import { SOCIALS } from "./components/socials";
import Stats from "./components/stats";
import FocusSkills from "./components/focus-skills";
import Reveal from "./components/reveal";
import Portrait, { AvatarIntro } from "./components/portrait";
import Magnetic from "./components/magnetic";
import DotField from "./components/dot-field";

/** One hero word: rises in, staggered by its index. Pure CSS, so it also runs before hydration. */
function Word({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block motion-safe:animate-[rise_0.7s_cubic-bezier(0.2,0.7,0.2,1)_both]"
      style={{ animationDelay: `${120 + i * 70}ms` }}
    >
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-12 md:py-16">
      {/* ── Hero ── */}
      <div className="relative isolate grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 lg:gap-20 items-center mb-16">
        {/* Interactive dot grid, faded out at the edges */}
        <DotField className="absolute -z-10 -inset-x-5 md:-inset-x-8 -top-12 md:-top-16 -bottom-8 w-[calc(100%+40px)] md:w-[calc(100%+64px)] h-[calc(100%+80px)] md:h-[calc(100%+96px)] [mask-image:radial-gradient(ellipse_70%_75%_at_45%_45%,black_20%,transparent_80%)]" />
        <div>
          {/* Name line; below lg it carries a tappable avatar */}
          <AvatarIntro />

          <h1
            aria-label="Code that works. Work that lasts."
            className="text-[36px] md:text-[40px] lg:text-[48px] font-light text-fg leading-[1.12] tracking-[-0.04em] mb-6"
          >
            <Word i={0}>Code</Word> <Word i={1}>that</Word> <Word i={2}>works.</Word>
            <br />
            <Word i={3}>Work</Word> <Word i={4}>that</Word>{" "}
            <Word i={5}>
              <strong className="relative font-medium">
                lasts.
                {/* Thin underline that draws itself once the words are in */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-[0.2em] -bottom-0.5 h-[2px] bg-accent origin-left motion-safe:animate-[draw_0.7s_cubic-bezier(0.6,0,0.2,1)_1.05s_both]"
                />
              </strong>
            </Word>
          </h1>

          <p className="text-[15.5px] text-muted leading-[1.75] mb-8 max-w-lg motion-safe:animate-[rise_0.7s_cubic-bezier(0.2,0.7,0.2,1)_0.55s_both]">
            I turn manual business processes into reliable digital systems. Currently
            building IBM Maximo solutions at{" "}
            <Link
              href="/my-work#priamanaya"
              className="text-fg underline underline-offset-[3px] decoration-accent/40 hover:decoration-accent transition-[text-decoration-color]"
            >
              PT Priamanaya Energi
            </Link>
            .
          </p>

          <div className="flex flex-wrap items-center gap-3 motion-safe:animate-[rise_0.7s_cubic-bezier(0.2,0.7,0.2,1)_0.7s_both]">
            <Magnetic>
              <Link
                href="/my-work"
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-bg bg-fg rounded-full px-4 py-2 hover:opacity-85 active:scale-95 transition-[opacity,transform]"
              >
                See my work
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </Magnetic>

            <Magnetic>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-fg border border-line-strong rounded-full px-4 py-2 hover:border-fg/40 active:scale-95 transition-[border-color,transform]"
              >
                Get in touch
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </Link>
            </Magnetic>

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
