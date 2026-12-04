import type { TestimonialsData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { TestimonialsSlider } from "@/components/sections/TestimonialsSlider";

/**
 * On soft mint, everything centred: the heading, then the current review in large type with the clients' photos and
 * names under it as tabs.
 */
export const TestimonialsSection = ({ data }: { data?: TestimonialsData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-mint)] ${scrollMargin} ${sectionSpace}`}>
      <div className={sidePadding}>
        <SectionTitle data={data} align="center" />
        <TestimonialsSlider data={data} />
      </div>
    </section>
  );
};
