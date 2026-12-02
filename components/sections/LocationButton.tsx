"use client";

import type { MouseEvent } from "react";
import { emptySearch, showResults } from "@/components/ui/propertySearch";

type LocationButtonProps = {
  location: string;
  title: string;
  text: string;
  resultsUrl: string;
};

/**
 * The link of a neighbourhood card: its ::after covers the whole card, so a tap anywhere on the card shows the listings
 * of that area only and scrolls down to them. Its text ("View homes: Downtown") is for screen readers only. Without
 * JavaScript it is a plain link to the listings.
 */
export const LocationButton = ({ location, title, text, resultsUrl }: LocationButtonProps) => {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    showResults({ ...emptySearch, location }, resultsUrl);
  };

  return (
    <a
      href={resultsUrl}
      onClick={onClick}
      className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-[var(--color-teal)] lg:after:rounded-[1rem]"
    >
      <span className="sr-only">
        {text}: {title}
      </span>
    </a>
  );
};
