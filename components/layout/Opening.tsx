"use client";

import { Heart, Music, VolumeX } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { useAudio } from "@/components/providers/AudioProvider";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { couple } from "@/lib/content";
import { EASE_LUXE, formatDotDate } from "@/lib/utils";

type Phase = "closed" | "opening" | "gone";

export function Opening() {
  const { enter } = useExperience();
  const { setScene, resume, mute, unmute } = useAudio();
  const [phase, setPhase] = useState<Phase>("closed");
  const primaryRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = phase === "gone" ? "" : "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "closed") return;
    setScene("welcome");
    const onGesture = (e: Event) => {
      if (e.target instanceof Element && e.target.closest("[data-audio-choice]")) return;
      resume();
    };
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    events.forEach((name) => window.addEventListener(name, onGesture, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, onGesture));
  }, [phase, setScene, resume]);

  useEffect(() => {
    const t = window.setTimeout(() => primaryRef.current?.focus({ preventScroll: true }), 2200);
    return () => window.clearTimeout(t);
  }, []);

  const open = (withMusic: boolean) => {
    if (phase !== "closed") return;
    if (!withMusic) mute();
    setScene("theme");
    if (withMusic) unmute();
    setPhase("opening");
    enter();
  };

  if (phase === "gone") return null;
  const opening = phase === "opening";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="opening-title"
      className="fixed inset-0 z-[100] overflow-hidden"
      style={{ pointerEvents: opening ? "none" : "auto" }}
    >
      {(["left", "right"] as const).map((side) => (
        <motion.div
          key={side}
          className="absolute inset-y-0 w-1/2"
          style={{
            [side]: 0,
            background:
              side === "left"
                ? "repeating-linear-gradient(90deg, #240810 0 28px, #3a0d18 28px 46px, #1a0609 46px 60px)"
                : "repeating-linear-gradient(270deg, #240810 0 28px, #3a0d18 28px 46px, #1a0609 46px 60px)",
            boxShadow: side === "left" ? "inset -40px 0 80px #0b0508" : "inset 40px 0 80px #0b0508",
          }}
          initial={false}
          animate={{ x: opening ? (side === "left" ? "-102%" : "102%") : "0%" }}
          transition={{ duration: 1.6, ease: [0.76, 0, 0.24, 1], delay: 0.35 }}
          onAnimationComplete={() => side === "left" && opening && setPhase("gone")}
        >
          <div
            className="absolute inset-y-0 w-6"
            style={{
              [side === "left" ? "right" : "left"]: 0,
              background: "linear-gradient(90deg, #8a6d1a, #f3d77a, #8a6d1a)",
              opacity: 0.55,
            }}
          />
        </motion.div>
      ))}

      <motion.div
        className="absolute inset-0 flex items-center justify-center px-6"
        animate={opening ? { opacity: 0, scale: 0.92, filter: "blur(12px)" } : { opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.6, ease: EASE_LUXE }}
      >
        <div
          aria-hidden
          className="absolute h-[70vmin] w-[70vmin] rounded-full bg-love/30 blur-[100px]"
        />
        <GoldParticles count={30} seed={99} />
        <div className="relative flex max-w-md flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: EASE_LUXE }}
            className="relative mb-8"
          >
            <span className="anim-pulse-ring absolute inset-0 rounded-full border border-rose/60" />
            <span className="anim-pulse-ring absolute inset-0 rounded-full border border-gold/40 [animation-delay:1.1s]" />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-love to-wine shadow-[0_0_60px_rgb(255_77_109/0.6)]">
              <Heart className="h-11 w-11 fill-white text-white anim-heartbeat" />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: EASE_LUXE }}
            className="text-xs uppercase tracking-[0.45em] text-gold-light/90"
          >
            {formatDotDate(couple.weddingDate)} — {formatDotDate(couple.anniversaryDate)}
          </motion.p>

          <motion.h1
            id="opening-title"
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.8, duration: 1.2, ease: EASE_LUXE }}
            className="mt-5 font-script text-6xl leading-tight text-white text-glow sm:text-7xl"
          >
            {couple.partnerOne} <span className="text-gold"> &amp; </span> {couple.partnerTwo}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 1 }}
            className="mt-4 font-serif text-xl italic text-blush/80"
          >
            You are invited to a little celebration of six years of love.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.9, ease: EASE_LUXE }}
            className="mt-10 flex flex-col items-center gap-4"
          >
            <button
              ref={primaryRef}
              data-audio-choice
              onClick={() => open(true)}
              className="group relative inline-flex min-h-14 items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-love via-rose to-love px-9 text-sm font-medium uppercase tracking-[0.25em] text-white shadow-[0_0_40px_-5px_rgb(255_77_109/0.8)] transition-transform hover:scale-105 active:scale-95"
            >
              <Music className="h-4 w-4" />
              Open with music
            </button>
            <button
              data-audio-choice
              onClick={() => open(false)}
              className="inline-flex min-h-11 items-center gap-2 px-4 text-xs uppercase tracking-[0.25em] text-blush/60 transition-colors hover:text-blush"
            >
              <VolumeX className="h-3.5 w-3.5" />
              Enter quietly
            </button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
