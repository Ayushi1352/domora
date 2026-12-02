"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/**
 * The questions as rows between thin lines. One answer is open at a time (the first one to start with): its question
 * turns teal, the round arrow turns teal and points up, and the answer slides open under the
 * question (grid row 0fr → 1fr, so it opens at its own height).
 */
export const FaqAccordion = ({ items }: { items: FaqItem[] }) => {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const baseId = useId();

  return (
    <ul data-reveal>
      {items.map((item) => {
        const expanded = open === item.id;
        const buttonId = `${baseId}-${item.id}-question`;
        const panelId = `${baseId}-${item.id}-answer`;
        return (
          <li key={item.id} className="border-b border-[var(--color-border)] lg:border-b-[0.0625rem]">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : item.id)}
                className="group flex w-full items-center justify-between gap-4 py-5 text-left lg:gap-[2rem] lg:py-[2rem]"
              >
                <span
                  className={`flex-1 font-display text-[1.06rem] font-semibold leading-snug tracking-[-0.01em] transition-colors sm:text-[1.2rem] lg:text-[1.9rem] ${
                    expanded ? "text-[var(--color-teal)]" : "text-[var(--color-ink)] group-hover:text-[var(--color-teal)]"
                  }`}
                >
                  {item.question}
                </span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300 lg:size-[3rem] ${
                    expanded ? "rotate-180 bg-[var(--color-teal)] text-[var(--color-white)]" : "bg-[var(--color-bg-mint)] text-[var(--color-ink)] group-hover:bg-[var(--color-teal-soft)]"
                  }`}
                >
                  <Icon name="TbChevronDown" className="size-4 lg:size-[1.5rem]" strokeWidth={2.2} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className={`min-h-0 overflow-hidden transition-[visibility] duration-500 ${expanded ? "visible" : "invisible"}`}>
                <p className="pb-5 pr-2 font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text-soft)] sm:pr-12 lg:pb-[2rem] lg:pr-[5rem] lg:text-[1.4rem] lg:leading-[2.25rem]">
                  {item.answer}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
