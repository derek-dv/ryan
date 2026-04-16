import { Link } from "react-router";

import { CTAButton } from "~/components/CTAButton";
import { FAQAccordion } from "~/components/FAQAccordion";
import { MotionSection } from "~/components/MotionSection";
import { PageHero } from "~/components/PageHero";
import { SectionHeading } from "~/components/SectionHeading";
import type { PracticeArea } from "~/data/site";

export function PracticeAreaDetailPage({ area }: { area: PracticeArea }) {
  return (
    <main>
      <PageHero
        eyebrow="Practice Area"
        title={area.name}
        description={area.heroDescription}
      />

      <MotionSection className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHeading
              eyebrow="Overview"
              title="Clear guidance grounded in the facts of the matter."
              description={area.overview}
            />
            <div className="mt-8 rounded-[28px] border border-[var(--color-line)] bg-white p-8 shadow-[var(--shadow-card)]">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)]">
                Why legal help matters
              </p>
              <p className="mt-4 text-lg leading-8 text-[var(--color-slate)]">
                {area.whyItMatters}
              </p>
            </div>
          </div>
          <div className="rounded-[32px] border border-[var(--color-line)] bg-[var(--color-paper)] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)]">
              What the firm helps with
            </p>
            <div className="mt-6 space-y-4">
              {area.supportItems.map((item) => (
                <div
                  key={item}
                  className="rounded-[20px] border border-[var(--color-line)] bg-white px-5 py-4 text-base leading-7 text-[var(--color-slate-deep)] shadow-[var(--shadow-card)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space section-tint">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Process"
            title="What working with the firm typically looks like."
            description="Each matter has its own facts, but clients should still expect an orderly, transparent path forward."
          />
          <div className="grid gap-5">
            {area.process.map((step, index) => (
              <div
                key={step}
                className="rounded-[28px] border border-[var(--color-line)] bg-white p-7 shadow-[var(--shadow-card)]"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)]">
                  Step 0{index + 1}
                </p>
                <p className="mt-3 text-base leading-7 text-[var(--color-slate)]">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <SectionHeading
            eyebrow="Questions"
            title={`Common questions about ${area.name.toLowerCase()}.`}
            description="The right next step often begins with understanding the process, timeline, and what counsel can realistically do to help."
          />
          <FAQAccordion items={area.faqs} />
        </div>
      </MotionSection>

      <MotionSection className="section-space">
        <div className="container-shell">
          <div className="rounded-[36px] border border-[rgba(176,139,87,0.28)] bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(248,241,229,0.98))] p-8 shadow-[var(--shadow-soft)] md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--color-gold)]">
                  Ready To Discuss Your Matter
                </p>
                <h2 className="mt-5 font-serif text-4xl leading-tight text-[var(--color-navy)] md:text-5xl">
                  Speak with an attorney about your options before the issue becomes more difficult to manage.
                </h2>
              </div>
              <div className="flex flex-col gap-4">
                <CTAButton label="Schedule a Consultation" to="/contact" className="justify-center" />
                <Link
                  to="/practice-areas"
                  className="inline-flex justify-center rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-navy)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]"
                >
                  Back to practice areas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </main>
  );
}
