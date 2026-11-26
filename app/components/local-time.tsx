"use client";

import { useSyncExternalStore } from "react";

const TZ = "Asia/Jakarta"; // Lahat, South Sumatera (WIB, UTC+7)

function read() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    hour: "2-digit",
    minute: "2-digit",
  }).format(now);
  const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: TZ, hour: "2-digit", hourCycle: "h23" }).format(now));
  const day = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, weekday: "short" }).format(now);
  const weekend = day === "Sat" || day === "Sun";
  const status = !weekend && hour >= 9 && hour < 18 ? "working hours" : hour >= 23 || hour < 7 ? "probably asleep" : "after hours";
  return `${time} in Lahat (WIB) · ${status}`;
}

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

/** Live local time in Lahat, so remote visitors know when to expect a reply. */
export default function LocalTime() {
  // Server render shows the static fallback; the client fills in the clock.
  const label = useSyncExternalStore(subscribe, read, () => "Lahat, Indonesia (WIB)");

  return (
    <span className="text-[11px] text-subtle font-mono tabular-nums" title="Local time in Lahat, Indonesia (WIB)">
      {label}
    </span>
  );
}
