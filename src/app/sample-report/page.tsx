import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon, { ArrowCircle } from "@/components/Icon";
import { CtaBand, PageHero } from "@/components/PageParts";
import { site, waLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sample PDI report",
  description: "See exactly what a PDI Pro inspection report looks like: 152 checks graded pass, watch or fix, with photos and plain-English notes.",
};

type Grade = "pass" | "watch" | "fix";
type Row = { item: string; grade: Grade; note: string };
type System = { id: string; title: string; icon: string; total: number; rows: Row[] };

/** Example data: one finding to fix, two to watch, the rest passed (146 of 152). */
const systems: System[] = [
  {
    id: "body",
    title: "Body & paint",
    icon: "car",
    total: 34,
    rows: [
      { item: "Paint thickness, rear right door", grade: "fix", note: "142 µm vs 95 to 110 µm on every other panel. Panel has been repainted." },
      { item: "Paint thickness, other 11 panels", grade: "pass", note: "95 to 110 µm, factory finish." },
      { item: "Panel gaps", grade: "pass", note: "Even on doors, bonnet and tailgate." },
      { item: "Glass date codes", grade: "pass", note: "All six panes match the build month." },
    ],
  },
  {
    id: "tyres",
    title: "Tyres & brakes",
    icon: "tyre",
    total: 18,
    rows: [
      { item: "Tyre DOT date, rear left", grade: "watch", note: "Week 32 of 2025: 14 months old. Safe, but older than the other four." },
      { item: "Tread depth, all five tyres", grade: "pass", note: "7.8 to 8.0 mm." },
      { item: "Brake pads, front", grade: "pass", note: "9.2 mm." },
      { item: "Handbrake hold on slope", grade: "pass", note: "Holds firmly." },
    ],
  },
  {
    id: "electrics",
    title: "Electrics & OBD",
    icon: "chip",
    total: 30,
    rows: [
      { item: "OBD scan, all modules", grade: "pass", note: "No stored or pending fault codes." },
      { item: "12 V battery", grade: "watch", note: "Manufactured 9 months ago. Health 88%. Ask for a fresh charge." },
      { item: "Lights, sensors & cameras", grade: "pass", note: "All working, including parking sensors." },
      { item: "Infotainment, USB & speakers", grade: "pass", note: "All channels and ports work." },
    ],
  },
  {
    id: "engine",
    title: "Engine & fluids",
    icon: "engine",
    total: 28,
    rows: [
      { item: "Oil, coolant & brake fluid", grade: "pass", note: "All between min and max." },
      { item: "Leaks at gaskets & hoses", grade: "pass", note: "Dry." },
      { item: "Idle quality & cold start", grade: "pass", note: "Smooth, no warning lights." },
    ],
  },
  {
    id: "interior",
    title: "Interior & AC",
    icon: "seat",
    total: 26,
    rows: [
      { item: "AC cooling", grade: "pass", note: "7 °C at the centre vent after 5 minutes." },
      { item: "Seats, trims & roof liner", grade: "pass", note: "No marks, stitching even." },
      { item: "Windows & switches", grade: "pass", note: "All operate, auto up/down works." },
    ],
  },
  {
    id: "documents",
    title: "Documents & identity",
    icon: "report",
    total: 16,
    rows: [
      { item: "VIN and engine number", grade: "pass", note: "Match the invoice and Form 21." },
      { item: "Odometer", grade: "pass", note: "14 km." },
      { item: "Keys, manual, toolkit & spare", grade: "pass", note: "Two keys, all items present." },
    ],
  },
];

const photos = [
  { src: "/assets/zoom-body.jpg", grade: "fix" as Grade, title: "Rear right door", text: "Repaint. Paint 142 µm thick." },
  { src: "/assets/zoom-tyres.jpg", grade: "watch" as Grade, title: "Rear left tyre", text: "DOT 3225, 14 months old." },
  { src: "/assets/zoom-electronics.jpg", grade: "pass" as Grade, title: "OBD scan", text: "No fault codes stored." },
];

