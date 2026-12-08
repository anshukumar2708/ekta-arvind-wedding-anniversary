"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { EASE_LUXE } from "@/lib/utils";

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  y?: number;
  blur?: boolean;
}

export function Reveal({ delay = 0, y = 40, blur = true, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: blur ? "blur(8px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, delay, ease: EASE_LUXE }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
