import Image from "next/image";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { sidePadding } from "@/components/ui/sectionSpace";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";

/**
 * On off-white under the header. At the top the large two-line title (the second line in teal) and two
 * buttons ("Browse Listings" in teal, "Talk to an Advisor" outlined) on the left, the text and three figures on the
 * right. Under them the house photo across the full width, with a frosted "100% Verified listings" chip in its
 * top-right corner. From 1024px up the hero is exactly one screen tall (at most 75rem): the photo takes whatever height
 * is left under the text, so the whole hero shows without scrolling on any screen.
 * Phones and tablets: the title, the buttons, the text and the figures stacked, then the photo.
 */
export const HeroSection = ({ data }: { data?: HeroData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="bg-[var(--color-bg-main)] lg:flex lg:h-[min(100svh,75rem)] lg:min-h-[48rem] lg:flex-col">
      <div className={`pb-14 pt-24 sm:pb-20 sm:pt-28 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:pb-[5.5rem] lg:pt-[8.4rem] ${sidePadding}`}>
        <div className="grid gap-6 lg:shrink-0 lg:grid-cols-[1fr_40rem] lg:items-end lg:gap-[6rem]">
          <div data-reveal>
            <h1 className="font-display text-[length:min(2.9rem,calc((100vw-2rem)/7.2))] font-semibold leading-[1] tracking-[-0.01em] text-[var(--color-ink)] sm:text-[4.4rem] lg:text-[5.2rem] lg:leading-[5.6rem]">
              <span className="block">{data.titleTop}</span>
              <span className="block text-[var(--color-teal)]">{data.titleAccent}</span>
            </h1>
            <div className="mt-7 flex flex-wrap gap-3 lg:mt-[1.8rem] lg:gap-[1.2rem]">
              <a href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
                {data.primaryButton.text}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.6rem]`} strokeWidth={2.2} />
              </a>
              <a
                href={data.secondaryButton.url}
                className={`${buttonSize} inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-border-strong)] bg-[var(--color-white)] font-sans font-bold text-[var(--color-ink)] transition-colors duration-300 hover:border-[var(--color-teal)] hover:text-[var(--color-teal)] lg:border-[0.0625rem]`}
              >
                {data.secondaryButton.text}
              </a>
            </div>
          </div>

          <div data-reveal className="lg:pb-[0.8rem]">
            <p className="max-w-[36rem] font-sans text-[1rem] leading-[1.7] text-[var(--color-text-soft)] sm:text-[1.1rem] lg:max-w-none lg:text-[1.4rem] lg:leading-[2.25rem]">{data.description}</p>
            <dl className="mt-7 grid max-w-[36rem] grid-cols-3 border-t border-[var(--color-border-strong)] pt-5 lg:mt-[1.8rem] lg:max-w-none lg:border-t-[0.0625rem] lg:pt-[1.5rem]">
              {data.stats.map((stat) => (
                <div key={stat.id} className="flex flex-col-reverse">
                  <dt className="mt-1 font-sans text-[0.8rem] font-medium text-[var(--color-text-muted)] sm:text-[0.9rem] lg:mt-[0.5rem] lg:text-[1.2rem]">{stat.label}</dt>
                  <dd className="font-display text-[1.7rem] font-semibold leading-none tracking-[-0.01em] text-[var(--color-ink)] sm:text-[2.2rem] lg:text-[3rem]">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div data-reveal className="relative mt-8 lg:mt-[2.2rem] lg:min-h-[16rem] lg:flex-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:rounded-[1rem]">
            <Image src={data.image} alt={data.imageAlt} fill preload quality={90} sizes="(min-width: 1920px) 1696px, 92vw" className="object-cover" />
            <p className="absolute right-2 top-2 flex items-center gap-2 rounded-md bg-[var(--color-glass)] py-1.5 pl-1.5 pr-3 backdrop-blur-md sm:right-5 sm:top-5 sm:gap-2.5 sm:py-2 sm:pl-2 sm:pr-4 lg:right-[2rem] lg:top-[2rem] lg:gap-[1rem] lg:rounded-[0.6rem] lg:py-[0.9rem] lg:pl-[0.9rem] lg:pr-[1.8rem]">
              <span className="grid size-7 shrink-0 place-items-center rounded bg-[var(--color-teal)] text-[var(--color-white)] sm:size-9 sm:rounded-md lg:size-[3.6rem] lg:rounded-[0.5rem]">
                <Icon name={data.badge.icon} className="size-4 sm:size-5 lg:size-[1.9rem]" strokeWidth={1.8} />
              </span>
              <span className="flex flex-col">
                <span className="font-display text-[0.95rem] font-semibold leading-none text-[var(--color-ink)] sm:text-[1.1rem] lg:text-[2rem]">{data.badge.value}</span>
                <span className="mt-0.5 font-sans text-[0.68rem] font-medium text-[var(--color-text-soft)] sm:text-[0.75rem] lg:mt-[0.3rem] lg:text-[1.1rem]">{data.badge.label}</span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
