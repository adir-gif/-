/**
 * Deterministic daily micro-message picker. Given a day key and the number of
 * available messages, returns a stable index so the user sees one consistent
 * message all day, and a different one tomorrow. Pure + testable.
 */
export function dailyIndex(dayKey: string, length: number): number {
  if (length <= 0) return 0;
  // Simple stable string hash (djb2-ish) over the day key.
  let h = 5381;
  for (let i = 0; i < dayKey.length; i++) {
    h = (h * 33 + dayKey.charCodeAt(i)) >>> 0;
  }
  return h % length;
}
