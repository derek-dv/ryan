import { GraduationCap, MapPin, Scale, Star } from "lucide-react";

const highlights = [
  {
    icon: Scale,
    title: "Shareholder-level counsel",
    text: "Strategic representation shaped by high-level firm experience and practical litigation judgment.",
  },
  {
    icon: GraduationCap,
    title: "University of Wyoming College of Law",
    text: "Local legal training paired with a grounded understanding of Wyoming clients and courts.",
  },
  {
    icon: MapPin,
    title: "Casper-based representation",
    text: "Conveniently located downtown for clients seeking responsive counsel across central Wyoming.",
  },
  {
    icon: Star,
    title: "5.0 review profile",
    text: "A reputation for professionalism, clarity, and direct client communication.",
  },
];

export function AttorneyBio() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
      <div className="overflow-hidden rounded-[34px] border border-[var(--color-line)] bg-[linear-gradient(180deg,#18304d_0%,#112236_100%)] text-white shadow-[var(--shadow-panel)]">
        <div className="relative aspect-[4/4.8] overflow-hidden">
          <img
            src="/avatar.png"
            alt="Attorney Ryan J. Schwartz"
            className="h-full w-full object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#112236] via-[#112236]/68 to-transparent" />
        </div>
        <div className="p-8 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[var(--color-gold-soft)]">
            Attorney Profile
          </p>
          <h3 className="mt-5 font-serif text-4xl leading-tight">
            Ryan J. Schwartz
          </h3>
          <p className="mt-3 text-lg text-white/78">
            Shareholder-level counsel offering deliberate, premium representation for clients who value clear legal judgment and strong preparation.
          </p>
          <div className="mt-8 border-t border-white/12 pt-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-gold-soft)]">
              Approach
            </p>
            <p className="mt-3 text-base leading-8 text-white/72">
              The practice is built around careful analysis, direct communication, and advice that stays practical under pressure. Clients come for legal depth, but they stay because the process feels clear and managed from the first consultation onward.
            </p>
          </div>
        </div>
      </div>
      <div className="grid gap-4">
        {highlights.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-[24px] border border-[var(--color-line)] bg-white p-6 shadow-[var(--shadow-card)]"
          >
            <Icon className="h-5 w-5 text-[var(--color-gold)]" />
            <h4 className="mt-4 font-serif text-xl text-[var(--color-navy)]">{title}</h4>
            <p className="mt-2 text-base leading-7 text-[var(--color-slate)]">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
