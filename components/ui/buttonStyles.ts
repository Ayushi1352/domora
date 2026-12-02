/** Shared shape of the buttons (slightly rounded corners): height, padding and text size on phones, tablets and from 1024px up */
export const buttonSize = "h-12 gap-2 rounded-md px-6 text-[0.95rem] lg:h-[4.3rem] lg:gap-[0.8rem] lg:rounded-[0.5rem] lg:px-[2.3rem] lg:text-[1.35rem]";

/** Teal button with white text ("Search", "Talk to an Advisor", the header's "Contact Us", the form button): deeper teal on hover */
export const buttonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-teal)] font-sans font-bold text-[var(--color-white)] shadow-[0_0.9rem_1.8rem_-1.1rem_var(--color-shadow-teal)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-teal-deep)] disabled:cursor-wait disabled:opacity-80";

/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow = "shrink-0 transition-transform duration-300 group-hover:translate-x-1";
