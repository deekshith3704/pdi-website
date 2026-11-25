"use client";

import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/content";

/**
 * 3D road rendered in Blender (design/pdi-scenes.blend, scene "Road").
 * The car stops at four points; their screen positions and arrival times come from that render.
 */
const STOPS = [
  { x: 12.4, y: 66.87, at: 1.71, leave: 2.58 },
  { x: 40.73, y: 71.78, at: 4.29, leave: 5.21 },
  { x: 62.66, y: 48.46, at: 6.92, leave: 7.79 },
  { x: 88.85, y: 35.77, at: 9.5, leave: 10.42 },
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
      const k = STOPS.findIndex((st) => t >= st.at - 0.05 && t <= st.leave);
      setStopped((prev) => (prev === k ? prev : k));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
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
