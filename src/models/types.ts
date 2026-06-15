/**
 * Cairn typed data model. Everything is local-first and serializable to JSON.
 * IDs are strings (uuid-like). Dates that represent a calendar day use the
 * `YYYY-MM-DD` string form ("day key"); instants use ISO strings.
 */

export type ISODate = string; // e.g. "2026-06-15T08:30:00.000Z"
export type DayKey = string; // e.g. "2026-06-15"

export type ThemePreference = 'light' | 'dark' | 'system';
export type Locale = 'en' | 'he';
export type HabitType = 'build' | 'break';

/** Days of week, 0 = Sunday … 6 = Saturday (matches dayjs().day()). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface User {
  id: string;
  displayName?: string;
  createdAt: ISODate;
}

/** Who the user is choosing to become. Habits cast votes for an identity. */
export interface Identity {
  id: string;
  /** Original phrasing prompt: "I am someone who…" + statement. */
  statement: string;
  createdAt: ISODate;
}

/** Implementation intention: "I will [habit] at [time] in [location]". */
export interface Intention {
  time?: string; // free text or HH:mm, kept flexible for localization
  location?: string;
}

/**
 * Schedule. Either a target number of days per week, or explicit weekdays.
 * Explicit weekdays drive the "scheduled today?" check used by streak logic.
 */
export interface Schedule {
  kind: 'daily' | 'weekdays' | 'timesPerWeek';
  weekdays?: Weekday[]; // when kind === 'weekdays'
  timesPerWeek?: number; // when kind === 'timesPerWeek'
}

/** The four laws, inverted, for breaking an unwanted habit. */
export interface BreakingPlan {
  makeInvisible?: string; // remove the cue / redesign the environment
  makeUnattractive?: string; // reframe the craving
  makeDifficult?: string; // add friction
  makeUnsatisfying?: string; // add an immediate cost / accountability
}

export interface Habit {
  id: string;
  title: string;
  type: HabitType;
  identityId?: string;
  intention: Intention;
  /** The two-minute starter version — the smallest viable rep. */
  twoMinuteVersion: string;
  /** The trigger that should prompt the habit. */
  cue?: string;
  /** Habit stacking: "After I [stackAfter], I will [this]". */
  stackAfterHabitId?: string;
  schedule: Schedule;
  /** Make-it-attractive note (e.g. a temptation bundle). */
  attractivenessNote?: string;
  /** Make-it-easy note (friction reduction / environment design). */
  frictionNote?: string;
  /** Make-it-satisfying note (immediate reward). */
  rewardNote?: string;
  /** Present only when type === 'break'. */
  breakingPlan?: BreakingPlan;
  order: number;
  createdAt: ISODate;
  archivedAt?: ISODate;
}

/** One check-off of a habit on a given day. At most one per (habitId, day). */
export interface Completion {
  id: string;
  habitId: string;
  date: DayKey;
  createdAt: ISODate;
}

/** A short weekly review entry. */
export interface Reflection {
  id: string;
  weekStartDate: DayKey;
  answers: { promptKey: string; answer: string }[];
  createdAt: ISODate;
}

export interface Settings {
  locale: Locale;
  /** When true, follow the device locale instead of the explicit `locale`. */
  followSystemLocale: boolean;
  themePreference: ThemePreference;
  reducedMotion: boolean;
  remindersEnabled: boolean;
  hasOnboarded: boolean;
}

/** The complete persisted application state. */
export interface AppData {
  schemaVersion: number;
  user: User | null;
  identities: Identity[];
  habits: Habit[];
  completions: Completion[];
  reflections: Reflection[];
  settings: Settings;
}

/** Streak status for a single habit, computed (never stored). */
export interface StreakStatus {
  current: number;
  longest: number;
  /** True when the most recent scheduled day was missed but the chain survives. */
  atRisk: boolean;
  /** True when two-or-more consecutive scheduled days were missed. */
  broken: boolean;
  completedToday: boolean;
  scheduledToday: boolean;
}
