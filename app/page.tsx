import Link from "next/link";
import { SOCIALS } from "./components/socials";
import Portrait, { AvatarIntro } from "./components/portrait";
import Magnetic from "./components/magnetic";
import DotField from "./components/dot-field";
import { btn } from "./components/ui";
import { WORKJOURNEY } from "./my-work/data/work-journey";
import { PROJECTS } from "./my-work/data/projects";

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

/**
 * About = the hero only, sized to fit one screen (nav + footer included) so
 * the page doesn't scroll. Stats, focus areas and skills live on /my-work.
 */
export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-6 md:py-10 min-h-[calc(100svh-48px-92px)] md:min-h-[calc(100svh-48px-53px)] flex flex-col justify-center">
      {/* ── Hero ── */}
      <div className="relative isolate grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12 lg:gap-20 items-center">
        {/* Interactive dot grid, faded out at the edges */}
        <DotField className="absolute -z-10 -inset-x-5 md:-inset-x-8 -top-12 md:-top-16 -bottom-8 w-[calc(100%+40px)] md:w-[calc(100%+64px)] h-[calc(100%+80px)] md:h-[calc(100%+96px)] [mask-image:radial-gradient(ellipse_70%_75%_at_45%_45%,black_20%,transparent_80%)]" />
        <div>
          {/* Name line; below lg it carries a tappable avatar */}
          <AvatarIntro />

          <h1
            aria-label="Let's make beautiful things with code."
            className="text-[36px] md:text-[40px] lg:text-[48px] font-light text-fg leading-[1.12] tracking-[-0.04em] mb-6"
          >
            <Word i={0}>Let&apos;s</Word> <Word i={1}>make</Word> <Word i={2}>beautiful</Word>
            <br />
            <Word i={3}>things</Word> <Word i={4}>with</Word>{" "}
            <Word i={5}>
              <strong className="relative font-medium">
                code.
                {/* Thin underline that draws itself once the words are in */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-[0.2em] -bottom-0.5 h-[2px] bg-accent origin-left motion-safe:animate-[draw_0.7s_cubic-bezier(0.6,0,0.2,1)_1.05s_both]"
                />
              </strong>
            </Word>
          </h1>

          <p className="text-[15.5px] text-muted leading-[1.75] mb-7 md:mb-8 max-w-lg motion-safe:animate-[rise_0.7s_cubic-bezier(0.2,0.7,0.2,1)_0.55s_both]">
            Right now I&apos;m a Software Engineer at{" "}
            <Link
              href="/my-work#priamanaya"
              className="text-fg underline underline-offset-[3px] decoration-accent/40 hover:decoration-accent transition-[text-decoration-color]"
            >
              PT Priamanaya Energi
            </Link>
            , building IBM Maximo apps that move a power plant&apos;s work orders, stock
            checks, and reports off paper.
          </p>

          {/* One clear next step (see the work); contact stays a quiet secondary */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 motion-safe:animate-[rise_0.7s_cubic-bezier(0.2,0.7,0.2,1)_0.7s_both]">
            <Magnetic>
              <Link href="/my-work" className={`${btn.primary} !text-[15px] !px-5 !py-2.5`}>
                See what I do
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </Magnetic>

            <Link
              href="/contact"
              className="group text-[14px] text-muted hover:text-fg underline underline-offset-4 decoration-line-strong hover:decoration-accent transition-colors"
            >
              or say hello{" "}
              <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </Link>
          </div>

          {/* What's behind the button, so the click feels worth it */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 max-w-lg motion-safe:animate-[rise_0.7s_cubic-bezier(0.2,0.7,0.2,1)_0.8s_both]">
            <p className="text-[11.5px] font-mono text-subtle">
              {`${WORKJOURNEY.length} roles · ${PROJECTS.length} projects · 3 countries`}
            </p>

            {/* Social links (on xl+ screens these live in the left rail) */}
            <div className="flex items-center gap-5 xl:hidden">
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
    </div>
  );
}
