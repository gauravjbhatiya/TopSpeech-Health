# Top Speech — Speech therapy PWA prototype

A **calm, healthcare-focused** daily lesson experience for R-sound practice — warm motion design, emotionally safe feedback, and mobile-first PWA polish. No backend; static mock data + `localStorage` progress.

## Quick start

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and tap **Start lesson**.

Production build (Serwist uses webpack):

```bash
npm run build
npm start
```

## User flow

| Step | Route | Screen |
|------|-------|--------|
| 1 | `/` | Welcome — streak, daily lesson card, start CTA |
| 2 | `/lesson/intro` | Objective, supportive copy, progress preview |
| 3 | `/lesson/session` | 6 exercises with card transitions |
| 4 | `/lesson/complete` | Celebration, XP, streak, confetti |

### Exercise types (session)

- **Listen & repeat** — audio pulse + “I practiced it”
- **Select word** — supportive retry copy (no harsh errors)
- **Mirror mode** — breathing UI + placement tips
- **Confidence reflection** — emotional check-in
- **Gentle coaching** — warm clinician-style tip

## Stack

| Layer | Choice | Why |
|--------|--------|-----|
| Framework | Next.js 16 App Router | RSC, streaming, built-in metadata/PWA hooks |
| UI system | MUI v7 + Emotion | Accessible components, theming, healthcare-grade polish |
| Styling | Tailwind CSS v4 | Layout/spacing utilities; `@layer` coexists with MUI via `enableCssLayer` |
| Motion | Framer Motion | Page transitions and lesson micro-interactions |
| PWA | Serwist | Service worker precache + offline fallback |
| Quality | ESLint, Prettier, Husky, lint-staged | Consistent imports and pre-commit checks |

## Project structure

```
src/
├── app/                    # Routes + lesson flow pages
├── components/
│   ├── common/             # ThemeToggle, AppShell (legacy)
│   ├── feedback/           # FeedbackBanner
│   ├── layout/             # LessonShell, StickyBottomAction
│   ├── lesson/             # Progress, cards, exercises, audio
│   ├── motion/             # Presets, ScreenTransition, FloatingBackground
│   ├── rewards/            # Confetti, XP badges, progress ring
│   └── ui/                 # AnimatedButton, Container, LinkButton
├── data/                   # dailyRLesson mock JSON
├── features/
│   ├── home/               # WelcomeScreen
│   └── lesson/             # Intro, Session, Complete
├── hooks/                  # useLessonProgress, useReducedMotion
├── lib/
├── providers/
├── theme/
├── types/
└── constants/
```

## Important setup notes

### MUI + Next.js App Router

`AppRouterCacheProvider` with `enableCssLayer: true` collects Emotion styles on the server and places MUI in a lower cascade layer so Tailwind utilities can override without `!important`.

`InitColorSchemeScript` on `<html class="dark">` avoids theme flash and hydration mismatches. Tailwind uses `@custom-variant dark` on the same class.

### Theme (calming healthcare palette)

Shared tokens in `src/theme/tokens.ts` feed MUI `colorSchemes` and CSS variables in `globals.css` — soft greens/blues, readable type (DM Sans + Fraunces), warm rounded surfaces.

### PWA

- `src/sw.ts` — Serwist worker with offline document fallback to `/~offline`
- `src/app/manifest.ts` — Web app manifest
- `public/icons/icon.svg` — maskable placeholder (swap for brand PNGs in production)
- SW disabled in development; production build uses `next build --webpack` (Serwist + Next 16)

### Environment variables

Copy `.env.example` → `.env.local`. Only `NEXT_PUBLIC_*` is exposed to the browser; use `getServerSecret()` for server keys.

### Husky

Pre-commit runs `lint-staged` (ESLint + Prettier on staged files).

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Dev server (webpack — Serwist-compatible) |
| `npm run build` | Production build + service worker |
| `npm run lint` | ESLint |
| `npm run format` | Prettier write |
| `npm run typecheck` | `tsc --noEmit` |

## License

Private — Top Speech demo.
