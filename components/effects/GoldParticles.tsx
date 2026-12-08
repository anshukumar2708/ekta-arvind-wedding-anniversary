import { cn, round, seededRandom } from "@/lib/utils";

interface GoldParticlesProps {
  count?: number;
  seed?: number;
  className?: string;
  sparkle?: boolean;
}

export function GoldParticles({ count = 40, seed = 3, className, sparkle = true }: GoldParticlesProps) {
  const r = seededRandom(seed);
  const dots = Array.from({ length: count }, () => ({
    left: round(r() * 100),
    top: round(r() * 100),
    size: round(1.5 + r() * 3.5),
    dur: round(2.5 + r() * 4),
    delay: round(-r() * 6),
    star: sparkle && r() > 0.82,
    dx: round(-20 + r() * 40),
  }));
  return (
    <div aria-hidden className={cn("motion-ambient pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {dots.map((d, i) =>
        d.star ? (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className="anim-twinkle absolute"
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: d.size * 5,
              height: d.size * 5,
              ["--dur" as string]: `${d.dur}s`,
              ["--delay" as string]: `${d.delay}s`,
              filter: "drop-shadow(0 0 6px #f3d77a)",
            }}
          >
            <path d="M12 0c.8 6.5 5.5 11.2 12 12-6.5.8-11.2 5.5-12 12-.8-6.5-5.5-11.2-12-12C6.5 11.2 11.2 6.5 12 0z" fill="#f3d77a" />
          </svg>
        ) : (
          <span
            key={i}
            className="anim-drift absolute"
            style={{ left: `${d.left}%`, top: `${d.top}%`, ["--dur" as string]: `${d.dur * 2.5}s`, ["--dx" as string]: `${d.dx}px` }}
          >
            <span
              className="anim-twinkle block rounded-full bg-gold-light"
              style={{
                width: d.size,
                height: d.size,
                boxShadow: "0 0 8px 2px rgb(243 215 122 / 0.6)",
                ["--dur" as string]: `${d.dur}s`,
                ["--delay" as string]: `${d.delay}s`,
              }}
            />
          </span>
        ),
      )}
    </div>
  );
}
