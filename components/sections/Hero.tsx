"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MediaSlot } from "@/components/MediaSlot";
import { ExitFade } from "@/components/ui/ExitFade";
import { RevealText } from "@/components/ui/RevealText";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { getMedia, type MediaId } from "@/content/media";
import { site } from "@/content/site";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";

const { slides, words, text } = site.hero;
const SLIDE_SECONDS = 12;
const wipe = { duration: 1, ease: [0.65, 0, 0.12, 1] as const };
const label = "left-5 right-5 top-28 lg:top-32";

export function Hero() {
  const still = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const onScreen = useInView(section);
  // `turn` only counts up, so each new slide stacks above the last one.
  const [turn, setTurn] = useState(0);
  const [index, setIndex] = useState(0);
  const [headline, setHeadline] = useState({ index: 0, show: true });
  const [paused, setPaused] = useState(false);

  const go = (next: number) => {
    if (next === index) return;
    setIndex(next);
    setTurn((t) => t + 1);
    setHeadline((h) => ({ ...h, show: false }));
  };

  useEffect(() => {
    if (headline.show) return;
    const timer = setTimeout(() => setHeadline({ index, show: true }), still ? 0 : 650);
    return () => clearTimeout(timer);
  }, [headline.show, index, still]);

  return (
    <ExitFade fade={false}>
      <section
        ref={section}
        data-header="dark"
        aria-label="Introduction"
        className="relative h-svh min-h-[600px] overflow-hidden bg-charcoal text-offwhite"
      >
        <h1 className="sr-only">{slides[0].headline}</h1>

        <AnimatePresence initial={false}>
          <motion.div
            key={turn}
            className="absolute inset-0 overflow-hidden"
            style={{ zIndex: turn }}
            initial={{ clipPath: "inset(100% 0 0 0)", y: "0%" }}
            animate={{ clipPath: "inset(0% 0 0 0)", y: "0%" }}
            exit={{ y: "-14%", clipPath: "inset(0% 0 0 0)" }}
            transition={wipe}
          >
            <motion.div className="absolute inset-0" initial={{ y: "12%" }} animate={{ y: "0%" }} transition={wipe}>
              <SlideMedia id={slides[index].media} paused={paused || !onScreen} eager={turn === 0} />
            </motion.div>
            <motion.div
              className="absolute inset-0 bg-charcoal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0.8 }}
              transition={wipe}
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0" style={{ zIndex: turn + 1 }}>
          {/* Keeps text readable on any photo. */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(22_22_22/.5),rgb(22_22_22/.28)_22%,rgb(22_22_22/.28)_55%,rgb(22_22_22/.7))]" />

          <p aria-hidden className="sub wall-grid absolute inset-x-0 top-1/2 -translate-y-1/2 text-[clamp(1.125rem,1.8vw,2.25rem)]">
            <span className="col-span-3">{words[0]}</span>
            <span className="col-span-3">{words[1]}</span>
            <span className="col-span-3">{words[2]}</span>
            <span className="col-span-3 text-right">{words[3]}</span>
          </p>

          <div className="wall-grid absolute inset-x-0 bottom-6 items-end gap-y-5">
            <div className="pointer-events-auto order-3 col-span-5 flex items-center lg:order-1 lg:col-span-3">
              {slides.map((slide, i) => (
                <button
                  key={slide.media}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show slide ${i + 1} of ${slides.length}`}
                  aria-current={i === index}
                  className={`relative -mr-1 grid h-9 w-12 place-items-center overflow-hidden rounded-full border text-[13px] transition-colors duration-300 ${i === index ? "border-offwhite" : "border-offwhite/25 hover:border-offwhite/70"} ${getMedia(slide.media).tone === "maroon" ? "bg-maroon" : "bg-[#3a3a38]"}`}
                >
                  <Thumb id={slide.media} number={i + 1} />
                </button>
              ))}
              {!still && (
                <button
                  type="button"
                  onClick={() => setPaused(!paused)}
                  aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                  className="ml-3 grid size-9 place-items-center rounded-full"
                >
                  <svg viewBox="0 0 12 12" className="size-3 fill-current" aria-hidden>
                    {paused ? <path d="M2 0l10 6-10 6z" /> : <path d="M1 0h3v12H1zM8 0h3v12H8z" />}
                  </svg>
                </button>
              )}
            </div>

            <p className="order-2 col-span-12 max-w-[44ch] text-[16px] leading-[1.35] sm:col-span-9 lg:col-span-3 lg:max-w-[34ch]">
              {text}
            </p>

            <div aria-hidden className="order-1 col-span-12 min-h-[2.12em] text-[clamp(2.375rem,3.4vw,4.25rem)] lg:order-3 lg:col-span-4">
              <RevealText
                as="p"
                key={headline.index}
                text={slides[headline.index].headline}
                show={headline.show}
                className="font-heading leading-[1.06] tracking-[-0.02em]"
              />
            </div>

            <div className="pointer-events-auto order-4 col-span-7 flex justify-end lg:col-span-2">
              <TransitionLink
                href={site.cta.href}
                className="sub inline-flex min-h-12 items-center whitespace-nowrap rounded-full bg-mustard px-6 text-[17px] text-charcoal transition-colors duration-300 hover:bg-offwhite"
              >
                {site.cta.label}
              </TransitionLink>
            </div>
          </div>

          {!still && (
            <div
              key={turn}
              onAnimationEnd={() => go((index + 1) % slides.length)}
              className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-offwhite"
              style={{
                animation: `slide-progress ${SLIDE_SECONDS}s linear both`,
                animationPlayState: paused || !onScreen ? "paused" : "running",
              }}
            />
          )}
        </div>
      </section>
    </ExitFade>
  );
}

function SlideMedia({ id, paused, eager }: { id: MediaId; paused: boolean; eager: boolean }) {
  const phone = useMediaQuery("(max-width: 767px) and (orientation: portrait)");
  const slot = id === "HERO-VIDEO" && phone ? "HERO-VIDEO-MOBILE" : id;
  const poster = getMedia("HERO-POSTER");
  return (
    <MediaSlot
      id={slot}
      fill
      eager={eager}
      paused={paused}
      labelClassName={label}
      extra={
        id === "HERO-VIDEO" && !poster.src
          ? `+ ${poster.id}, ${poster.width}x${poster.height} px: ${poster.note.toLowerCase()}`
          : undefined
      }
    />
  );
}

function Thumb({ id, number }: { id: MediaId; number: number }) {
  const item = getMedia(id);
  const src = item.kind === "video" ? getMedia("HERO-POSTER").src : item.src;
  if (!src) return <span aria-hidden>{number}</span>;
  return <Image src={src} alt="" fill sizes="48px" className="object-cover" />;
}
