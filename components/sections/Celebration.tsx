"use client";

import { Heart, PartyPopper } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { FloatingHearts } from "@/components/effects/FloatingHearts";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { Rose } from "@/components/effects/Rose";
import { useAudio } from "@/components/providers/AudioProvider";
import { useCelebration } from "@/components/providers/CelebrationProvider";
import { GlowButton } from "@/components/ui/GlowButton";
import { HeartEmoji } from "@/components/ui/HeartEmoji";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { celebration } from "@/lib/content";
import { EASE_LUXE } from "@/lib/utils";
import { CelebrationPhotos } from "./CelebrationPhotos";

const ROSES = [
  { side: "left", x: "2%", h: "h-36 sm:h-80", rot: -14, delay: 0, dur: 6 },
  { side: "left", x: "12%", h: "h-28 sm:h-60", rot: 8, delay: 0.15, dur: 7 },
  { side: "right", x: "2%", h: "h-36 sm:h-80", rot: 14, delay: 0.1, dur: 6.5 },
  { side: "right", x: "12%", h: "h-28 sm:h-60", rot: -8, delay: 0.25, dur: 7.5 },
] as const;

export function Celebration() {
  const { burst, rain } = useCelebration();
  const { playCelebration } = useAudio();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const rosesIn = useInView(sectionRef, { once: true, amount: 0.25 });
  const [count, setCount] = useState(0);

  const celebrate = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
    burst({ x, y, count: 140 });
    window.setTimeout(() => burst({ x: window.innerWidth * 0.2, y: window.innerHeight * 0.75, count: 60 }), 250);
    window.setTimeout(() => burst({ x: window.innerWidth * 0.8, y: window.innerHeight * 0.75, count: 60 }), 450);
    rain(150);
    playCelebration();
    setCount((c) => c + 1);
  };

  return (
    <section
      ref={sectionRef}
      id="celebrate"
      aria-labelledby="celebrate-title"
      className="grain relative overflow-hidden py-28 sm:py-36"
      style={{
        background:
          "radial-gradient(60% 60% at 50% 50%, rgb(230 57 70 / 0.35), transparent 70%), radial-gradient(40% 40% at 50% 100%, rgb(212 175 55 / 0.15), transparent 70%), linear-gradient(180deg, #0b0508, #3a0d18 50%, #0b0508)",
      }}
    >
      <GoldParticles count={60} seed={51} />
      <FloatingHearts count={14} seed={13} />

      {ROSES.map((r, i) => (
        <motion.div
          key={i}
          aria-hidden
          className="absolute bottom-0 opacity-70 sm:opacity-100"
          style={{ [r.side]: r.x }}
          initial={{ y: "100%", opacity: 0 }}
          animate={rosesIn ? { y: "8%", opacity: 1 } : { y: "100%", opacity: 0 }}
          transition={{ duration: 1.6, delay: r.delay, ease: EASE_LUXE }}
        >
          <div style={{ transform: `rotate(${r.rot}deg)` }}>
            <Rose id={`rose-${i}`} className={`anim-sway w-auto ${r.h}`} style={{ ["--dur" as string]: `${r.dur}s` }} />
          </div>
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal y={20} blur={false}>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-gold-light sm:text-sm">
            <PartyPopper className="h-4 w-4" /> Chapter Four
          </p>
        </Reveal>
        <h2 id="celebrate-title" className="mt-6 font-script text-6xl leading-tight text-white text-glow sm:text-8xl">
          <SplitText text={celebration.heading} stagger={0.03} />
        </h2>

        <CelebrationPhotos celebrations={count} />

        <Reveal delay={0.3}>
          <div className="glass-strong mx-auto mt-10 max-w-xl rounded-[2rem] px-6 py-8 sm:px-10">
            <Heart className="mx-auto h-7 w-7 fill-rose text-rose anim-heartbeat" aria-hidden />
            <p className="mt-4 font-serif text-xl italic leading-relaxed text-blush sm:text-2xl">{celebration.wish}</p>
          </div>
        </Reveal>

        <Reveal delay={0.5} className="mt-12 flex flex-col items-center">
          <div className="relative">
            <span aria-hidden className="anim-pulse-ring absolute inset-0 rounded-full border-2 border-rose/60" />
            <span aria-hidden className="anim-pulse-ring absolute inset-0 rounded-full border border-gold/50 [animation-delay:1.1s]" />
            <GlowButton ref={buttonRef} onClick={celebrate} className="min-h-16 px-10 text-base sm:px-12">
              {celebration.button} <HeartEmoji />
            </GlowButton>
          </div>
          <div className="mt-6 h-7" aria-live="polite">
            <AnimatePresence mode="wait">
              {count > 0 && (
                <motion.p
                  key={count}
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="font-serif text-lg italic text-gold-light"
                >
                  {count === 1 ? "Love is in the air! 💖" : `Celebrated ${count} times — and counting 💕`}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
