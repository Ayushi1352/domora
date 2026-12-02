import { prefersReducedMotion } from "@/components/ui/reducedMotion";
import { sectionId } from "@/components/ui/useActiveSection";

/**
 * The neighbourhood cards and the listings talk through one window event: a card sends its location (and "any" type);
 * the listings filter on it. "" means "any".
 */
export type PropertySearch = {
  category: string;
  location: string;
};

export const PROPERTY_SEARCH_EVENT = "domora:property-search";

export const emptySearch: PropertySearch = { category: "", location: "" };

/** Sends the search to the listings and scrolls down to them (`resultsUrl`, "#listings") */
export const showResults = (search: PropertySearch, resultsUrl: string) => {
  window.dispatchEvent(new CustomEvent<PropertySearch>(PROPERTY_SEARCH_EVENT, { detail: search }));
  document.getElementById(sectionId(resultsUrl))?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
};
