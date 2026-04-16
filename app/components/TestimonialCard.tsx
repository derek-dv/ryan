import { Quote } from "lucide-react";

import type { Testimonial } from "~/data/site";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="rounded-[30px] border border-[var(--color-line)] bg-white p-8 shadow-[var(--shadow-card)]">
      <Quote className="h-9 w-9 text-[var(--color-gold)]" />
      <p className="mt-6 font-serif text-2xl leading-10 text-[var(--color-navy)]">
        “{testimonial.quote}”
      </p>
      <div className="mt-8 border-t border-[var(--color-line)] pt-5">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-gold)]">
          {testimonial.outcome}
        </p>
        <p className="mt-3 text-lg font-semibold text-[var(--color-navy)]">
          {testimonial.name}
        </p>
        <p className="text-base text-[var(--color-slate)]">{testimonial.title}</p>
      </div>
    </article>
  );
}
