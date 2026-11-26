"use client";

import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/content";

/**
 * 3D road rendered in Blender (design/pdi-scenes.blend, scene "Road").
 * The car drives the whole road without stopping (road-loop-v3.mp4 is the v2 render with the
 * four stops cut out). Positions are where it passes each step; `at` is when, in the v3 timeline.
 * Each step glows ("now") for PASS seconds as the car drives past, and stays lit until the loop restarts.
 */
const PASS = 0.6;
const STOPS = [
  { x: 12.4, y: 66.87, at: 1.71 },
  { x: 40.73, y: 71.78, at: 3.46 },
  { x: 62.66, y: 48.46, at: 5.21 },
  { x: 88.85, y: 35.77, at: 6.96 },
];

export default function ProcessRoad({ video, poster }: { video: string; poster: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [reached, setReached] = useState(-1);
  const [stopped, setStopped] = useState(-1);

  // Load and play only near the viewport; pause when scrolled away.
  useEffect(() => {
    const box = wrap.current;
    const v = vid.current;
    if (!box || !v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (reduce) return;
        if (e.isIntersecting) {
          setLoad(true);
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(box);
    if (reduce) {
      const r = requestAnimationFrame(() => setReached(3));
      return () => {
        io.disconnect();
        cancelAnimationFrame(r);
      };
    }
    return () => io.disconnect();
  }, []);

  // Start playback once the source is attached (play() before that does nothing).
  useEffect(() => {
    const v = vid.current;
    if (!v || !load) return;
    v.load();
    v.play().catch(() => {});
  }, [load]);

  // Light each step when the car reaches it in the video.
  useEffect(() => {
    const v = vid.current;
    if (!v || !load) return;
    let raf = 0;
    const tick = () => {
      const t = v.currentTime;
      let n = -1;
      STOPS.forEach((s, i) => {
        if (t >= s.at - 0.05) n = i;
      });
      setReached((prev) => (prev === n ? prev : n));
      const k = STOPS.findIndex((st) => t >= st.at - 0.15 && t <= st.at + PASS);
      setStopped((prev) => (prev === k ? prev : k));
      raf = v.paused ? 0 : requestAnimationFrame(tick);
    };
    // Only poll while the video is actually playing (it pauses off-screen).
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    v.addEventListener("play", start);
    start();
    return () => {
      cancelAnimationFrame(raf);
      v.removeEventListener("play", start);
    };
  }, [load]);

  return (
    <div className="road3d" ref={wrap}>
      <div className="road3d-stage">
        <video
          ref={vid}
          src={load ? video : undefined}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        {STOPS.map((s, i) => (
          <span
            key={i}
            className={`road3d-pin ${i <= reached ? "on" : ""} ${i === stopped ? "now" : ""}`}
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-hidden="true"
          />
        ))}
      </div>
      <ol className="road3d-steps">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className={`road3d-step ${i % 2 ? "below" : ""} ${STOPS[i].x > 80 ? "end" : ""} ${i <= reached ? "on" : ""} ${i === stopped ? "now" : ""}`}
            style={{ ["--x" as string]: `${STOPS[i].x}%`, ["--y" as string]: `${STOPS[i].y}%` }}
          >
            <span className="road3d-num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
