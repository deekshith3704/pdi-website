"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Icon from "./Icon";
import { WaIcon } from "./BookingForm";
import { defaultWaMessage, nav, site, waLink } from "@/lib/content";

/** Footer + phone booking bar, shared by every page. */
export default function SiteFooter() {
  const home = usePathname() === "/";
  const wa = waLink(defaultWaMessage);
  const book = home ? "#book" : "/contact";

  return (
    <>
      <footer className="footer">
        <div className="wrap footer-row">
          <Logo />
          <nav className="footer-nav" aria-label="Footer">
            {nav.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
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
          <p>
            © {new Date().getFullYear()} PDI Pro · {site.city}. Not affiliated with any car maker or dealer.
          </p>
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

      <div className="mobile-bar">
        <Link href={book} className="btn btn-white">
          Book Your PDI
        </Link>
        <a href={wa} target="_blank" rel="noopener" className="btn btn-wa">
          <WaIcon /> WhatsApp
        </a>
      </div>
    </>
  );
}
