import { cn } from "@/lib/utils";

interface RoseProps {
  className?: string;
  id: string;
  style?: React.CSSProperties;
}

export function Rose({ className, id, style }: RoseProps) {
  const petal = `${id}-petal`;
  const inner = `${id}-inner`;
  const leaf = `${id}-leaf`;
  return (
    <svg viewBox="0 0 120 260" className={cn("overflow-visible", className)} style={style} aria-hidden>
      <defs>
        <radialGradient id={petal} cx="50%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ff4d6d" />
          <stop offset="0.6" stopColor="#c1121f" />
          <stop offset="1" stopColor="#5c0a1c" />
        </radialGradient>
        <radialGradient id={inner} cx="50%" cy="40%" r="60%">
          <stop offset="0" stopColor="#ff8fa3" />
          <stop offset="0.7" stopColor="#e63946" />
          <stop offset="1" stopColor="#7a0f24" />
        </radialGradient>
        <linearGradient id={leaf} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f7a3a" />
          <stop offset="1" stopColor="#1f3a1a" />
        </linearGradient>
      </defs>
      <path d="M60 96 C58 140 64 180 58 258" stroke="#2d5a27" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M60 160 C40 150 26 156 18 170 C34 176 50 172 60 160Z" fill={`url(#${leaf})`} />
      <path d="M61 200 C80 188 96 192 104 206 C88 212 72 210 61 200Z" fill={`url(#${leaf})`} />
      <path d="M58 128 l-6 -6 M62 176 l7 -5 M59 226 l-6 -5" stroke="#2d5a27" strokeWidth="2" strokeLinecap="round" />
      <path d="M60 96 L44 108 L58 102 L60 116 L63 102 L78 108Z" fill="#2d5a27" />
      <path d="M60 100 C28 104 16 76 24 52 C34 60 44 62 54 60 Z" fill={`url(#${petal})`} />
      <path d="M60 100 C92 104 104 76 96 52 C86 60 76 62 66 60 Z" fill={`url(#${petal})`} />
      <path d="M60 98 C34 90 30 58 42 34 C50 46 58 50 62 52 C70 46 76 40 80 32 C92 58 86 90 60 98Z" fill={`url(#${petal})`} />
      <path d="M60 86 C42 82 40 56 52 40 C56 48 60 50 62 50 C68 46 70 40 70 36 C82 54 78 82 60 86Z" fill={`url(#${inner})`} />
      <path d="M52 52 C56 36 70 34 72 46 C66 44 60 48 58 60 C56 56 54 54 52 52Z" fill="#ff4d6d" opacity="0.9" />
      <path d="M61 47 C55 47 52 53 56 57 C60 61 67 57 65 51" stroke="#7a0f24" strokeOpacity="0.7" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <path d="M46 60 C46 74 56 82 66 78" stroke="#7a0f24" strokeOpacity="0.45" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M40 44 C44 40 48 40 50 44" stroke="#ffd6df" strokeOpacity="0.5" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
