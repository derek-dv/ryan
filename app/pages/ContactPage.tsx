import { Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "~/components/ContactForm";
import { MotionSection } from "~/components/MotionSection";
import { PageHero } from "~/components/PageHero";
import { SectionHeading } from "~/components/SectionHeading";
import { siteData } from "~/data/site";

export function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Start with a confidential conversation about your matter."
        description="If you are considering legal action, facing a dispute, or need reliable legal guidance, the first step is a focused consultation."
      />

      <MotionSection className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <SectionHeading
              eyebrow="Consultation Request"
              title="Share the basics. The firm will help clarify the next step."
              description="Prospective clients are encouraged to provide a concise summary of the matter, any known deadlines, and the best way to follow up."
            />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
          <div className="grid gap-5">
            <div className="rounded-[32px] border border-[var(--color-line)] bg-[linear-gradient(180deg,#14263d_0%,#0d1828_100%)] p-8 text-white shadow-[var(--shadow-panel)]">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-gold-soft)]">
                Office Information
              </p>
              <div className="mt-6 space-y-5 text-base text-white/76">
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
            <div className="rounded-[32px] border border-[var(--color-line)] bg-white p-8 shadow-[var(--shadow-card)]">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)]">
                Consultation Reassurance
              </p>
              <p className="mt-4 text-base leading-7 text-[var(--color-slate)]">
                Reaching out does not require you to have every document or every answer in hand. The consultation is designed to help bring structure to the issue and identify the right next step.
              </p>
            </div>
            <div className="rounded-[32px] border border-[var(--color-line)] bg-[var(--color-paper)] p-3">
              <div className="flex min-h-72 items-center justify-center rounded-[24px] border border-dashed border-[var(--color-line)] bg-[linear-gradient(135deg,rgba(19,34,53,0.04),rgba(176,139,87,0.08))] px-8 text-center">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)]">
                    Office Map Placeholder
                  </p>
                  <p className="mt-3 text-base leading-7 text-[var(--color-slate)]">
                    159 N Wolcott St #400, Casper, WY 82601
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </main>
  );
}
