"use client";

import type { EnquiryFormData, FormField } from "@/types/templates.types";
import { useDummySubmit } from "@/components/ui/useDummySubmit";
import { Icon } from "@/components/ui/Icon";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";

/** Off-white fields with a light border and a line icon on the left; white with a teal border and a soft teal ring when focused */
const base =
  "peer w-full appearance-none rounded-md border border-[var(--color-border)] bg-[var(--color-bg-main)] pl-11 pr-4 font-sans text-[0.95rem] font-medium text-[var(--color-ink)] outline-none transition-[background-color,border-color,box-shadow] placeholder:text-[var(--color-text-muted)] hover:border-[var(--color-border-strong)] focus:border-[var(--color-teal)] focus:bg-[var(--color-white)] focus:shadow-[0_0_0_4px_var(--color-teal-ring)] lg:rounded-[0.5rem] lg:border-[0.0625rem] lg:pl-[4.2rem] lg:pr-[1.6rem] lg:text-[1.35rem] lg:focus:shadow-[0_0_0_0.3rem_var(--color-teal-ring)]";
const field = `${base} h-12 lg:h-[4.3rem]`;
const iconClass =
  "pointer-events-none absolute left-4 size-[1.1rem] text-[var(--color-text-muted)] transition-colors peer-focus:text-[var(--color-teal)] lg:left-[1.5rem] lg:size-[1.6rem]";

type FieldProps = {
  name: string;
  field: FormField;
  type?: string;
  autoComplete?: string;
  className?: string;
};

const Field = ({ name, field: data, type = "text", autoComplete, className = "" }: FieldProps) => (
  <label className={`relative flex items-center ${className}`}>
    <span className="sr-only">{data.placeholder}</span>
    <input name={name} type={type} required placeholder={data.placeholder} autoComplete={autoComplete} className={field} />
    <Icon name={data.icon} className={iconClass} strokeWidth={1.7} />
  </label>
);

type ChoiceProps = {
  name: string;
  field: FormField;
  options: string[];
  required?: boolean;
};

/** A list with its icon on the left and an arrow on the right; grey text until a choice is made */
const Choice = ({ name, field: data, options, required = false }: ChoiceProps) => (
  <label className="relative flex items-center">
    <span className="sr-only">{data.placeholder}</span>
    <select name={name} required={required} defaultValue="" className={`${field} pr-10 has-[option[value='']:checked]:text-[var(--color-text-muted)] lg:pr-[4rem]`}>
      <option value="" disabled={required}>
        {data.placeholder}
      </option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <Icon name={data.icon} className={iconClass} strokeWidth={1.7} />
    <Icon name="TbChevronDown" className="pointer-events-none absolute right-4 size-4 text-[var(--color-text-muted)] lg:right-[1.5rem] lg:size-[1.5rem]" strokeWidth={2} />
  </label>
);

/** The consultation form; dummy submit with a thank-you message in place of the button */
export const EnquiryForm = ({ data }: { data: EnquiryFormData }) => {
  const submit = useDummySubmit();
  const { fields } = data;

  // remounting the form (via key) after each send clears every field
  return (
    <form
      key={submit.round}
      onSubmit={submit.onSubmit}
      onInput={submit.onInput}
      aria-busy={submit.sending}
      className="mt-6 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:mt-[2.2rem] lg:gap-[1.2rem]"
    >
      <Field name="name" field={fields.name} autoComplete="name" />
      <Field name="phone" type="tel" field={fields.phone} autoComplete="tel" />
      {/* e-mail addresses run long, so the e-mail takes a full row */}
      <Field name="email" type="email" field={fields.email} autoComplete="email" className="sm:col-span-2" />
      <Choice name="interest" field={fields.interest} options={data.interestOptions} required />
      <Choice name="budget" field={fields.budget} options={data.budgetOptions} />

      <label className="relative flex sm:col-span-2">
        <span className="sr-only">{fields.message.placeholder}</span>
        <textarea name="message" rows={4} placeholder={fields.message.placeholder} className={`${base} h-32 resize-y py-3 lg:h-[9rem] lg:py-[1.1rem]`} />
        <Icon name={fields.message.icon} className={`${iconClass} top-3.5 lg:top-[1.4rem]`} strokeWidth={1.7} />
      </label>

      {submit.showMessage ? (
        <FormSuccess
          name={submit.name}
          title={data.successTitle}
          message={data.success}
          leaving={submit.status === "leaving"}
          visibleFor={submit.visibleFor}
          onClose={submit.dismiss}
          closeLabel={data.closeLabel}
          className="sm:col-span-2 lg:mt-[0.6rem]"
        />
      ) : (
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:mt-[0.6rem] lg:gap-[2rem]">
          <button type="submit" disabled={submit.sending} className={`${buttonClass} ${buttonSize} w-full sm:w-auto`}>
            {submit.sending ? (
              <>
                <Spinner className="size-5 lg:size-[1.6rem]" />
                {data.sending}
              </>
            ) : (
              <>
                {data.button}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.6rem]`} strokeWidth={2.2} />
              </>
            )}
          </button>
          <p className="text-center font-sans text-[0.82rem] text-[var(--color-text-muted)] sm:text-left lg:text-[1.2rem]">{data.note}</p>
        </div>
      )}
    </form>
  );
};
