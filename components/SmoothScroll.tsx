"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/lib/hooks";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const still = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      {!still && <ReactLenis root options={{ lerp: 0.11 }} />}
      {children}
    </MotionConfig>
  );
}
