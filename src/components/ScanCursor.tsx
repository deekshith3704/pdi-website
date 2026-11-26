"use client";

import { useEffect, useRef } from "react";

/** Areas where the pointer turns into an inspection "scan" ring. */
const TARGETS = ".hero-car, .dmg, .model-stage, .svc-img, .tb-car";

/**
 * Desktop only (fine pointer + hover). The system cursor stays visible; the ring follows it with a
 * short lag and only shows over the car imagery. Moves with transform only.
 */
export default function ScanCursor() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let x = -100,
      y = -100,
      cx = -100,
      cy = -100,
      raf = 0;

    const loop = () => {
      // ease toward the pointer; snap when close so the loop can stop
      cx += (x - cx) * 0.28;
      cy += (y - cy) * 0.28;
      if (Math.abs(x - cx) < 0.3 && Math.abs(y - cy) < 0.3) {
        cx = x;
        cy = y;
      }
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = cx === x && cy === y ? 0 : requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const over = (e.target as Element | null)?.closest?.(TARGETS);
      const onButton = (e.target as Element | null)?.closest?.("button, a, input");
      el.classList.toggle("on", !!over);
      el.classList.toggle("press", !!over && !!onButton);
      if (reduce || !el.classList.contains("was-on")) {
        cx = x;
        cy = y;
      }
      el.classList.toggle("was-on", !!over);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onLeave = () => el.classList.remove("on", "was-on");

    // Scrolling moves the page under a still pointer: re-check what is under it.
    let scrollQueued = false;
    const onScroll = () => {
      if (scrollQueued || x < 0) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        scrollQueued = false;
        const over = document.elementFromPoint(x, y)?.closest(TARGETS);
        el.classList.toggle("on", !!over);
        el.classList.toggle("was-on", !!over);
        if (!over) el.classList.remove("press");
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="scan-cursor" ref={ring} aria-hidden="true">
      <span className="scan-cursor-ring" />
      <span className="scan-cursor-label">Scan</span>
    </div>
  );
}
