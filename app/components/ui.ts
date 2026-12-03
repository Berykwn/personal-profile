/**
 * Shared button / chip styles, so every page uses the same shapes:
 * - buttons and chips are pills (rounded-full)
 * - primary = accent fill, secondary = outline
 * - a selected chip = accent fill
 * Small mono tags (Experience role skills) stay square on purpose — they are
 * labels first, filters second.
 */

const pill = "inline-flex items-center rounded-full border transition-all duration-200 cursor-pointer";

/**
 * onClick for a Link like "/my-work#skill=Java". Next doesn't fire `hashchange`
 * for a hash on the page you're already on, so when we're on that page, update
 * the hash ourselves and announce it — /my-work listens to switch tabs/filters.
 * From any other page the Link navigates as usual.
 */
export const hashLink = (href: string) => (e: { preventDefault: () => void }) => {
  const [path, hash] = href.split("#");
  if (!hash || window.location.pathname !== path) return;
  e.preventDefault();
  history.replaceState(null, "", `#${hash}`);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
};

export const btn = {
  primary: `group ${pill} gap-2 text-[14px] font-medium px-4 py-2 border-accent bg-accent text-bg hover:opacity-90 active:scale-95`,
  secondary: `group ${pill} gap-2 text-[14px] font-medium px-4 py-2 border-line-strong text-fg hover:border-accent/60 active:scale-95`,
  disabled: `${pill} gap-2 text-[14px] font-medium px-4 py-2 border-line text-subtle cursor-not-allowed`,
};

export type ChipState = "idle" | "on" | "lit" | "dim";

/** Selectable chip (skills, topics). `lit` = highlighted by something else. */
export function chip(state: ChipState = "idle") {
  const base = `${pill} text-[13px] px-3 py-1 outline-none active:scale-95 focus-visible:ring-2 focus-visible:ring-accent/40`;
  switch (state) {
    case "on":
      return `${base} border-accent bg-accent text-bg`;
    case "lit":
      return `${base} border-accent/50 bg-accent/[0.07] text-fg -translate-y-px`;
    case "dim":
      return `${base} border-line text-subtle opacity-40`;
    default:
      return `${base} border-line text-fg-2 hover:border-accent/40 hover:text-fg`;
  }
}
