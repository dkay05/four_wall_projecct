"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  text: string;
  as?: "h1" | "h2" | "p" | "span";
  className?: string;
  style?: CSSProperties;
  /** Controlled mode. Omit to reveal when scrolled into view. */
  show?: boolean;
  delay?: number;
};

/** Words rise out of a mask, one text line after another. */
export function RevealText({ text, as = "h2", className, style, show, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const visible = show ?? seen;
  const words = text.split(" ");
  const [lines, setLines] = useState<number[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      let line = -1;
      let top = -Infinity;
      setLines(
        Array.from(el.querySelectorAll<HTMLElement>("[data-word]")).map((word) => {
          if (word.offsetTop > top + 4) {
            line += 1;
            top = word.offsetTop;
          }
          return line;
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  const Tag = as as "h2";
  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} className={className} style={style}>
      {words.map((word, i) => (
        <span key={i}>
          <span
            data-word
            className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-top"
            style={{ textIndent: 0 }}
          >
            <motion.span
              className="reveal-word inline-block"
              initial={{ y: "118%" }}
              animate={{ y: visible ? "0%" : "118%" }}
              transition={{
                duration: 0.9,
                delay: visible ? delay + (lines[i] ?? 0) * 0.1 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
