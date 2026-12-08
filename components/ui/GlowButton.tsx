"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

interface GlowButtonProps extends HTMLMotionProps<"button"> {
  variant?: "rose" | "ghost";
}

export function GlowButton({ className, variant = "rose", children, ...rest }: GlowButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3 text-sm font-medium uppercase tracking-[0.2em] transition-shadow duration-500 sm:text-base",
        variant === "rose"
          ? "bg-gradient-to-r from-love via-rose to-love bg-[length:200%_auto] text-white shadow-[0_0_30px_-4px_rgb(255_77_109/0.7)] hover:bg-right hover:shadow-[0_0_55px_0_rgb(255_77_109/0.85)]"
          : "border border-gold/50 text-gold-light hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_35px_-5px_rgb(212_175_55/0.6)]",
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
      />
      <span className="relative inline-flex items-center gap-2">{children as React.ReactNode}</span>
    </motion.button>
  );
}
