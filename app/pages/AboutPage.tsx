import { MotionSection } from "~/components/MotionSection";
import { PageHero } from "~/components/PageHero";
import { SectionHeading } from "~/components/SectionHeading";
import { aboutValues, siteData } from "~/data/site";

export function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About The Firm"
        title="A Wyoming practice built on judgment, preparation, and direct client service."
        description="Ryan J. Schwartz Law is structured for clients who want experienced counsel without confusion, unnecessary layers, or generic legal advice."
      />

      <MotionSection className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHeading
              eyebrow="Firm Story"
              title="A practice designed around credible representation and a more personal client experience."
              description="The firm’s work reflects a simple standard: legal representation should be careful, candid, and proportionate to what is at stake. That means understanding the facts deeply, communicating directly, and shaping strategy around the client’s actual priorities."
            />
            <p className="mt-8 text-lg leading-8 text-[var(--color-slate)]">
              From consultations through active representation, the focus remains on helping clients understand the legal posture of the matter and move forward with confidence. Whether the issue involves litigation, planning, business concerns, or complex written advocacy, the process is steady and intentional.
            </p>
          </div>
          <div className="rounded-[32px] border border-[var(--color-line)] bg-white p-8 shadow-[var(--shadow-card)]">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-gold)]">
              Experience Highlights
            </p>
            <div className="mt-6 space-y-4">
              {siteData.credentials.map((credential) => (
                <div
                  key={credential}
                  className="rounded-[20px] border border-[var(--color-line)] bg-[var(--color-paper)] px-5 py-4 text-base leading-7 text-[var(--color-slate-deep)]"
                >
                  {credential}
                </div>
              ))}
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space section-tint">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Mission & Values"
            title="Trust is built through clarity, restraint, and serious preparation."
            description="The firm’s values are reflected less in slogans than in how matters are handled from the first meeting onward."
            align="center"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {aboutValues.map((value) => (
              <div
                key={value.title}
                className="rounded-[28px] border border-[var(--color-line)] bg-white p-8 shadow-[var(--shadow-card)]"
              >
                <h3 className="font-serif text-2xl text-[var(--color-navy)]">{value.title}</h3>
                <p className="mt-4 text-base leading-7 text-[var(--color-slate)]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="overflow-hidden rounded-[32px] border border-[var(--color-line)] bg-[linear-gradient(180deg,#14263d_0%,#0d1828_100%)] text-white shadow-[var(--shadow-panel)]">
            <div className="aspect-[4/3.9] overflow-hidden">
              <img
                src="/avatar.png"
                alt="Ryan J. Schwartz portrait"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-gold-soft)]">
                Founder Introduction
              </p>
              <h2 className="mt-5 font-serif text-4xl leading-tight">Ryan J. Schwartz</h2>
              <p className="mt-5 text-lg leading-8 text-white/74">
                Clients rely on Ryan J. Schwartz for advice that is composed, candid, and backed by rigorous preparation. The emphasis is always on practical decisions and responsible advocacy rather than unnecessary drama.
              </p>
            </div>
          </div>
          <div className="grid gap-5">
            {[
              "Shareholder and attorney serving clients from Casper, Wyoming",
              "University of Wyoming College of Law graduate",
              "Experience advising individuals, families, and business owners",
              "Known for direct communication and tailored legal strategy",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[24px] border border-[var(--color-line)] bg-white px-6 py-5 shadow-[var(--shadow-card)]"
              >
                <p className="text-base leading-7 text-[var(--color-slate-deep)]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>
    </main>
  );
}
