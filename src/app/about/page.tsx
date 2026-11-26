import type { Metadata } from "next";
import Image from "next/image";
import Icon from "@/components/Icon";
import { CtaBand, PageHero, SectionHead } from "@/components/PageParts";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About us",
  description: `PDI Pro is an independent new-car inspection service in ${site.city}. We work only for the buyer: no dealer fees, no referral commissions.`,
};

const principles = [
  { icon: "shield", title: "Independent", text: "We don't sell cars, parts or insurance, and we take no fees from dealers. The only person who pays us is you." },
  { icon: "camera", title: "Evidence, not opinion", text: "Every finding is measured or photographed, so the dealer can't brush it off." },
  { icon: "report", title: "Plain English", text: "No jargon. Each item says what we found, why it matters and what to ask for." },
  { icon: "badge", title: "Fixed price, pay after", text: "One price per plan, agreed upfront. You pay once the inspection is done." },
];

const tools = [
  { icon: "gauge", title: "Paint thickness gauge", text: "Measures paint on every panel in microns. A repaint shows up as a jump in thickness." },
  { icon: "chip", title: "OBD-II scanner", text: "Reads stored and pending fault codes from the car's computers, which a warning light may not show." },
  { icon: "bolt", title: "Battery tester", text: "Checks 12 V battery health and charge, and the manufacture date." },
  { icon: "tyre", title: "Tread & pressure gauges", text: "Tread depth and pressure on all five tyres, plus the DOT date code." },
  { icon: "light", title: "Inspection lights", text: "Raking light shows dents, swirl marks and colour mismatch that showroom lighting hides." },
  { icon: "camera", title: "Camera", text: "Every finding photographed for your report, with the location on the car." },
];

export default function About() {
  return (
    <main id="main">
      <PageHero
        label="About us"
        title="We work for the buyer. Only the buyer."
        lede={`PDI Pro is an independent pre-delivery inspection service in ${site.city}. We check new cars at the dealership, before you sign.`}
      />

      <section className="section">
        <div className="wrap ab-story">
          <div className="ab-photo">
            <Image src="/assets/about-inspector.jpg" alt="PDI Pro inspector checking the paint on a new SUV door with an inspection light" fill sizes="(max-width: 1080px) 100vw, 600px" />
          </div>
          <div>
            <SectionHead n="01" label="Why we started" title="A new car should be new." />
            <div className="ab-prose">
              <p>
                A new car spends weeks on trucks and in stock yards before it reaches the showroom. Most arrive perfect. Some arrive with a scrape that was
                touched up, a tyre that has sat for a year, or a fault code that cleared its warning light.
              </p>
              <p>
                Showroom lighting and a rushed handover make those easy to miss, and once you sign the delivery note they become your problem. We started PDI Pro
                so every buyer can have an expert look first, while the dealer still has to fix what is found.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead n="02" label="How we work" title="Four promises." />
          <div className="pg-cards four">
            {principles.map((p) => (
              <article key={p.title} className="pg-card">
                <span className="icon-ring">
                  <Icon name={p.icon} size={20} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead n="03" label="What we carry" title="The right tools, on every job." lede="An eye for detail matters, but measurements settle arguments. This is the kit every inspector brings." />
          <div className="pg-cards three">
            {tools.map((t) => (
              <article key={t.title} className="pg-card pg-card-row">
                <span className="icon-ring">
                  <Icon name={t.icon} size={20} />
                </span>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap ab-areas">
          <SectionHead n="04" label="Where we work" title={`Every dealership in ${site.city}.`} lede="We come to you. These are the areas we visit most; if your dealer is elsewhere in the city, just ask." />
          <ul className="area-chips">
            {site.areas.map((a) => (
              <li key={a}>
                <Icon name="pin" size={14} /> {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
