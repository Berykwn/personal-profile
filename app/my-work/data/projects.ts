import type { StaticImageData } from "next/image";
import mouny1 from "../../_assets/mouny-1-cover.png";
import mouny2 from "../../_assets/mouny-2-left-today.png";
import mouny3 from "../../_assets/mouny-3-ledger.png";
import mouny4 from "../../_assets/mouny-4-insights.png";
import mouny5 from "../../_assets/mouny-5-closing.png";
import quest1 from "../../_assets/quest-1-cover.png";
import quest2 from "../../_assets/quest-2-exam.png";
import quest3 from "../../_assets/quest-3-security.png";
import quest4 from "../../_assets/quest-4-admin.png";
import quest5 from "../../_assets/quest-5-closing.png";

export type Project = {
    year: string;
    type: string;
    name: string;
    description: string;
    skills: string[];
    links: { live: string; repo: string };
    /** Optional slides, shown as thumbnails that open a carousel. */
    gallery?: { src: StaticImageData; alt: string }[];
};

export const PROJECTS: Project[] = [
    {
        year: "2024",
        type: "PWA",
        name: "Mouny",
        description: "Personal finance app for tracking daily budgets and expenses.",
        skills: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
        links: {
            live: "https://mouny-repo.vercel.app/",
            repo: "https://github.com/Berykwn/mouny-repo",
        },
        gallery: [
            { src: mouny1, alt: "Mouny: budget periods that follow your payday" },
            { src: mouny2, alt: "Mouny: what's left to spend today" },
            { src: mouny3, alt: "Mouny: calendar ledger" },
            { src: mouny4, alt: "Mouny: insights and checkup" },
            { src: mouny5, alt: "Mouny: installable, keyboard shortcuts, light and dark mode" },
        ],
    },
    {
        year: "2023",
        type: "Web app",
        name: "Questions",
        description: "Question bank app for employee skill assessments and internal testing.",
        skills: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
        links: {
            live: "https://quest-app-roan.vercel.app/",
            repo: "https://github.com/Berykwn/quest-app",
        },
        gallery: [
            { src: quest1, alt: "Quest: timed exams for employee training, scored on the server" },
            { src: quest2, alt: "Quest: answers autosave and the exam submits itself when time runs out" },
            { src: quest3, alt: "Quest: the answer key never reaches the browser" },
            { src: quest4, alt: "Quest: randomized questions and a results table for admins" },
            { src: quest5, alt: "Quest: Next.js, Supabase, Row Level Security, tests and CI" },
        ],
    },
];
