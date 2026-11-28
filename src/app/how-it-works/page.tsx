import type { Metadata } from "next";
import Link from "next/link";
import Icon, { ArrowCircle } from "@/components/Icon";
import ProcessRoad from "@/components/ProcessRoad";
import CopyMessage from "@/components/CopyMessage";
import { CtaBand, PageHero, SectionHead } from "@/components/PageParts";
import { faqs, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "How it works",
  description: `How a PDI Pro pre-delivery inspection works in ${site.city}: book, we inspect at the dealership, you get a photo report in two hours, then take delivery.`,
};

const steps = [
  {
    title: "Book your PDI",
    when: "1 to 3 days before delivery",
    you: "Send us your car model, dealership and delivery date on WhatsApp or the booking form.",
    we: "Confirm a slot, assign an inspector and send you a message to forward to your sales advisor.",
  },
  {
    title: "We inspect at the dealership",
    when: "Delivery day, 60 to 90 minutes",
    you: "Nothing. You can join us or carry on with your day.",
    we: "Check 150+ points: paint thickness on every panel, OBD scan, tyres, fluids, electrics, interior and documents.",
  },
  {
    title: "You get the report",
    when: "Within about two hours",
    you: "Read the summary and forward the report to the showroom if anything needs fixing.",
    we: "Send a photo report on WhatsApp: every item graded pass, watch or fix, with a plain-English note.",
  },
  {
    title: "Drive away confident",
    when: "When you're ready",
    you: "Sign the delivery note only once the dealer has fixed what we found.",
    we: "Stay on call. On the Premium plan we stay at the showroom for the handover.",
  },
];

const timeline = [
  { t: "Before", title: "Book and tell the dealer", text: "We send a short message for your sales advisor so the car is ready for us." },
  { t: "Arrive", title: "Inspector meets the car", text: "In the delivery bay, in good light, before any paperwork is signed." },
  { t: "+90 min", title: "Inspection done", text: "Every panel measured, every system checked, every finding photographed." },
  { t: "+2 hr", title: "Report on WhatsApp", text: "Graded summary first, full detail and photos below." },
  { t: "Handover", title: "Fix, then sign", text: "You decide: accept, ask for repairs, or ask for a different car." },
];

const outcomes = [
  { icon: "check", title: "Dealer fixes it", text: "Most issues (a scratch, a loose trim, low fluid) are fixed on the spot or before delivery." },
  { icon: "shield", title: "Part is replaced", text: "Old tyres, a weak battery or a faulty part can be swapped before you accept the car." },
  { icon: "car", title: "A different car", text: "For serious findings such as a repainted panel or stored fault codes, ask for another car." },
];

const dealerMessage = `Hi, I've booked an independent pre-delivery inspection with ${site.name} for my car before I sign the delivery note. Their inspector will check the car in the delivery bay for about 60 to 90 minutes. Please keep the car, both keys and the documents ready. Thank you.`;

export default function HowItWorks() {
  return (
    <main id="main">
      <PageHero label="How it works" title={<>From booking to handover, in four steps.</>} lede="You book. We go to the showroom, inspect the car before you sign, and send you a photo report in about two hours.">
        <Link href="/contact" className="btn btn-white">
          Book Your PDI
          <ArrowCircle />
        </Link>
        <Link href="/sample-report" className="btn btn-outline">
          See a sample report
        </Link>
      </PageHero>

      <section className="section page-road" aria-label="The four steps">
        <div className="wrap">
          <ProcessRoad video="/assets/road-loop-v4.mp4" videoSmall="/assets/road-loop-v4-sm.mp4" poster="/assets/road-poster-v4.jpg" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead n="01" label="Step by step" title="What you do, and what we do." />
          <ol className="hw-steps">
            {steps.map((s, i) => (
              <li key={s.title} className="hw-step">
                <div className="hw-step-head">
                  <span className="hw-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p className="hw-when">
                      <Icon name="clock" size={14} /> {s.when}
                    </p>
                  </div>
                </div>
                <dl className="hw-split">
                  <div>
                    <dt>You</dt>
                    <dd>{s.you}</dd>
                  </div>
                  <div>
                    <dt>We</dt>
                    <dd>{s.we}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap hw-dealer">
          <div>
            <SectionHead
              n="02"
              label="Tell your dealer"
              title="Forward this to your sales advisor."
              lede="Dealers are used to buyers checking the car before delivery. A heads-up means the car, keys and papers are ready when we arrive."
            />
          </div>
          <CopyMessage text={dealerMessage} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead n="03" label="Delivery day" title="What the day looks like." />
          <ol className="hw-timeline">
            {timeline.map((t) => (
              <li key={t.title}>
                <span className="hw-t">{t.t}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead n="04" label="If we find a problem" title="You still hold all the cards." lede="Until you sign, the dealer has every reason to put things right. Your report gives you the photos to ask." />
          <div className="pg-cards three">
            {outcomes.map((o) => (
              <article key={o.title} className="pg-card">
                <span className="icon-ring">
                  <Icon name={o.icon} size={20} />
                </span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap pg-faq">
          <SectionHead n="05" label="Questions" title="Good to know." />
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
      </section>

      <CtaBand />
    </main>
  );
}
