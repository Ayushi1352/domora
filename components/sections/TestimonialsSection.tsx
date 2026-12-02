import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { fill } from "@/components/ui/text";
import { TestimonialsSlider } from "@/components/sections/TestimonialsSlider";

/**
 * On soft mint, everything centred: the heading, the overall rating (gold stars, "4.9" and the number of reviews) on
 * a white pill, then the current review in large type with the clients' photos and names under it as tabs.
 */
export const TestimonialsSection = ({ data }: { data?: TestimonialsData }) => {
  if (!data) return null;
  // the overall rating (4.9) rounded to whole stars
  const ratingStars = Math.round(data.rating);

  return (
    <section id={data.id} className={`bg-[var(--color-bg-mint)] ${scrollMargin} ${sectionSpace}`}>
      <div className={sidePadding}>
        <SectionTitle data={data} align="center" />
        <div data-reveal className="mx-auto mt-5 flex w-fit flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full bg-[var(--color-white)] px-5 py-2.5 lg:mt-[1.6rem] lg:gap-x-[1.2rem] lg:px-[2rem] lg:py-[1rem]">
          <span className="flex gap-0.5 text-[var(--color-gold)] lg:gap-[0.3rem]" role="img" aria-label={fill(data.ratingLabel, { stars: data.rating.toFixed(1) })}>
            {Array.from({ length: ratingStars }, (_, n) => (
              <Icon key={n} name="FaStar" className="size-4 lg:size-[1.5rem]" />
            ))}
          </span>
          <span className="font-display text-[1.15rem] font-semibold text-[var(--color-ink)] lg:text-[1.7rem]">{data.rating.toFixed(1)}</span>
          <span className="font-sans text-[0.85rem] font-medium text-[var(--color-text-soft)] lg:text-[1.25rem]">{data.ratingText}</span>
        </div>

        <TestimonialsSlider data={data} />
      </div>
    </section>
  );
};
