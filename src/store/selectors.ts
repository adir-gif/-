import { useMemo } from 'react';
import { Habit } from '@/models/types';
import { computeStreak } from '@/domain/streaks';
import { isScheduledOn } from '@/domain/streaks';
import { today } from '@/utils/date';
import { useAppStore } from './appStore';

/** Active (non-archived) habits, ordered. */
export function useActiveHabits(): Habit[] {
  const habits = useAppStore((s) => s.habits);
  return useMemo(
    () => habits.filter((h) => !h.archivedAt).sort((a, b) => a.order - b.order),
    [habits],
  );
}

/** Habits scheduled for today (used by the Today screen). */
export function useTodayHabits(): Habit[] {
  const active = useActiveHabits();
  const day = today();
  return useMemo(() => active.filter((h) => isScheduledOn(h.schedule, day)), [active, day]);
}

export function useHabit(id: string | undefined): Habit | undefined {
  return useAppStore((s) => s.habits.find((h) => h.id === id));
}

/** Streak status for a single habit, recomputed when completions change. */
export function useStreak(habit: Habit | undefined) {
  const completions = useAppStore((s) => s.completions);
  return useMemo(
    () => (habit ? computeStreak(habit, completions) : undefined),
    [habit, completions],
  );
}

export function useIsCompletedToday(habitId: string): boolean {
  const day = today();
  return useAppStore((s) =>
    s.completions.some((c) => c.habitId === habitId && c.date === day),
  );
}

export function useIdentities() {
  return useAppStore((s) => s.identities);
}

export function useSettings() {
  return useAppStore((s) => s.settings);
}
