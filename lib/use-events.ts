"use client";
import { useEffect, useState } from "react";
import { historyEvents } from "./events";
import type { Gathering } from "./types";
import { useDemo } from "./store";
export function useEvents() {
  const { data } = useDemo();
  const [now, set] = useState(0);
  useEffect(() => {
    const tick = () => set(Date.now());
    tick();
    const interval = setInterval(tick, 30000);
    return () => clearInterval(interval);
  }, []);
  const events: Gathering[] = [
    ...historyEvents,
    ...data.events.filter((e) => e.published),
  ].sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  return { events, now };
}
