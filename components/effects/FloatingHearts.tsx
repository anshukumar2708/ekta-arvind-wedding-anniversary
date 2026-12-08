import { cn, round, seededRandom } from "@/lib/utils";

interface FloatingHeartsProps {
  count?: number;
  seed?: number;
  className?: string;
  colors?: string[];
}

const HEART_PATH = "M12 21s-7.5-4.6-10-9.3C.3 8.4 2 4.5 5.7 4.1 8 3.8 9.6 5 12 7.4 14.4 5 16 3.8 18.3 4.1 22 4.5 23.7 8.4 22 11.7 19.5 16.4 12 21 12 21z";

export function FloatingHearts({ count = 14, seed = 1, className, colors = ["#ff4d6d", "#e63946", "#ff8fa3", "#d4af37"] }: FloatingHeartsProps) {
  const r = seededRandom(seed);
  const hearts = Array.from({ length: count }, (_, i) => ({
    left: round(r() * 100),
    top: round(55 + r() * 55),
    size: round(10 + r() * 22),
    dur: round(9 + r() * 10),
    delay: round(-r() * 18),
    dx: round(-60 + r() * 120),
    o: round(0.25 + r() * 0.5),
    blur: r() > 0.75,
    color: colors[i % colors.length],
  }));
  return (
    <div aria-hidden className={cn("motion-ambient pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {hearts.map((h, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={cn("anim-float-heart absolute", h.blur && "blur-[2px]")}
          style={{
            left: `${h.left}%`,
            top: `${h.top}%`,
            width: h.size,
            height: h.size,
            ["--dur" as string]: `${h.dur}s`,
            ["--delay" as string]: `${h.delay}s`,
            ["--dx" as string]: `${h.dx}px`,
            ["--o" as string]: h.o,
            filter: `drop-shadow(0 0 6px ${h.color})`,
          }}
        >
          <path d={HEART_PATH} fill={h.color} />
        </svg>
      ))}
    </div>
  );
}
