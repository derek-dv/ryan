import { FAQAccordion } from "~/components/FAQAccordion";
import { MotionSection } from "~/components/MotionSection";
import { PageHero } from "~/components/PageHero";
import { faqs } from "~/data/site";

export function FAQPage() {
  return (
    <main>
      <PageHero
        eyebrow="FAQ"
        title="Answers to common questions before you schedule a consultation."
        description="These answers are designed to help prospective clients understand the process, what to expect, and how the firm approaches representation."
      />

      <MotionSection className="section-space">
        <div className="container-shell max-w-4xl">
          <FAQAccordion items={faqs} />
        </div>
      </MotionSection>
    </main>
  );
}
