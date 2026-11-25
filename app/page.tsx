import Link from "next/link";
import { SOCIALS } from "./components/socials";
import Stats from "./components/stats";
import FocusSkills from "./components/focus-skills";
import Reveal from "./components/reveal";

const education = [
  {
    title: "B.Sc. Information Systems",
    place: "Universitas Amikom Yogyakarta, 2019 – 2023",
  },
  {
    title: "Immersive Program: Frontend Engineer",
    place: "Alterra Academy, 2024",
  },
  {
    title: "Software Engineering",
    place: "SMK Negeri 1 Lahat, 2016 – 2019",
  },
];

const programs = [
  {
    title: "Golang Backend Programmer",
    place: "Hacktiv8 Indonesia — MBKM Independent Study",
  },
  {
    title: "Fullstack Developer Intern",
    place: "PT. Citiasia Internasional — MBKM Internship, 2022 – 2023",
  },
];

function MetaList({ heading, items }: { heading: string; items: { title: string; place: string }[] }) {
  return (
    <div>
      <p className="text-[11px] text-subtle font-mono uppercase tracking-[0.1em] mb-3">
        {heading}
      </p>
      {items.map(({ title, place }) => (
        <div key={title} className="mb-2">
          <p className="text-[13.5px] text-fg-2">{title}</p>
          <p className="text-[12px] text-subtle">{place}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-12 md:py-16">
      {/* ── Hero ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_310px] gap-12 lg:gap-16 mb-12">
        <div>
          <p className="text-[14px] text-subtle mb-5 tracking-[0.01em]">
            Berry Kurniawan — Software Engineer, Lahat, South Sumatera
          </p>

          <h1 className="text-[36px] md:text-[40px] lg:text-[48px] font-light text-fg leading-[1.12] tracking-[-0.04em] mb-7">
            Code that works.
            <br />
            Work that{" "}
            <strong className="font-medium">lasts.</strong>
          </h1>

          <p className="text-[15.5px] text-muted leading-[1.75] mb-6 max-w-xl">
            I turn manual business processes into reliable digital systems —{" "}
            <span className="text-fg">IBM Maximo</span> workflows in energy,{" "}
            <span className="text-fg">POS</span> for retail, and{" "}
            <span className="text-fg">web apps</span> for international clients. Currently at{" "}
            <Link
              href="/my-work"
              className="text-fg underline underline-offset-[3px] decoration-fg/20 hover:decoration-fg transition-[text-decoration-color]"
            >
              PT Priamanaya Energi
            </Link>
            .
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/my-work"
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-bg bg-fg rounded-full px-4 py-2 hover:opacity-85 transition-opacity"
            >
              See my work
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>

            {/* Social links (on xl+ screens these live in the left rail) */}
            {SOCIALS.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                title={label}
                className="xl:hidden w-4 h-4 text-subtle hover:text-fg transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Education + Programs */}
        <div className="lg:pt-14 space-y-8">
          <MetaList heading="Education" items={education} />
          <MetaList heading="MBKM Programs" items={programs} />
        </div>
      </div>

      {/* ── Highlights ── */}
      <Reveal className="mb-14">
        <Stats />
      </Reveal>

      {/* ── What I do + Skills ── */}
      <Reveal>
        <FocusSkills />
      </Reveal>
    </div>
  );
}
