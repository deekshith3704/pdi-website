"use client";

import Image from "next/image";
import { useState } from "react";
import Icon from "./Icon";
import { parts, type PartKey } from "@/lib/content";

const keys = Object.keys(parts) as PartKey[];

/** The car: tap a hotspot and the camera dives in, the close-up and checks open beside it. */
export default function ModelExplorer({ src, zooms }: { src: string; zooms: Partial<Record<PartKey, string>> }) {
  const [active, setActive] = useState<PartKey | null>(null);
  const part = active ? parts[active] : null;
  const zoomImg = active ? zooms[active] : undefined;
  const origin = part ? `${part.x}% ${part.y}%` : "50% 50%";

  return (
    <div className={`model ${active ? "is-zoomed" : ""}`}>
      <div className="model-stage">
        <div className="model-cam" style={{ transformOrigin: origin }}>
          <Image src={src} alt="PDI Pro inspection car, front three-quarter view" fill sizes="(max-width: 1080px) 100vw, 64vw" />
          <span className="model-scan" aria-hidden="true" />
        </div>
        {keys.map((k, i) => {
          const p = parts[k];
          return (
            <button
              key={k}
              type="button"
              className={`spot spot-${p.side} ${active === k ? "is-active" : ""}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              onClick={() => setActive(active === k ? null : k)}
              aria-pressed={active === k}
              aria-label={`${p.label}: show what we check`}
            >
              <span className="spot-dot">{i + 1}</span>
              <span className="spot-label">{p.label}</span>
            </button>
          );
        })}
        <span className="model-hint" aria-hidden="true">
          Tap a point
        </span>
      </div>

      <div className="model-panel" aria-live="polite" hidden={!part}>
        {part && (
          <>
            {zoomImg && (
              <div className="model-panel-img" key={active}>
                <Image src={zoomImg} alt={`Close-up of the ${part.label.toLowerCase()} check`} fill sizes="340px" />
              </div>
            )}
            <p className="model-panel-title">
              <Icon name={part.icon} size={16} /> {part.label}
            </p>
            <ul key={`l-${active}`}>
              {part.checks.map((c) => (
                <li key={c}>
                  <Icon name="check" size={14} stroke={2.2} /> {c}
                </li>
              ))}
            </ul>
            <button type="button" className="model-back" onClick={() => setActive(null)}>
              <Icon name="left" size={14} /> Full car
            </button>
          </>
        )}
      </div>

      <div className="model-chips" role="group" aria-label="Car parts">
        {keys.map((k, i) => (
          <button key={k} type="button" className={`chip ${active === k ? "is-active" : ""}`} data-n={i + 1} onClick={() => setActive(active === k ? null : k)} aria-pressed={active === k}>
            {parts[k].label}
          </button>
        ))}
      </div>
    </div>
  );
}
