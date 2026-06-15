/**
 * The four laws of behavior change are the design backbone of Cairn. We teach
 * them in our own original wording (see i18n keys `laws.*`); this module only
 * defines their *structure* so the habit editor can render the right helper
 * prompts for building vs. breaking a habit.
 *
 * Building a good habit:   make it obvious, attractive, easy, satisfying.
 * Breaking a bad habit:    make it invisible, unattractive, difficult, unsatisfying.
 */

export type BuildLawKey = 'obvious' | 'attractive' | 'easy' | 'satisfying';
export type BreakLawKey = 'invisible' | 'unattractive' | 'difficult' | 'unsatisfying';

export interface LawSpec<K extends string> {
  /** Law number 1–4. */
  law: number;
  /** i18n key suffix; full keys are `laws.build.<key>.title` / `.prompt`. */
  key: K;
  /** Which Habit field this law's note maps to, if any. */
  field?: 'cue' | 'attractivenessNote' | 'frictionNote' | 'rewardNote';
}

export const BUILD_LAWS: LawSpec<BuildLawKey>[] = [
  { law: 1, key: 'obvious', field: 'cue' },
  { law: 2, key: 'attractive', field: 'attractivenessNote' },
  { law: 3, key: 'easy', field: 'frictionNote' },
  { law: 4, key: 'satisfying', field: 'rewardNote' },
];

export const BREAK_LAWS: LawSpec<BreakLawKey>[] = [
  { law: 1, key: 'invisible' },
  { law: 2, key: 'unattractive' },
  { law: 3, key: 'difficult' },
  { law: 4, key: 'unsatisfying' },
];

/** Maps a breaking-law key to the BreakingPlan field it edits. */
export const BREAK_LAW_FIELD: Record<BreakLawKey, keyof import('@/models/types').BreakingPlan> = {
  invisible: 'makeInvisible',
  unattractive: 'makeUnattractive',
  difficult: 'makeDifficult',
  unsatisfying: 'makeUnsatisfying',
};
