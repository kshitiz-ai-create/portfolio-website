"use client";

import { useSyncExternalStore } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 15_000);
  return () => window.clearInterval(id);
}
const getSnapshot = () => fmt.format(new Date());

/** Live local time in Jaipur (IST). Renders "--:--" on the server to avoid hydration drift. */
export function LocalTime({ className }: { className?: string }) {
  const time = useSyncExternalStore(subscribe, getSnapshot, () => "--:--");
  return (
    <span className={className}>
      <time suppressHydrationWarning>{time}</time> IST
    </span>
  );
}
