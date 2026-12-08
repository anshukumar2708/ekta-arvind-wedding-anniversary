"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { useInViewport } from "@/hooks/useInViewport";
import { cn } from "@/lib/utils";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  ttl: number;
  color: string;
  size: number;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

const PALETTES = [
  ["#ff4d6d", "#ff8fa3", "#ffd6df"],
  ["#d4af37", "#f3d77a", "#fff1c1"],
  ["#e63946", "#ff4d6d", "#f3d77a"],
  ["#ff8fa3", "#ffffff", "#ff4d6d"],
];

export function Fireworks({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visible = useInViewport(canvasRef, "0px");
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !visible || reduce) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const sparks: Spark[] = [];
    const rockets: Rocket[] = [];
    let raf = 0;
    let last = performance.now();
    let nextLaunch = 300;
    const small = width < 640;

    const explode = (x: number, y: number) => {
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const n = Math.round((small ? 45 : 75) * intensity);
      const heart = Math.random() > 0.6;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n;
        let vx: number;
        let vy: number;
        if (heart) {
          const hx = 16 * Math.pow(Math.sin(a), 3);
          const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
          vx = hx * 0.22;
          vy = hy * 0.22;
        } else {
          const speed = 1.5 + Math.random() * 3.5;
          vx = Math.cos(a) * speed;
          vy = Math.sin(a) * speed;
        }
        sparks.push({
          x,
          y,
          vx,
          vy,
          life: 0,
          ttl: 60 + Math.random() * 40,
          color: palette[i % palette.length],
          size: 1.2 + Math.random() * 1.6,
        });
      }
    };

    const frame = (now: number) => {
      const k = Math.min(3, (now - last) / 16.67);
      last = now;
      nextLaunch -= k * 16.67;
      if (nextLaunch <= 0) {
        rockets.push({
          x: width * (0.12 + Math.random() * 0.76),
          y: height,
          vy: -(height / 70 + Math.random() * 3),
          targetY: height * (0.12 + Math.random() * 0.35),
          color: Math.random() > 0.5 ? "#f3d77a" : "#ff8fa3",
        });
        nextLaunch = (small ? 1300 : 900) + Math.random() * 900;
      }

      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy * k;
        r.vy *= Math.pow(0.985, k);
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
        ctx.fill();
        if (r.y <= r.targetY || r.vy > -1.2) {
          explode(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= Math.pow(0.97, k);
        s.vy = s.vy * Math.pow(0.97, k) + 0.045 * k;
        s.x += s.vx * k;
        s.y += s.vy * k;
        s.life += k;
        if (s.life >= s.ttl) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 1 - s.life / s.ttl;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      ctx.clearRect(0, 0, width, height);
    };
  }, [visible, reduce, intensity]);

  return <canvas ref={canvasRef} aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}
