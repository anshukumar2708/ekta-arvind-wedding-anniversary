# Happy 6th Wedding Anniversary — Ekta & Arvind ❤️

A cinematic, single-page anniversary celebration built with **Next.js (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lucide**.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Make it yours

| What | Where |
| --- | --- |
| Names, dates, all text (timeline, captions, wishes, closing message) | `lib/content.ts` |
| Photographs | `public/images/photos/` |
| Background music | `public/audio/anniversary.mp3` |

### Photos
- `public/images/photos/` — hero, journey, gallery, romance and finale photos, listed in `lib/content.ts`.
- `public/images/photos/wedding/` — the wedding rasam album (`wedding-01.jpg` … ) and Chapter Four's `celebrate-01.jpg` … , listed in `lib/wedding-photos.ts`.

To swap a photo, replace the file (same name) and update its `width`/`height` in the matching list so the masonry and lightbox keep the right shape. To add one, drop the file in and add an entry to the list.

### Music
Put an mp3 at `public/audio/anniversary.mp3` (path configurable in `lib/content.ts → music`). Until then, a gentle generated music-box melody plays instead.
Music only starts after the visitor clicks **Open with music** (browsers block autoplay); the floating button pauses/resumes it, and the small speaker button mutes the celebration sound effects.

### Wishes wall → database later
Wishes are stored in `localStorage` through the `WishRepository` interface (`lib/wishes/repository.ts`). To go live, implement that interface against an API route or database and pass it to `useWishes(repository)` — no UI changes needed.

## Structure
```
app/                 layout (fonts, metadata), page (section composition), globals.css (theme + keyframes)
components/
  layout/            Opening curtain, MusicToggle, SectionNav (progress bar + dots)
  sections/          Hero, Journey, WeddingRasams, Gallery (+Lightbox), Together (+YearFrames), Celebration (+CelebrationPhotos), OurPromise, WishesWall, Finale
  effects/           FloatingHearts, RosePetals, GoldParticles, Rose (SVG), Fireworks (canvas)
  providers/         Experience (opened state), Audio, Celebration (global confetti/hearts canvas)
  ui/                SplitText, Reveal, SectionHeading, SmartImage, AnimatedNumber, GlowButton, HeartEmoji
hooks/               useWishes, useInViewport
lib/                 content, wedding-photos, types, utils, audio engine, particle engine, wishes repository
```

## Accessibility & performance
- Honours `prefers-reduced-motion`: ambient particles, fireworks and large motion are switched off; content stays fully visible.
- Ambient hearts/petals/sparkles are pure CSS (deterministic, SSR-safe); canvas effects only run while visible / while particles exist.
- Semantic sections with headings, keyboard-accessible lightbox (←/→/Esc, focus restore), labelled controls, live regions for new wishes.
