import type { CompanyData, ContactData, EnquiryFormData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { Icon } from "@/components/ui/Icon";
import { external } from "@/components/ui/links";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

/**
 * On soft mint. On the left the heading, then "Reach our office" and the phone, e-mail and address (teal icons
 * in white circles; two per row on tablets, one under the other from 1024px up). On the right a white card with the
 * consultation form.
 * Phones and tablets: the heading and details first, the form under them.
 */
export const ContactSection = ({ data, form, company }: { data?: ContactData; form?: EnquiryFormData; company: CompanyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-mint)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`grid gap-10 lg:grid-cols-[1fr_62rem] lg:gap-[7rem] ${sidePadding}`}>
        <div className="min-w-0">
          <SectionTitle data={data} breakAccent />

          <h3 data-reveal className="mt-9 font-sans text-[0.8rem] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)] lg:mt-[3.6rem] lg:text-[1.15rem]">
            {data.info.title}
          </h3>
          <ul data-reveal className="mt-5 grid gap-5 sm:grid-cols-2 lg:mt-[2rem] lg:grid-cols-1 lg:gap-[2rem]">
            {company.contactItems.map((item) => {
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-teal)] transition-colors duration-300 group-hover:bg-[var(--color-teal)] group-hover:text-[var(--color-white)] lg:size-[4rem]">
                    <Icon name={item.icon} className="size-5 lg:size-[1.7rem]" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-sans text-[0.8rem] font-medium text-[var(--color-text-muted)] lg:text-[1.15rem]">{item.title}</span>
                    <span className="mt-0.5 block whitespace-pre-line font-sans text-[0.98rem] font-bold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-teal)] lg:mt-[0.3rem] lg:text-[1.35rem] lg:leading-[2rem]">
                      {item.lines.join("\n")}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={item.id}>
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} className="group flex items-start gap-4 lg:gap-[1.4rem]">
                      {content}
                    </a>
                  ) : (
                    <p className="group flex items-start gap-4 lg:gap-[1.4rem]">{content}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div data-reveal className="rounded-lg bg-[var(--color-white)] p-6 shadow-[0_2rem_4rem_-2.8rem_var(--color-shadow)] sm:p-9 lg:self-start lg:rounded-[1rem] lg:px-[4rem] lg:py-[3.6rem]">
          <h3 className="font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.01em] text-[var(--color-ink)] sm:text-[1.75rem] lg:text-[2.6rem]">{data.form.title}</h3>
          {form && <EnquiryForm data={form} />}
        </div>
      </div>
    </section>
  );
};
