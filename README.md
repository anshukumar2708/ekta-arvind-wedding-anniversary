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
| Music | `public/music/welcome-music.mp4` (welcome screen), `public/music/wedding-theme.m4a` (main page) |

### Photos
- `public/images/photos/` — hero, journey, gallery and finale photos, listed in `lib/content.ts`.
- `public/images/photos/wedding/` — the wedding rasam album (`wedding-01.jpg` … ) and Chapter Four's `celebrate-01.jpg` … , listed in `lib/wedding-photos.ts`.

To swap a photo, replace the file (same name) and update its `width`/`height` in the matching list so the masonry and lightbox keep the right shape. To add one, drop the file in and add an entry to the list.

### Share preview (Open Graph)
`public/og-image.jpg` (1200×630, keep it under 300 KB for WhatsApp) is the card shown when the link is shared on WhatsApp, Facebook, X, LinkedIn and others. It is linked from `app/layout.tsx` with a plain URL (no query string), which WhatsApp needs.
The preview image needs the site's full live address: `siteUrl` in `lib/content.ts` (https://ekta-arvind-wedding-anniversary.vercel.app). Change it if the domain changes, or override it with the `NEXT_PUBLIC_SITE_URL` environment variable.

### Music
- **Welcome screen:** `welcome-music.mp4` starts automatically. If the browser blocks autoplay, it starts on the visitor's first tap, click or key press.
- **Main page:** **Open with music** cross-fades into `wedding-theme.m4a`. **Enter quietly** opens the page muted.
- The **Mute / Unmute** button (bottom-right, on every screen) controls all music and the celebration sound effects.
- File paths and volume are set in `lib/content.ts → music`.

### Wishes wall → database later
Wishes are stored in `localStorage` through the `WishRepository` interface (`lib/wishes/repository.ts`). To go live, implement that interface against an API route or database and pass it to `useWishes(repository)` — no UI changes needed.

## Structure
```
app/                 layout (fonts, metadata), page (section composition), globals.css (theme + keyframes)
components/
  layout/            Opening curtain, MusicToggle, SectionNav (progress bar + dots)
  sections/          Hero, Journey, WeddingRasams, Gallery (+Lightbox), Together (+YearFrames), Celebration (+CelebrationPhotos), WishesWall, Finale
  effects/           FloatingHearts, RosePetals, GoldParticles, Rose (SVG), Fireworks (canvas)
  providers/         Experience (opened state), Audio, Celebration (global confetti/hearts canvas)
  ui/                SplitText, Reveal, SectionHeading, SmartImage, AnimatedNumber, GlowButton, HeartEmoji
hooks/               useWishes, useInViewport
lib/                 content, wedding-photos, types, utils, celebration chime, particle engine, wishes repository
```

## Accessibility & performance
- Honours `prefers-reduced-motion`: ambient particles, fireworks and large motion are switched off; content stays fully visible.
- Ambient hearts/petals/sparkles are pure CSS (deterministic, SSR-safe); canvas effects only run while visible / while particles exist.
- Semantic sections with headings, keyboard-accessible lightbox (←/→/Esc, focus restore), labelled controls, live regions for new wishes.
