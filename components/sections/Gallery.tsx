"use client";

import { Maximize2 } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { gallery } from "@/lib/content";
import { EASE_LUXE } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative overflow-hidden bg-night py-24 sm:py-32">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_0%,rgb(230_57_70/0.18),transparent_70%)]" />
      <div aria-hidden className="absolute -left-40 bottom-20 h-[30rem] w-[30rem] rounded-full bg-rose/10 blur-[130px]" />
      <GoldParticles count={30} seed={77} className="opacity-70" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          id="gallery-title"
          eyebrow="Chapter Two"
          title="Beautiful Memories"
          subtitle="Frames of a love story — tap any moment to relive it."
        />

        <div className="mt-16 columns-2 gap-3 sm:mt-20 sm:gap-5 lg:columns-3 xl:columns-4">
          {gallery.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 60, clipPath: "inset(18% 8% 18% 8% round 1.5rem)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 1.5rem)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, delay: (i % 4) * 0.08, ease: EASE_LUXE }}
              className="mb-3 break-inside-avoid sm:mb-5"
            >
              <button
                onClick={() => setIndex(i)}
                aria-label={`Open photo: ${photo.caption}`}
                className="group relative block w-full overflow-hidden rounded-3xl border border-rose/15 bg-wine shadow-[0_20px_50px_-25px_rgb(0_0_0/0.9)] transition-all duration-500 hover:border-rose/50 hover:shadow-[0_25px_60px_-15px_rgb(230_57_70/0.55)]"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              >
                <SmartImage
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 48vw"
                  className="object-cover duration-[1200ms] group-hover:scale-110"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/0 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
                <span aria-hidden className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-gold/0 transition duration-500 group-hover:ring-gold/40" />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between p-3 text-left opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-5">
                  <span className="font-serif text-base italic text-white sm:text-xl">{photo.caption}</span>
                  <span className="glass hidden h-9 w-9 shrink-0 scale-75 items-center justify-center rounded-full opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 sm:flex">
                    <Maximize2 className="h-4 w-4 text-gold-light" />
                  </span>
                </span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox photos={gallery} index={index} onClose={close} onIndexChange={setIndex} />
    </section>
  );
}
