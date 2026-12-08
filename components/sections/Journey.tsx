"use client";

import { Cake, Gem, HeartHandshake, House, Plane, Sparkles, Star, type LucideIcon } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { FloatingHearts } from "@/components/effects/FloatingHearts";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { timeline } from "@/lib/content";
import type { TimelineEvent, TimelineIcon } from "@/lib/types";
import { EASE_LUXE, cn } from "@/lib/utils";

const ICONS: Record<TimelineIcon, LucideIcon> = {
  rings: Gem,
  home: House,
  plane: Plane,
  hands: HeartHandshake,
  sparkles: Sparkles,
  star: Star,
  cake: Cake,
};

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const glowY = useTransform(line, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" aria-labelledby="journey-title" className="bg-wine-fade relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-love/15 blur-[120px]" />
      <FloatingHearts count={8} seed={42} className="opacity-60" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="journey-title"
          eyebrow="Chapter One"
          title="Our Beautiful Journey"
          subtitle="From the day we said yes, to every yes since."
        />

        <ol ref={listRef} className="relative mt-20 sm:mt-24">
          <div aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-blush/10 md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            aria-hidden
            style={{ scaleY: line }}
            className="absolute bottom-0 left-5 top-0 w-[3px] origin-top -translate-x-px rounded-full bg-gradient-to-b from-gold via-rose to-love shadow-[0_0_16px_rgb(255_77_109/0.8)] md:left-1/2 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden
            style={{ top: glowY }}
            className="absolute left-5 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_6px_rgb(255_77_109/0.9)] md:left-1/2"
          />

          {timeline.map((event, i) => (
            <TimelineItem key={event.id} event={event} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function TimelineItem({ event, index }: { event: TimelineEvent; index: number }) {
  const Icon = ICONS[event.icon];
  const right = index % 2 === 1;

  return (
    <li className="relative mb-16 grid grid-cols-[2.5rem_1fr] gap-5 last:mb-0 md:mb-24 md:grid-cols-[1fr_4rem_1fr] md:gap-0">
      <div className="relative col-start-1 row-start-1 flex justify-center md:col-start-2">
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
          className="relative z-10 mt-1 flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-gradient-to-br from-love to-wine shadow-[0_0_25px_rgb(230_57_70/0.7)] md:h-14 md:w-14"
        >
          <span aria-hidden className="anim-pulse-ring absolute inset-0 rounded-full border border-rose/50" />
          <Icon className="h-4 w-4 text-gold-light md:h-6 md:w-6" />
        </motion.div>
      </div>

      <motion.article
        initial={{ opacity: 0, x: right ? 70 : -70, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.1, ease: EASE_LUXE }}
        className={cn(
          "col-start-2 row-start-1",
          right ? "md:col-start-3 md:pl-10" : "md:col-start-1 md:pr-10",
        )}
      >
        <div className="glass group overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-1.5 hover:border-rose/50 hover:shadow-[0_25px_60px_-20px_rgb(230_57_70/0.55)]">
          <div className="relative aspect-[4/3] overflow-hidden">
            <SmartImage
              src={event.photo.src}
              alt={event.photo.alt}
              fill
              sizes="(min-width: 768px) 28rem, 85vw"
              className="object-cover group-hover:scale-110"
              style={{ objectPosition: event.photo.focus }}
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-gold/50 bg-night/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-light backdrop-blur-md">
              {event.date}
            </span>
          </div>
          <div className="px-6 pb-6 pt-4">
            <h3 className="font-serif text-2xl font-semibold text-white sm:text-[1.7rem]">{event.title}</h3>
            <p className="mt-1 font-serif text-lg italic text-blush/75">{event.caption}</p>
          </div>
        </div>
      </motion.article>
    </li>
  );
}
