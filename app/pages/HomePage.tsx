// Visual direction: Classic Authority, chosen for this Wyoming general practice because it reinforces credibility, local permanence, and premium trust without feeling trendy or overstated.
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Clock3,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router";

import { AttorneyBio } from "~/components/AttorneyBio";
import { CTAButton } from "~/components/CTAButton";
import { FAQAccordion } from "~/components/FAQAccordion";
import { MotionSection } from "~/components/MotionSection";
import { PracticeAreaCard } from "~/components/PracticeAreaCard";
import { SectionHeading } from "~/components/SectionHeading";
import { StatBlock } from "~/components/StatBlock";
import { TestimonialCard } from "~/components/TestimonialCard";
import { faqs, practiceAreas, siteData, testimonials } from "~/data/site";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Clear legal judgment",
    text: "Clients receive direct advice grounded in facts, risk analysis, and practical next steps.",
  },
  {
    icon: Building2,
    title: "Established Wyoming presence",
    text: "Casper-based representation with local context and a measured understanding of client priorities.",
  },
  {
    icon: Clock3,
    title: "Responsive communication",
    text: "Important matters move faster when clients know where things stand and what comes next.",
  },
];

const process = [
  {
    title: "Consultation",
    text: "Start with a focused discussion of the matter, timeline, and immediate concerns.",
  },
  {
    title: "Assessment",
    text: "Receive a clear legal assessment of risks, options, and the strategy that best fits the facts.",
  },
  {
    title: "Action",
    text: "Move forward with careful representation, whether the matter calls for planning, negotiation, or litigation.",
  },
];

export function HomePage() {
  return (
    <main>
      <section className="overflow-hidden border-b border-[var(--color-line)]">
        <div className="container-shell grid gap-12 py-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--color-gold)]">
              Trusted Counsel in Casper, Wyoming
            </p>
            <h1 className="text-balance mt-6 font-serif text-5xl leading-[1.08] text-[var(--color-navy)] md:text-7xl">
              Practical legal strategy for matters that deserve serious attention.
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-8 text-[var(--color-slate)]">
              Ryan J. Schwartz Law represents individuals, families, and business owners with clear advice, refined preparation, and a calm, credible approach to legal problems that cannot be handled casually.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <CTAButton label={siteData.consultationCta} to="/contact" />
              <CTAButton label="View Practice Areas" to="/practice-areas" variant="secondary" />
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {siteData.trustPoints.map((point) => (
                <div
                  key={point}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-white px-4 py-2 text-sm text-[var(--color-navy)] shadow-[var(--shadow-card)]"
                >
                  <BadgeCheck className="h-4 w-4 text-[var(--color-gold)]" />
                  {point}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="relative"
          >
            <div className="absolute -left-10 top-10 hidden h-44 w-44 rounded-full bg-[rgba(176,139,87,0.18)] blur-3xl lg:block" />
            <div className="rounded-[38px] border border-[rgba(176,139,87,0.26)] bg-[linear-gradient(180deg,#14263d_0%,#0d1828_100%)] p-8 text-white shadow-[var(--shadow-panel)] md:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-soft)]">
                Consultation priorities
              </p>
              <div className="mt-8 space-y-5">
                {[
                  "Understand the legal posture of your matter",
                  "Identify immediate deadlines or pressure points",
                  "Clarify the most effective next step",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-4 rounded-[24px] border border-white/10 bg-white/5 p-5">
                    <Landmark className="mt-1 h-5 w-5 text-[var(--color-gold-soft)]" />
                    <p className="text-base leading-7 text-white/80">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
                <StatBlock value="20+ Years" label="In practice" light />
                <StatBlock value="5.0" label="Google review profile" light />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {siteData.stats.map((stat) => (
              <StatBlock key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      <MotionSection className="section-space section-tint">
        <div className="container-shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Practice Areas"
              title="Focused representation across the matters clients face most often."
              description="This is a general practice designed for real client needs, from disputes and business advice to estate planning and property matters."
            />
            <Link
              to="/practice-areas"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-navy)] hover:text-[var(--color-gold)]"
            >
              See all practice areas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {practiceAreas.slice(0, 6).map((area, index) => (
              <PracticeAreaCard key={area.slug} area={area} index={index} />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <SectionHeading
            eyebrow="Why Clients Choose The Firm"
            title="Serious representation, delivered with restraint and clarity."
            description="Clients are often dealing with pressure, uncertainty, or decisions that carry long-term consequences. The firm’s role is to bring order, sound judgment, and steady advocacy."
          />
          <div className="grid gap-5">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-[28px] border border-[var(--color-line)] bg-white p-7 shadow-[var(--shadow-card)]"
              >
                <Icon className="h-6 w-6 text-[var(--color-gold)]" />
                <h3 className="mt-5 font-serif text-2xl text-[var(--color-navy)]">{title}</h3>
                <p className="mt-3 text-base leading-7 text-[var(--color-slate)]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space section-tint">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Attorney Introduction"
            title="A premium client experience without unnecessary formality."
            description="The practice combines the standards of established firm work with the directness clients want when legal issues become personal, urgent, or financially significant."
          />
          <div className="mt-12">
            <AttorneyBio />
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.86fr_1.14fr]">
          <SectionHeading
            eyebrow="Process"
            title="A deliberate path from first call to informed action."
            description="Good legal representation should feel organized. The firm’s process is structured to reduce uncertainty while keeping advice practical."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {process.map((step, index) => (
              <div
                key={step.title}
                className="rounded-[28px] border border-[var(--color-line)] bg-white p-7 shadow-[var(--shadow-card)]"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-gold)]">
                  0{index + 1}
                </p>
                <h3 className="mt-5 font-serif text-2xl text-[var(--color-navy)]">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-[var(--color-slate)]">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space section-dark">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Client Perspective"
            title="Professional, reassuring, and prepared when it mattered."
            description="The strongest compliment a law firm can receive is that clients felt informed, respected, and well guided through a difficult process."
            light
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Thoughtful answers for clients considering their next step."
            description="A first consultation often begins with practical questions about timelines, process, and what legal help actually looks like."
          />
          <FAQAccordion items={faqs.slice(0, 4)} />
        </div>
      </MotionSection>

      <MotionSection className="section-space">
        <div className="container-shell">
          <div className="rounded-[36px] border border-[rgba(176,139,87,0.28)] bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(248,241,229,0.98))] p-8 shadow-[var(--shadow-soft)] md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--color-gold)]">
                  Schedule A Consultation
                </p>
                <h2 className="mt-5 max-w-3xl font-serif text-4xl leading-tight text-[var(--color-navy)] md:text-5xl">
                  If the matter is important, the legal strategy should be equally considered.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-slate)]">
                  Reach out to discuss your matter with a Casper attorney who values clarity, preparation, and direct communication from the start.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <CTAButton label={siteData.consultationCta} to="/contact" className="justify-center" />
                <CTAButton
                  label={siteData.phoneDisplay}
                  href={`tel:${siteData.phone}`}
                  variant="secondary"
                  className="justify-center"
                />
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </main>
  );
}
