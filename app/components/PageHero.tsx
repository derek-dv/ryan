import { motion } from "framer-motion";

import { CTAButton } from "./CTAButton";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaTo?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  ctaLabel = "Schedule a Consultation",
  ctaTo = "/contact",
}: PageHeroProps) {
  return (
    <section className="section-space border-b border-[var(--color-line)]">
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--color-gold)]">
            {eyebrow}
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-[var(--color-navy)] md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--color-slate)]">
            {description}
          </p>
          <div className="mt-8">
            <CTAButton label={ctaLabel} to={ctaTo} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
