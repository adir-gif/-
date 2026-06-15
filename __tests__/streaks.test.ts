import { computeStreak, completionRate, isScheduledOn } from '@/domain/streaks';
import { Completion, Habit, Schedule } from '@/models/types';
import { addDays, weekdayOf } from '@/utils/date';

const TODAY = '2026-06-15'; // a Monday

function makeHabit(schedule: Schedule, createdOffset = -60): Habit {
  return {
    id: 'h1',
    title: 'Test',
    type: 'build',
    intention: {},
    twoMinuteVersion: 'do a tiny version',
    schedule,
    order: 0,
    createdAt: addDays(TODAY, createdOffset) + 'T00:00:00.000Z',
  };
}

function completionsOn(habitId: string, offsets: number[]): Completion[] {
  return offsets.map((o, i) => ({
    id: `c${i}`,
    habitId,
    date: addDays(TODAY, o),
    createdAt: TODAY,
  }));
}

describe('isScheduledOn', () => {
  it('daily is always scheduled', () => {
    expect(isScheduledOn({ kind: 'daily' }, TODAY)).toBe(true);
  });
  it('weekdays respects the configured days', () => {
    const sat = addDays(TODAY, -2); // 2026-06-13 Saturday
    expect(weekdayOf(sat)).toBe(6);
    const sched: Schedule = { kind: 'weekdays', weekdays: [1, 2, 3, 4, 5] };
    expect(isScheduledOn(sched, TODAY)).toBe(true); // Monday
    expect(isScheduledOn(sched, sat)).toBe(false); // Saturday
  });
});

describe('computeStreak — current streak', () => {
  it('counts a clean run that includes today', () => {
    const habit = makeHabit({ kind: 'daily' });
    const completions = completionsOn(habit.id, [-4, -3, -2, -1, 0]);
    const s = computeStreak(habit, completions, TODAY);
    expect(s.current).toBe(5);
    expect(s.completedToday).toBe(true);
    expect(s.atRisk).toBe(false);
    expect(s.broken).toBe(false);
  });

  it('keeps the streak alive when today is scheduled but not yet done', () => {
    const habit = makeHabit({ kind: 'daily' });
    const completions = completionsOn(habit.id, [-3, -2, -1]); // not today
    const s = computeStreak(habit, completions, TODAY);
    expect(s.current).toBe(3); // counted up to yesterday
    expect(s.completedToday).toBe(false);
    expect(s.atRisk).toBe(false); // yesterday was done
  });
});

describe('computeStreak — never miss twice', () => {
  it('flags at-risk after a single missed scheduled day', () => {
    const habit = makeHabit({ kind: 'daily' });
    // Completed up to two days ago, missed yesterday, today still open.
    const completions = completionsOn(habit.id, [-4, -3, -2]);
    const s = computeStreak(habit, completions, TODAY);
    expect(s.atRisk).toBe(true);
    expect(s.broken).toBe(false);
    expect(s.current).toBe(0); // yesterday's miss reset the current run
  });

  it('marks the chain broken after two consecutive missed days', () => {
    const habit = makeHabit({ kind: 'daily' });
    // Completed up to three days ago, missed the last two scheduled days.
    const completions = completionsOn(habit.id, [-5, -4, -3]);
    const s = computeStreak(habit, completions, TODAY);
    expect(s.broken).toBe(true);
    expect(s.atRisk).toBe(false);
  });

  it('treats today-not-done as in progress, not a miss', () => {
    const habit = makeHabit({ kind: 'daily' });
    const completions = completionsOn(habit.id, [-2, -1]); // yesterday done
    const s = computeStreak(habit, completions, TODAY);
    expect(s.atRisk).toBe(false);
    expect(s.broken).toBe(false);
  });
});

describe('computeStreak — longest', () => {
  it('reports the best historical run', () => {
    const habit = makeHabit({ kind: 'daily' });
    // A 4-run, a gap, then a 2-run ending yesterday.
    const completions = completionsOn(habit.id, [-10, -9, -8, -7, -2, -1]);
    const s = computeStreak(habit, completions, TODAY);
    expect(s.longest).toBe(4);
  });
});

describe('computeStreak — weekday schedule ignores rest days', () => {
  it('does not break a streak across a weekend off-day', () => {
    const habit = makeHabit({ kind: 'weekdays', weekdays: [1, 2, 3, 4, 5] });
    // Fri (-3), Thu (-4) ... weekend (-1, -2) are not scheduled.
    const fri = addDays(TODAY, -3);
    expect(weekdayOf(fri)).toBe(5);
    const completions = completionsOn(habit.id, [-7, -6, -5, -4, -3]); // Mon–Fri prior week
    const s = computeStreak(habit, completions, TODAY);
    // Weekend isn't scheduled, so the run carries to "today not yet done".
    expect(s.current).toBe(5);
    expect(s.atRisk).toBe(false);
  });
});

describe('completionRate', () => {
  it('is 1.0 when every concluded scheduled day was completed', () => {
    const habit = makeHabit({ kind: 'daily' });
    const completions = completionsOn(habit.id, [-1, -2, -3, -4, -5]);
    // Today is in progress and excluded from the denominator.
    const rate = completionRate(habit, completions, 5, TODAY);
    expect(rate).toBeCloseTo(1, 5);
  });

  it('reflects partial completion', () => {
    const habit = makeHabit({ kind: 'daily' });
    const completions = completionsOn(habit.id, [-1, -3]); // 2 of last 4 concluded days
    const rate = completionRate(habit, completions, 5, TODAY);
    expect(rate).toBeGreaterThan(0);
    expect(rate).toBeLessThan(1);
  });
});
