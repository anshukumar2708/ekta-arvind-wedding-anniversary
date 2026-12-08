"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import {
  CELEBRATION_COLORS,
  HEART_COLORS,
  drawParticle,
  pick,
  rand,
  stepParticle,
  type Particle,
  type ParticleShape,
} from "@/lib/effects/particles";

interface BurstOptions {
  x: number;
  y: number;
  count?: number;
  hearts?: boolean;
}

interface CelebrationApi {
  burst: (opts: BurstOptions) => void;
  rain: (count?: number) => void;
}

const CelebrationContext = createContext<CelebrationApi | null>(null);
const MAX_PARTICLES = 700;

export function CelebrationProvider({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const raf = useRef<number | null>(null);
  const last = useRef(0);
  const reduced = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const onChange = () => (reduced.current = mq.matches);
    mq.addEventListener("change", onChange);

    const canvas = canvasRef.current!;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("resize", resize);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const tick = useCallback((now: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const k = Math.min(3, (now - last.current) / 16.67 || 1);
    last.current = now;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const alive: Particle[] = [];
    for (const p of particles.current) {
      if (stepParticle(p, k) && p.y < window.innerHeight + 60) {
        drawParticle(ctx, p);
        alive.push(p);
      }
    }
    particles.current = alive;
    raf.current = alive.length ? requestAnimationFrame(tick) : null;
  }, []);

  const run = useCallback(() => {
    if (raf.current) return;
    last.current = performance.now();
    raf.current = requestAnimationFrame(tick);
  }, [tick]);

  const add = useCallback(
    (list: Particle[]) => {
      particles.current = particles.current.concat(list).slice(-MAX_PARTICLES);
      run();
    },
    [run],
  );

  const burst = useCallback(
    ({ x, y, count = 120, hearts = true }: BurstOptions) => {
      const n = Math.round(count * (reduced.current ? 0.25 : 1));
      const list: Particle[] = Array.from({ length: n }, (_, i) => {
        const isHeart = hearts && i % 3 === 0;
        const shape: ParticleShape = isHeart ? "heart" : pick<ParticleShape>(["rect", "rect", "circle", "star"]);
        const angle = rand(-Math.PI, 0) + rand(-0.25, 0.25);
        const speed = rand(5, 15);
        return {
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - rand(1, 4),
          rot: rand(0, Math.PI * 2),
          vr: isHeart ? rand(-0.03, 0.03) : rand(-0.25, 0.25),
          size: isHeart ? rand(12, 24) : rand(6, 12),
          color: isHeart ? pick(HEART_COLORS) : pick(CELEBRATION_COLORS),
          life: 0,
          ttl: rand(100, 170),
          shape,
          gravity: isHeart ? 0.12 : 0.22,
          drag: 0.975,
          wobble: rand(0, Math.PI * 2),
          wobbleSpeed: rand(0.05, 0.2),
        };
      });
      add(list);
    },
    [add],
  );

  const rain = useCallback(
    (count = 160) => {
      const n = Math.round(count * (reduced.current ? 0.25 : 1));
      const w = window.innerWidth;
      const h = window.innerHeight;
      const list: Particle[] = Array.from({ length: n }, (_, i) => {
        const isHeart = i % 4 === 0;
        return {
          x: rand(0, w),
          y: rand(-h * 0.8, -20),
          vx: rand(-1.5, 1.5),
          vy: rand(2, 5),
          rot: rand(0, Math.PI * 2),
          vr: rand(-0.12, 0.12),
          size: isHeart ? rand(12, 22) : rand(6, 11),
          color: isHeart ? pick(HEART_COLORS) : pick(CELEBRATION_COLORS),
          life: 0,
          ttl: 420,
          shape: isHeart ? "heart" : pick<ParticleShape>(["rect", "rect", "circle"]),
          gravity: 0.03,
          drag: 0.995,
          wobble: rand(0, Math.PI * 2),
          wobbleSpeed: rand(0.03, 0.12),
        };
      });
      add(list);
    },
    [add],
  );

  const value = useMemo(() => ({ burst, rain }), [burst, rain]);

  return (
    <CelebrationContext.Provider value={value}>
      {children}
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[90] h-full w-full" />
    </CelebrationContext.Provider>
  );
}

export function useCelebration() {
  const ctx = useContext(CelebrationContext);
  if (!ctx) throw new Error("useCelebration must be used inside <CelebrationProvider>");
  return ctx;
}
