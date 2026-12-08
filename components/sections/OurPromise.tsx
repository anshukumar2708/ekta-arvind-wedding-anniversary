"use client";

import { Quote } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { GoldParticles } from "@/components/effects/GoldParticles";
import { RosePetals } from "@/components/effects/RosePetals";
import { coupleNames, photos, promiseLines } from "@/lib/content";
import { EASE_LUXE } from "@/lib/utils";

const RAYS = [-28, -14, 0, 14, 28];

export function OurPromise() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="promise" ref={ref} aria-labelledby="promise-title" className="relative flex min-h-[100svh] items-center overflow-hidden py-28">
      <motion.div aria-hidden style={{ y: bgY }} className="absolute -inset-y-[12%] inset-x-0">
        <div className="anim-ken-burns absolute inset-0">
          <Image src={photos.romance.src} alt="" fill sizes="100vw" className="object-cover opacity-40" />
        </div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-night via-night/70 to-night" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0b0508_80%)]" />
      <div aria-hidden className="motion-ambient pointer-events-none absolute inset-x-0 top-0 flex h-full justify-center">
        {RAYS.map((r, i) => (
          <span
            key={r}
            className="anim-light-ray absolute top-[-10%] h-[90%] w-24 bg-gradient-to-b from-gold/25 via-rose/10 to-transparent blur-2xl"
            style={{ ["--r" as string]: `${r}deg`, ["--delay" as string]: `${i * -1.6}s`, ["--dur" as string]: `${7 + i}s` }}
          />
        ))}
      </div>
      <GoldParticles count={35} seed={88} />
      <RosePetals count={10} seed={31} />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE_LUXE }}
        >
          <Quote className="mx-auto h-10 w-10 rotate-180 text-gold/80" aria-hidden />
          <p className="mt-4 text-xs uppercase tracking-[0.45em] text-gold-light/80 sm:text-sm">Chapter Five · Our Promise</p>
        </motion.div>

        <h2 id="promise-title" className="sr-only">
          Our Promise
        </h2>
        <div className="mt-10 space-y-4 sm:space-y-5">
          {promiseLines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 30, filter: "blur(12px)", letterSpacing: "0.12em" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", letterSpacing: "0em" }}
              viewport={{ once: true, amount: 0.9, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1.6, ease: EASE_LUXE }}
              className={
                i === promiseLines.length - 1
                  ? "font-serif text-3xl font-semibold italic leading-snug text-rose-gradient sm:text-5xl"
                  : "font-serif text-2xl italic leading-snug text-blush/90 sm:text-4xl"
              }
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4, ease: EASE_LUXE }}
          className="mt-14 font-script text-5xl text-gold text-glow-gold sm:text-6xl"
        >
          — {coupleNames}
        </motion.p>
      </div>
    </section>
  );
}
