"use client";

import { ArrowUp, CalendarHeart, Heart } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Fireworks } from "@/components/effects/Fireworks";
import { FloatingHearts } from "@/components/effects/FloatingHearts";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { useCelebration } from "@/components/providers/CelebrationProvider";
import { GlowButton } from "@/components/ui/GlowButton";
import { HeartEmoji } from "@/components/ui/HeartEmoji";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { SplitText } from "@/components/ui/SplitText";
import { couple, coupleNames, finale, photos } from "@/lib/content";
import { EASE_LUXE, formatLongDate } from "@/lib/utils";

export function Finale() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const photoScale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const { rain } = useCelebration();
  const firedRef = useRef(false);

  return (
    <section
      id="forever"
      ref={ref}
      aria-labelledby="forever-title"
      className="relative overflow-hidden pb-10 pt-28 sm:pt-36"
      style={{
        background:
          "radial-gradient(70% 50% at 50% 35%, rgb(230 57 70 / 0.3), transparent 70%), linear-gradient(180deg, #0b0508 0%, #240810 45%, #0b0508 100%)",
      }}
    >
      <Fireworks />
      <GoldParticles count={50} seed={123} />
      <FloatingHearts count={18} seed={777} />

      <svg width="0" height="0" className="absolute" aria-hidden>
        <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.5,0.96 C0.22,0.76 0,0.58 0,0.32 C0,0.14 0.13,0.02 0.29,0.02 C0.38,0.02 0.46,0.07 0.5,0.15 C0.54,0.07 0.62,0.02 0.71,0.02 C0.87,0.02 1,0.14 1,0.32 C1,0.58 0.78,0.76 0.5,0.96 Z" />
        </clipPath>
      </svg>

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal y={20} blur={false}>
          <p className="text-xs uppercase tracking-[0.45em] text-gold-light sm:text-sm">The Final Chapter</p>
        </Reveal>

        <motion.h2
          id="forever-title"
          className="mt-6 font-script text-7xl leading-tight text-white text-glow sm:text-8xl lg:text-9xl"
          onViewportEnter={() => {
            if (firedRef.current) return;
            firedRef.current = true;
            window.setTimeout(() => rain(120), 900);
          }}
          viewport={{ once: true, amount: 0.8 }}
        >
          <SplitText text="Forever Together" stagger={0.05} />{" "}
          <motion.span
            className="inline-block text-6xl sm:text-7xl"
            initial={{ scale: 0, rotate: -30 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1, type: "spring", stiffness: 200, damping: 10 }}
          >
            <HeartEmoji />
          </motion.span>
        </motion.h2>

        <motion.div style={{ scale: photoScale }} className="relative mx-auto mt-14 w-[min(82vw,26rem)]">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: EASE_LUXE }}
            className="anim-heartbeat relative aspect-square [animation-duration:2.4s]"
          >
            <div aria-hidden className="absolute inset-[-6%] rounded-full bg-love/40 blur-3xl" />
            <div
              aria-hidden
              className="absolute inset-[-3.5%]"
              style={{ clipPath: "url(#heart-clip)", background: "linear-gradient(135deg, #fff1c1, #d4af37 40%, #8a6d1a 70%, #f3d77a)" }}
            />
            <div className="absolute inset-0 overflow-hidden bg-wine" style={{ clipPath: "url(#heart-clip)" }}>
              <SmartImage src={photos.finale.src} alt={photos.finale.alt} fill sizes="(min-width: 640px) 26rem, 82vw" className="object-cover" style={{ objectPosition: photos.finale.focus }} />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-love/30 to-transparent" />
            </div>
          </motion.div>
        </motion.div>

        <Reveal delay={0.2} className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          <DateBlock label="Married" date={formatLongDate(couple.weddingDate)} />
          <Heart className="h-6 w-6 shrink-0 fill-rose text-rose anim-heartbeat" aria-hidden />
          <DateBlock label="Celebrating" date={formatLongDate(couple.anniversaryDate)} />
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mx-auto mt-12 max-w-2xl font-serif text-2xl italic leading-relaxed text-blush/90 sm:text-3xl">{finale.closing}</p>
          <p className="mt-8 font-script text-5xl text-gold text-glow-gold sm:text-6xl">{finale.signature}</p>
          <p className="mt-2 font-serif text-xl tracking-[0.2em] text-white/80">{coupleNames}</p>
        </Reveal>

        <Reveal delay={0.4} className="mt-12">
          <GlowButton variant="ghost" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <ArrowUp className="h-4 w-4" /> Relive our story
          </GlowButton>
        </Reveal>
      </div>

      <footer className="relative z-10 mt-24 border-t border-rose/10 px-5 pt-8 text-center">
        <p className="flex items-center justify-center gap-2 text-sm text-blush/50">
          Made with <Heart className="h-3.5 w-3.5 fill-rose text-rose" aria-label="love" /> for {coupleNames}
        </p>
        <p className="mt-1 text-xs tracking-[0.3em] text-blush/30">08 · 12 · 2020 — FOREVER</p>
      </footer>
    </section>
  );
}

function DateBlock({ label, date }: { label: string; date: string }) {
  return (
    <div className="glass flex items-center gap-3 rounded-2xl px-6 py-4">
      <CalendarHeart className="h-5 w-5 text-gold" aria-hidden />
      <div className="text-left">
        <p className="text-[0.65rem] uppercase tracking-[0.3em] text-blush/60">{label}</p>
        <p className="font-serif text-xl font-semibold text-white">{date}</p>
      </div>
    </div>
  );
}
