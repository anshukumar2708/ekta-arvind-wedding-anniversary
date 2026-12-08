import { cn } from "@/lib/utils";

export function HeartEmoji({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("inline-block anim-heartbeat align-middle [font-family:system-ui]", className)}>
      ❤️
    </span>
  );
}
