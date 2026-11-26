import type { Metadata } from "next";
import GuideCard from "@/components/GuideCard";
import { CtaBand, PageHero } from "@/components/PageParts";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides",
  description: "Practical guides for new car buyers: delivery-day checklist, reading tyre dates, EV checks and your rights at the showroom.",
};

export default function Guides() {
  return (
    <main id="main">
      <PageHero label="Guides" title="Know what to check before you sign." lede="Short, practical guides for anyone taking delivery of a new car. Written by the people who inspect them every day." />

      <section className="section">
        <div className="wrap">
          <ul className="gd-grid">
            {guides.map((g, i) => (
              <li key={g.slug} className={i === 0 ? "gd-lead-li" : ""}>
                <GuideCard g={g} lead={i === 0} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Rather have an expert check?" text="We bring the tools and the experience, and send you a photo report in two hours." />
    </main>
  );
}
