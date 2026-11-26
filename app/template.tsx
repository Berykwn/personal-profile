/**
 * Re-mounts on every navigation, so each page fades/slides in.
 * Ends at `transform: none` so fixed-position children aren't affected.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="motion-safe:animate-[page-in_0.45s_cubic-bezier(0.2,0.7,0.2,1)_both]">{children}</div>;
}
