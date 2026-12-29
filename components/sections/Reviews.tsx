"use client";

import { useRef, useState } from "react";
import { RevealText } from "@/components/ui/RevealText";
import { site } from "@/content/site";

const pad = (n: number) => String(n).padStart(2, "0");

export function Reviews() {
  const { heading, empty, count } = site.reviews;
  const [active, setActive] = useState(0);
  const track = useRef<HTMLUListElement>(null);

  const go = (next: number) => {
    setActive(next);
    const list = track.current;
    const card = list?.children[next] as HTMLElement | undefined;
    if (list && card) list.scrollTo({ left: card.offsetLeft - list.offsetLeft, behavior: "smooth" });
  };

  return (
    <section
      id="reviews"
      tabIndex={-1}
      aria-label={heading}
      className="split-line relative z-10 bg-offwhite pb-24 pt-5 outline-none lg:pb-40"
    >
      <div className="wall-grid gap-y-12">
        <RevealText text={heading} className="col-span-12 text-title lg:col-span-4" />
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <div className="sub flex items-center text-[17px]">
            <p aria-live="polite" className="mr-auto">
              {pad(active + 1)} <span aria-hidden className="mx-2">—</span>
              <span className="sr-only">of</span> {pad(count)}
            </p>
            {(["Prev", "Next"] as const).map((label) => {
              const next = active + (label === "Next" ? 1 : -1);
              const off = next < 0 || next >= count;
              return (
                <button
                  key={label}
                  type="button"
                  disabled={off}
                  onClick={() => go(next)}
                  className="min-h-11 pl-10 transition-opacity duration-300 disabled:cursor-default disabled:opacity-35 lg:pl-20"
                >
                  {label}
                </button>
              );
            })}
          </div>

          <ul
            ref={track}
            className="mt-10 flex snap-x overflow-x-auto [scrollbar-width:none] sm:grid sm:grid-cols-3 lg:mt-16"
          >
            {Array.from({ length: count }, (_, i) => (
              <li
                key={i}
                className={`-ml-px flex aspect-[4/5] w-[82%] shrink-0 snap-start flex-col justify-between border border-line p-4 transition-colors duration-500 first:ml-0 sm:w-auto ${i === active ? "bg-mustard" : ""}`}
              >
                <span aria-hidden className="font-heading text-6xl leading-none">“</span>
                <p className="sub text-sub">{empty}</p>
              </li>
            ))}
          </ul>

          <div aria-hidden className="mt-12 h-px bg-line">
            <div
              className="h-px origin-left bg-charcoal transition-transform duration-700 ease-studio"
              style={{ transform: `scaleX(${(active + 1) / count})` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
