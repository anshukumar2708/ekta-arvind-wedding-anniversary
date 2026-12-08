"use client";

import { ChevronDown, Maximize2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import type { GalleryPhoto } from "@/lib/types";
import { cn, EASE_LUXE } from "@/lib/utils";
import { weddingChapters } from "@/lib/wedding-photos";
import { Lightbox } from "./Lightbox";

const ALL = "all";
const PAGE = 16;

type TaggedPhoto = GalleryPhoto & { chapter: string };

const allPhotos: TaggedPhoto[] = weddingChapters.flatMap((c) => c.photos.map((p) => ({ ...p, chapter: c.hindi })));

export function WeddingRasams() {
  const [active, setActive] = useState<string>(ALL);
  const [shown, setShown] = useState(PAGE);
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  const chapter = weddingChapters.find((c) => c.id === active);
  const photos: TaggedPhoto[] = useMemo(
    () => (chapter ? chapter.photos.map((p) => ({ ...p, chapter: chapter.hindi })) : allPhotos),
    [chapter],
  );
  const visible = chapter ? photos : photos.slice(0, shown);
  const lightboxPhotos = useMemo(() => photos.map((p) => ({ ...p, caption: `${p.chapter} · ${p.caption}` })), [photos]);

  const select = (id: string) => {
    setActive(id);
    setShown(PAGE);
  };

  const tabs = [{ id: ALL, label: "All Rasams", hindi: "सभी", count: allPhotos.length }].concat(
    weddingChapters.map((c) => ({ id: c.id, label: c.label, hindi: c.hindi, count: c.photos.length })),
  );

  return (
    <section id="wedding" aria-labelledby="wedding-title" className="bg-romance relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute -right-40 top-40 h-[32rem] w-[32rem] rounded-full bg-gold/10 blur-[140px]" />
      <div aria-hidden className="absolute -left-32 bottom-40 h-[28rem] w-[28rem] rounded-full bg-love/15 blur-[130px]" />
      <GoldParticles count={28} seed={41} className="opacity-70" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeading
          id="wedding-title"
          eyebrow="08 · 12 · 2020"
          title="The Sacred Rasams"
          subtitle="From haldi to pheras to sindoor — every ritual that tied our two hearts into one."
        />

        <Reveal delay={0.15} y={20} blur={false} className="mt-12 sm:mt-14">
          <div
            role="tablist"
            aria-label="Wedding rituals"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((t) => {
              const on = t.id === active;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => select(t.id)}
                  className={cn(
                    "relative shrink-0 rounded-full border px-4 py-2 text-left transition-colors duration-300 sm:px-5",
                    on ? "border-gold/60 text-night" : "border-rose/25 text-blush/85 hover:border-rose/60 hover:text-white",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="rasam-pill"
                      aria-hidden
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-light shadow-[0_0_24px_rgb(212_175_55/0.45)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative flex items-baseline gap-2 whitespace-nowrap">
                    <span className="text-sm font-medium tracking-wide">{t.label}</span>
                    <span className={cn("text-[0.7rem]", on ? "text-night/70" : "text-gold-light/70")}>{t.count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mx-auto mt-6 min-h-[4.5rem] max-w-2xl text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: EASE_LUXE }}
            >
              <p className="font-script text-3xl text-gold-light text-glow-gold sm:text-4xl">{chapter ? chapter.hindi : "शुभ विवाह"}</p>
              <p className="mt-2 font-serif text-lg italic leading-relaxed text-blush/80 sm:text-xl">
                {chapter ? chapter.blurb : `${allPhotos.length} moments from the days that made us Mr & Mrs — tap a rasam to follow its story.`}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div key={active} className="mt-10 columns-2 gap-3 sm:gap-5 lg:columns-3 xl:columns-4">
          {visible.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 50, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, delay: (i % 4) * 0.07, ease: EASE_LUXE }}
              className="mb-3 break-inside-avoid sm:mb-5"
            >
              <button
                onClick={() => setIndex(i)}
                aria-label={`Open photo: ${photo.caption}`}
                className="group relative block w-full overflow-hidden rounded-3xl border border-gold/15 bg-wine shadow-[0_20px_50px_-25px_rgb(0_0_0/0.9)] transition-all duration-500 hover:border-gold/50 hover:shadow-[0_25px_60px_-15px_rgb(212_175_55/0.35)]"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              >
                <SmartImage
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 48vw"
                  className="object-cover duration-[1200ms] group-hover:scale-110"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/0 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                {!chapter && (
                  <span className="glass absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-[0.7rem] text-gold-light sm:left-3 sm:top-3 sm:text-xs">
                    {photo.chapter}
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-2 p-3 text-left opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-5">
                  <span className="font-serif text-sm italic leading-snug text-white sm:text-lg">{photo.caption}</span>
                  <span className="glass hidden h-9 w-9 shrink-0 scale-75 items-center justify-center rounded-full opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 sm:flex">
                    <Maximize2 className="h-4 w-4 text-gold-light" />
                  </span>
                </span>
              </button>
            </motion.div>
          ))}
        </div>

        {!chapter && shown < photos.length && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShown((s) => s + PAGE)}
              className="glass group flex items-center gap-2 rounded-full px-7 py-3 text-sm uppercase tracking-[0.25em] text-gold-light transition hover:border-gold/60 hover:text-white"
            >
              More moments
              <span className="text-blush/60">({photos.length - shown})</span>
              <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          </div>
        )}
      </div>

      <Lightbox photos={lightboxPhotos} index={index} onClose={close} onIndexChange={setIndex} />
    </section>
  );
}
