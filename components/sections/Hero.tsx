"use client";

import { CalendarHeart, ChevronDown, Heart } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useTransform, type Variants } from "motion/react";
import { useRef, useState } from "react";
import { FloatingHearts } from "@/components/effects/FloatingHearts";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { RosePetals } from "@/components/effects/RosePetals";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { HeartEmoji } from "@/components/ui/HeartEmoji";
import { SmartImage } from "@/components/ui/SmartImage";
import { SplitText } from "@/components/ui/SplitText";
import { couple, hero, photos } from "@/lib/content";
import { EASE_LUXE, formatLongDate } from "@/lib/utils";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, delay, ease: EASE_LUXE },
  }),
};

export function Hero() {
  const { entered } = useExperience();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yPhoto = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));
  const state = entered ? "show" : "hidden";

  return (
    <section
      id="hero"
      ref={ref}
      aria-labelledby="hero-title"
      className="bg-romance grain relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <motion.div aria-hidden style={{ scale: glowScale }} className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-love/25 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-[30rem] w-[30rem] rounded-full bg-rose/20 blur-[120px]" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/10 blur-[100px]" />
      </motion.div>
      <GoldParticles count={45} seed={11} />
      <RosePetals count={18} seed={5} />
      <FloatingHearts count={12} seed={21} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-5 pb-28 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
        <motion.div style={{ y: yText, opacity: fade }} className="text-center lg:text-left">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={state}
            custom={0.3}
            className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.4em] text-gold-light sm:text-sm"
          >
            <Heart className="h-3.5 w-3.5 fill-rose text-rose" />
            {couple.partnerOne} &amp; {couple.partnerTwo}
            <Heart className="h-3.5 w-3.5 fill-rose text-rose" />
          </motion.p>

          <h1 id="hero-title" className="mt-6">
            <span className="block px-3 font-script text-[3.6rem] leading-[1.15] text-gold-light text-glow-gold sm:text-8xl lg:-ml-3 lg:text-[7.5rem]">
              <SplitText text="Happy 6th" play={entered} delay={0.5} stagger={0.06} />
            </span>
            <span className="mt-2 block font-serif text-[2.1rem] font-semibold leading-tight tracking-tight text-white text-glow sm:text-6xl lg:text-[4.2rem]">
              <SplitText text="Wedding Anniversary" play={entered} delay={1} stagger={0.035} />{" "}
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, scale: 0 }}
                animate={entered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ delay: 1.9, type: "spring", stiffness: 260, damping: 12 }}
              >
                <HeartEmoji />
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={state}
            custom={1.7}
            className="mx-auto mt-6 max-w-xl font-serif text-xl italic leading-relaxed text-blush/85 sm:text-2xl lg:mx-0"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={state}
            custom={2}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <DatePill label="Wedding Day" date={formatLongDate(couple.weddingDate)} />
            <span aria-hidden className="hidden h-px w-8 bg-gradient-to-r from-rose to-gold sm:block" />
          </motion.div>
        </motion.div>

        <motion.div style={{ y: yPhoto }} className="relative order-first -mx-[10px] max-w-none sm:mx-auto sm:w-full sm:max-w-xs lg:order-none lg:max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={entered ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.85, rotate: -4 }}
            transition={{ duration: 1.6, delay: 0.6, ease: EASE_LUXE }}
            className="relative"
          >
            <div aria-hidden className="absolute -inset-8 rounded-full bg-love/40 blur-3xl" />
            <div aria-hidden className="absolute -inset-3 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-[2.5rem] border border-gold/50" />
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] p-[3px] shadow-[0_30px_80px_-20px_rgb(230_57_70/0.6)]">
              <div
                aria-hidden
                className="anim-spin-slow absolute left-1/2 top-1/2 aspect-square w-[200%] -translate-x-1/2 -translate-y-1/2"
                style={{
                  background: "conic-gradient(from 0deg, #d4af37, #ff4d6d, #240810, #e63946, #f3d77a, #ff4d6d, #d4af37)",
                  ["--dur" as string]: "10s",
                }}
              />
              <motion.div
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={entered ? { clipPath: "inset(0% 0 0 0)" } : { clipPath: "inset(100% 0 0 0)" }}
                transition={{ duration: 1.8, delay: 0.9, ease: EASE_LUXE }}
                className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.3rem] bg-wine"
              >
                <SmartImage
                  src={photos.hero.src}
                  alt={photos.hero.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 28rem, (min-width: 640px) 20rem, 100vw"
                  className="object-cover transition-transform duration-[2s] hover:scale-105"
                  style={{ objectPosition: photos.hero.focus }}
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent" />
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={entered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ delay: 2.2, type: "spring", stiffness: 200, damping: 14 }}
              className="glass-strong absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full px-5 py-3"
            >
              <span className="font-script text-4xl leading-none text-gold">6</span>
              <span className="text-[0.7rem] uppercase leading-tight tracking-[0.25em] text-blush">
                Years of
                <br />
                Togetherness
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-0 transition-opacity duration-500 ${scrolled ? "opacity-0" : "opacity-100"}`}
      >
        <motion.a
          href="#journey"
          aria-label="Scroll to our journey"
          initial={{ opacity: 0 }}
          animate={entered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 2.6, duration: 1 }}
          tabIndex={scrolled ? -1 : undefined}
          className="pointer-events-auto absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-blush/70 transition-colors hover:text-white"
        >
          <span className="text-[0.65rem] uppercase tracking-[0.35em]">Our story</span>
          <span className="flex h-10 w-6 justify-center rounded-full border border-blush/40 pt-2">
            <span className="anim-scroll-dot block h-2 w-1 rounded-full bg-rose" />
          </span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}

function DatePill({ label, date, highlight = false }: { label: string; date: string; highlight?: boolean }) {
  return (
    <div
      className={
        highlight
          ? "glass-strong flex items-center gap-3 rounded-2xl px-5 py-3 shadow-[0_0_30px_-8px_rgb(212_175_55/0.6)]"
          : "glass flex items-center gap-3 rounded-2xl px-5 py-3"
      }
    >
      <CalendarHeart className={highlight ? "h-5 w-5 text-gold" : "h-5 w-5 text-rose"} />
      <div className="text-left">
        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-blush/60">{label}</p>
        <p className="font-serif text-lg font-semibold text-white">{date}</p>
      </div>
    </div>
  );
}
