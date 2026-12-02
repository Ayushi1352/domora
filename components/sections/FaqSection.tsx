import type { CompanyData, FaqData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { fill } from "@/components/ui/text";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

/**
 * On white, centred in a narrow column (about half the screen from 1024px up): the heading, the questions, and under them a soft-teal strip with a headset icon, "Still
 * unsure?", a short line and the teal call button (on the right from 640px up; under the text on phones).
 */
export const FaqSection = ({ data, company }: { data?: FaqData; company: CompanyData }) => {
  if (!data) return null;
  // the call button uses the company phone number, so it is set in one place only
  const contact = company.contactItems.find((item) => item.id === data.help.buttonContactId);

  return (
    <section id={data.id} className={`bg-[var(--color-white)] ${scrollMargin} ${sectionSpace}`}>
      <div className={sidePadding}>
        <SectionTitle data={data} align="center" />

        <div className="mx-auto mt-10 max-w-[46rem] lg:mt-[3.6rem] lg:max-w-[66rem]">
          <FaqAccordion items={data.items} />

          <div
            data-reveal
            className="mt-8 flex flex-col gap-5 rounded-lg bg-[var(--color-teal-soft)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:mt-[3.6rem] lg:gap-[3rem] lg:rounded-[1rem] lg:px-[3rem] lg:py-[2.4rem]"
          >
            <div className="flex items-center gap-4 lg:gap-[1.6rem]">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-teal)] lg:size-[4.6rem]">
                <Icon name={data.help.icon} className="size-6 lg:size-[2.2rem]" strokeWidth={1.7} />
              </span>
              <span>
                <span className="block font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)] lg:text-[1.9rem]">{data.help.title}</span>
                <span className="mt-0.5 block font-sans text-[0.9rem] text-[var(--color-text-soft)] lg:mt-[0.3rem] lg:text-[1.3rem]">{data.help.text}</span>
              </span>
            </div>
            <a
              href={contact?.url}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[var(--color-teal)] px-5 py-3 font-sans text-[0.92rem] font-bold text-[var(--color-white)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-teal-deep)] lg:gap-[0.7rem] lg:rounded-[0.5rem] lg:px-[2rem] lg:py-[1.1rem] lg:text-[1.3rem]"
            >
              <Icon name={data.help.buttonIcon} className="size-4 lg:size-[1.5rem]" strokeWidth={2} />
              {fill(data.help.buttonText, { phone: contact?.lines[0] ?? "" })}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
