import {
  compoundedDecline,
  compoundedGrowth,
  compoundingSeries,
} from '@/domain/compounding';
import { dailyIndex } from '@/domain/messages';

describe('compounding math (the 1% principle)', () => {
  it('starts at 1.0 on day zero', () => {
    expect(compoundedGrowth(0)).toBe(1);
    expect(compoundedDecline(0)).toBe(1);
  });

  it('1% better daily compounds to roughly 37.8x over a year', () => {
    expect(compoundedGrowth(365)).toBeCloseTo(37.78, 1);
  });

  it('1% worse daily decays toward near zero over a year', () => {
    expect(compoundedDecline(365)).toBeLessThan(0.03);
    expect(compoundedDecline(365)).toBeGreaterThan(0);
  });

  it('produces a series with the right length and endpoints', () => {
    const series = compoundingSeries(30);
    expect(series).toHaveLength(31);
    expect(series[0]).toEqual({ day: 0, growth: 1, decline: 1 });
    expect(series[30].growth).toBeGreaterThan(series[30].decline);
  });
});

describe('dailyIndex (deterministic daily message)', () => {
  it('always returns an index within range', () => {
    for (const day of ['2026-06-15', '2026-01-01', '2025-12-31']) {
      const idx = dailyIndex(day, 15);
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(15);
    }
  });

  it('is stable for the same day and varies across days', () => {
    expect(dailyIndex('2026-06-15', 15)).toBe(dailyIndex('2026-06-15', 15));
    const a = dailyIndex('2026-06-15', 15);
    const b = dailyIndex('2026-06-16', 15);
    // Not a hard guarantee, but these two should differ for our hash.
    expect(a === b && a === dailyIndex('2026-06-17', 15)).toBe(false);
  });

  it('handles an empty list safely', () => {
    expect(dailyIndex('2026-06-15', 0)).toBe(0);
  });
});
