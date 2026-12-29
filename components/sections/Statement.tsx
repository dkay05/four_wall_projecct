"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";

export function Statement() {
  const { lead, highlight, text } = site.statement;
  return (
    <section aria-label={`${lead} ${highlight}`} className="relative z-10 border-y border-line bg-offwhite px-5 py-20 lg:py-36">
      <p className="font-heading text-[clamp(3.25rem,10.6vw,15rem)] leading-[1.05] tracking-[-0.02em]">
        {lead}{" "}
        <motion.span
          className="relative inline-block px-[0.12em]"
          initial="off"
          whileInView="on"
          viewport={{ once: true, amount: 0.7 }}
        >
          <motion.span
            aria-hidden
            className="absolute inset-0 origin-left bg-mustard"
            variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.12, 1] }}
          />
          <span className="relative">{highlight}</span>
        </motion.span>
      </p>
      <p className="sub mt-10 text-sub lg:ml-[calc((100%+8px)*5/12)]">{text}</p>
    </section>
  );
}
