import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

export function FAQAccordion({
  items,
  light = false,
}: {
  items: { question: string; answer: string }[];
  light?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const open = openIndex === index;

        return (
          <div
            key={item.question}
            className={`rounded-[24px] border px-6 py-5 ${
              light
                ? "border-white/12 bg-white/5 text-white"
                : "border-[var(--color-line)] bg-white text-[var(--color-navy)]"
            }`}
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setOpenIndex(open ? -1 : index)}
            >
              <span className="font-serif text-xl leading-8">{item.question}</span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-current/20">
                {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className={`pt-4 text-base leading-7 ${light ? "text-white/72" : "text-[var(--color-slate)]"}`}>
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
