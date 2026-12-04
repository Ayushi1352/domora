"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { LocationItem, PropertiesData, PropertyItem } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { emptySearch, PROPERTY_SEARCH_EVENT, type PropertySearch } from "@/components/ui/propertySearch";

const matches = (item: PropertyItem, search: PropertySearch) =>
  (!search.category || item.category === search.category) && (!search.location || item.location === search.location);

/**
 * A white card: the photo with a "For Sale" / "For Rent" chip (a teal dot for sale, gold for rent) and the price on a
 * white label over its bottom-left corner; then the name, the address and the three details split by dots; at the
 * bottom, after a thin line, "Book a viewing" with a round arrow that turns teal on hover.
 * On hover the card lifts and the photo zooms in a little; the text part overlaps the photo by one pixel, so no sliver
 * of the zooming photo shows between the price label and the name. Cards that appear after a filter change fade in.
 */
const PropertyCard = ({ item, detailsText, detailsUrl }: { item: PropertyItem; detailsText: string; detailsUrl: string }) => (
  <li className="group flex flex-col overflow-hidden rounded-lg bg-[var(--color-white)] transition-[opacity,transform,box-shadow] duration-500 starting:translate-y-4 starting:opacity-0 hover:-translate-y-1.5 hover:shadow-[0_2.4rem_4rem_-2.6rem_var(--color-shadow-strong)] lg:rounded-[1rem]">
    <div className="relative aspect-[4/3] overflow-hidden">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        quality={90}
        sizes="(min-width: 1024px) 28vw, (min-width: 768px) 46vw, 92vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
      />
      <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded bg-[var(--color-glass)] px-2.5 py-1.5 font-sans text-[0.72rem] font-bold uppercase tracking-[0.1em] text-[var(--color-ink)] backdrop-blur-md lg:left-[1.2rem] lg:top-[1.2rem] lg:gap-[0.6rem] lg:rounded-[0.3rem] lg:px-[0.9rem] lg:py-[0.55rem] lg:text-[1rem]">
        <span aria-hidden="true" className={`size-2 rounded-full lg:size-[0.6rem] ${item.status === "rent" ? "bg-[var(--color-gold)]" : "bg-[var(--color-teal)]"}`} />
        {item.statusLabel}
      </span>
      <p className="absolute bottom-0 left-0 rounded-tr-lg bg-[var(--color-white)] px-4 pb-1 pt-3 font-display text-[1.5rem] font-semibold leading-none tracking-[-0.01em] text-[var(--color-ink)] lg:rounded-tr-[1rem] lg:px-[1.8rem] lg:pb-[0.2rem] lg:pt-[1.2rem] lg:text-[2.5rem]">
        {item.price}
        {item.priceSuffix && <span className="ml-1 font-sans text-[0.85rem] font-medium tracking-normal text-[var(--color-text-muted)] lg:ml-[0.4rem] lg:text-[1.25rem]">{item.priceSuffix}</span>}
      </p>
    </div>

    <div className="relative -mt-px flex flex-1 flex-col bg-[var(--color-white)] px-4 pb-4 pt-[calc(0.75rem+1px)] lg:px-[1.8rem] lg:pb-[1.6rem] lg:pt-[calc(1.2rem+1px)]">
      <h3 className="font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.01em] text-[var(--color-ink)] lg:text-[1.95rem]">{item.title}</h3>
      <p className="mt-1.5 flex items-center gap-1.5 font-sans text-[0.9rem] text-[var(--color-text-soft)] lg:mt-[0.5rem] lg:gap-[0.5rem] lg:text-[1.3rem]">
        <Icon name="TbMapPin" className="size-4 shrink-0 text-[var(--color-teal)] lg:size-[1.5rem]" strokeWidth={1.8} />
        {item.address}
      </p>
      <ul className="mb-4 mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 lg:mb-[1.6rem] lg:mt-[1.4rem] lg:gap-x-[1.6rem]">
        {item.features.map((feature) => (
          <li key={feature.id} className="flex items-center gap-1.5 font-sans text-[0.85rem] font-semibold text-[var(--color-text)] lg:gap-[0.5rem] lg:text-[1.2rem]">
            <Icon name={feature.icon} className="size-[1.05rem] shrink-0 text-[var(--color-text-muted)] lg:size-[1.5rem]" strokeWidth={1.7} />
            {feature.text}
          </li>
        ))}
      </ul>
      <a
        href={detailsUrl}
        className="mt-auto flex items-center justify-between border-t border-[var(--color-border)] pt-4 font-sans text-[0.92rem] font-bold text-[var(--color-ink)] transition-colors hover:text-[var(--color-teal)] lg:border-t-[0.0625rem] lg:pt-[1.4rem] lg:text-[1.3rem]"
      >
        {detailsText}
        <span className="sr-only">: {item.title}</span>
        <span className="grid size-9 place-items-center rounded-full border border-[var(--color-border-strong)] transition-[background-color,border-color,color,transform] duration-300 group-hover:rotate-45 group-hover:border-[var(--color-teal)] group-hover:bg-[var(--color-teal)] group-hover:text-[var(--color-white)] lg:size-[3rem] lg:border-[0.0625rem]">
          <Icon name="TbArrowUpRight" className="size-4 lg:size-[1.4rem]" strokeWidth={2.2} />
        </span>
      </a>
    </div>
  </li>
);

