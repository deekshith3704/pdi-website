import Image from "next/image";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import Icon, { ArrowCircle } from "@/components/Icon";
import ModelExplorer from "@/components/ModelExplorer";
import DamageSlider from "@/components/DamageSlider";
import CountUp from "@/components/CountUp";
import ProcessRoad from "@/components/ProcessRoad";
import ReportTablet from "@/components/ReportTablet";
import LazyVideo from "@/components/LazyVideo";
import Testimonials from "@/components/Testimonials";
import BookingForm, { WaIcon } from "@/components/BookingForm";
import MotionGate from "@/components/MotionGate";
import ScanCursor from "@/components/ScanCursor";
import type { PartKey } from "@/lib/content";
import { checkpointTicker, defaultWaMessage, faqs, features, nav, plans, services, site, stats, waLink } from "@/lib/content";

const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const A = {
  stage: "/assets/hero-stage.jpg", // rendered in Blender (design/hero-stage.blend)
  xray: "/assets/model-xray.jpg",
  modelCar: "/assets/report-car.jpg",
  whyClean: "/assets/why-clean.jpg",
  roadVideo: "/assets/road-loop-v3.mp4", // Blender render (design/pdi-scenes.blend, scene "Road"), stops cut out so the car never halts
  roadPoster: "/assets/road-poster-v2.jpg",
  techVideo: "/assets/tech-portrait-v3.mp4",
  techPoster: "/assets/tech-portrait-v2.jpg",
  ctaVideo: "/assets/cta-drive-v3.mp4",
  ctaPoster: "/assets/cta-drive-v2.jpg",
};

const zooms: Partial<Record<PartKey, string>> = {
  engine: "/assets/zoom-engine.jpg",
  electronics: "/assets/zoom-electronics.jpg",
  body: "/assets/zoom-body.jpg",
  interior: "/assets/zoom-interior.jpg",
  brakes: "/assets/zoom-brakes.jpg",
  tyres: "/assets/zoom-tyres.jpg",
};

/* Hero readouts sit on the X-ray car (anchor = % of the image). */
const heroTags = [
  { cls: "t-engine", x: 31, y: 47, title: "Engine", value: "28 / 28 checks", short: "28/28", ok: "OK" },
  { cls: "t-elec", x: 59, y: 64, title: "Electrics", value: "0 fault codes", short: "0 codes", ok: "OK" },
  { cls: "t-brake", x: 47, y: 77, title: "Brakes", value: "Pads 9.2 mm", short: "9.2 mm", ok: "OK" },
];

function BookBtn({ label = "Book Your PDI", className = "" }: { label?: string; className?: string }) {
  return (
    <a href="#book" className={`btn btn-white ${className}`}>
      {label}
      <ArrowCircle />
    </a>
  );
}

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-n">{n}</span>
      {children}
    </p>
  );
}

