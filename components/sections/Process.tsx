"use client";

import { useState } from "react";
import { MediaSlot } from "@/components/MediaSlot";
import { RevealText } from "@/components/ui/RevealText";
import { site } from "@/content/site";

export function Process() {
  const { heading, steps } = site.process;
  const [active, setActive] = useState(0);

  return (
    <section id="process" tabIndex={-1} aria-label={heading} className="relative z-10 bg-offwhite pb-24 pt-24 outline-none lg:pb-40 lg:pt-40">
      <div className="wall-grid pb-12 lg:pb-20">
        <RevealText text={heading} className="col-span-12 text-title lg:col-span-7 lg:col-start-6" />
      </div>
      <ol className="border-b border-line">
        {steps.map((step, i) => (
          <li
            key={step.number}
            onMouseEnter={() => setActive(i)}
            className="wall-grid items-start gap-y-4 border-t border-line py-5 transition-colors duration-300 hover:bg-shade lg:min-h-[calc(9vw+40px)]"
          >
            <p className="sub col-span-2 text-[17px] text-quiet">{step.number}</p>
            <div
              className={`order-last col-span-12 transition-[clip-path] duration-700 ease-studio md:order-none md:col-span-3 lg:col-span-2 lg:col-start-3 ${i === active ? "" : "[@media(hover:hover)_and_(min-width:64rem)]:[clip-path:inset(0_0_calc(100%-2px)_0)]"}`}
            >
              <MediaSlot id={step.media} sizes="(min-width: 1024px) 17vw, 100vw" />
            </div>
            <h3 className="col-span-10 text-sub md:col-span-3 lg:col-span-2 lg:col-start-6">{step.title}</h3>
            <p className="col-span-10 col-start-3 max-w-[40ch] md:col-span-4 md:col-start-auto lg:col-span-4 lg:col-start-8 lg:self-end">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
