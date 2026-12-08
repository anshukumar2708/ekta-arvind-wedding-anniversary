"use client";

import { motion } from "motion/react";
import { FloatingHearts } from "@/components/effects/FloatingHearts";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { couple, together } from "@/lib/content";
import { round } from "@/lib/utils";
import { YearFrames } from "./YearFrames";

const RING_DOTS = Array.from({ length: 6 }, (_, i) => {
  const a = (i / 6) * Math.PI * 2;
  return [round(100 + Math.cos(a) * 90, 3), round(100 + Math.sin(a) * 90, 3)] as const;
});

export function Together() {
  return (
    <section id="together" aria-labelledby="together-title" className="bg-wine-fade relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute left-1/2 top-1/3 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-love/20 blur-[140px]" />
      <FloatingHearts count={16} seed={64} />
      <GoldParticles count={25} seed={8} />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="together-title" eyebrow="Chapter Three" title="Six Years of Togetherness" />

        <div className="mt-14 flex flex-col items-center">
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
              <defs>
                <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f3d77a" />
                  <stop offset="0.5" stopColor="#ff4d6d" />
                  <stop offset="1" stopColor="#e63946" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="90" fill="none" stroke="rgb(255 214 223 / 0.08)" strokeWidth="2" />
              <motion.circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="url(#ring-grad)"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
                style={{ filter: "drop-shadow(0 0 8px rgb(255 77 109 / 0.8))" }}
              />
              {RING_DOTS.map(([cx, cy], i) => {
                return (
                  <motion.circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="5"
                    fill="#f3d77a"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.35, type: "spring", stiffness: 300 }}
                    style={{ filter: "drop-shadow(0 0 6px #f3d77a)" }}
                  />
                );
              })}
            </svg>
            <div aria-hidden className="absolute inset-10 rounded-full bg-gradient-to-br from-love/30 to-wine/40 blur-xl" />
            <div className="relative text-center">
              <AnimatedNumber
                value={couple.yearsTogether}
                duration={2.4}
                className="block font-script text-[7.5rem] leading-none text-gold-light text-glow-gold sm:text-[9.5rem]"
              />
              <span className="mt-1 block text-xs uppercase tracking-[0.4em] text-blush sm:text-sm">Years Together</span>
            </div>
          </div>

          <Reveal delay={0.2} className="mt-10 max-w-2xl text-center">
            <p className="font-serif text-2xl italic leading-relaxed text-blush/90 sm:text-3xl">“{together.message}”</p>
          </Reveal>
        </div>

        <YearFrames />
      </div>
    </section>
  );
}
