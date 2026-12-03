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
  /** Activities done as part of this program (e.g. MBKM during the degree). */
  during?: { kind: string; title: string; place: string; href?: string }[];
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
        kind: "MBKM internship",
        title: "Fullstack Developer Intern",
        place: "PT. Citiasia Internasional",
        href: "/my-work#citiasia",
      },
      {
        kind: "MBKM independent study",
        title: "Golang Backend Programmer",
        place: "Hacktiv8 Indonesia",
      },
    ],
  },
  {
    period: "2024",
    title: "Frontend Engineer",
    place: "Alterra Academy",
    note: "JavaScript, TypeScript, React, and API integration, on real projects with backend teams.",
    kind: "Bootcamp",
  },
  {
    period: "2016 – 2019",
    title: "Software Engineering",
    place: "SMK Negeri 1 Lahat",
    note: "Built inventory systems with PHP, MySQL, Bootstrap, and jQuery.",
    kind: "Vocational school",
  },
];
