import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work & Projects",
  description:
    "Work experience at PT. Priamanaya Energi (IBM Maximo), Atara SaQT Group (AEON POS), SOFTMEDIA.ID, and Surveyasia.id — plus personal projects.",
};

export default function MyWorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