export default function Home() {
  const wa = waLink(defaultWaMessage);

  return (
    <>
      <Header />
      <main id="main">
        {/* ───────────── 01 HERO ───────────── */}
        <section className="hero" id="top">
          <div className="hero-stage" aria-hidden="true">
            <Image src={A.stage} alt="" fill loading="eager" fetchPriority="low" sizes="100vw" />
          </div>

          <div className="wrap hero-copy" data-enter>
            <p className="hero-kicker">
              <span className="live-dot" /> Pre-delivery inspection · {site.city}
            </p>
            <h1>
              <span className="h1-a">Drive confidently</span>
              <span className="h1-b">from day one.</span>
            </h1>
            <p className="hero-sub">
              An independent 150+ point inspection at your dealership, before you sign. Photo report on WhatsApp in two hours.
            </p>
            <div className="hero-actions">
              <BookBtn />
              <a href="#report" className="btn btn-ghost hero-sample">
                See a sample report
              </a>
            </div>
          </div>

          <div className="hero-car">
            <Image src={A.xray} alt="X-ray view of an SUV showing its engine, wiring, seats and brakes" fill priority sizes="(max-width: 760px) 140vw, 1180px" />
            <span className="hero-scan" aria-hidden="true" />
            {heroTags.map((t) => (
              <div key={t.title} className={`hero-tag ${t.cls}`} style={{ left: `${t.x}%`, top: `${t.y}%` }}>
                <span className="hero-tag-dot" />
                <span className="hero-tag-card">
                  <b>{t.title}</b>
                  <span>
                    {t.value} <em>{t.ok}</em>
                  </span>
                </span>
              </div>
            ))}
          </div>

          {/* Phone: the same readouts as a compact row under the car (floating cards don't fit) */}
          <ul className="wrap hero-readouts" aria-label="Inspection readouts">
            {heroTags.map((t) => (
              <li key={t.title}>
                <b>{t.title}</b>
                <span>
                  {t.short} <em>{t.ok}</em>
                </span>
              </li>
            ))}
          </ul>

          <div className="wrap hero-meta">
            <span>
              <b>150+</b> checkpoints
            </span>
            <span>
              <b>2 hr</b> photo report
            </span>
            <span>
              <b>{rupee(999)}</b> from
            </span>
            <a href="#why" className="hero-scroll">
              <Icon name="mouse" size={18} stroke={1.4} /> Scroll
            </a>
          </div>
        </section>

        {/* ───────────── 02 WHY PDI ───────────── */}
        <section className="section" id="why">
          <div className="wrap">
            <div className="why-grid">
              <div className="why-copy">
                <Eyebrow n="02">Why PDI matters</Eyebrow>
                <h2>Because even new cars can have issues.</h2>
                <p className="lede">
                  Transport scrapes, yard repaints and stored fault codes don&apos;t show on the showroom floor. A PDI finds them before you sign,
                  while the dealer still has to fix them.
                </p>
                <p className="why-hint">
                  <Icon name="left" size={14} /> Drag across the car <Icon name="arrow" size={14} />
                </p>
              </div>
              <DamageSlider clean={A.whyClean} flaws={null} />
            </div>
            <div className="stat-row">
              {stats.map((s) => (
                <div key={s.label} className="stat-card">
                  <CountUp value={s.value} className="stat-value" />
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── 03 PROCESS ───────────── */}
        <section className="section" id="process">
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow n="03">How it works</Eyebrow>
                <h2>A detailed inspection in four simple steps.</h2>
              </div>
              <BookBtn />
            </div>
            <ProcessRoad video={A.roadVideo} poster={A.roadPoster} />
          </div>
        </section>

        {/* ───────────── 04 SERVICES ───────────── */}
        <section className="section" id="services">
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow n="04">What we check</Eyebrow>
                <h2>Comprehensive checks for complete peace of mind.</h2>
              </div>
              <a href={waLink("Hi PDI Pro, please send me your full 150+ point checklist.")} target="_blank" rel="noopener" className="btn btn-outline">
                View full checklist
              </a>
            </div>
            <div className="svc-row">
              {services.map((s, i) => (
                <article key={s.title} className="svc-card" style={{ ["--d" as string]: `${i * -1.1}s` }}>
                  <div className="svc-img">
                    <span className="svc-glow" aria-hidden="true" />
                    <div className="svc-part is-cutout">
                      <Image src={s.img} alt="" fill sizes="(max-width: 760px) 50vw, 260px" />
                    </div>
                  </div>
                  <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p className="svc-text">{s.text}</p>
                  <ul className="svc-checks" aria-label={`${s.title} checkpoints`}>
                    {s.checks.map((c) => (
                      <li key={c}>
                        <Icon name="check" size={12} stroke={2.4} /> {c}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── 150+ BAND ───────────── */}
        <section className="big-number" aria-label="150+ checkpoints">
          <div className="wrap big-number-inner">
            <p className="big-number-figure" aria-hidden="true">
              150<span>+</span>
            </p>
            <p className="big-number-copy">
              checkpoints on every car.
              <br />
              <b>Every one photographed.</b>
            </p>
          </div>
          <div className="ticker" aria-hidden="true">
            <div className="ticker-track">
              {[0, 1].map((k) => (
                <ul key={k}>
                  {checkpointTicker.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── 05 INTERACTIVE CAR (full width) ───────────── */}
        <section className="section section-model" id="model">
          <div className="wrap model-head">
            <div>
              <Eyebrow n="05">Explore the inspection</Eyebrow>
              <h2>Tap any part to see what we check.</h2>
            </div>
            <p className="lede">Six systems, 150+ checkpoints. Every finding is photographed, graded and added to your report.</p>
          </div>
          <div className="model-wide">
            <ModelExplorer src={A.modelCar} zooms={zooms} />
          </div>
        </section>

        {/* ───────────── 06 SAMPLE REPORT ───────────── */}
        <section className="section section-light" id="report">
          <div className="wrap report-grid">
            <div className="report-copy">
              <Eyebrow n="06">Sample PDI report</Eyebrow>
              <h2>Clear. Detailed. Easy to understand.</h2>
              <p className="lede">Every item graded pass, watch or fix, with a photo and a plain-English note you can forward straight to the showroom.</p>
              <a href={waLink("Hi PDI Pro, please send me a sample inspection report.")} target="_blank" rel="noopener" className="btn btn-white">
                View sample report
                <ArrowCircle />
              </a>
            </div>
            <ReportTablet car={A.whyClean} thumbs={[zooms.body!, zooms.tyres!, zooms.electronics!]} />
          </div>
        </section>

        {/* ───────────── 07 WHY CHOOSE US ───────────── */}
        <section className="section section-photo" id="about">
          <div className="choose-photo" aria-hidden="true">
            <LazyVideo src={A.techVideo} poster={A.techPoster} />
          </div>
          <div className="wrap">
            <div className="choose-copy">
              <Eyebrow n="07">Our advantage</Eyebrow>
              <h2>Trusted by car owners across {site.city}.</h2>
              <div className="feat-row">
                {features.map((f) => (
                  <div key={f.title} className="feat">
                    <span className="icon-ring">
                      <Icon name={f.icon} size={20} />
                    </span>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                ))}
              </div>
              <BookBtn />
            </div>
          </div>
        </section>

        {/* ───────────── 08 TESTIMONIALS ───────────── */}
        <section className="section" id="testimonials">
          <div className="wrap">
            <Testimonials />
          </div>
        </section>

        {/* ───────────── 09 PRICING ───────────── */}
        <section className="section" id="pricing">
          <div className="wrap">
            <div className="head-row">
              <div>
                <Eyebrow n="09">Pricing</Eyebrow>
                <h2>One fixed price. Pay after the inspection.</h2>
              </div>
            </div>
            <div className="plans">
              {plans.map((p) => (
                <article key={p.name} className={`plan ${p.featured ? "is-featured" : ""}`}>
                  {p.featured && <span className="plan-badge">Most booked</span>}
                  <h3>{p.name}</h3>
                  <p className="plan-price">
                    {rupee(p.price)}
                    <small> / car</small>
                  </p>
                  <p className="plan-blurb">{p.blurb}</p>
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>
                        <Icon name="check" size={14} stroke={2.2} /> {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waLink(`Hi PDI Pro, I'd like to book the ${p.name} inspection (${rupee(p.price)}) in ${site.city}.`)}
                    target="_blank"
                    rel="noopener"
                    className={`btn btn-block ${p.featured ? "btn-white" : "btn-outline"}`}
                  >
                    Book {p.name}
                    {p.featured && <ArrowCircle />}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── 10 BOOK + FAQ ───────────── */}
        <section className="section" id="book">
          <div className="wrap book-grid">
            <div>
              <Eyebrow n="10">Book your inspection</Eyebrow>
              <h2>Tell us the car. We&apos;ll handle the rest.</h2>
              <div className="faq">
                {faqs.map((f) => (
                  <details key={f.q}>
                    <summary>
                      {f.q}
                      <span className="faq-icon" aria-hidden="true" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
            <div className="book-card">
              <BookingForm />
            </div>
          </div>
        </section>

        {/* ───────────── CTA ───────────── */}
        <section className="cta" id="cta">
          <div className="cta-photo" aria-hidden="true">
            <LazyVideo src={A.ctaVideo} poster={A.ctaPoster} />
          </div>
          <div className="wrap">
            <div className="cta-copy">
              <h2>
                Your new car deserves
                <br />a better start.
              </h2>
              <p className="lede">Book a professional PDI today and drive away with complete peace of mind.</p>
              <BookBtn />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-row">
          <Logo />
          <nav className="footer-nav" aria-label="Footer">
            {nav.slice(0, 4).map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href="#about">About</a>
            <a href={wa} target="_blank" rel="noopener">
              Contact
            </a>
          </nav>
          <div className="footer-social">
            <a href={site.social.instagram} aria-label="Instagram">
              <Icon name="instagram" size={18} />
            </a>
            <a href={site.social.linkedin} aria-label="LinkedIn">
              <Icon name="linkedin" size={18} />
            </a>
            <a href={site.social.youtube} aria-label="YouTube">
              <Icon name="youtube" size={18} />
            </a>
          </div>
          <a href="#top" className="round-btn" aria-label="Back to top">
            <Icon name="up" size={16} />
          </a>
        </div>
        <div className="wrap footer-base">
          <p>© {new Date().getFullYear()} PDI Pro · {site.city}. Not affiliated with any car maker or dealer.</p>
          <p>
            <a href={wa} target="_blank" rel="noopener">
              WhatsApp {site.phoneDisplay}
            </a>{" "}
            · <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <p className="footer-mark" aria-hidden="true">
          PDI<span>PRO</span>
        </p>
      </footer>

      <MotionGate />
      <ScanCursor />

      <div className="mobile-bar">
        <a href="#book" className="btn btn-white">
          Book Your PDI
        </a>
        <a href={wa} target="_blank" rel="noopener" className="btn btn-wa">
          <WaIcon /> WhatsApp
        </a>
      </div>
    </>
  );
}
