"use client";

import { useEffect, useState } from "react";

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
  return { time, status };
}

/** Live local time in Lahat, so remote visitors know when to expect a reply. */
export default function LocalTime() {
  const [now, setNow] = useState<ReturnType<typeof read> | null>(null);

  useEffect(() => {
    setNow(read());
    const id = setInterval(() => setNow(read()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="text-[11px] text-subtle font-mono tabular-nums" title="Local time in Lahat, Indonesia (WIB)">
      {now ? `${now.time} in Lahat (WIB) · ${now.status}` : "Lahat, Indonesia (WIB)"}
    </span>
  );
}
