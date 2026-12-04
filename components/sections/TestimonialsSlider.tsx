"use client";

import Image from "next/image";
import { useState } from "react";
import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { fill } from "@/components/ui/text";

/**
 * The current review, centred: a large teal quote mark, its stars and the review in large type (it fades in when it
 * changes). Under it every client as a tab: the round photo, the name and the role; the current one has a teal ring
 * and a teal line on top, the others are faded until hovered. Phones: the tabs show only the photos, the current
 * client's name and role under them, with round arrows on both sides that step to the previous / next review (wrapping
 * round at the ends).
 */
const arrowStyle =
  "grid size-10 shrink-0 place-items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-white)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-teal)] hover:bg-[var(--color-teal)] hover:text-[var(--color-white)] md:hidden";

export const TestimonialsSlider = ({ data }: { data: TestimonialsData }) => {
  const [current, setCurrent] = useState(0);
  const item = data.items[current];
  if (!item) return null;
  const count = data.items.length;
  const go = (step: number) => setCurrent((index) => (index + step + count) % count);

  return (
    <div data-reveal className="mx-auto mt-7 max-w-[46rem] text-center lg:mt-[2.6rem] lg:max-w-[100rem]">
      <Icon name="TbQuote" className="mx-auto size-9 text-[var(--color-teal)] lg:size-[3.4rem]" strokeWidth={1.4} />
      <figure key={item.id} className="transition-[opacity,transform] duration-500 starting:translate-y-2 starting:opacity-0">
        <span className="mt-3 flex justify-center gap-0.5 text-[var(--color-gold)] lg:mt-[0.8rem] lg:gap-[0.3rem]" role="img" aria-label={fill(data.ratingLabel, { stars: item.stars })}>
          {Array.from({ length: item.stars }, (_, n) => (
            <Icon key={n} name="FaStar" className="size-4 lg:size-[1.4rem]" />
          ))}
        </span>
        <blockquote className="mx-auto mt-4 max-w-[56rem] font-display text-[1.2rem] font-medium leading-[1.5] tracking-[-0.01em] text-[var(--color-ink)] sm:text-[1.7rem] lg:mt-[1.4rem] lg:max-w-[90rem] lg:text-[2.3rem] lg:leading-[3.5rem]">
          “{item.quote}”
        </blockquote>
        <figcaption className="mt-5 md:sr-only">
          <span className="block font-sans text-[1rem] font-bold text-[var(--color-ink)]">{item.name}</span>
          <span className="block font-sans text-[0.88rem] text-[var(--color-text-muted)]">{item.role}</span>
        </figcaption>
      </figure>

      <div className="mt-6 flex items-center justify-center gap-3 md:mt-8 md:block lg:mt-[2.6rem]">
        <button type="button" onClick={() => go(-1)} aria-label={data.previousLabel} className={arrowStyle}>
          <Icon name="TbChevronLeft" className="size-5" strokeWidth={2} />
        </button>
        <ul className="flex justify-center gap-3 md:gap-0">
          {data.items.map((client, index) => {
            const selected = index === current;
            return (
              <li key={client.id} className="md:flex-1">
                <button
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-pressed={selected}
                  aria-label={fill(data.showLabel, { name: client.name })}
                  className={`group flex w-full items-center justify-center gap-3 text-left transition-opacity duration-300 md:border-t-2 md:px-4 md:pt-5 lg:gap-[1.2rem] lg:border-t-[0.15rem] lg:px-[2rem] lg:pt-[1.6rem] ${
                    selected ? "md:border-[var(--color-teal)]" : "opacity-55 hover:opacity-100 md:border-[var(--color-border-strong)]"
                  }`}
                >
                  <span
                    className={`relative block size-12 shrink-0 overflow-hidden rounded-full ring-2 ring-offset-2 ring-offset-[var(--color-bg-mint)] lg:size-[4.2rem] lg:ring-[0.15rem] lg:ring-offset-[0.2rem] ${
                      selected ? "ring-[var(--color-teal)]" : "ring-transparent"
                    }`}
                  >
                    <Image src={client.image} alt="" fill quality={90} sizes="(min-width: 1024px) 5rem, 3rem" className="object-cover" />
                  </span>
                  <span className="hidden min-w-0 md:block">
                    <span className="block font-sans text-[1rem] font-bold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-teal)] lg:text-[1.45rem]">{client.name}</span>
                    <span className="block font-sans text-[0.85rem] text-[var(--color-text-muted)] lg:text-[1.2rem]">{client.role}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" onClick={() => go(1)} aria-label={data.nextLabel} className={arrowStyle}>
          <Icon name="TbChevronRight" className="size-5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
};
