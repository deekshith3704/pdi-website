import Link from "next/link";
import { ArrowCircle } from "./Icon";
import { WaIcon } from "./BookingForm";
import { defaultWaMessage, waLink } from "@/lib/content";

/** Top of every inner page: label, big title, one-line intro, optional actions. */
export function PageHero({ label, title, lede, children }: { label: string; title: React.ReactNode; lede?: string; children?: React.ReactNode }) {
  return (
    <section className="page-hero" id="top">
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="wrap" data-enter>
        <p className="eyebrow">
          <span className="eyebrow-n">PDI PRO</span>
          {label}
        </p>
        <h1>{title}</h1>
        {lede && <p className="lede page-hero-lede">{lede}</p>}
        {children && <div className="page-hero-actions">{children}</div>}
      </div>
    </section>
  );
}

/** Section heading used inside inner pages. */
export function SectionHead({ n, label, title, lede }: { n: string; label: string; title: React.ReactNode; lede?: string }) {
  return (
    <div className="page-head">
      <p className="eyebrow">
        <span className="eyebrow-n">{n}</span>
        {label}
      </p>
      <h2>{title}</h2>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}

/** Closing booking band at the bottom of inner pages. */
export function CtaBand({ title = "Taking delivery soon?", text = "Book your inspection now. We'll be at the showroom before you sign." }: { title?: string; text?: string }) {
  return (
    <section className="section page-cta-wrap">
      <div className="wrap">
        <div className="page-cta">
          <div>
            <h2>{title}</h2>
            <p className="lede">{text}</p>
          </div>
          <div className="page-cta-actions">
            <Link href="/contact" className="btn btn-white">
              Book Your PDI
              <ArrowCircle />
            </Link>
            <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener" className="btn btn-wa">
              <WaIcon /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
