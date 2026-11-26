"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { prefersReducedMotion, useInView } from "@/lib/useInView";

const rows: { t: string; s: "ok" | "bad" | "warn"; note: string }[] = [
  { t: "Engine & fluids", s: "ok", note: "28/28" },
  { t: "Electricals & OBD", s: "ok", note: "0 codes" },
  { t: "Paint & body panels", s: "bad", note: "Fix" },
  { t: "Tyres & brakes", s: "warn", note: "Watch" },
  { t: "Interior & AC", s: "ok", note: "26/26" },
];
const TOTAL = 152;
const PASSED = 149; // matches /sample-report: 1 fix + 2 watch out of 152

/** The report writes itself when it scrolls into view. */
export default function ReportTablet({ car, thumbs }: { car: string; thumbs: string[] }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.4);
  const [shown, setShown] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (prefersReducedMotion()) {
      const r = requestAnimationFrame(() => {
        setShown(rows.length);
        setScore(PASSED);
      });
      return () => cancelAnimationFrame(r);
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= rows.length) clearInterval(id);
    }, 420);
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 2200);
      setScore(Math.round(PASSED * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      clearInterval(id);
      cancelAnimationFrame(raf);
    };
  }, [seen]);

  const done = shown >= rows.length;

  return (
    <div className="tablet" ref={ref} aria-label="Example PDI Pro inspection report">
      <div className="tablet-screen">
        <div className="tb-top">
          <span className="tb-logo">
            PDI<small>PRO</small>
          </span>
          <span className="tb-meta">Report #2611 · Hyderabad</span>
        </div>
        <div className="tb-main">
          <div className="tb-car">
            <Image src={car} alt="Inspected SUV" fill sizes="(max-width: 760px) 50vw, 300px" />
            <span className={`tb-scan ${done ? "off" : ""}`} />
          </div>
          <div className="tb-status">
            <small>Overall Status</small>
            {done ? (
              <span className="tb-pass">
                <Icon name="check" size={14} stroke={2.6} /> PASS
              </span>
            ) : (
              <span className="tb-busy">Inspecting…</span>
            )}
            <p className="tb-score">
              <b>{score}</b> / {TOTAL} checks passed
            </p>
            <span className="tb-progress">
              <i style={{ width: `${(score / PASSED) * 100}%` }} />
            </span>
          </div>
        </div>
        <ul className="tb-rows">
          {rows.map((r, i) => (
            <li key={r.t} className={i < shown ? "in" : ""}>
              <span className={`tb-dot ${r.s}`} />
              <span className="tb-line">{r.t}</span>
              <span className={`tb-chip ${r.s}`}>{r.note}</span>
            </li>
          ))}
        </ul>
        <div className={`tb-thumbs ${done ? "in" : ""}`}>
          {thumbs.map((t, i) => (
            <div key={t} className={i === 0 ? "flag" : ""}>
              <Image src={t} alt="" fill sizes="(max-width: 760px) 30vw, 180px" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