/**
 * The heading, the property-type tabs and the cards. A tab sets the type; a neighbourhood card sets the area (one window
 * event). While an area narrows the list, a "Your search" line names it, with a button that clears the filters.
 */
export const PropertyListings = ({ data, locations }: { data: PropertiesData; locations: LocationItem[] }) => {
  const [search, setSearch] = useState<PropertySearch>(emptySearch);

  useEffect(() => {
    const onSearch = (event: Event) => setSearch((event as CustomEvent<PropertySearch>).detail);
    window.addEventListener(PROPERTY_SEARCH_EVENT, onSearch);
    return () => window.removeEventListener(PROPERTY_SEARCH_EVENT, onSearch);
  }, []);

  // the chosen area, named by its neighbourhood card
  const area = locations.find((location) => location.id === search.location)?.title;

  const items = data.items.filter((item) => matches(item, search));

  return (
    <>
      <div className={`flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-[4rem] ${sidePadding}`}>
        <SectionTitle data={data} />
        <div
          data-reveal
          role="group"
          aria-label={data.filtersLabel}
          className="flex flex-wrap gap-x-4 gap-y-1 border-b border-[var(--color-border-strong)] sm:gap-x-6 lg:shrink-0 lg:flex-nowrap lg:gap-[2.6rem] lg:border-b-[0.0625rem]"
        >
          {data.typeOptions.map((type) => {
            const current = search.category === type.value;
            return (
              <button
                key={type.value}
                type="button"
                aria-pressed={current}
                onClick={() => setSearch((value) => ({ ...value, category: type.value }))}
                className={`relative shrink-0 whitespace-nowrap pb-3 font-sans text-[0.85rem] font-bold sm:text-[0.95rem] transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:transition-colors lg:pb-[1.1rem] lg:text-[1.35rem] lg:after:h-[0.15rem] ${
                  current ? "text-[var(--color-ink)] after:bg-[var(--color-teal)]" : "text-[var(--color-text-muted)] after:bg-transparent hover:text-[var(--color-ink)]"
                }`}
              >
                {type.label}
              </button>
            );
          })}
        </div>
      </div>

      {area && (
        <div className={`mt-6 flex flex-wrap items-center gap-2 lg:mt-[2.4rem] lg:gap-[0.8rem] ${sidePadding}`}>
          <span className="font-sans text-[0.88rem] font-semibold text-[var(--color-text-soft)] lg:text-[1.25rem]">{data.searchLabel}:</span>
          <span className="rounded bg-[var(--color-teal-soft)] px-3 py-1 font-sans text-[0.85rem] font-bold text-[var(--color-teal-deep)] lg:rounded-[0.3rem] lg:px-[1.1rem] lg:py-[0.4rem] lg:text-[1.2rem]">
            {area}
          </span>
          <button
            type="button"
            onClick={() => setSearch(emptySearch)}
            className="inline-flex items-center gap-1 px-2 py-1 font-sans text-[0.85rem] font-bold text-[var(--color-teal)] underline-offset-4 transition-colors hover:text-[var(--color-teal-deep)] hover:underline lg:gap-[0.3rem] lg:px-[0.6rem] lg:py-[0.4rem] lg:text-[1.2rem]"
          >
            <Icon name="TbX" className="size-4 lg:size-[1.3rem]" strokeWidth={2.2} />
            {data.resetLabel}
          </button>
        </div>
      )}

      {items.length > 0 ? (
        <ul className={`mx-auto mt-8 grid max-w-[30rem] gap-6 sm:max-w-[34rem] md:max-w-none md:grid-cols-2 md:gap-5 lg:mt-[3.6rem] lg:grid-cols-3 lg:gap-[2.4rem] ${sidePadding}`}>
          {items.map((item) => (
            <PropertyCard key={item.id} item={item} detailsText={data.detailsText} detailsUrl={data.detailsUrl} />
          ))}
        </ul>
      ) : (
        <p className={`mx-auto mt-8 max-w-[44rem] text-center font-sans text-base text-[var(--color-text-soft)] lg:mt-[3.6rem] lg:max-w-[60rem] lg:text-[1.5rem] ${sidePadding}`}>
          {data.emptyText}
        </p>
      )}
    </>
  );
};
