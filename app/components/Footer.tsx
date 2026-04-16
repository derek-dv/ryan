import { Mail, MapPin, Phone } from "lucide-react";
import { NavLink } from "react-router";

import { siteData } from "~/data/site";

const footerLinks = [
  { to: "/about", label: "About" },
  { to: "/practice-areas", label: "Practice Areas" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="section-dark mt-24 text-white">
      <div className="container-shell grid gap-12 py-16 lg:grid-cols-[1.2fr_0.7fr_1fr]">
        <div>
          <p className="font-serif text-3xl">Ryan J. Schwartz Law</p>
          <p className="mt-4 max-w-md text-base leading-7 text-white/72">
            Premium legal representation in Casper for clients who need experienced counsel, direct communication, and a clear strategy.
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-gold-soft)]">
            General practice guidance with a litigation-ready mindset
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
            Navigation
          </p>
          <div className="mt-5 grid gap-3">
            {footerLinks.map((item) => (
              <NavLink key={item.to} to={item.to} className="text-base text-white/72 hover:text-white">
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
            Contact
          </p>
          <div className="mt-5 space-y-4 text-base text-white/72">
            <a href={`tel:${siteData.phone}`} className="flex items-start gap-3 hover:text-white">
              <Phone className="mt-1 h-4 w-4 text-[var(--color-gold-soft)]" />
              {siteData.phoneDisplay}
            </a>
            <a href={`mailto:${siteData.email}`} className="flex items-start gap-3 hover:text-white">
              <Mail className="mt-1 h-4 w-4 text-[var(--color-gold-soft)]" />
              {siteData.email}
            </a>
            <p className="flex items-start gap-3">
              <MapPin className="mt-1 h-4 w-4 text-[var(--color-gold-soft)]" />
              {siteData.address}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-3 py-5 text-sm text-white/56 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Ryan J. Schwartz Law. All rights reserved.</p>
          <p>This demo is for presentation purposes and does not constitute legal advice.</p>
        </div>
      </div>
    </footer>
  );
}
