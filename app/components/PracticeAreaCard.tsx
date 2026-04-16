import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import type { PracticeArea } from "~/data/site";

export function PracticeAreaCard({
  area,
  index = 0,
}: {
  area: PracticeArea;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-[28px] border border-[var(--color-line)] bg-[var(--color-paper)] p-7 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(176,139,87,0.4)]"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-serif text-2xl leading-tight text-[var(--color-navy)]">
          {area.name}
        </h3>
        <span className="rounded-full border border-[var(--color-line)] p-2 text-[var(--color-gold)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-4 text-base leading-7 text-[var(--color-slate)]">
        {area.shortDescription}
      </p>
      <Link
        to={`/practice-area/${area.slug}`}
        className="mt-6 inline-flex text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-navy)] group-hover:text-[var(--color-gold)]"
      >
        View practice area
      </Link>
    </motion.div>
  );
}