const TOTAL = systems.reduce((n, s) => n + s.total, 0);
const fixes = systems.flatMap((s) => s.rows).filter((r) => r.grade === "fix").length;
const watches = systems.flatMap((s) => s.rows).filter((r) => r.grade === "watch").length;
const passed = TOTAL - fixes - watches;

const gradeLabel: Record<Grade, string> = { pass: "Pass", watch: "Watch", fix: "Fix" };

export default function SampleReport() {
  return (
    <main id="main">
      <PageHero label="Sample report" title="This is what lands on your WhatsApp." lede="An example report for a new SUV. Every check graded pass, watch or fix, with a photo and a note you can forward straight to the showroom.">
        <a href={waLink("Hi PDI Pro, please send me the sample report as a PDF.")} target="_blank" rel="noopener" className="btn btn-white">
          Get the PDF on WhatsApp
          <ArrowCircle />
        </a>
        <Link href="/how-it-works" className="btn btn-outline">
          How it works
        </Link>
      </PageHero>

      <section className="section section-light rp-section">
        <div className="wrap">
          <article className="rp-doc" aria-label="Example inspection report">
            <header className="rp-top">
              <div>
                <p className="rp-logo">
                  PDI<small>PRO</small>
                </p>
                <p className="rp-sub">Pre-delivery inspection report · Example</p>
              </div>
              <dl className="rp-meta">
                <div>
                  <dt>Report</dt>
                  <dd>#2611</dd>
                </div>
                <div>
                  <dt>Car</dt>
                  <dd>Mid-size SUV, graphite grey</dd>
                </div>
                <div>
                  <dt>VIN</dt>
                  <dd>MA1•••••••••4821</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>Dealer delivery bay, {site.city}</dd>
                </div>
              </dl>
            </header>

            <div className="rp-summary">
              <div className="rp-verdict">
                <span className="rp-verdict-badge">
                  <Icon name="report" size={16} /> Fix before signing
                </span>
                <p className="rp-score">
                  <b>{passed}</b>
                  <span>/ {TOTAL} checks passed</span>
                </p>
                <p className="rp-verdict-text">The car is sound. One panel has been repainted: ask the dealer to explain and fix it, or offer another car, before you sign.</p>
              </div>
              <ul className="rp-counts">
                <li className="pass">
                  <b>{passed}</b> Pass
                </li>
                <li className="watch">
                  <b>{watches}</b> Watch
                </li>
                <li className="fix">
                  <b>{fixes}</b> Fix
                </li>
              </ul>
            </div>

            <div className="rp-photos">
              {photos.map((p) => (
                <figure key={p.title} className={`rp-photo ${p.grade}`}>
                  <div className="rp-photo-img">
                    <Image src={p.src} alt={`${p.title}: ${p.text}`} fill sizes="(max-width: 760px) 100vw, 360px" />
                    <span className={`rp-chip ${p.grade}`}>{gradeLabel[p.grade]}</span>
                  </div>
                  <figcaption>
                    <b>{p.title}</b> {p.text}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="rp-systems">
              {systems.map((s) => {
                const shown = s.rows.length;
                return (
                  <section key={s.id} className="rp-system" aria-labelledby={`rp-${s.id}`}>
                    <header>
                      <h2 id={`rp-${s.id}`}>
                        <Icon name={s.icon} size={18} /> {s.title}
                      </h2>
                      <span>{s.total} checks</span>
                    </header>
                    <ul>
                      {s.rows.map((r) => (
                        <li key={r.item}>
                          <span className={`rp-chip ${r.grade}`}>{gradeLabel[r.grade]}</span>
                          <div>
                            <b>{r.item}</b>
                            <p>{r.note}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <p className="rp-more">+ {s.total - shown} more checks passed</p>
                  </section>
                );
              })}
            </div>

            <footer className="rp-foot">
              <p>Example report. Your report covers your car, with your photos, and is yours to share with the dealer.</p>
            </footer>
          </article>
        </div>
      </section>

      <CtaBand title="Want this for your car?" text="Book an inspection and get a report like this within about two hours." />
    </main>
  );
}
