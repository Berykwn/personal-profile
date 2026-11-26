"use client";

import { useState } from "react";

/** "Made with care" → reveals the stack on hover (mouse) or tap (touch). */
export default function BuiltWith() {
  const [on, setOn] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      aria-expanded={on}
      data-on={on}
      className="group text-[11px] text-subtle cursor-pointer hover:text-fg-2 transition-colors"
    >
      <span className="group-hover:hidden group-data-[on=true]:hidden">Made with care</span>
      <span className="hidden group-hover:inline group-data-[on=true]:inline font-mono">
        Next.js · Tailwind · Framer Motion
      </span>
    </button>
  );
}
