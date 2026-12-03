import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What I do",
  description:
    "Focus areas, skills, and work experience at PT. Priamanaya Energi (IBM Maximo), Atara SaQT Group (AEON POS), SOFTMEDIA.ID, and Surveyasia.id — plus personal projects and education.",
};

export default function MyWorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
