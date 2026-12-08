"use client";

import { motion, useAnimationControls, useInView } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { EASE_LUXE } from "@/lib/utils";
import { celebrationPhotos } from "@/lib/wedding-photos";
import { Lightbox } from "./Lightbox";

const FAN = [
  { rotate: -10, x: "14%", y: 18, z: 0, width: "w-[7.25rem] sm:w-72" },
  { rotate: 2, x: "0%", y: 0, z: 10, width: "w-28 sm:w-56" },
  { rotate: 9, x: "-14%", y: 22, z: 0, width: "w-[7.25rem] sm:w-72" },
] as const;

const ORDER = [1, 0, 2];

export function CelebrationPhotos({ celebrations }: { celebrations: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  return (
    <div ref={ref} className="relative mx-auto mt-12 flex max-w-2xl items-center justify-center sm:mt-14">
      {ORDER.map((photoIndex, slot) => (
        <Polaroid
          key={photoIndex}
          slot={slot}
          photoIndex={photoIndex}
          inView={inView}
          celebrations={celebrations}
          onOpen={() => setIndex(photoIndex)}
        />
      ))}
      <Lightbox photos={celebrationPhotos} index={index} onClose={close} onIndexChange={setIndex} />
    </div>
  );
}

interface PolaroidProps {
  slot: number;
  photoIndex: number;
  inView: boolean;
  celebrations: number;
  onOpen: () => void;
}

function Polaroid({ slot, photoIndex, inView, celebrations, onOpen }: PolaroidProps) {
  const pose = FAN[slot];
  const photo = celebrationPhotos[photoIndex];
  const hop = useAnimationControls();

  useEffect(() => {
    if (celebrations === 0) return;
    hop.start({
      y: [0, -26, 0, -8, 0],
      rotate: [0, slot === 1 ? -4 : slot === 0 ? -6 : 6, 0],
      transition: { duration: 0.9, delay: slot * 0.08, ease: "easeOut" },
    });
  }, [celebrations, hop, slot]);

  return (
    <motion.div
      className={`relative shrink-0 ${pose.width}`}
      style={{ zIndex: pose.z }}
      initial={{ opacity: 0, x: 0, y: 60, rotate: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, x: pose.x, y: pose.y, rotate: pose.rotate, scale: 1 } : undefined}
      transition={{ duration: 1.2, delay: 0.15 + Math.abs(slot - 1) * 0.15, ease: EASE_LUXE }}
      whileHover={{ scale: 1.06, rotate: 0, zIndex: 20, transition: { duration: 0.4 } }}
    >
      <motion.div animate={hop}>
        <button
          onClick={onOpen}
          aria-label={`Open photo: ${photo.caption}`}
          className="group block w-full rounded-sm bg-[#fbf3ea] p-2 pb-3 text-left shadow-[0_18px_40px_-12px_rgb(0_0_0/0.8),0_0_0_1px_rgb(212_175_55/0.25)] transition-shadow duration-500 hover:shadow-[0_25px_60px_-10px_rgb(230_57_70/0.6),0_0_0_1px_rgb(212_175_55/0.6)] sm:p-2.5 sm:pb-4"
        >
          <span
            aria-hidden
            className="absolute left-1/2 top-0 z-10 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#fff1c1,#d4af37_45%,#8a6d1a)] shadow-[0_2px_6px_rgb(0_0_0/0.6)]"
          />
          <span className="relative block overflow-hidden bg-wine" style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
            <SmartImage
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 640px) 18rem, 10rem"
              className="object-cover duration-[1200ms] group-hover:scale-110"
            />
          </span>
          <span className="mt-2 block truncate px-0.5 text-center font-script text-base leading-none text-wine sm:mt-3 sm:text-2xl">
            {photo.caption}
          </span>
        </button>
      </motion.div>
    </motion.div>
  );
}
