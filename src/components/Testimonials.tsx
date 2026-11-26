"use client";

import { useRef, useState } from "react";
import Icon from "./Icon";
import { reviews } from "@/lib/content";

export default function Testimonials() {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPage(max <= 0 ? 0 : Math.round((el.scrollLeft / max) * 2));
  };

  return (
    <div className="testi">
      <div className="testi-head">
        <div>
          <p className="eyebrow"><span className="eyebrow-n">08</span>What our clients say</p>
          <h2>
            Real Experiences.
            <br />
            Real Confidence.
          </h2>
        </div>
        <div className="testi-nav">
          <button type="button" className="round-btn" onClick={() => step(-1)} aria-label="Previous reviews">
            <Icon name="left" size={16} />
          </button>
          <button type="button" className="round-btn" onClick={() => step(1)} aria-label="Next reviews">
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
      <ul className="testi-track" ref={track} onScroll={onScroll}>
        {reviews.map((r) => (
          <li key={r.name} className="testi-card">
            <p className="stars" aria-label="5 out of 5 stars">★★★★★</p>
            <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
            <div className="testi-by">
              <span className="avatar" aria-hidden="true">
                {r.name.charAt(0)}
              </span>
              <span>
                <b>{r.name}</b>
                <small>{r.city}</small>
              </span>
            </div>
            <p className="testi-find">
              <span className="testi-car">
                <Icon name="car" size={14} /> {r.car}
              </span>
              <span className={`testi-flag ${r.find === "All clear" ? "ok" : ""}`}>{r.find}</span>
            </p>
          </li>
        ))}
      </ul>
      <div className="dots" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className={i === page ? "on" : ""} />
        ))}
      </div>
    </div>
  );
}
