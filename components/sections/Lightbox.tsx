"use client";

import { ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { GalleryPhoto } from "@/lib/types";
import { EASE_LUXE } from "@/lib/utils";

interface LightboxProps {
  photos: GalleryPhoto[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export function Lightbox({ photos, index, onClose, onIndexChange }: LightboxProps) {
  const [mounted, setMounted] = useState(false);
  const [direction, setDirection] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;

  useEffect(() => setMounted(true), []);

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      setDirection(delta);
      setLoaded(false);
      onIndexChange((index + delta + photos.length) % photos.length);
    },
    [index, onIndexChange, photos.length],
  );

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      window.clearTimeout(t);
      root.style.overflow = prevOverflow;
      prevFocus?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -500) go(1);
    else if (info.offset.x > 80 || info.velocity.x > 500) go(-1);
  };

  if (!mounted) return null;
  const photo = index !== null ? photos[index] : null;

  return createPortal(
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${index + 1} of ${photos.length}: ${photo.caption}`}
          className="fixed inset-0 z-[95] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 bg-night/92 backdrop-blur-xl" onClick={onClose} />
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-love/25 blur-[120px]" />

          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close photo"
            className="glass absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full text-white transition hover:rotate-90 hover:border-rose sm:right-8 sm:top-8"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            onClick={() => go(-1)}
            aria-label="Previous photo"
            className="glass absolute left-3 top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full text-white transition hover:scale-110 hover:border-rose sm:flex md:left-8"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next photo"
            className="glass absolute right-3 top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full text-white transition hover:scale-110 hover:border-rose sm:flex md:right-8"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div className="relative flex w-full flex-col items-center px-4">
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.figure
                key={photo.src}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 120, scale: 0.92, filter: "blur(10px)" }),
                  center: { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" },
                  exit: (d: number) => ({ opacity: 0, x: d * -120, scale: 0.92, filter: "blur(10px)" }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: EASE_LUXE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={onDragEnd}
                className="flex cursor-grab flex-col items-center active:cursor-grabbing"
              >
                <div
                  className="relative overflow-hidden rounded-2xl border border-gold/30 bg-wine shadow-[0_30px_100px_-20px_rgb(230_57_70/0.6)]"
                  style={{
                    width: `min(92vw, calc(76svh * ${photo.width / photo.height}))`,
                    aspectRatio: `${photo.width} / ${photo.height}`,
                  }}
                >
                  {!loaded && <span aria-hidden className="shimmer-bg absolute inset-0" />}
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="92vw"
                    priority
                    draggable={false}
                    onLoad={() => setLoaded(true)}
                    className="select-none object-cover"
                  />
                </div>
                <figcaption className="mt-5 flex items-center gap-3 text-center">
                  <Heart className="h-4 w-4 fill-rose text-rose" />
                  <span className="font-serif text-xl italic text-blush sm:text-2xl">{photo.caption}</span>
                  <Heart className="h-4 w-4 fill-rose text-rose" />
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <p className="mt-3 text-xs uppercase tracking-[0.35em] text-gold-light/70" aria-live="polite">
              {index + 1} / {photos.length}
              <span className="sm:hidden"> · swipe</span>
            </p>
          </div>

          <div aria-hidden className="hidden">
            {[-1, 1].map((d) => {
              const p = photos[(index + d + photos.length) % photos.length];
              return <Image key={d} src={p.src} alt="" width={p.width} height={p.height} sizes="92vw" />;
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
