"use client";

import { Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useAudio } from "@/components/providers/AudioProvider";
import { cn } from "@/lib/utils";

const BARS = [0.9, 0.6, 1.1, 0.75];

export function MusicToggle() {
  const { muted, playing, toggleMute } = useAudio();
  const on = playing && !muted;
  const label = on ? "Mute" : "Unmute";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 left-5 z-[110] sm:bottom-8 sm:left-8"
    >
      <button
        data-audio-choice
        onClick={toggleMute}
        aria-pressed={!on}
        aria-label={on ? "Mute music and sounds" : "Unmute music and sounds"}
        title={on ? "Mute" : "Unmute"}
        className={cn(
          "group relative flex h-14 items-center gap-3 rounded-full border pl-4 pr-5 transition-all duration-500",
          on
            ? "border-rose/60 bg-gradient-to-br from-love to-wine shadow-[0_0_35px_rgb(255_77_109/0.65)]"
            : "glass border-gold/40",
        )}
      >
        {on && <span aria-hidden className="anim-pulse-ring absolute inset-0 rounded-full border border-rose/70" />}
        <span className="relative flex h-6 w-6 items-center justify-center">
          {on ? <Volume2 className="h-5 w-5 text-white" /> : <VolumeX className="h-5 w-5 text-gold-light" />}
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className={cn("relative text-xs font-medium uppercase tracking-[0.25em]", on ? "text-white" : "text-gold-light")}
          >
            {label}
          </motion.span>
        </AnimatePresence>
        {on && (
          <span aria-hidden className="relative flex h-4 items-end gap-[3px]">
            {BARS.map((d, i) => (
              <span
                key={i}
                className="anim-eq block h-full w-[3px] rounded-full bg-white/90"
                style={{ ["--dur" as string]: `${d}s`, ["--delay" as string]: `${i * -0.2}s` }}
              />
            ))}
          </span>
        )}
      </button>
    </motion.div>
  );
}
