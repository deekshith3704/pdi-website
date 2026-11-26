"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { prefersReducedMotion, useInView } from "@/lib/useInView";

type Tag = { x: number; y: number; label: string; value: string; tone: "bad" | "warn"; flip?: boolean };

// Positions are % of the frame. Tune them to the client's why-flaws image when it arrives.
const tags: Tag[] = [
  { x: 40, y: 54, label: "Rear door paint", value: "212 µm · repaint", tone: "bad" },
  { x: 30, y: 80, label: "Tyre DOT", value: "3225 · 14 months old", tone: "warn" },
  { x: 57, y: 33, label: "OBD scan", value: "P0420 stored", tone: "bad", flip: true },
  { x: 74, y: 49, label: "Front fender", value: "Dent · 9 mm", tone: "warn", flip: true },
  { x: 85, y: 67, label: "Bumper", value: "4 cm scratch", tone: "warn", flip: true },
];

export default function DamageSlider({ clean, flaws }: { clean: string; flaws: string | null }) {
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const [ref, seen] = useInView<HTMLDivElement>(0.5);

  // One-time hint: sweep the handle so visitors see it moves.
  useEffect(() => {
    if (!seen || touched || prefersReducedMotion()) return;
    const frames = [50, 58, 66, 74, 80, 74, 64, 54, 44, 38, 34, 38, 42];
    let i = 0;
    const id = setInterval(() => {
      setPos(frames[i]);
      i += 1;
      if (i >= frames.length) clearInterval(id);
    }, 70);
    return () => clearInterval(id);
  }, [seen, touched]);

  return (
    <div className="dmg-wrap">
    <div className="dmg" ref={ref} style={{ ["--pos" as string]: `${pos}%` }}>
      <div className="dmg-layer">
        <Image src={clean} alt="New SUV as it looks on the showroom floor" fill sizes="(max-width: 1080px) 100vw, 60vw" />
        <span className="dmg-label dmg-label-l">What you see</span>
      </div>
      <div className="dmg-layer dmg-xray" aria-hidden="true">
        <Image src={flaws ?? clean} alt="" fill sizes="(max-width: 1080px) 100vw, 60vw" className={flaws ? "" : "dmg-filter"} />
        <span className="dmg-grid" />
        {tags.map((t, i) => (
          <span
            key={t.label}
            className={`dmg-tag ${t.tone} ${t.flip ? "flip" : ""}`}
            style={{ ["--x" as string]: t.x, ["--y" as string]: t.y }}
          >
            <i>{i + 1}</i>
            <span>
              <b>{t.label}</b>
              {t.value}
            </span>
          </span>
        ))}
        <span className="dmg-label dmg-label-r">What we find</span>
      </div>
      <div className="dmg-handle" aria-hidden="true">
        <span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => {
          setTouched(true);
          setPos(Number(e.target.value));
        }}
        className="dmg-range"
        aria-label="Drag to compare the showroom view with what our inspection finds"
      />
    </div>
    {/* The findings as a numbered list: always readable on a phone */}
    <ol className="dmg-legend">
      {tags.map((t, i) => (
        <li key={t.label} className={t.tone}>
          <i>{i + 1}</i>
          <b>{t.label}</b>
          <span>{t.value}</span>
        </li>
      ))}
    </ol>
    </div>
  );
}
