import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type LogoProps = {
  company: CompanyData;
  /** "light" on the deep teal-green footer, "dark" on off-white and mint */
  tone?: "light" | "dark";
  className: string;
};

/**
 * The Domora logo image (templates.json → company.logo, and company.logoLight with white letters for dark backgrounds):
 * a teal arch with a door and a gold window beside "domora" and the small spaced word ESTATES, on transparent. It is
 * sized in em, so its size follows the font size set by `className`.
 */
export const Logo = ({ company, tone = "dark", className }: LogoProps) => (
  <Image
    src={tone === "light" ? company.logoLight : company.logo}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    className={`block h-[2.5em] w-auto ${className}`}
  />
);
