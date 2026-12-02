/*
  Sizes from 1024px up are set on a 1920px canvas: 1 canvas pixel = 0.0625rem
  (the root font is 100vw / 120 there, at most 16px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled).
*/

/** Size of every section title on phones and tablets; from 1024px up the canvas size */
const titleSize = "text-[length:min(2.3rem,calc((100vw-2rem)/9.2))] leading-[1.08] sm:text-[2.9rem] lg:text-[4.8rem] lg:leading-[5.2rem]";

/** Size of the text under a title */
const introSize = "text-base leading-[1.7] sm:text-[1.05rem] lg:text-[1.45rem] lg:leading-[2.35rem]";

type SectionLabelProps = {
  label: string;
  className?: string;
};

/** Small teal capitals after a short teal line: "— FEATURED LISTINGS" */
const SectionLabel = ({ label, className = "" }: SectionLabelProps) => (
  <p
    className={`flex items-center gap-3 font-sans text-[0.78rem] font-bold uppercase leading-none tracking-[0.18em] text-[var(--color-teal)] sm:text-[0.82rem] lg:gap-[1rem] lg:text-[1.15rem] ${className}`}
  >
    <span aria-hidden="true" className="h-[2px] w-7 shrink-0 bg-[var(--color-teal)] lg:h-[0.125rem] lg:w-[2.8rem]" />
    {label}
  </p>
);

type SectionTitleProps = {
  data: { label: string; titleTop: string; titleAccent: string; description?: string };
  align?: "left" | "center";
  /** the highlighted words on a line of their own from 1024px up too (phones and tablets always break before them) */
  breakAccent?: boolean;
  className?: string;
};

/** A section's label, its title (the highlighted words in teal) and the intro text, on the left or centred */
export const SectionTitle = ({ data, align = "left", breakAccent = false, className = "" }: SectionTitleProps) => {
  const center = align === "center";
  return (
    <div data-reveal className={`${center ? "mx-auto flex max-w-[44rem] flex-col items-center text-center lg:max-w-[80rem]" : ""} ${className}`}>
      <SectionLabel label={data.label} />
      <h2 className={`mt-4 font-display font-semibold tracking-[-0.01em] text-[var(--color-ink)] lg:mt-[1.6rem] ${titleSize}`}>
        {data.titleTop}{" "}
        <span className={`${breakAccent ? "block" : "block lg:inline"} text-[var(--color-teal)]`}>{data.titleAccent}</span>
      </h2>
      {data.description && (
        <p className={`mt-4 font-sans text-[var(--color-text-soft)] lg:mt-[1.4rem] ${introSize} ${center ? "max-w-[40rem] lg:max-w-[62rem]" : "max-w-[40rem] lg:max-w-[56rem]"}`}>
          {data.description}
        </p>
      )}
    </div>
  );
};
