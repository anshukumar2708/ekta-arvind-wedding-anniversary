export type ParticleShape = "rect" | "circle" | "heart" | "star";

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  color: string;
  life: number;
  ttl: number;
  shape: ParticleShape;
  gravity: number;
  drag: number;
  wobble: number;
  wobbleSpeed: number;
}

export const CELEBRATION_COLORS = ["#e63946", "#ff4d6d", "#ff8fa3", "#d4af37", "#f3d77a", "#ffffff", "#ffd6df"];
export const HEART_COLORS = ["#e63946", "#ff4d6d", "#ff8fa3", "#c9184a"];

export const rand = (min: number, max: number) => min + Math.random() * (max - min);
export const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];

function heartPath(ctx: CanvasRenderingContext2D, size: number) {
  const s = size / 2;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.9);
  ctx.bezierCurveTo(-s * 1.7, -s * 0.15, -s * 0.65, -s * 1.35, 0, -s * 0.42);
  ctx.bezierCurveTo(s * 0.65, -s * 1.35, s * 1.7, -s * 0.15, 0, s * 0.9);
  ctx.closePath();
}

function starPath(ctx: CanvasRenderingContext2D, size: number) {
  const outer = size / 2;
  const inner = outer * 0.42;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / 4) * i;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
}

export function drawParticle(ctx: CanvasRenderingContext2D, p: Particle) {
  const alpha = Math.max(0, 1 - p.life / p.ttl);
  ctx.save();
  ctx.globalAlpha = Math.min(1, alpha * 1.4);
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.fillStyle = p.color;
  switch (p.shape) {
    case "rect":
      ctx.scale(1, Math.cos(p.wobble));
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      break;
    case "circle":
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "heart":
      heartPath(ctx, p.size);
      ctx.fill();
      break;
    case "star":
      starPath(ctx, p.size);
      ctx.fill();
      break;
  }
  ctx.restore();
}

export function stepParticle(p: Particle, k: number): boolean {
  p.vy += p.gravity * k;
  p.vx *= Math.pow(p.drag, k);
  p.vy *= Math.pow(p.drag, k);
  p.wobble += p.wobbleSpeed * k;
  p.x += (p.vx + Math.sin(p.wobble) * 0.6) * k;
  p.y += p.vy * k;
  p.rot += p.vr * k;
  p.life += k;
  return p.life < p.ttl;
}
