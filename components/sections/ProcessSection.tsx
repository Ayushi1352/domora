import type { ProcessData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { fill, pad } from "@/components/ui/text";

/**
 * On white. From 1024px up the heading on the left and the four steps on the right in two rows of two. Each step sits
 * under a thin line that turns teal on hover: a large pale-teal number, a teal icon, "Step 01", its title and text.
 * From 1024px up the heading stays in view while the steps scroll past. Tablets: the heading on top, the steps two per row; phones: one under the other.
 */
export const ProcessSection = ({ data }: { data?: ProcessData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-white)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`grid gap-10 lg:grid-cols-[50rem_1fr] lg:gap-[8rem] ${sidePadding}`}>
        <SectionTitle data={data} breakAccent className="lg:sticky lg:top-[10rem] lg:self-start lg:pt-[2rem]" />

        <ol className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-x-[4rem] lg:gap-y-[4.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 90}
              className="group relative border-t-2 border-[var(--color-border-strong)] pt-6 transition-colors duration-300 hover:border-[var(--color-teal)] lg:border-t-[0.15rem] lg:pt-[2.4rem]"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-lg bg-[var(--color-teal-soft)] text-[var(--color-teal)] transition-colors duration-300 group-hover:bg-[var(--color-teal)] group-hover:text-[var(--color-white)] lg:size-[4.8rem] lg:rounded-[0.8rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2.3rem]" strokeWidth={1.7} />
                </span>
                <span aria-hidden="true" className="font-display text-[3rem] font-semibold leading-none tracking-[-0.01em] text-[var(--color-teal-soft)] lg:text-[6rem]">
                  {pad(index + 1)}
                </span>
              </div>
              <span className="mt-5 block font-sans text-[0.75rem] font-bold uppercase tracking-[0.16em] text-[var(--color-teal)] lg:mt-[1.8rem] lg:text-[1.05rem]">
                {fill(data.stepLabel, { number: pad(index + 1) })}
              </span>
              <span className="mt-1.5 block font-display text-[1.3rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)] lg:mt-[0.6rem] lg:text-[2rem]">{item.title}</span>
              <span className="mt-2 block font-sans text-[0.95rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.35rem] lg:leading-[2.15rem]">{item.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
