/** Thin line icons in the style of the reference design. */
const paths: Record<string, React.ReactNode> = {
  engine: <path d="M4 10h2V8h3V6h6v2h2l2 2h1v6h-1l-2 2H9l-2-2H6v-2H4v-4Zm5-4h6" />,
  brake: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 4v2M20 12h-2M12 20v-2M4 12h2" />
    </>
  ),
  chip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M10 10h4v4h-4z" />
    </>
  ),
  car: <path d="M3 14l2-5a2 2 0 0 1 2-1.4h10A2 2 0 0 1 19 9l2 5v4h-2.5M3 14v4h2.5M3 14h18M8.5 18h7M7 18a1.5 1.5 0 1 0 0 .1M17 18a1.5 1.5 0 1 0 0 .1" />,
  seat: <path d="M8 3h4a2 2 0 0 1 2 2l-1 8h4a2 2 0 0 1 2 2v2H8l-2-9 1-3a1 1 0 0 1 1-2Zm1 14-1 4M17 17v4" />,
  shield: (
    <>
      <path d="M12 3 19 6v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  tyre: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3.5v4.5M12 16v4.5M3.5 12H8M16 12h4.5" />
    </>
  ),
  user: (
    <>
      <circle cx="11" cy="8" r="4" />
      <path d="M4 20c.8-3.5 3.6-6 7-6 1.5 0 2.9.5 4 1.3M15 19l2 2 4-4" />
    </>
  ),
  building: <path d="M4 20V9l8-5 8 5v11M4 20h16M9 20v-5h6v5M8 11h.01M12 11h.01M16 11h.01" />,
  badge: (
    <>
      <path d="M12 3c1.6 1.4 3.6 2 6 2v6c0 4.3-2.6 7.5-6 9-3.4-1.5-6-4.7-6-9V5c2.4 0 4.4-.6 6-2Z" />
      <path d="M12 9v6M9 12h6" />
    </>
  ),
  scan: <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 9l6 6M15 9l-6 6" />,
  report: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h3M15 15l1 1 2-2" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  left: <path d="M19 12H5M11 6l-6 6 6 6" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <path d="M16.8 7.2h.01" />
    </>
  ),
  linkedin: <path d="M5 9h3v10H5zM6.5 4.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM11 9h3v1.5c.6-1 1.7-1.7 3-1.7 2.2 0 3 1.4 3 3.7V19h-3v-5.6c0-1.2-.3-2-1.5-2s-1.5.9-1.5 2V19h-3z" />,
  youtube: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="4" />
      <path d="m10.5 9.5 4 2.5-4 2.5z" />
    </>
  ),
  mouse: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="5" />
      <path d="M12 7v3" />
    </>
  ),
};

export default function Icon({ name, size = 20, stroke = 1.6 }: { name: string; size?: number; stroke?: number }) {
  const filled = name === "linkedin";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/** White pill button with the dark circular arrow, as in the reference. */
export function ArrowCircle() {
  return (
    <span className="btn-circle" aria-hidden="true">
      <Icon name="arrow" size={14} stroke={2} />
    </span>
  );
}
