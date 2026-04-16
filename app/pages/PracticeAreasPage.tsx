import { CTAButton } from "~/components/CTAButton";
import { MotionSection } from "~/components/MotionSection";
import { PageHero } from "~/components/PageHero";
import { PracticeAreaCard } from "~/components/PracticeAreaCard";
import { SectionHeading } from "~/components/SectionHeading";
import { practiceAreas } from "~/data/site";

export function PracticeAreasPage() {
  return (
    <main>
      <PageHero
        eyebrow="Practice Areas"
        title="Legal services shaped around the issues Wyoming clients actually face."
        description="The firm offers thoughtful counsel across disputes, planning matters, business questions, and other legal issues that require serious attention."
      />

      <MotionSection className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Overview"
            title="Practical coverage across litigation, advisory work, and long-term planning."
            description="Each matter receives focused attention, realistic guidance, and a strategy matched to the client’s specific legal posture."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {practiceAreas.map((area, index) => (
              <PracticeAreaCard key={area.slug} area={area} index={index} />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space section-tint">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Trusted Guidance"
              title="Clients do not need generic legal language. They need informed next steps."
              description="Whether the matter is urgent, sensitive, or simply important, the firm’s role is to reduce uncertainty and provide a clear course of action."
            />
          </div>
          <CTAButton label="Schedule a Consultation" to="/contact" />
        </div>
      </MotionSection>
    </main>
  );
}
