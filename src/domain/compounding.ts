/**
 * The "1% principle": tiny, consistent improvements compound; small slips
 * compound the other way. These pure helpers power the compounding-growth chart
 * and the identity-reinforcement tally. (Original framing — no book text.)
 */

export const GROWTH_RATE = 0.01;

/** Value after `days` of +1% / day, starting from 1.0. */
export function compoundedGrowth(days: number, rate = GROWTH_RATE): number {
  return Math.pow(1 + rate, days);
}

/** Value after `days` of -1% / day — the cost of standing still. */
export function compoundedDecline(days: number, rate = GROWTH_RATE): number {
  return Math.pow(1 - rate, days);
}

export interface CompoundingPoint {
  day: number;
  growth: number;
  decline: number;
}

/** A series of {growth, decline} points for charting over `days`. */
export function compoundingSeries(days: number, rate = GROWTH_RATE): CompoundingPoint[] {
  const out: CompoundingPoint[] = [];
  for (let day = 0; day <= days; day++) {
    out.push({
      day,
      growth: compoundedGrowth(day, rate),
      decline: compoundedDecline(day, rate),
    });
  }
  return out;
}

/**
 * Maps a number of completed reps to a "growth multiplier" for the user's
 * progress view — a motivating, illustrative figure (not a literal measurement).
 */
export function growthFromReps(reps: number, rate = GROWTH_RATE): number {
  return compoundedGrowth(reps, rate);
}
