import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
  id?: string;
}

export function SectionHeading({ eyebrow, title, subtitle, className, id }: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      <Reveal y={20} blur={false}>
        <p className="flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.35em] text-gold-light/90 sm:text-sm">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold sm:w-14" />
          {eyebrow}
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold sm:w-14" />
        </p>
      </Reveal>
      <h2 id={id} className="mt-5 font-serif text-4xl font-semibold leading-tight text-white text-glow sm:text-5xl lg:text-6xl">
        <SplitText text={title} />
      </h2>
      <Reveal delay={0.25} y={16} blur={false} className="mt-5 flex items-center justify-center gap-3" aria-hidden>
        <span className="h-px w-16 bg-gradient-to-r from-transparent via-rose/70 to-transparent" />
        <Heart className="h-4 w-4 fill-rose text-rose anim-heartbeat" />
        <span className="h-px w-16 bg-gradient-to-r from-transparent via-rose/70 to-transparent" />
      </Reveal>
      {subtitle && (
        <Reveal delay={0.35} y={20}>
          <p className="mx-auto mt-5 max-w-xl font-serif text-lg italic text-blush/80 sm:text-xl">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
