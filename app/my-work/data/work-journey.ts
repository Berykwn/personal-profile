export const WORKJOURNEY: {
  /** Anchor used in links like /my-work#priamanaya */
  id: string;
  period: [string, string];
  company: string;
  role: string;
  summary: string;
  /** `title` is what people skim (a few words); `detail` shows when the role is opened. */
  highlights: { title: string; detail: string }[];
  skills: string[];
}[] = [
  {
    id: "priamanaya",
    period: ["Feb 2025", "Present"],
    company: "PT. Priamanaya Energi",
    role: "Software Engineer — IBM Maximo",
    summary: "IBM Maximo apps and integrations for a power plant.",
    highlights: [
      {
        title: "Took plant reporting off paper",
        detail: "Reporting app at PLTU Keban Agung for up to 50 users — templates, role-based access, Excel exports with charts.",
      },
      {
        title: "QR stock-taking & field work orders",
        detail: "Maximo companion app (React + Express) on MAXREST & OSLC: scan items for stock opname, manage work orders on site.",
      },
      {
        title: "Unblocked stuck approvals",
        detail: "Admin override to skip approvals or send a workflow back to any earlier step.",
      },
      {
        title: "Custom Maximo modules",
        detail: "Work order and purchasing modules in Java + DB2, with BIRT reports for management.",
      },
    ],
    skills: ["IBM Maximo", "Java", "SQL DB2", "BIRT", "MAXREST", "OSLC", "React", "Express", "TypeScript"],
  },
  {
    id: "atara",
    period: ["Jun 2024", "Feb 2025"],
    company: "Atara SaQT Group",
    role: "Software Engineer",
    summary: "POS systems used across AEON outlets in Malaysia.",
    highlights: [
      {
        title: "Cashier & self-checkout POS",
        detail: "Faster, more reliable transactions at the till and at self-service kiosks.",
      },
      {
        title: "Promos, vouchers & events",
        detail: "Laravel APIs behind Angular/Ionic screens.",
      },
      {
        title: "Automated sales reports",
        detail: "Detailed transaction reports in real time, replacing manual reporting.",
      },
    ],
    skills: ["Laravel", "PHP", "Angular", "Ionic", "TypeScript", "MySQL"],
  },
  {
    id: "softmedia",
    period: ["Aug 2024", "Jan 2025"],
    company: "SOFTMEDIA.ID",
    role: "Frontend Developer — Freelance",
    summary: "Frontend revamp of a US auction platform.",
    highlights: [
      {
        title: "~30 pages redesigned",
        detail: "Rebuilt with Next.js and Mantine UI, fully responsive.",
      },
      {
        title: "Multi-store checkout",
        detail: "One checkout across vendors, plus revamped auction interactions.",
      },
      {
        title: "Fixed core-flow bugs",
        detail: "A more stable buying experience.",
      },
    ],
    skills: ["Next.js", "React", "Mantine UI"],
  },
  {
    id: "citiasia",
    period: ["Aug 2022", "Jan 2023"],
    company: "PT. Citiasia Internasional (Surveyasia.id)",
    role: "Fullstack Developer — Intern",
    summary: "Modernized a survey platform.",
    highlights: [
      {
        title: "Blade → Vue.js migration",
        detail: "Login and dashboard modules, with Laravel Mix for the build.",
      },
      {
        title: "Dynamic surveys",
        detail: "SurveyJS replaced the old survey flow.",
      },
      {
        title: "Laravel REST APIs",
        detail: "Backing the new frontend.",
      },
    ],
    skills: ["Vue.js", "Laravel", "Laravel Mix", "SurveyJS", "RESTful APIs"],
  },
];
