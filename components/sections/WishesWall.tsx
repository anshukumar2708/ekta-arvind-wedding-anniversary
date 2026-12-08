"use client";

import { Heart, Loader2, Send, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type FormEvent } from "react";
import { FloatingHearts } from "@/components/effects/FloatingHearts";
import { useAudio } from "@/components/providers/AudioProvider";
import { useCelebration } from "@/components/providers/CelebrationProvider";
import { GlowButton } from "@/components/ui/GlowButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useWishes } from "@/hooks/useWishes";
import { readyWishes } from "@/lib/content";
import type { NewWish, Wish } from "@/lib/types";
import { EASE_LUXE, cn } from "@/lib/utils";
import { WISH_LIMITS, validateWish } from "@/lib/wishes/repository";

const CARD_TINTS = [
  "from-love/20 to-wine/40",
  "from-gold/15 to-wine/40",
  "from-rose/20 to-night/40",
  "from-wine-light/60 to-night/40",
];

export function WishesWall() {
  const { wishes, loading, addWish, heartWish, hearted } = useWishes();

  return (
    <section id="wishes" aria-labelledby="wishes-title" className="bg-wine-fade relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="absolute -right-40 top-20 h-[32rem] w-[32rem] rounded-full bg-love/15 blur-[140px]" />
      <FloatingHearts count={10} seed={97} className="opacity-60" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="wishes-title"
          eyebrow="Chapter Five"
          title="Anniversary Wishes Wall"
          subtitle="Leave a little love note for the happy couple."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-12">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <WishForm onSubmit={addWish} />
            </Reveal>
          </div>

          <div aria-live="polite" aria-busy={loading}>
            {loading ? (
              <div className="columns-1 gap-5 sm:columns-2">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="shimmer-bg mb-5 h-40 break-inside-avoid rounded-3xl opacity-60" />
                ))}
              </div>
            ) : (
              <motion.ul layout className="columns-1 gap-5 sm:columns-2">
                <AnimatePresence initial={false}>
                  {wishes.map((wish, i) => (
                    <WishCard key={wish.id} wish={wish} index={i} hearted={hearted.has(wish.id)} onHeart={heartWish} />
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function WishForm({ onSubmit }: { onSubmit: (w: NewWish) => Promise<Wish> }) {
  const formId = useId();
  const [values, setValues] = useState<NewWish>({ name: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof NewWish, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { burst } = useCelebration();
  const { playCelebration } = useAudio();

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validateWish(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      await new Promise((r) => setTimeout(r, 500));
      await onSubmit(values);
      setValues({ name: "", message: "" });
      setStatus("sent");
      const rect = buttonRef.current?.getBoundingClientRect();
      if (rect) burst({ x: rect.left + rect.width / 2, y: rect.top, count: 70 });
      playCelebration();
      window.setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setErrors({ message: "Something went wrong — please try again." });
      setStatus("idle");
    }
  };

  const field =
    "w-full rounded-2xl border border-rose/20 bg-night/50 px-5 py-4 text-base text-white placeholder:text-blush/35 outline-none transition focus:border-rose/70 focus:bg-night/70 focus:shadow-[0_0_25px_-5px_rgb(255_77_109/0.6)]";

  return (
    <form onSubmit={submit} noValidate className="glass-strong rounded-[2rem] p-6 sm:p-8" aria-describedby={`${formId}-hint`}>
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-love to-wine shadow-[0_0_20px_rgb(255_77_109/0.6)]">
          <Heart className="h-5 w-5 fill-white text-white" aria-hidden />
        </span>
        <div>
          <h3 className="font-serif text-2xl font-semibold text-white">Send your wishes</h3>
          <p id={`${formId}-hint`} className="text-sm text-blush/60">
            Your note will appear on the wall instantly.
          </p>
        </div>
      </div>

      <div className="mt-7 space-y-5">
        <div>
          <label htmlFor={`${formId}-name`} className="mb-2 block text-xs uppercase tracking-[0.25em] text-gold-light/80">
            Your name
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            maxLength={WISH_LIMITS.name}
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            placeholder="e.g. Arya & Arunoday"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${formId}-name-err` : undefined}
            className={cn(field, errors.name && "border-love")}
          />
          {errors.name && (
            <p id={`${formId}-name-err`} className="mt-2 text-sm text-rose">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <p id={`${formId}-ready`} className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gold-light/80">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Pick a ready wish
          </p>
          <div role="group" aria-labelledby={`${formId}-ready`} className="flex flex-wrap gap-2">
            {readyWishes.map((w) => {
              const selected = values.message === w.message;
              return (
                <motion.button
                  key={w.label}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  aria-pressed={selected}
                  title={w.message}
                  onClick={() => {
                    setValues((v) => ({ ...v, message: w.message }));
                    setErrors((e) => ({ ...e, message: undefined }));
                  }}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-[0.8rem] transition-all duration-300",
                    selected
                      ? "border-gold/70 bg-gradient-to-r from-gold-light via-gold to-gold-light font-medium text-night shadow-[0_0_20px_rgb(212_175_55/0.4)]"
                      : "border-rose/25 bg-night/30 text-blush/85 hover:border-rose/60 hover:text-white",
                  )}
                >
                  {w.label}
                </motion.button>
              );
            })}
          </div>
          <p className="mt-2.5 text-xs text-blush/45">Tap one to fill your wish — you can still edit it before posting.</p>
        </div>

        <div>
          <label htmlFor={`${formId}-message`} className="mb-2 flex justify-between text-xs uppercase tracking-[0.25em] text-gold-light/80">
            <span>Your wish</span>
            <span className={cn("tracking-normal", values.message.length > WISH_LIMITS.message - 20 ? "text-rose" : "text-blush/40")}>
              {values.message.length}/{WISH_LIMITS.message}
            </span>
          </label>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={4}
            maxLength={WISH_LIMITS.message}
            value={values.message}
            onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
            placeholder="Wishing you both a lifetime of love…"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? `${formId}-msg-err` : undefined}
            className={cn(field, "resize-none", errors.message && "border-love")}
          />
          {errors.message && (
            <p id={`${formId}-msg-err`} className="mt-2 text-sm text-rose">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <GlowButton ref={buttonRef} type="submit" disabled={status === "sending"} className="mt-7 w-full disabled:opacity-70">
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending love…
          </>
        ) : status === "sent" ? (
          <>
            <Heart className="h-4 w-4 fill-white" /> Wish sent!
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Post my wish
          </>
        )}
      </GlowButton>
    </form>
  );
}

function WishCard({ wish, index, hearted, onHeart }: { wish: Wish; index: number; hearted: boolean; onHeart: (id: string) => void }) {
  const tint = CARD_TINTS[index % CARD_TINTS.length];
  const initials = wish.name
    .split(/\s+/)
    .filter((w) => /^\p{L}/u.test(w))
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.6, y: -30, rotate: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.8, ease: EASE_LUXE }}
      className="mb-5 break-inside-avoid"
    >
      <article
        className={cn(
          "glass group relative overflow-hidden rounded-3xl bg-gradient-to-br p-6 transition-all duration-500 hover:-translate-y-1 hover:border-rose/45 hover:shadow-[0_20px_50px_-20px_rgb(230_57_70/0.6)]",
          tint,
        )}
      >
        <span aria-hidden className="absolute right-4 top-1 font-serif text-7xl leading-none text-white/[0.06]">
          “
        </span>
        <p className="relative font-serif text-lg italic leading-relaxed text-blush/90">{wish.message}</p>
        <div className="relative mt-5 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-night/40 font-serif text-sm font-semibold text-gold-light">
              {initials || "♥"}
            </span>
            <p className="truncate text-sm font-medium tracking-wide text-white">{wish.name}</p>
          </div>
          <motion.button
            whileTap={{ scale: 1.4 }}
            onClick={() => onHeart(wish.id)}
            disabled={hearted}
            aria-label={hearted ? `You loved ${wish.name}'s wish` : `Send love to ${wish.name}'s wish`}
            aria-pressed={hearted}
            className={cn(
              "flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm transition",
              hearted ? "border-rose/60 bg-rose/15 text-rose" : "border-blush/20 text-blush/70 hover:border-rose/50 hover:text-rose",
            )}
          >
            <Heart className={cn("h-4 w-4 transition", hearted && "fill-rose")} />
            <span>{wish.hearts}</span>
          </motion.button>
        </div>
      </article>
    </motion.li>
  );
}
