export const WORKJOURNEY: {
  /** Anchor used in links like /my-work#priamanaya */
  id: string;
  period: [string, string];
  company: string;
  role: string;
  summary: string;
  highlights: string[];
  skills: string[];
}[] = [
  {
    id: "priamanaya",
    period: ["Feb 2025", "Present"],
    company: "PT. Priamanaya Energi",
    role: "Software Engineer — IBM Maximo",
    summary: "IBM Maximo customization, integration, and workflow automation in the energy sector.",
    highlights: [
      "Replaced paper-based reporting at PLTU Keban Agung with an operational reporting app for up to 50 users — automated templates, hierarchical access control, and Excel exports with charts.",
      "Built a Maximo companion app (React + Express, TypeScript) on MAXREST & OSLC APIs: warehouse staff run stock opname by scanning item QR codes with camera photos; technicians open, close, and update work orders in the field.",
      "Built an admin workflow override that bypasses approvals or routes a workflow back to any earlier stage, unblocking stalled procurement and maintenance requests.",
      "Developed custom work order and purchasing modules in Java and SQL DB2, with BIRT reports for management visibility.",
    ],
    skills: ["IBM Maximo", "Java", "SQL DB2", "BIRT", "MAXREST", "OSLC", "React", "Express", "TypeScript"],
  },
  {
    id: "atara",
    period: ["Jun 2024", "Feb 2025"],
    company: "Atara SaQT Group",
    role: "Software Engineer",
    summary: "Enterprise POS systems used across AEON outlets in Malaysia.",
    highlights: [
      "Developed cashier-operated and self-checkout POS for faster, more reliable transactions.",
      "Built Laravel APIs integrated with Angular/Ionic interfaces for promotions, vouchers, and event features that drive engagement and sales.",
      "Replaced manual reporting with automated, highly detailed transaction reports — real-time insight for operations and management.",
    ],
    skills: ["Laravel", "PHP", "Angular", "Ionic", "TypeScript", "MySQL"],
  },
  {
    id: "softmedia",
    period: ["Aug 2024", "Jan 2025"],
    company: "SOFTMEDIA.ID",
    role: "Frontend Developer — Freelance",
    summary: "Frontend revamp of a US-based auction platform.",
    highlights: [
      "Refactored and redesigned nearly 30 pages with Next.js and Mantine UI into a fresher, fully responsive interface.",
      "Revamped auction interactions and implemented multi-store checkout for seamless multi-vendor transactions.",
      "Resolved frontend bugs across core user flows, improving stability and user experience.",
    ],
    skills: ["Next.js", "React", "Mantine UI"],
  },
  {
    id: "citiasia",
    period: ["Aug 2022", "Jan 2023"],
    company: "PT. Citiasia Internasional (Surveyasia.id)",
    role: "Fullstack Developer — Intern",
    summary: "Modernized a survey platform's frontend and APIs.",
    highlights: [
      "Migrated the login and dashboard modules from Blade to Vue.js, independently choosing Laravel Mix to modernize the build.",
      "Integrated SurveyJS to replace the existing survey flow with dynamic, interactive surveys.",
      "Built supporting RESTful APIs in Laravel.",
    ],
    skills: ["Vue.js", "Laravel", "Laravel Mix", "SurveyJS", "RESTful APIs"],
  },
];
