import type { StaticImageData } from "next/image";
import certCitiasia from "../../_assets/cert-citiasia.jpg";
import certHacktiv8 from "../../_assets/cert-hacktiv8.jpg";
import certAlterra from "../../_assets/cert-alterra.jpg";

export type Education = {
  /** Leave empty when unknown — the card then shows only the kind. */
  period: string;
  title: string;
  place: string;
  note: string;
  /** What kind of program, shown next to the period. */
  kind: string;
  /** Where to read more (e.g. the matching role under Work). */
  href?: string;
  /** Certificate image, opens full size on click. */
  cert?: StaticImageData;
  /** Activities done as part of this program (e.g. MSIB / Kampus Merdeka during the degree). */
  during?: {
    kind: string;
    period: string;
    title: string;
    place: string;
    href?: string;
    cert?: StaticImageData;
  }[];
};

export const EDUCATION: Education[] = [
  {
    period: "2019 – 2023",
    title: "B.Sc. Information Systems",
    place: "Universitas Amikom Yogyakarta",
    note: "Thesis: an information system for the Department of Education and Culture, Lahat Regency. Member of Amikom Computer Club (mobile development).",
    kind: "Degree",
    during: [
      {
        kind: "Kampus Merdeka internship",
        period: "Aug – Dec 2022",
        title: "Fullstack Developer Intern",
        place: "PT. Citiasia Internasional",
        href: "/my-work#citiasia",
        cert: certCitiasia,
      },
      {
        kind: "Kampus Merdeka independent study",
        period: "Feb – Jun 2023",
        title: "Scalable Web Service with Go",
        place: "Hacktiv8 Indonesia",
        cert: certHacktiv8,
      },
    ],
  },
  {
    period: "Apr – Aug 2024",
    title: "Front End Immersive Program",
    place: "Alterra Academy",
    note: "JavaScript, TypeScript, React, and API integration, on real projects with backend teams.",
    kind: "Bootcamp",
    cert: certAlterra,
  },
  {
    period: "2016 – 2019",
    title: "Software Engineering",
    place: "SMK Negeri 1 Lahat",
    note: "Built inventory systems with PHP, MySQL, Bootstrap, and jQuery.",
    kind: "Vocational school",
  },
];
