"use client";

import { motion, type Variants } from "motion/react";
import { useMemo } from "react";
import { EASE_LUXE, cn } from "@/lib/utils";

interface SplitTextProps {
  text: string;
  className?: string;
  charClassName?: string;
  delay?: number;
  stagger?: number;
  play?: boolean;
}

const charVariants: Variants = {
  hidden: { opacity: 0, y: "0.55em", rotateX: -75, filter: "blur(10px)" },
  show: { opacity: 1, y: "0em", rotateX: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE_LUXE } },
};

function graphemes(word: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(seg.segment(word), (s) => s.segment);
  }
  return Array.from(word);
}

export function SplitText({ text, className, charClassName, delay = 0, stagger = 0.035, play }: SplitTextProps) {
  const words = useMemo(() => text.split(" ").map(graphemes), [text]);
  const controlled = play !== undefined;
  let index = 0;

  return (
    <span className={cn("inline", className)}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className="inline [perspective:600px]"
        initial="hidden"
        {...(controlled
          ? { animate: play ? "show" : "hidden" }
          : { whileInView: "show", viewport: { once: true, amount: 0.6 } })}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {words.map((chars, w) => (
          <span key={w} className="inline-block whitespace-nowrap">
            {chars.map((c) => (
              <motion.span
                key={index++}
                variants={charVariants}
                className={cn("inline-block origin-bottom will-change-transform", charClassName)}
              >
                {c}
              </motion.span>
            ))}
            {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
