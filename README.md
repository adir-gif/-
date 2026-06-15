# Cairn 🪨

**Small stones. A clear path.**

Cairn is a beautiful, science-grounded habit-building app. It helps you build the habits you want and
loosen the ones you don't — by making good habits obvious, attractive, easy, and satisfying, and by
helping you feel like the kind of person who keeps their promises to themselves.

Cairn is an **original** product inspired by the modern behaviour-change movement that
**James Clear** helped bring to the world. Every word of copy, every example, and every story in the app
is original. The methodology is credited to James Clear throughout, and the app links out to his
official book so you can read the source ideas first-hand.

> **Inspired by the work of James Clear — read the book:** https://jamesclear.com/atomic-habits

---

## What's inside (the behaviour-change engine)

| Concept | Where it lives |
| --- | --- |
| **Identity-based habits** — "I am someone who…" | Onboarding + habit editor (`identityId`) |
| **The 1% principle** — tiny compounding gains | `src/domain/compounding.ts`, Progress chart |
| **Make it obvious** — implementation intentions & cues | Habit editor → "I will [habit] at [time] in [location]" |
| **Make it attractive** — temptation bundling | Habit editor → four-laws notes |
| **Make it easy** — the two-minute version & friction design | Every habit has a two-minute starter |
| **Make it satisfying** — streaks, rewards, visible progress | Today check-off, `StreakChain`, Progress |
| **Habit stacking** — "After I [X], I will [Y]" | Habit editor → stack picker |
| **Never miss twice** — forgive one miss, prevent two | `src/domain/streaks.ts`, Today recovery nudge |
| **Breaking bad habits** — the four laws inverted | Habit editor → "break" mode |

---

## Tech stack & architecture

- **Expo (React Native) + TypeScript**, file-based routing via **expo-router**.
- **Local-first**: all data lives on device (AsyncStorage behind a repository layer). No account, no
  servers, no tracking. Works fully offline.
- **State**: a single **Zustand** store over a typed `AppData` blob, with domain-grouped selector hooks.
- **Domain logic** is pure and unit-tested (`src/domain`, `__tests__`).
- **Design system**: token-driven theme (`src/theme/tokens.ts`) with full light/dark mode.
- **Bilingual from day one**: English (LTR) + Hebrew (RTL) with mirrored layouts (`src/i18n`).
- **Accessibility**: WCAG-AA contrast, screen-reader labels, ≥44px touch targets, reduced-motion support.

```
app/                       expo-router routes
  _layout.tsx              providers, hydration gate, error boundary
  index.tsx                onboarding gate
  (onboarding)/            identity → starter habits → two-minute → finish
  (tabs)/                  today · progress · inspiration · settings
  habit/                   new + [id] editor (modal)
  reflection/weekly.tsx    weekly review (modal)
  inspiration/[id].tsx     original article reader (modal)
src/
  theme/                   tokens, theme, ThemeProvider, useTheme
  i18n/                    i18next setup, en/he resources, RTL + DirectionProvider
  models/types.ts          User · Identity · Habit · Completion · Reflection · Settings
  store/                   Zustand store + selectors
  persistence/             storage · repository · migrations · seed
  domain/                  streaks · compounding · fourLaws · messages  (pure, tested)
  components/              primitives, layout, charts, HabitRow, StreakChain, states
  features/HabitEditor.tsx the full habit creation/editing screen
  content/                 original micro-messages, Inspiration feed, links
__tests__/                 domain unit tests (Jest)
```

---

## Run it

Requires **Node 18+**. Install once:

```bash
npm install
```

### Web preview (fastest)
```bash
npm run web
```
Opens the app in your browser via `react-native-web`. Toggle **Hebrew** in Settings to see the full
RTL mirror, and **Dark** to see dark mode.

### iOS / Android
```bash
npm run ios       # needs Xcode (macOS)
npm run android   # needs Android Studio / emulator
# or:
npm start         # then scan the QR code with the Expo Go app
```

> Native RTL mirroring applies fully after an app reload (a React Native / `I18nManager` constraint).
> On web it switches live.

### Tests & type-check
```bash
npm test          # Jest — streak / never-miss-twice / compounding logic
npm run typecheck # tsc --noEmit
```

### Try it with sample data
First launch starts onboarding. To explore quickly instead, open **Settings → Load sample data** — it
adds a few habits including a healthy streak and one in the "at risk" (never-miss-twice) state.

---

## IP & content policy

- The app is **not** named after, and never reproduces text from, the book that inspired it.
- All in-app teaching, micro-messages, and Inspiration stories are original writing.
- The methodology is attributed to James Clear, with an outbound link to buy the official book
  (Settings → About, and the foot of every Inspiration article).

---

## Phase-2 roadmap

- **Cloud sync & multi-device** (swap the repository layer for a synced store).
- **Accountability & friends** — shared chains, gentle nudges.
- **Home-screen widgets** for one-tap check-off.
- **Richer reminders** scheduled from each habit's cue (`expo-notifications` is already scaffolded).
- **SQLite / WatermelonDB** persistence for large histories; **data export/import**.
```
