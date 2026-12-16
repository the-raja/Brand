"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { FaqItem } from "@/data/faq";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className="border-t border-theme-on-dark/15">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={item.question} className="border-b border-theme-on-dark/15">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleIndex(index)}
                className="flex w-full items-center justify-between gap-6 py-6 md:py-7 text-left group focus-visible:outline-theme-on-dark"
              >
                <span className="font-[family-name:var(--font-manrope)] text-[18px] md:text-[22px] font-semibold tracking-[-0.015em] text-theme-on-dark group-hover:text-theme-on-dark/80 transition-colors duration-200">
                  {item.question}
                </span>

                <span
                  aria-hidden="true"
                  className="relative flex h-6 w-6 shrink-0 items-center justify-center text-theme-on-dark/75 group-hover:text-theme-on-dark transition-colors duration-200"
                >
                  <span className="block h-[1.5px] w-4 bg-current" />
                  <span
                    className={`absolute block h-4 w-[1.5px] bg-current transition-transform duration-200 ${
                      isOpen ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-7 max-w-[700px] text-[15px] md:text-[16px] leading-[1.68] text-theme-on-dark/75">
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
