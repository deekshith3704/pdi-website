import type { Metadata } from "next";
import BookingForm, { WaIcon } from "@/components/BookingForm";
import Icon from "@/components/Icon";
import { PageHero } from "@/components/PageParts";
import { defaultWaMessage, hours, site, waLink } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact & booking",
  description: `Book a new-car pre-delivery inspection in ${site.city} or ask us a question. WhatsApp, call or email PDI Pro.`,
};

export default function Contact() {
  const wa = waLink(defaultWaMessage);
  return (
    <main id="main">
      <PageHero label="Contact" title="Book an inspection, or just ask." lede="Fill in the form and it opens WhatsApp with your details ready to send. Prefer to talk? Call or message us directly." />

      <section className="section ct-section">
        <div className="wrap ct-grid">
          <div className="book-card ct-form">
            <h2 className="ct-title">Book your PDI</h2>
            <p className="ct-sub">Takes under a minute. Nothing is charged until after the inspection.</p>
            <BookingForm />
          </div>

          <aside className="ct-side" aria-label="Contact details">
            <a href={wa} target="_blank" rel="noopener" className="ct-card ct-wa">
              <span className="ct-ic">
                <WaIcon />
              </span>
              <span>
                <b>WhatsApp</b>
                <small>Fastest reply · {site.phoneDisplay}</small>
              </span>
              <Icon name="arrow" size={16} />
            </a>
            <a href={`tel:+${site.whatsapp}`} className="ct-card">
              <span className="ct-ic">
                <Icon name="phone" size={18} />
              </span>
              <span>
                <b>Call us</b>
                <small>{site.phoneDisplay}</small>
              </span>
              <Icon name="arrow" size={16} />
            </a>
            <a href={`mailto:${site.email}`} className="ct-card">
              <span className="ct-ic">
                <Icon name="mail" size={18} />
              </span>
              <span>
                <b>Email</b>
                <small>{site.email}</small>
              </span>
              <Icon name="arrow" size={16} />
            </a>
            <div className="ct-card ct-static">
              <span className="ct-ic">
                <Icon name="clock" size={18} />
              </span>
              <span>
                <b>Hours</b>
                <small>{hours}</small>
              </span>
            </div>
            <div className="ct-areas">
              <p className="ct-areas-title">
                <Icon name="pin" size={15} /> We come to dealerships in
              </p>
              <ul className="area-chips small">
                {site.areas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
                <li>and across {site.city}</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
