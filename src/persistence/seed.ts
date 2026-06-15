import { Completion, Habit, Identity, Reflection } from '@/models/types';
import { createId } from '@/utils/ids';
import { addDays, today, weekStart, weekdayOf } from '@/utils/date';

/**
 * Sample data for first-run demos and the "Load sample data" toggle in Settings.
 * Completions are generated *relative to today* so the demo always shows a live
 * streak and a realistic "at risk" (never-miss-twice) state. All copy original.
 */
export interface SeedBundle {
  identities: Identity[];
  habits: Habit[];
  completions: Completion[];
  reflections: Reflection[];
}

export function buildSeed(): SeedBundle {
  const now = new Date().toISOString();
  const t = today();

  const identity: Identity = {
    id: createId('idn'),
    statement: 'I am someone who looks after my body and my mind, one small step at a time.',
    createdAt: now,
  };

  const move: Habit = {
    id: createId('hab'),
    title: 'Move my body',
    type: 'build',
    identityId: identity.id,
    intention: { time: 'after my morning coffee', location: 'the front door' },
    twoMinuteVersion: 'Put my shoes on and step outside for two minutes.',
    cue: 'The moment I finish my morning coffee.',
    schedule: { kind: 'daily' },
    attractivenessNote: 'Only listen to my favourite playlist while I walk.',
    frictionNote: 'Leave my walking shoes by the door the night before.',
    rewardNote: 'Tick the chain and notice how awake I feel.',
    order: 0,
    createdAt: addDays(t, -20) + 'T08:00:00.000Z',
  };

  const read: Habit = {
    id: createId('hab'),
    title: 'Read before sleep',
    type: 'build',
    identityId: identity.id,
    intention: { time: '10pm', location: 'my bed' },
    twoMinuteVersion: 'Open the book and read a single page.',
    cue: 'As soon as I plug my phone in to charge.',
    stackAfterHabitId: move.id,
    schedule: { kind: 'daily' },
    attractivenessNote: 'Keep a book I am genuinely curious about on the pillow.',
    frictionNote: 'Charge my phone across the room, not by the bed.',
    rewardNote: 'A calmer mind and an easier time falling asleep.',
    order: 1,
    createdAt: addDays(t, -14) + 'T21:00:00.000Z',
  };

  const breathe: Habit = {
    id: createId('hab'),
    title: 'Mindful minute',
    type: 'build',
    identityId: identity.id,
    intention: { time: 'after I sit at my desk', location: 'my workspace' },
    twoMinuteVersion: 'Take ten slow breaths before opening my laptop.',
    cue: 'The moment I sit down to start work.',
    schedule: { kind: 'weekdays', weekdays: [1, 2, 3, 4, 5] },
    rewardNote: 'Begin the day deliberately instead of reactively.',
    order: 2,
    createdAt: addDays(t, -10) + 'T09:00:00.000Z',
  };

  const scroll: Habit = {
    id: createId('hab'),
    title: 'Late-night scrolling',
    type: 'break',
    identityId: identity.id,
    intention: { time: 'after 10pm', location: 'the bedroom' },
    twoMinuteVersion: 'Park the phone on its charger in another room for two minutes — then decide.',
    schedule: { kind: 'daily' },
    breakingPlan: {
      makeInvisible: 'Charge the phone outside the bedroom so it is out of sight.',
      makeUnattractive: 'Notice that the feed leaves me wired, not rested.',
      makeDifficult: 'Log out of the apps so re-opening takes real effort.',
      makeUnsatisfying: 'Tell a friend I am cutting it — and report back each morning.',
    },
    order: 3,
    createdAt: addDays(t, -8) + 'T22:00:00.000Z',
  };

  const completions: Completion[] = [];
  const tick = (habitId: string, dayOffset: number) =>
    completions.push({
      id: createId('cmp'),
      habitId,
      date: addDays(t, dayOffset),
      createdAt: now,
    });

  // "Move my body": a healthy 7-day run, today still open (ready to check off).
  for (let d = -7; d <= -1; d++) tick(move.id, d);

  // "Read before sleep": completed up to two days ago, MISSED yesterday →
  // shows the never-miss-twice "at risk" recovery nudge. Today still open.
  for (let d = -6; d <= -2; d++) tick(read.id, d);

  // "Mindful minute": completed on recent weekdays.
  for (let d = -9; d <= -1; d++) {
    const key = addDays(t, d);
    const wd = weekdayOf(key);
    if (wd >= 1 && wd <= 5) tick(breathe.id, d);
  }

  // "Late-night scrolling" (break): several clean days logged.
  for (let d = -5; d <= -1; d++) tick(scroll.id, d);

  const reflection: Reflection = {
    id: createId('rfl'),
    weekStartDate: weekStart(addDays(t, -7)),
    answers: [
      { promptKey: 'wins', answer: 'Walking became automatic — I barely think about it now.' },
      { promptKey: 'friction', answer: 'Reading slipped on the nights I scrolled in bed.' },
      { promptKey: 'next', answer: 'Charge the phone in the hallway every night this week.' },
    ],
    createdAt: now,
  };

  return {
    identities: [identity],
    habits: [move, read, breathe, scroll],
    completions,
    reflections: [reflection],
  };
}
