"use client";

import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { useExperience } from "@/components/providers/ExperienceProvider";

const R = 25;

export function ScrollToTop() {
  const { entered } = useExperience();
  const reduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 600));

  const toTop = () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

  return (
    <AnimatePresence>
      {entered && visible && (
        <motion.button
          key="to-top"
          onClick={toTop}
          aria-label="Scroll to top"
          title="Back to top"
          initial={{ opacity: 0, y: 24, scale: 0.7 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.7 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="glass group fixed bottom-5 right-5 z-[80] flex h-14 w-14 items-center justify-center rounded-full border-gold/40 transition-shadow duration-500 hover:shadow-[0_0_35px_rgb(255_77_109/0.6)] sm:bottom-8 sm:right-8"
        >
          <span
            aria-hidden
            className="absolute inset-1 rounded-full bg-gradient-to-br from-love to-wine opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <svg aria-hidden viewBox="0 0 56 56" className="absolute inset-0 h-full w-full -rotate-90">
            <defs>
              <linearGradient id="to-top-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff4d6d" />
                <stop offset="1" stopColor="#f3d77a" />
              </linearGradient>
            </defs>
            <circle cx="28" cy="28" r={R} fill="none" stroke="rgb(255 214 223 / 0.12)" strokeWidth="2" />
            <motion.circle
              cx="28"
              cy="28"
              r={R}
              fill="none"
              stroke="url(#to-top-ring)"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: progress }}
            />
          </svg>
          <ArrowUp className="relative h-5 w-5 text-gold-light transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-white" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
