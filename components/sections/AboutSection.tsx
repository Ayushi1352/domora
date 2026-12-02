import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";

/**
 * On white. On the left the heading and the promises (a teal icon, the title and the text, between thin lines). On
 * the right two photos side by side, the second set lower, with the teal "15+ years" square over the gap between them.
 * The photo block is laid out in % of its own box. Phones and tablets: the text first, the photos under it.
 */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-white)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`grid gap-10 lg:grid-cols-[1fr_56rem] lg:items-center lg:gap-[8rem] ${sidePadding}`}>
        <div className="min-w-0">
          <SectionTitle data={data} />

          <ul data-reveal className="mt-6 flex flex-col lg:mt-[1.8rem]">
            {data.features.map((feature) => (
              <li key={feature.id} className="flex items-start gap-4 border-t border-[var(--color-border)] py-3.5 sm:gap-5 lg:gap-[1.6rem] lg:border-t-[0.0625rem] lg:py-[1.1rem]">
                <Icon name={feature.icon} className="mt-0.5 size-7 shrink-0 text-[var(--color-teal)] lg:mt-[0.2rem] lg:size-[2.6rem]" strokeWidth={1.5} />
                <span className="min-w-0">
                  <span className="block font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)] lg:text-[1.75rem]">{feature.title}</span>
                  <span className="mt-1 block font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.4rem] lg:text-[1.35rem] lg:leading-[2.1rem]">{feature.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative mx-auto aspect-[16/11] w-full max-w-[38rem] lg:mx-0 lg:aspect-auto lg:h-[38rem] lg:max-w-none">
          <div className="absolute left-0 top-0 h-[86%] w-[48%] overflow-hidden rounded-lg lg:rounded-[1rem]">
            <Image src={data.primaryImage} alt={data.primaryImageAlt} fill quality={90} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 18rem, 46vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 h-[86%] w-[48%] overflow-hidden rounded-lg lg:rounded-[1rem]">
            <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill quality={90} sizes="(min-width: 1024px) 16vw, (min-width: 640px) 18rem, 46vw" className="object-cover" />
          </div>
          <p className="absolute left-1/2 top-[4%] flex -translate-x-1/2 flex-col rounded-md bg-[var(--color-teal)] px-2.5 py-2 text-[var(--color-white)] shadow-[0_1.4rem_2.8rem_-1.6rem_var(--color-shadow-teal)] sm:rounded-lg sm:p-4 lg:top-[6%] lg:w-[32%] lg:rounded-[1rem] lg:p-[1.8rem]">
            <span className="font-display text-[1.3rem] font-semibold leading-none tracking-[-0.01em] sm:text-[2.2rem] lg:text-[3.8rem]">{data.badge.value}</span>
            <span className="mt-1 whitespace-pre-line font-sans text-[0.66rem] font-medium leading-snug text-[var(--color-white)] sm:mt-1.5 sm:text-[0.85rem] lg:mt-[0.6rem] lg:text-[1.15rem]">{data.badge.label}</span>
          </p>
        </div>
      </div>
    </section>
  );
};
