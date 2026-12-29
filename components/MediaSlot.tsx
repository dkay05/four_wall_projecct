"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { getMedia, type MediaId } from "@/content/media";
import { useReducedMotion } from "@/lib/hooks";

const tones = {
  light: "bg-shade text-charcoal border-line",
  dark: "bg-[#242423] text-offwhite border-line-dark",
  maroon: "bg-maroon text-offwhite border-[#6a4a4f]",
};

type Props = {
  id: MediaId;
  /** Overrides the src in content/media.ts. */
  src?: string;
  /** Fill the parent box instead of keeping the slot's own ratio. */
  fill?: boolean;
  className?: string;
  /** Position of the placeholder label, to keep it clear of overlaid text. */
  labelClassName?: string;
  sizes?: string;
  /** Load immediately: for media at the top of a page. */
  eager?: boolean;
  /** Pause a video that is off screen. */
  paused?: boolean;
  /** Extra placeholder line. */
  extra?: string;
  /** Hide from assistive tech when the same picture is described elsewhere. */
  decorative?: boolean;
};

export function MediaSlot({
  id,
  src,
  fill = false,
  className = "",
  labelClassName = "left-3 top-3 right-3",
  sizes = "100vw",
  eager = false,
  paused = false,
  extra,
  decorative = false,
}: Props) {
  const item = getMedia(id);
  const video = item.kind === "video" ? src || item.src : "";
  // Until a video is supplied, its slot shows the poster picture.
  const file = item.kind === "video" ? getMedia("HERO-POSTER").src : src || item.src;
  const box = `${fill ? "absolute inset-0" : "relative w-full"} overflow-hidden ${className}`;
  const style = fill ? undefined : { aspectRatio: `${item.width} / ${item.height}` };

  if (video) {
    return (
      <div className={box} style={style}>
        <SlotVideo src={video} label={item.alt} paused={paused} />
      </div>
    );
  }

  if (file) {
    return (
      <div className={box} style={style}>
        <Image
          src={file}
          alt={decorative ? "" : item.alt}
          fill
          sizes={sizes}
          preload={eager}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${box} @container border ${tones[item.tone ?? "light"]}`}
      style={style}
      data-slot-id={id}
      aria-hidden={decorative || undefined}
    >
      {/* Grid motif, so an empty slot still looks like a cell of the wall. */}
      <span aria-hidden className="absolute inset-y-0 left-1/3 border-l border-inherit" />
      <span aria-hidden className="absolute inset-y-0 left-2/3 border-l border-inherit" />
      <span aria-hidden className="absolute inset-x-0 top-1/2 border-t border-inherit" />
      <div className={`absolute text-[13px] leading-[1.3] @md:text-[15px] ${labelClassName}`}>
        <p className="sub">{id}</p>
        <p>
          {item.width}x{item.height} px
        </p>
        <p className="mt-1 max-w-[34ch] opacity-80">{item.note}</p>
        {item.spec && <p className="hidden max-w-[34ch] opacity-80 @xs:block">{item.spec}</p>}
        {extra && <p className="max-w-[34ch] opacity-80">{extra}</p>}
      </div>
    </div>
  );
}

function SlotVideo({ src, label, paused }: { src: string; label: string; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useReducedMotion();
  const stop = paused || still;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (stop) video.pause();
    // Autoplay can be refused (e.g. low power mode); the poster then stays up.
    else video.play().catch(() => {});
  }, [stop, src]);

  return (
    <video
      ref={ref}
      src={src}
      poster={getMedia("HERO-POSTER").src || undefined}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
      className="absolute inset-0 size-full object-cover"
    />
  );
}
