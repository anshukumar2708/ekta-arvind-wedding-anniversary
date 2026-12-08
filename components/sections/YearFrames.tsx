"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { yearMoments } from "@/lib/content";
import type { GalleryPhoto } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

const TILTS = [-5, 4, -3, 3, -4, 5];

const PIN_Y = Array.from({ length: 6 }, (_, i) => {
  const t = (i + 0.5) / 6;
  return Math.round(8 + 124 * t * (1 - t));
});

export function YearFrames() {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const lightboxPhotos = useMemo<GalleryPhoto[]>(
    () => yearMoments.map((m) => ({ ...m.photo, caption: `Year ${m.year} · ${m.caption}` })),
    [],
  );

  return (
    <div className="mt-20 sm:mt-24">
      <Reveal className="text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-gold-light/80 sm:text-sm">One frame for every year</p>
        <h3 className="mt-3 font-script text-5xl text-white text-glow sm:text-6xl">Six Years, Six Frames</h3>
      </Reveal>

      <div className="relative mt-12 lg:mt-14">
        <svg
          aria-hidden
          viewBox="0 0 1000 60"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-[60px] w-full lg:block"
        >
          <motion.path
            d="M0 8 Q500 70 1000 8"
            fill="none"
            stroke="url(#string-grad)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <defs>
            <linearGradient id="string-grad" x1="0" x2="1">
              <stop offset="0" stopColor="#8a6d1a" />
              <stop offset="0.5" stopColor="#f3d77a" />
              <stop offset="1" stopColor="#8a6d1a" />
            </linearGradient>
          </defs>
        </svg>

        <ol className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6 lg:gap-x-4">
          {yearMoments.map((m, i) => (
            <li
              key={m.year}
              className="lg:[margin-top:var(--pin-y)]"
              style={{ ["--pin-y" as string]: `${PIN_Y[i]}px` }}
            >
              <motion.button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Open year ${m.year}: ${m.caption}`}
                initial={{ opacity: 0, y: -70, rotate: TILTS[i] * 3 }}
                whileInView={{ opacity: 1, y: 0, rotate: TILTS[i] }}
                whileHover={{ rotate: 0, scale: 1.06, y: -6 }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 120, damping: 14, delay: i * 0.12 }}
                style={{ originY: 0 }}
                className="group relative block w-full rounded-sm bg-[#fbf3ea] p-2 pb-3 text-left shadow-[0_18px_40px_-12px_rgb(0_0_0/0.8),0_0_0_1px_rgb(212_175_55/0.25)] transition-shadow duration-500 hover:z-10 hover:shadow-[0_25px_60px_-10px_rgb(230_57_70/0.6),0_0_0_1px_rgb(212_175_55/0.6)] sm:p-2.5 sm:pb-4"
              >
                <span
                  aria-hidden
                  className="absolute left-1/2 top-0 z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff1c1,#d4af37_45%,#8a6d1a)] shadow-[0_2px_6px_rgb(0_0_0/0.6)]"
                />
                <span className="relative block aspect-square overflow-hidden bg-wine">
                  <SmartImage
                    src={m.photo.src}
                    alt={m.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 12rem, (min-width: 640px) 30vw, 46vw"
                    className="object-cover duration-[1200ms] group-hover:scale-110"
                    style={{ objectPosition: m.photo.focus }}
                  />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-love/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </span>
                <span className="mt-2 flex items-center justify-between gap-1 px-0.5 sm:mt-3">
                  <span className="font-script text-xl leading-none text-wine sm:text-2xl">{m.caption}</span>
                  <Heart
                    aria-hidden
                    className={cn("h-3.5 w-3.5 shrink-0 text-love transition-all duration-500 group-hover:scale-125 group-hover:fill-love")}
                  />
                </span>
                <span className="mt-1 block px-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-wine/60">
                  Year {m.year}
                </span>
              </motion.button>
            </li>
          ))}
        </ol>
      </div>

      <Lightbox photos={lightboxPhotos} index={index} onClose={close} onIndexChange={setIndex} />
    </div>
  );
}
