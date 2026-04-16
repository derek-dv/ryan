import { MotionSection } from "~/components/MotionSection";
import { PageHero } from "~/components/PageHero";
import { SectionHeading } from "~/components/SectionHeading";
import { TestimonialCard } from "~/components/TestimonialCard";
import { testimonials } from "~/data/site";

export function TestimonialsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Testimonials"
        title="Client feedback that reflects professionalism, clarity, and trust."
        description="Clients often come to the firm during stressful moments. The goal is to make the legal process feel steadier, clearer, and better managed."
      />

      <MotionSection className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Client Perspective"
            title="What clients remember most is often the quality of guidance along the way."
            description="The strongest legal experience is not about noise. It is about responsive counsel, credible preparation, and advice that feels grounded throughout the matter."
            align="center"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space section-tint">
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {[
            "Clients value clear expectations and steady communication.",
            "Business owners appreciate advice that protects momentum as well as legal position.",
            "Families want a process that feels respectful, calm, and well organized.",
          ].map((statement) => (
            <div
              key={statement}
              className="rounded-[28px] border border-[var(--color-line)] bg-white p-8 shadow-[var(--shadow-card)]"
            >
              <p className="font-serif text-2xl leading-9 text-[var(--color-navy)]">{statement}</p>
            </div>
          ))}
        </div>
      </MotionSection>
    </main>
  );
}
