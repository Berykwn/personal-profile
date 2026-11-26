import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";
import SocialRail from "./components/social-rail";
import CommandPalette from "./components/command-palette";
import LocalTime from "./components/local-time";

// Runs before first paint so the page never flashes the wrong theme.
// Uses the saved choice if there is one, otherwise the OS preference.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://berry-kurniawans.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Berry Kurniawan — Software Engineer",
    template: "%s · Berry Kurniawan",
  },
  description:
    "Software Engineer with 2+ years building enterprise apps — IBM Maximo customization and integration, retail POS systems, and e-commerce platforms with Laravel, Java, and React/Next.js.",
  keywords: [
    "Berry Kurniawan",
    "Software Engineer",
    "IBM Maximo",
    "Fullstack Developer",
    "Laravel",
    "Java",
    "React",
    "Next.js",
    "TypeScript",
    "Indonesia",
  ],
  authors: [{ name: "Berry Kurniawan", url: BASE_URL }],
  creator: "Berry Kurniawan",
  openGraph: {
    title: "Berry Kurniawan — Software Engineer",
    description:
      "Software Engineer with 2+ years building enterprise apps — IBM Maximo customization and integration, retail POS systems, and e-commerce platforms with Laravel, Java, and React/Next.js.",
    url: BASE_URL,
    siteName: "Berry Kurniawan",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Berry Kurniawan — Software Engineer",
    description:
      "Software Engineer building enterprise apps with IBM Maximo, Laravel, Java, and React/Next.js.",
    // creator: "@berrykwn",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

// Structured data so search engines understand who this site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Berry Kurniawan",
  url: BASE_URL,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "PT. Priamanaya Energi" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Amikom Yogyakarta" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahat",
    addressRegion: "South Sumatera",
    addressCountry: "ID",
  },
  knowsAbout: [
    "IBM Maximo",
    "BIRT",
    "Laravel",
    "Java",
    "React",
    "Next.js",
    "Angular",
    "Vue.js",
    "TypeScript",
    "Node.js",
    "IBM DB2",
    "MySQL",
    "PostgreSQL",
  ],
  sameAs: ["https://github.com/Berykwn", "https://linkedin.com/in/berrykwn"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-bg text-fg`}
      >
        <Navbar />
        <SocialRail />
        <CommandPalette />
        <main className="min-h-[calc(100vh-48px-53px)]">{children}</main>
        <footer className="border-t border-line py-4">
          <div className="max-w-5xl mx-auto px-5 md:px-8 flex flex-wrap justify-between items-center gap-x-6 gap-y-1">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-[11px] text-subtle font-mono">
                © {new Date().getFullYear()} Berry Kurniawan
              </span>
              <LocalTime />
            </span>
            {/* Hover to reveal what the site is built with */}
            <span className="group relative text-[11px] text-subtle cursor-default" tabIndex={0}>
              <span className="group-hover:opacity-0 group-focus:opacity-0 transition-opacity">Made with care</span>
              <span className="absolute right-0 top-0 whitespace-nowrap font-mono opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity">
                Next.js · Tailwind · Framer Motion
              </span>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}