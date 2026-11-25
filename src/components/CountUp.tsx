"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion, useInView } from "@/lib/useInView";

/** Counts the number inside a value like "1000+" or "98%" up from 0 when seen. */
export default function CountUp({ value, className }: { value: string; className?: string }) {
  const m = value.match(/^(\D*)([\d,]+)(.*)$/);
  const target = m ? Number(m[2].replace(/,/g, "")) : 0;
  const [ref, seen] = useInView<HTMLSpanElement>(0.6);
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!m || !seen || prefersReducedMotion()) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);

  if (!m) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className}>
      {m[1]}
      {n.toLocaleString("en-IN")}
      {m[3]}
    </span>
  );
}
