import Image from "next/image";
import type { LocationsData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { LocationButton } from "@/components/sections/LocationButton";

/**
 * On off-white: the heading in the middle, then the neighbourhoods as tall photo cards in one row (two per row on tablets,
 * a sideways scroller on phones that snaps card by card). Each card has its photo, and under it the name and a short
 * line; the photo zooms in a little on hover, and a tap anywhere on the card shows that area's listings.
 */
export const LocationsSection = ({ data }: { data?: LocationsData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <SectionTitle data={data} align="center" breakAccent className={sidePadding} />

      {/* phones: the side padding becomes scroll padding, so the first card lines up with the text; the scroller's
          bottom padding sits inside the section's own space (-mb-2), so the gap below stays the same as elsewhere */}
      <ul
        className={`-mb-2 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 pb-2 sm:scroll-px-6 md:mb-0 md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0 lg:mt-[4rem] lg:grid-cols-4 lg:gap-[2.4rem] ${sidePadding}`}
      >
        {data.items.map((item, index) => (
          <li key={item.id} data-reveal data-reveal-delay={index * 90} className="group relative w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg md:aspect-[4/3] lg:aspect-[3/4] lg:rounded-[1rem]">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                quality={90}
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 46vw, 78vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </div>
            <h3 className="mt-4 font-display text-[1.3rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-teal)] lg:mt-[1.6rem] lg:text-[2.1rem]">{item.title}</h3>
            <p className="mt-1 font-sans text-[0.92rem] leading-snug text-[var(--color-text-soft)] lg:mt-[0.4rem] lg:text-[1.3rem]">{item.text}</p>
            <LocationButton location={item.id} title={item.title} text={data.buttonText} resultsUrl={data.resultsUrl} />
          </li>
        ))}
      </ul>
    </section>
  );
};
