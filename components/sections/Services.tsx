"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { MediaSlot } from "@/components/MediaSlot";
import { DotLink } from "@/components/ui/Buttons";
import { RevealText } from "@/components/ui/RevealText";
import { site } from "@/content/site";

export function Services() {
  const { heading, items, link } = site.services;
  const [active, setActive] = useState(0);

  return (
    <section
      id="services"
      tabIndex={-1}
      data-header="dark"
      aria-label={heading}
      className="relative z-10 bg-charcoal pb-12 pt-8 text-offwhite outline-none"
    >
      <RevealText text={heading} className="px-5 text-display" style={{ textIndent: "8.3vw" }} />

      <div className="wall-grid pt-16 lg:min-h-[56svh] lg:pt-32">
        {/* Desktop: one picture that follows the highlighted service. */}
        <div className="sticky bottom-12 hidden self-end lg:col-span-5 lg:grid lg:grid-cols-5 lg:gap-x-2">
          <div className="relative col-span-2 aspect-[9/10] overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                exit={{ opacity: 0.99 }}
                transition={{ duration: 0.6, ease: [0.65, 0, 0.12, 1] }}
              >
                <MediaSlot id={items[active].media} sizes="17vw" labelClassName="left-3 right-3 top-3" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="col-span-2 self-end pl-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active}
                className="leading-[1.3]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {items[active].text}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7">
          <ul>
            {items.map((item, i) => (
              <li key={item.title} className="border-b border-line-dark">
                <button
                  type="button"
                  aria-pressed={i === active}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`hidden w-full items-center justify-between py-4 text-left transition-colors duration-400 lg:flex ${i === active ? "text-offwhite" : "text-[#6f706b]"}`}
                >
                  <span className="sub text-item">{item.title}</span>
                  <span
                    aria-hidden
                    className={`grid size-9 place-items-center rounded-full bg-line-dark text-xl text-offwhite transition-transform duration-500 ease-studio ${i === active ? "scale-100" : "scale-0"}`}
                  >
                    +
                  </span>
                </button>
                {/* Phones and tablets: everything open, no hover needed. */}
                <div className="grid grid-cols-[1fr_38%] gap-5 py-6 lg:hidden">
                  <div>
                    <h3 className="text-item">{item.title}</h3>
                    <p className="mt-3 max-w-[40ch]">{item.text}</p>
                  </div>
                  <MediaSlot id={item.media} sizes="38vw" />
                </div>
              </li>
            ))}
          </ul>
          <DotLink href={link.href} className="mt-12 lg:mt-20">{link.label}</DotLink>
        </div>
      </div>
    </section>
  );
}
