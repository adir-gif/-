import { Completion, Habit, Schedule, StreakStatus } from '@/models/types';
import { addDays, dayKey, today as todayKey, weekdayOf } from '@/utils/date';

/**
 * Streak engine — the heart of "don't break the chain" and "never miss twice".
 *
 * All functions are pure (no I/O, no Date.now beyond the supplied `today`), so
 * they are deterministic and unit-tested in __tests__/streaks.test.ts.
 *
 * Model of "never miss twice":
 *   - A single missed *scheduled* day does NOT break the chain — it puts the
 *     habit "at risk" and triggers a supportive recovery nudge.
 *   - Two consecutive missed scheduled days break the chain (`broken`).
 *   - Today is never counted as a miss until it is over; an unticked scheduled
 *     "today" is simply "in progress".
 */

/** A hard cap so streak walks always terminate even with pathological data. */
const MAX_LOOKBACK_DAYS = 3650;

export function isScheduledOn(schedule: Schedule, day: string): boolean {
  switch (schedule.kind) {
    case 'daily':
      return true;
    case 'weekdays':
      return (schedule.weekdays ?? []).includes(weekdayOf(day));
    case 'timesPerWeek':
      // v1 treats flexible weekly goals as daily opportunities for the chain.
      // A nuanced weekly-target streak is a documented phase-2 refinement.
      return true;
    default:
      return true;
  }
}

/** Set of day keys this habit was completed on. */
function completedSet(habitId: string, completions: Completion[]): Set<string> {
  const s = new Set<string>();
  for (const c of completions) if (c.habitId === habitId) s.add(c.date);
  return s;
}

export function computeStreak(
  habit: Habit,
  completions: Completion[],
  today: string = todayKey(),
): StreakStatus {
  const done = completedSet(habit.id, completions);
  const scheduledToday = isScheduledOn(habit.schedule, today);
  const completedToday = done.has(today);

  // --- Current streak: walk back over scheduled days, stop at first miss. ---
  let current = 0;
  // If today is scheduled but not yet ticked, start from the previous day so an
  // in-progress day doesn't reset the streak.
  let cursor = scheduledToday && !completedToday ? addDays(today, -1) : today;
  for (let i = 0; i < MAX_LOOKBACK_DAYS; i++) {
    if (!isScheduledOn(habit.schedule, cursor)) {
      cursor = addDays(cursor, -1);
      continue;
    }
    if (done.has(cursor)) {
      current += 1;
      cursor = addDays(cursor, -1);
    } else {
      break;
    }
  }

  // --- Consecutive most-recent missed scheduled days (excluding in-progress). ---
  let misses = 0;
  let mcursor = scheduledToday && !completedToday ? addDays(today, -1) : today;
  for (let i = 0; i < MAX_LOOKBACK_DAYS; i++) {
    if (!isScheduledOn(habit.schedule, mcursor)) {
      mcursor = addDays(mcursor, -1);
      continue;
    }
    if (done.has(mcursor)) break;
    misses += 1;
    mcursor = addDays(mcursor, -1);
    // Stop early — for "never miss twice" we only care about 0/1/2+.
    if (misses >= 2) break;
  }

  // --- Longest streak over the habit's lifetime. ---
  const longest = computeLongest(habit, done, today);

  return {
    current,
    longest: Math.max(longest, current),
    atRisk: misses === 1,
    broken: misses >= 2,
    completedToday,
    scheduledToday,
  };
}

function computeLongest(habit: Habit, done: Set<string>, today: string): number {
  // Walk forward from the earlier of (created day, earliest completion) to today.
  const created = dayKey(habit.createdAt);
  let earliest = created;
  for (const d of done) if (d < earliest) earliest = d;

  let day = earliest;
  let run = 0;
  let best = 0;
  for (let i = 0; i < MAX_LOOKBACK_DAYS && day <= today; i++) {
    if (isScheduledOn(habit.schedule, day)) {
      if (done.has(day)) {
        run += 1;
        best = Math.max(best, run);
      } else if (day < today || (day === today && true)) {
        // A concluded scheduled miss resets the run. We treat `today` as not yet
        // concluded only for the *current* streak, not for historical longest.
        if (day !== today) run = 0;
      }
    }
    day = addDays(day, 1);
  }
  return best;
}

/** Total number of times the habit was completed (used for identity tally). */
export function totalCompletions(habitId: string, completions: Completion[]): number {
  return completions.reduce((n, c) => (c.habitId === habitId ? n + 1 : n), 0);
}

/**
 * Completion rate over the trailing `windowDays` scheduled days (0..1).
 * Excludes today if it is still in progress so the rate isn't unfairly dinged.
 */
export function completionRate(
  habit: Habit,
  completions: Completion[],
  windowDays = 30,
  today: string = todayKey(),
): number {
  const done = completedSet(habit.id, completions);
  const scheduledToday = isScheduledOn(habit.schedule, today);
  const completedToday = done.has(today);
  let scheduled = 0;
  let hit = 0;
  let day = today;
  for (let i = 0; i < windowDays; i++) {
    const inProgressToday = day === today && scheduledToday && !completedToday;
    if (isScheduledOn(habit.schedule, day) && !inProgressToday) {
      scheduled += 1;
      if (done.has(day)) hit += 1;
    }
    day = addDays(day, -1);
  }
  return scheduled === 0 ? 0 : hit / scheduled;
}
