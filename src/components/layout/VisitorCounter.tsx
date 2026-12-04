"use client";

import { useEffect, useState } from "react";
import { loadVisitorCount, type VisitorCount } from "@/lib/visitor-count";

export type VisitorSource = { url: string; key: string; liveHost: string };

type Props = { source: VisitorSource; todayLabel: string; monthLabel: string };

export function VisitorCounter({ source: { url, key, liveHost }, todayLabel, monthLabel }: Props) {
  const [count, setCount] = useState<VisitorCount>();

  useEffect(() => {
    // Reading localStorage itself throws when a browser blocks it.
    const storage = {
      getItem: (name: string) => window.localStorage.getItem(name),
      setItem: (name: string, value: string) => window.localStorage.setItem(name, value),
    };
    loadVisitorCount({ url, key, live: window.location.hostname === liveHost, storage })
      .then(setCount)
      .catch(() => {});
  }, [url, key, liveHost]);

  // The line keeps its height while loading, and stays empty if the numbers are unavailable.
  return (
    <p className="mt-8 min-h-4 text-center text-xs tracking-wider">
      {count && (
        <>
          {todayLabel}: <span className="text-champagne">{count.today}</span>
          <span className="mx-3 text-gold">·</span>
          {monthLabel}: <span className="text-champagne">{count.month}</span>
        </>
      )}
    </p>
  );
}
