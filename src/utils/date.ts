import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';
import { DayKey, Weekday } from '@/models/types';

dayjs.extend(isoWeek);

/** Calendar-day key in local time, e.g. "2026-06-15". */
export function dayKey(d: dayjs.Dayjs | Date | string = dayjs()): DayKey {
  return dayjs(d).format('YYYY-MM-DD');
}

export function today(): DayKey {
  return dayKey(dayjs());
}

export function addDays(key: DayKey, n: number): DayKey {
  return dayKey(dayjs(key).add(n, 'day'));
}

export function weekdayOf(key: DayKey): Weekday {
  return dayjs(key).day() as Weekday;
}

/** Start of the week (Sunday) for a given day, as a DayKey. */
export function weekStart(key: DayKey = today()): DayKey {
  const d = dayjs(key);
  return dayKey(d.subtract(d.day(), 'day'));
}

/** Inclusive list of day keys from `from` to `to`. */
export function dayRange(from: DayKey, to: DayKey): DayKey[] {
  const out: DayKey[] = [];
  let cur = dayjs(from);
  const end = dayjs(to);
  while (cur.isBefore(end) || cur.isSame(end, 'day')) {
    out.push(dayKey(cur));
    cur = cur.add(1, 'day');
  }
  return out;
}

export { dayjs };
