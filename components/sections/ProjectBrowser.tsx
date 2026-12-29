"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { MediaSlot } from "@/components/MediaSlot";
import { Marker, Tag } from "@/components/ui/Buttons";
import { RevealText } from "@/components/ui/RevealText";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

const rooms = [...new Set(projects.map((p) => p.room))];

export function ProjectBrowser() {
  const [view, setView] = useState<"Grid" | "List">("Grid");
  const [room, setRoom] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const shown = projects.filter((p) => !room || p.room === room);

  // Reference rhythm: one large and two small, then the row mirrored.
  const large = (i: number) => i % 6 === 0 || i % 6 === 3;
  const place = (i: number) => (large(i) ? `lg:col-span-6 ${i % 6 === 3 ? "lg:col-start-7" : ""}` : "lg:col-span-3");

  return (
    <section aria-label={site.projects.heading} className="min-h-svh pb-32 pt-44 lg:pt-52">
      <RevealText as="h1" text={site.projects.heading} show className="px-5 text-title" />
      <div className="mx-5 mt-8 border-t border-line" />
      <div className="wall-grid gap-y-6 py-6 lg:pb-16">
        <div role="group" aria-label="Layout" className="sub col-span-12 flex gap-5 text-[17px] lg:col-span-8 lg:flex-col lg:gap-0">
          {(["Grid", "List"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => setView(option)}
              className={`flex min-h-9 w-fit items-center gap-2 transition-colors ${view === option ? "" : "text-quiet hover:text-charcoal"}`}
            >
              <span aria-hidden className={`size-1.5 rounded-full bg-current transition-transform duration-300 ${view === option ? "" : "scale-0"}`} />
              {option}
            </button>
          ))}
        </div>
        <p className="col-span-12 max-w-[36ch] text-[1.25rem] lg:col-span-4">{site.projects.pageText}</p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${view}-${room}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {view === "Grid" ? (
            <ul className="wall-grid grid-flow-row gap-y-14 lg:gap-y-24">
              {shown.map((project, i) => (
                <motion.li
                  key={project.number}
                  className={`group col-span-12 sm:col-span-6 ${place(i)} ${i === 3 ? "lg:row-start-2" : ""}`}
                  initial={{ y: 40 + i * 30 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <MediaSlot id={project.media} fill eager={i === 0} sizes={large(i) ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} />
                    <Marker className="absolute bottom-4 left-4 scale-0 transition-transform duration-500 ease-studio group-hover:scale-100" />
                  </div>
                  <div className={`flex gap-x-4 pt-3 ${large(i) ? "items-start" : "flex-wrap"}`}>
                    <h2 className="sub w-[34%] min-w-32 text-[1.125rem]">{project.title}</h2>
                    <p className="flex-1">{project.detail}</p>
                    <Tag>{project.room}</Tag>
                  </div>
                </motion.li>
              ))}
              <li className={`col-span-12 sm:col-span-6 lg:col-span-3 ${shown.length === 4 ? "lg:col-start-1 lg:row-start-2" : ""}`}>
                <TransitionLink href={site.cta.href} className="group flex aspect-[4/3] flex-col justify-between bg-mustard p-4">
                  <span className="font-heading text-[clamp(1.75rem,2.2vw,3rem)] leading-[1.06] tracking-[-0.02em]">{site.projects.ctaText}</span>
                  <span className="sub w-fit border-b border-charcoal">{site.cta.label}</span>
                </TransitionLink>
              </li>
            </ul>
          ) : (
            <ul className="border-b border-line">
              {shown.map((project) => (
                <li key={project.number} className="group wall-grid items-start gap-y-3 border-t border-line py-5 transition-colors duration-300 hover:bg-shade">
                  <p className="sub col-span-2 text-quiet">{project.number}</p>
                  <div className="relative col-span-4 aspect-video overflow-hidden lg:col-span-2 lg:col-start-3">
                    <MediaSlot id={project.media} fill sizes="25vw" />
                  </div>
                  <h2 className="sub col-span-6 text-sub lg:col-span-2 lg:col-start-6">{project.title}</h2>
                  <div className="col-span-10 col-start-3 flex flex-wrap items-center gap-3 lg:col-span-5 lg:col-start-8">
                    <Tag className="group-hover:bg-offwhite">{project.room}</Tag>
                    <p>{project.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </AnimatePresence>

      <div
        className="sticky bottom-6 z-20 mx-auto mt-16 w-fit"
        onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      >
        <AnimatePresence>
          {open && (
            <motion.div
              id="room-filters"
              role="group"
              aria-label="Filter by room"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-full left-1/2 mb-2 flex w-52 -translate-x-1/2 flex-col rounded-3xl bg-charcoal p-2 text-offwhite"
            >
              {[null, ...rooms].map((option) => (
                <button
                  key={option ?? "all"}
                  type="button"
                  aria-pressed={room === option}
                  onClick={() => {
                    setRoom(option);
                    setOpen(false);
                  }}
                  className={`sub min-h-11 rounded-2xl px-4 text-left ${room === option ? "bg-mustard text-charcoal" : "hover:bg-line-dark"}`}
                >
                  {option ?? "All rooms"}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="room-filters"
          onClick={() => setOpen(!open)}
          className="sub flex min-h-12 items-center gap-6 rounded-full bg-charcoal pl-5 pr-2 text-[17px] text-offwhite"
        >
          {room ?? "Filters"}
          <span aria-hidden className={`grid size-8 place-items-center rounded-full bg-line-dark transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
            <svg viewBox="0 0 10 6" className="w-2.5" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m1 1 4 4 4-4" /></svg>
          </span>
        </button>
      </div>
    </section>
  );
}
