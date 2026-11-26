"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted loop video. The poster (its first frame) shows straight away; the video itself starts
 * downloading while it is still ~2 screens away, so it is already playing when it scrolls into view.
 * Phones get the smaller `srcSmall` file.
 */
export default function LazyVideo({ src, srcSmall, poster }: { src: string; srcSmall?: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [url, setUrl] = useState<string>();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pick = () => (srcSmall && window.matchMedia("(max-width: 760px)").matches ? srcSmall : src);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setUrl(pick());
          io.disconnect();
        }
      },
      { rootMargin: "1600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src, srcSmall]);

  return <video ref={ref} src={url} poster={poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />;
}
