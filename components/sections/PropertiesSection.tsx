import type { LocationItem, PropertiesData } from "@/types/templates.types";
import { scrollMargin, sectionSpace } from "@/components/ui/sectionSpace";
import { PropertyListings } from "@/components/sections/PropertyListings";

/**
 * On soft mint: the heading with the property-type tabs beside it (under it on phones and tablets), then the
 * listing cards, three per row from 1024px up, two on tablets and one on phones. The tabs and the neighbourhood cards
 * filter them; `locations` (the neighbourhood cards) gives the area names.
 */
export const PropertiesSection = ({ data, locations = [] }: { data?: PropertiesData; locations?: LocationItem[] }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-mint)] ${scrollMargin} ${sectionSpace}`}>
      <PropertyListings data={data} locations={locations} />
    </section>
  );
};
