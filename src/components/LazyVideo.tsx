"use client";

import { useEffect, useRef, useState } from "react";

/** Muted loop video that downloads only when it comes near the viewport; poster shows until then. */
export default function LazyVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !reduce) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <video ref={ref} src={load ? src : undefined} poster={poster} autoPlay muted loop playsInline preload="none" aria-hidden="true" />;
}
