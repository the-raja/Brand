"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/faq";

interface FaqAccordionProps {
  items: FaqItem[];
}

/**
 * Keeps every FAQ answer rendered in the SSR HTML (via CSS grid-row collapse)
 * so search engines, voice assistants, and LLMs can extract all answers reliably.
 */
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
        const headingId = `faq-heading-${index}`;

        return (
          <div key={item.question} className="border-b border-theme-on-dark/15">
            <h3 id={headingId}>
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

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-7 max-w-[700px] text-[15px] md:text-[16px] leading-[1.68] text-theme-on-dark/75">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
