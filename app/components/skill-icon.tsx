import {
  siAngular,
  siEclipseide,
  siExpress,
  siFigma,
  siGit,
  siGo,
  siIonic,
  siJavascript,
  siLaravel,
  siMantine,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siReact,
  siSass,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
} from "simple-icons";

type Logo = {
  path: string;
  hex: string;
  /** Crop for logos that aren't square (default "0 0 24 24"). */
  viewBox?: string;
  /** width / height of the crop, so wide logos keep their shape. */
  ratio?: number;
  /** "evenodd" for outline glyphs drawn as nested shapes. */
  fillRule?: "evenodd";
};

/** IBM blue: a CSS variable (globals.css) so dark mode can use a lighter shade. */
const IBM_BLUE = "var(--ibm-blue)";

/**
 * IBM 8-bar logo. simple-icons dropped it in v10; this path is from
 * simple-icons 9.21.0 (CC0), with the ® mark removed.
 */
const IBM: Logo = {
  hex: IBM_BLUE,
  viewBox: "0 7.3 22.4 9.4",
  ratio: 22.4 / 9.4,
  path: "M16.21 8.13l-.216-.624h-3.56v.624zm.413 1.19l-.216-.623h-3.973v.624zm2.65 7.147h3.107v-.624h-3.108zm0-1.192h3.107v-.623h-3.108zm0-1.19h1.864v-.624h-1.865zm0-1.191h1.864v-.624h-1.865zm0-1.191h1.864v-.624h-3.555l-.175.504-.175-.504h-3.555v.624h1.865v-.574l.2.574h3.33l.2-.574zm1.864-1.815h-3.142l-.217.624h3.359zm-7.46 3.006h1.865v-.624h-1.865zm0 1.19h1.865v-.623h-1.865zm-1.243 1.191h3.108v-.623h-3.108zm0 1.192h3.108v-.624h-3.108zm6.386-8.961l-.216.624h3.776v-.624zm-.629 1.815h4.19v-.624h-3.974zm-4.514 1.19h3.359l-.216-.623h-3.143zm2.482 2.383h2.496l.218-.624h-2.932zm.417 1.19h1.662l.218-.623h-2.098zm.416 1.191h.83l.218-.623h-1.266zm.414 1.192l.217-.624h-.432zm-12.433-.006l4.578.006c.622 0 1.18-.237 1.602-.624h-6.18zm4.86-3v.624h2.092c0-.216-.03-.425-.083-.624zm-3.616.624h1.865v-.624H6.217zm3.617-3.573h2.008c.053-.199.083-.408.083-.624H9.834zm-3.617 0h1.865v-.624H6.217zM9.55 7.507H4.973v.624h6.18a2.36 2.36 0 00-1.602-.624zm2.056 1.191H4.973v.624h6.884a2.382 2.382 0 00-.25-.624zm-5.39 2.382v.624h4.87c.207-.176.382-.387.519-.624zm4.87 1.191h-4.87v.624h5.389a2.39 2.39 0 00-.519-.624zm-6.114 3.006h6.634c.11-.193.196-.402.25-.624H4.973zM0 8.13h4.352v-.624H0zm0 1.191h4.352v-.624H0zm1.243 1.191h1.865v-.624H1.243zm0 1.191h1.865v-.624H1.243zm0 1.19h1.865v-.623H1.243zm0 1.192h1.865v-.624H1.243zM0 15.276h4.352v-.623H0zm0 1.192h4.352v-.624H0Z",
};

/**
 * Db2 has no public product logo (IBM only uses the "IBM Db2" wordmark), and
 * no icon set carries one — so it gets a database glyph in IBM blue.
 */
const DB2: Logo = {
  hex: IBM_BLUE,
  fillRule: "evenodd",
  path: "M12 1.5c-4.97 0-9 1.57-9 3.5v14c0 1.93 4.03 3.5 9 3.5s9-1.57 9-3.5V5c0-1.93-4.03-3.5-9-3.5Zm0 2c4.25 0 6.75 1.2 6.75 1.5S16.25 6.5 12 6.5 5.25 5.3 5.25 5 7.75 3.5 12 3.5ZM5.25 7.73C6.9 8.4 9.3 8.75 12 8.75s5.1-.35 6.75-1.02V12c0 .3-2.5 1.5-6.75 1.5S5.25 12.3 5.25 12V7.73Zm0 7c1.65.67 4.05 1.02 6.75 1.02s5.1-.35 6.75-1.02V19c0 .3-2.5 1.5-6.75 1.5S5.25 19.3 5.25 19v-4.27Z",
};

/**
 * Brand logo per skill name (the Skills list and the role tags spell some
 * names differently, so both spellings are listed). Most come from
 * simple-icons; skills without a fitting logo (generic SQL/REST, SurveyJS)
 * simply show no icon.
 */
const LOGOS: Record<string, Logo> = {
  PHP: siPhp,
  Java: siOpenjdk,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  Go: siGo,
  React: siReact,
  "Next.js": siNextdotjs,
  Angular: siAngular,
  "Vue.js": siVuedotjs,
  Ionic: siIonic,
  "Tailwind CSS": siTailwindcss,
  Tailwind: siTailwindcss,
  "Mantine UI": siMantine,
  "CSS/SCSS": siSass,
  Laravel: siLaravel,
  "Laravel Mix": siLaravel,
  "Node.js": siNodedotjs,
  Express: siExpress,
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  Git: siGit,
  Figma: siFigma,
  // IBM Maximo and its APIs
  "IBM Maximo": IBM,
  "MAXREST & OSLC APIs": IBM,
  MAXREST: IBM,
  OSLC: IBM,
  // IBM Db2
  "IBM DB2": DB2,
  "SQL DB2": DB2,
  // BIRT is an Eclipse project
  "BIRT Reporting": siEclipseide,
  BIRT: siEclipseide,
};

/** Near-black brand colors (Next.js, Express, OpenJDK…) follow the text color so they work in dark mode. */
function fill(hex: string) {
  if (hex.startsWith("var(")) return hex;
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 40 ? "currentColor" : `#${hex}`;
}

export default function SkillIcon({ name, className = "w-3.5 h-3.5" }: { name: string; className?: string }) {
  const logo = LOGOS[name];
  if (!logo) return null;
  return (
    <svg
      viewBox={logo.viewBox ?? "0 0 24 24"}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      // Wide logos (IBM): keep the height from the class, let the width follow the shape.
      // Fill goes through `style` because the SVG fill attribute can't read CSS variables.
      style={{
        fill: fill(logo.hex),
        ...(logo.ratio ? { width: "auto", aspectRatio: String(logo.ratio) } : {}),
      }}
    >
      <path d={logo.path} fillRule={logo.fillRule} />
    </svg>
  );
}
