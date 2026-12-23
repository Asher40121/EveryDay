// Pure money math for the prototype. No browser dependencies, so it's easy to test.

/** "$1,150" for whole dollars, "$43.18" when there are cents. Negative amounts get a leading minus. */
export function formatMoney(amount: number): string {
  const cents = Math.round(Math.abs(amount) * 100);
  const whole = cents % 100 === 0;
  const text = (cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  });
  return `${amount < 0 && cents > 0 ? "−" : ""}$${text}`;
}

/** Days left in the month, counting today. Starting on the 14th of a 31-day month leaves 18 days. */
export function daysLeft(today: number, daysInMonth: number): number {
  if (today < 1 || today > daysInMonth) throw new RangeError("today must be a day of the month");
  return daysInMonth - today + 1;
}

export const sum = (amounts: readonly number[]): number =>
  Math.round(amounts.reduce((total, n) => total + n, 0) * 100) / 100;

/** Zero-based budgeting: money coming in minus money given a job. Zero means every dollar has a job. */
export function leftToPlan(income: readonly number[], planned: readonly number[]): number {
  return Math.round((sum(income) - sum(planned)) * 100) / 100;
}

/** Whole-number percent toward a goal, kept between 0 and 100. */
export function goalPercent(saved: number, target: number): number {
  if (target <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((saved / target) * 100)));
}

/** Days since the person last did something in the app (today minus the last active day). */
export function quietDays(lastActiveDay: number, today: number): number {
  return Math.max(0, today - lastActiveDay);
}

/** After this many quiet days, the app offers a comeback instead of a backlog. */
export const COMEBACK_AFTER_DAYS = 7;

export const needsComeback = (quiet: number, threshold = COMEBACK_AFTER_DAYS): boolean => quiet >= threshold;

/** Items due on or after a given day of the month: what's still ahead. */
export function stillAhead<T extends { dueDay: number }>(items: readonly T[], today: number): T[] {
  return items.filter((item) => item.dueDay >= today).sort((a, b) => a.dueDay - b.dueDay);
}
