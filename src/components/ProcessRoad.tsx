"use client";

import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/content";

/**
 * 3D road rendered in Blender (design/pdi-scenes.blend, scene "Road").
 * road-loop-v4 is a re-render with the car on one steady drive (no easing in and out of
 * each step, which read as stutter). Positions are where it passes each step; `at` is when.
 * Each step glows ("now") briefly as the car drives past and stays lit until the loop restarts.
 */
const PASS = 0.6;
const STOPS = [
  { x: 12.4, y: 66.87, at: 1.25 },
  { x: 40.73, y: 71.78, at: 2.75 },
  { x: 62.66, y: 48.46, at: 4.17 },
  { x: 88.85, y: 35.77, at: 5.58 },
];

type FrameVideo = HTMLVideoElement & {
  requestVideoFrameCallback?: (cb: () => void) => number;
  cancelVideoFrameCallback?: (id: number) => void;
};

export default function ProcessRoad({ video, videoSmall, poster }: { video: string; videoSmall?: string; poster: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const vid = useRef<FrameVideo>(null);
  const [src, setSrc] = useState<string>();
  const [reached, setReached] = useState(-1);
  const [stopped, setStopped] = useState(-1);

  // Pick the file for this screen and load it shortly before it scrolls in; pause when away.
  useEffect(() => {
    const box = wrap.current;
    const v = vid.current;
    if (!box || !v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const r = requestAnimationFrame(() => setReached(3));
      return () => cancelAnimationFrame(r);
    }
    const file = videoSmall && window.matchMedia("(max-width: 760px)").matches ? videoSmall : video;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSrc(file);
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(box);
    return () => io.disconnect();
  }, [video, videoSmall]);

  // Start playback once the source is attached.
  useEffect(() => {
    const v = vid.current;
    if (!v || !src) return;
    v.play().catch(() => {});
  }, [src]);

  // Light each step when the car reaches it. Runs once per decoded video frame
  // (requestVideoFrameCallback) instead of every screen refresh; falls back to rAF.
  useEffect(() => {
    const v = vid.current;
    if (!v || !src) return;
    let id = 0;
    let stop = false;
    let pending = false; // one callback chain at a time, even if "play" fires again
    const useFrames = typeof v.requestVideoFrameCallback === "function";
    const schedule = () => {
      if (stop || v.paused || pending) return;
      pending = true;
      id = useFrames ? v.requestVideoFrameCallback!(tick) : requestAnimationFrame(tick);
    };
    const update = () => {
      const t = v.currentTime;
      let n = -1;
      STOPS.forEach((s, i) => {
        if (t >= s.at - 0.05) n = i;
      });
      setReached((prev) => (prev === n ? prev : n));
      const k = STOPS.findIndex((st) => t >= st.at - 0.15 && t <= st.at + PASS);
      setStopped((prev) => (prev === k ? prev : k));
    };
    const tick = () => {
      pending = false;
      update();
      schedule();
    };
    // Backup: timeupdate fires a few times a second even if frame callbacks stall.
    const onTime = update;
    v.addEventListener("play", schedule);
    v.addEventListener("timeupdate", onTime);
    schedule();
    return () => {
      stop = true;
      if (useFrames) v.cancelVideoFrameCallback?.(id);
      else cancelAnimationFrame(id);
      v.removeEventListener("play", schedule);
      v.removeEventListener("timeupdate", onTime);
    };
  }, [src]);

  return (
    <div className="road3d" ref={wrap}>
      <div className="road3d-stage">
        <video ref={vid} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />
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
