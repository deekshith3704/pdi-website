"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Pauses every CSS animation inside a section while it is off-screen
 * (looping rings, pulses, scans, tickers). Sections get `data-offscreen`;
 * the rule that pauses them lives in enhance.css. Re-runs on every page change.
 */
export default function MotionGate() {
  const path = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("main > section, footer");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.toggleAttribute("data-offscreen", !e.isIntersecting);
      },
      { rootMargin: "120px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
