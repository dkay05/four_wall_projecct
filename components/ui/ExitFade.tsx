"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/hooks";

/**
 * As the next section arrives, this one scrolls at half speed, shrinks
 * slightly and fades, so the next section appears to slide over it.
 */
export function ExitFade({
  children,
  className = "",
  fade = true,
}: {
  children: ReactNode;
  className?: string;
  fade?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "40vh"]);
  const opacity = useTransform(scrollYProgress, [0.05, 0.75], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.75], [1, 0.97]);

  return (
    <div ref={ref} className={`relative overflow-clip ${className}`}>
      <motion.div
        style={still ? undefined : { y, scale: fade ? scale : 1, opacity: fade ? opacity : 1, transformOrigin: "50% 100%" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
