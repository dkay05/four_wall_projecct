"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/hooks";
import { Logo } from "./Logo";
import { TransitionLink } from "./ui/TransitionLink";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-22%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.75], [0, 1]);
  const { contact, footer, nav } = site;
  const label = "sub mb-6 text-[15px] text-quiet-dark lg:mb-14";

  return (
    <footer ref={ref} data-header="dark" className="relative z-10 overflow-clip bg-charcoal text-offwhite">
      <motion.div
        style={still ? undefined : { y, opacity }}
        className="flex min-h-svh flex-col justify-between gap-16 pb-5 pt-24 lg:pt-28"
      >
        <div>
          <div className="wall-grid items-start gap-y-12">
            <div className="col-span-12 lg:col-span-6">
              <Logo inverted className="h-auto w-[190px] lg:w-[240px]" />
            </div>
            <TransitionLink href={site.cta.href} className="group col-span-12 flex items-end gap-6 lg:col-span-6">
              <span className="font-heading text-title leading-[1.06] tracking-[-0.02em]">
                {footer.line.split(/(?<=\.) /).map((sentence) => (
                  <span key={sentence} className="block">{sentence} </span>
                ))}
              </span>
              <span aria-hidden className="mb-2 grid size-11 shrink-0 place-items-center rounded-full bg-line-dark transition-colors duration-300 group-hover:bg-mustard group-hover:text-charcoal">
                <svg viewBox="0 0 14 14" className="size-3.5 transition-transform duration-500 ease-studio group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 12 12 2M4 2h8v8" />
                </svg>
              </span>
              <span className="sr-only">{site.cta.label}</span>
            </TransitionLink>
          </div>

          <div className="mx-5 mt-12 border-t border-line-dark" />

          <div className="wall-grid gap-y-12 pt-7">
            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <h2 className={label}>Contact</h2>
              <address className="not-italic">
                {contact.address.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
                <a className="mt-4 block w-fit py-1 hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a>
                <a className="block w-fit py-1 hover:underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
              </address>
            </div>
            <nav aria-label="Footer" className="col-span-6 lg:col-span-3">
              <h2 className={label}>Navigation</h2>
              <ul className="group/foot">
                {[...nav.left, ...nav.right].map((link) => (
                  <li key={link.label}>
                    <TransitionLink href={link.href} className="sub block w-fit py-1 text-sub transition-opacity duration-300 group-hover/foot:opacity-40 hover:!opacity-100">
                      {link.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="col-span-6 lg:col-span-3">
              <h2 className={label}>Social</h2>
              {/* TODO: set footer.instagram in content/site.ts */}
              <a href={footer.instagram} className="block w-fit py-1 hover:underline">Instagram</a>
            </div>
            <div className="col-span-12 sm:col-span-6 lg:col-span-3">
              <h2 className={label}>Studio</h2>
              <p className="max-w-[26ch]">{site.statement.text}</p>
            </div>
          </div>
        </div>
        <p className="px-5 text-[16px]">{footer.copyright}</p>
      </motion.div>
    </footer>
  );
}
