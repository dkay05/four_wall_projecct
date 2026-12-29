import type { Metadata } from "next";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { site } from "@/content/site";

export const metadata: Metadata = { title: site.notFound.title };

/** Replaces the default 404 page, which turns black in dark mode and hides the menu. */
export default function NotFound() {
  const { title, text, link } = site.notFound;
  return (
    <section className="flex min-h-svh flex-col items-start justify-center px-5 py-44">
      <h1 className="text-title">{title}</h1>
      <p className="mt-6 max-w-[40ch]">{text}</p>
      <TransitionLink
        href={link.href}
        className="sub mt-10 inline-flex min-h-12 items-center rounded-full bg-mustard px-6 text-[17px] text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-offwhite"
      >
        {link.label}
      </TransitionLink>
    </section>
  );
}
