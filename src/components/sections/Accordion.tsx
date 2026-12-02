"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";

type Item = { question: string; answer: string };

/** One answer open at a time. Answers stay in the page so search engines can read them. */
export function Accordion({ items }: { items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const id = useId();

  return (
    <div className="border-t border-gold/20">
      {items.map((item, index) => {
        const open = openIndex === index;
        const buttonId = `${id}-question-${index}`;
        const panelId = `${id}-answer-${index}`;

        return (
          <div key={item.question} className="border-b border-gold/20">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-xl transition-colors hover:text-champagne sm:text-2xl"
              >
                {item.question}
                <Plus
                  className={`size-5 shrink-0 text-gold transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                  strokeWidth={1.5}
                />
              </button>
            </h3>
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!open}
              initial={false}
              animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="pr-10 pb-7 leading-relaxed">{item.answer}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
