"use client";

import { useEffect, useRef, useState } from "react";

export const TARGET_MS = Date.parse("2027-04-10T07:00:00-06:00"); // April 10th, 7 P.M. CST (ish)
export const UNLOCK_WINDOW_MS = 10 * 24 * 60 * 60 * 1000; // 10 days AKA April fools

const RESYNC_MS = 1000 * 60 * 1000;

export function useServerCountdown(targetMs: number = TARGET_MS) {
  // the server's time at a known moment on the monotonic performance clock
  const anchor = useRef<{ server: number; perf: number } | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    const sync = async () => {
      try {
        const t0 = performance.now();
        const res = await fetch("/api/time", { cache: "no-store" });
        const { now } = (await res.json()) as { now: number };
        const t1 = performance.now();
        if (cancelled) return;
        // assume the server read its clock halfway through the round trip
        anchor.current = { server: now, perf: (t0 + t1) / 2 };
      } catch {
        // keep the previous anchor if a resync fails
      }
    };

    const tick = () => {
      const a = anchor.current;
      if (!a) return;
      const serverNow = a.server + (performance.now() - a.perf);
      setRemaining(Math.max(0, targetMs - serverNow));
    };

    sync();
    const tickId = setInterval(tick, 250);
    const syncId = setInterval(sync, RESYNC_MS);
    const onVisible = () => document.visibilityState === "visible" && sync();
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelled = true;
      clearInterval(tickId);
      clearInterval(syncId);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [targetMs]);

  if (remaining === null) return null; // not synced yet

  const total = Math.floor(remaining / 1000);
    return {
    remainingMs: remaining,
    done: remaining <= 0,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    };
}