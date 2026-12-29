"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MediaSlot } from "@/components/MediaSlot";
import { DotLink, Marker, Tag } from "@/components/ui/Buttons";
import { ExitFade } from "@/components/ui/ExitFade";
import { RevealText } from "@/components/ui/RevealText";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { projects, type Project } from "@/content/projects";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/hooks";

/** Staggered cells from the reference: left, large right, centre-left. */
const cells = [
  { box: "lg:col-span-5 lg:col-start-1 lg:row-start-1", ratio: "aspect-[7/8]" },
  { box: "lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:-mt-[8vw]", ratio: "aspect-[7/8] lg:aspect-[11/10]" },
  { box: "lg:col-span-5 lg:col-start-3 lg:row-start-3", ratio: "aspect-[7/8]" },
];

/** Where the caption sits while each project is active, clear of its picture. */
const captionSpots = [
  "left-5 right-5",
  "left-[calc(41.66%+16px)] right-5",
  "left-5 right-[calc(58.34%+16px)]",
  "left-5 right-5",
];

export function Projects() {
  const still = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  const { scrollYProgress: shrink } = useScroll({ target: pin, offset: ["start start", "end end"] });
  const { scrollYProgress: travel } = useScroll({ target: list, offset: ["start end", "end center"] });

  // Full screen down to the centre cell. --cell-w / --cell-h are set on the section.
  const shade = useTransform(shrink, [0, 0.8], [0.4, 0]);
  const size = useTransform(shrink, [0.08, 0.85], [1, 0], { clamp: true });
  const width = useMotionTemplate`calc(var(--cell-w) + (100% - var(--cell-w)) * ${size})`;
  const height = useMotionTemplate`calc(var(--cell-h) + (100% - var(--cell-h)) * ${size})`;

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const root = section.current;
      if (!root) return;
      const middle = window.innerHeight * 0.48;
      let current = -1;
      root.querySelectorAll<HTMLElement>("[data-project]").forEach((el, i) => {
        const top = el.getBoundingClientRect().top;
        if (i === 0 ? el.offsetWidth < window.innerWidth * 0.62 : top < middle) current = i;
      });
      setActive(current);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(read);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  const [first, ...rest] = projects;

  return (
    <ExitFade className="z-10 bg-offwhite">
      <section
        ref={section}
        id="projects"
        tabIndex={-1}
        aria-labelledby="projects-title"
        className="relative outline-none [--cell-h:min(86vw,60svh)] [--cell-w:74vw] lg:[--cell-h:min(36.7vw,67.5svh)] lg:[--cell-w:32vw]"
      >
        {/* Caption row held at mid-screen, behind the pictures. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="sticky top-0 h-screen">
            <div className="absolute inset-x-5 top-1/2 h-px bg-line">
              <motion.div className="h-px origin-left bg-charcoal" style={{ scaleX: travel }} />
            </div>
            <div className="absolute inset-x-0 bottom-1/2 h-9">
              <AnimatePresence>
                {active >= 0 && <Caption key={active} project={projects[active]} spot={captionSpots[active % captionSpots.length]} wide={active % 4 === 0 || active % 4 === 3} />}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div ref={pin} className={still ? "" : "relative h-[230vh]"}>
          <div
            className={`${still ? "relative flex-col-reverse gap-10 pb-10 pt-28" : "sticky top-0 h-svh"} flex items-center justify-center overflow-clip`}
          >
            <motion.div
              data-project
              data-header="dark"
              className="group relative overflow-hidden"
              style={still ? { width: "var(--cell-w)", height: "var(--cell-h)" } : { width, height }}
            >
              <TransitionLink href="/projects" className="absolute inset-0 -outline-offset-4" aria-label={`${first.title}, ${first.room}`}>
                <MediaSlot id={first.media} fill sizes="100vw" labelClassName="left-5 top-24 right-5" />
                {/* Keeps the heading readable, then clears as the picture shrinks. */}
                {!still && <motion.span aria-hidden className="absolute inset-0 bg-charcoal" style={{ opacity: shade }} />}
                <HoverMarker />
              </TransitionLink>
            </motion.div>
            <h2
              id="projects-title"
              className={`pointer-events-none text-center text-title ${still ? "text-charcoal" : "absolute inset-x-5 text-offwhite"}`}
            >
              {site.projects.heading.split(" ").map((word, i, all) => (
                <span key={i}>
                  <LeavingWord progress={shrink} from={0.16 + ((i * 2 + 1) % all.length) * 0.12} still={still}>
                    {word}
                  </LeavingWord>{" "}
                </span>
              ))}
            </h2>
          </div>
        </div>

        <div
          ref={list}
          className={`wall-grid relative gap-y-12 lg:gap-y-2 ${still ? "" : "mt-[calc(var(--cell-h)/2-50svh+24px)] lg:mt-[calc(var(--cell-h)/2-50svh+8px)]"}`}
        >
          <MobileCaption project={first} />
          {rest.map((project, i) => (
            <article key={project.number} className={`col-span-12 md:col-span-8 md:max-lg:even:col-start-5 ${cells[i % cells.length].box}`}>
              <TransitionLink
                href="/projects"
                data-project
                aria-label={`${project.title}, ${project.room}`}
                className={`group relative block overflow-hidden ${cells[i % cells.length].ratio}`}
              >
                <MediaSlot id={project.media} fill sizes="(min-width: 1024px) 58vw, 100vw" />
                <HoverMarker />
              </TransitionLink>
              <MobileCaption project={project} />
            </article>
          ))}
        </div>

        <div className="relative px-5 pb-10 pt-16 lg:pt-40">
          <DotLink href={site.projects.link.href}>{site.projects.link.label}</DotLink>
        </div>
      </section>
    </ExitFade>
  );
}

function LeavingWord({ children, progress, from, still }: { children: string; progress: MotionValue<number>; from: number; still: boolean }) {
  const opacity = useTransform(progress, [from, from + 0.07], [1, 0]);
  return (
    <motion.span className="inline-block" style={still ? undefined : { opacity }}>
      <RevealText as="span" text={children} />
    </motion.span>
  );
}

const roll = {
  initial: { y: "110%" },
  animate: { y: "0%" },
  exit: { y: "-110%", opacity: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

function Caption({ project, spot, wide }: { project: Project; spot: string; wide: boolean }) {
  return (
    <div className={`sub absolute inset-y-0 flex items-center justify-between overflow-hidden text-[17px] ${spot}`}>
      <motion.span {...roll}>{project.title}</motion.span>
      <motion.span
        className={wide ? "absolute left-[73%]" : ""}
        initial={{ clipPath: "inset(0 100% 0 0 round 99px)" }}
        animate={{ clipPath: "inset(0 0% 0 0 round 99px)" }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <Tag>{project.room}</Tag>
      </motion.span>
      <motion.span {...roll} className={wide ? "max-w-[18%] text-right leading-[1.05]" : ""}>{project.detail}</motion.span>
    </div>
  );
}

/** On phones and tablets each picture carries its own caption. */
function MobileCaption({ project }: { project: Project }) {
  return (
    <div className="col-span-12 flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line py-3 lg:sr-only">
      <h3 className="text-sub">{project.title}</h3>
      <Tag>{project.room}</Tag>
      <p className="w-full text-quiet">{project.detail}</p>
    </div>
  );
}

function HoverMarker() {
  return (
    <Marker className="absolute bottom-4 left-4 scale-0 transition-transform duration-500 ease-studio group-hover:scale-100 group-focus-visible:scale-100" />
  );
}
