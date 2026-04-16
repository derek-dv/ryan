import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";

import { siteData } from "~/data/site";

import { CTAButton } from "./CTAButton";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/practice-areas", label: "Practice Areas" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[rgba(249,245,238,0.92)] backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between gap-6 py-4">
        <NavLink to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <p className="font-serif text-2xl text-[var(--color-navy)]">Ryan J. Schwartz Law</p>
          <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[var(--color-gold)]">
            Casper Counsel
          </p>
        </NavLink>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-semibold uppercase tracking-[0.12em] ${
                  isActive ? "text-[var(--color-gold)]" : "text-[var(--color-navy)] hover:text-[var(--color-gold)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${siteData.phone}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-navy)] hover:text-[var(--color-gold)]"
          >
            <Phone className="h-4 w-4" />
            {siteData.phoneDisplay}
          </a>
          <CTAButton label={siteData.consultationCta} to="/contact" />
        </div>

        <button
          type="button"
          className="inline-flex rounded-full border border-[var(--color-line)] p-3 text-[var(--color-navy)] lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--color-line)] bg-[var(--color-paper)] lg:hidden"
          >
            <div className="container-shell flex flex-col gap-4 py-5">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-semibold uppercase tracking-[0.14em] ${
                      isActive ? "text-[var(--color-gold)]" : "text-[var(--color-navy)]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={`tel:${siteData.phone}`}
                className="pt-2 text-sm font-semibold text-[var(--color-navy)]"
              >
                {siteData.phoneDisplay}
              </a>
              <CTAButton label={siteData.consultationCta} to="/contact" className="justify-center" />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
