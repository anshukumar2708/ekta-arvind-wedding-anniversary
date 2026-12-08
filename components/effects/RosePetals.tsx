import { cn, round, seededRandom } from "@/lib/utils";

interface RosePetalsProps {
  count?: number;
  seed?: number;
  className?: string;
}

export function RosePetals({ count = 16, seed = 7, className }: RosePetalsProps) {
  const r = seededRandom(seed);
  const petals = Array.from({ length: count }, () => ({
    left: round(r() * 100),
    size: round(12 + r() * 16),
    dur: round(11 + r() * 10),
    delay: round(-r() * 20),
    dx: round(30 + r() * 90) * (r() > 0.5 ? 1 : -1),
    o: round(0.55 + r() * 0.4),
    hue: r() > 0.5 ? "a" : "b",
  }));
  return (
    <div aria-hidden className={cn("motion-ambient pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <svg width="0" height="0" className="absolute">
        <defs>
          <radialGradient id="petal-a" cx="30%" cy="30%" r="80%">
            <stop offset="0" stopColor="#ff8fa3" />
            <stop offset="0.55" stopColor="#e63946" />
            <stop offset="1" stopColor="#7a0f24" />
          </radialGradient>
          <radialGradient id="petal-b" cx="30%" cy="30%" r="80%">
            <stop offset="0" stopColor="#ff4d6d" />
            <stop offset="0.6" stopColor="#c9184a" />
            <stop offset="1" stopColor="#590d22" />
          </radialGradient>
        </defs>
      </svg>
      {petals.map((p, i) => (
        <svg
          key={i}
          viewBox="0 0 30 30"
          className="anim-petal absolute top-0"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            ["--dur" as string]: `${p.dur}s`,
            ["--delay" as string]: `${p.delay}s`,
            ["--dx" as string]: `${p.dx}px`,
            ["--o" as string]: p.o,
          }}
        >
          <path d="M15 2C22 6 28 13 24 22c-3 6-15 7-18 0C2 13 8 6 15 2z" fill={`url(#petal-${p.hue})`} />
          <path d="M15 5c-1 6-1 12 1 19" stroke="#ffd6df" strokeOpacity="0.25" strokeWidth="0.7" fill="none" />
        </svg>
      ))}
    </div>
  );
}
