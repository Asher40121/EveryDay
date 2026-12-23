// Jordan: a fictional first-time budgeter. Every name and number here is made up.
import { daysLeft, goalPercent, leftToPlan, quietDays, sum } from "./money";

export type Bill = { id: string; name: string; amount: number; dueDay: number };
export type Line = { id: string; name: string; amount: number };
export type Txn = { id: string; payee: string; amount: number; suggested: string };

export const MONTH = { name: "October", short: "Oct", days: 31 } as const;
export const NEXT_MONTH = { name: "November", short: "Nov", days: 30 } as const;

/** The key days of the story, as days of October (Nov 1 is day 32). */
export const DAY = { start: 14, firstStep: 18, comeback: 27, monthEnd: 31, monthTwo: 32 } as const;

export const PERSON = { name: "Jordan", role: "nurse, paid every two weeks" } as const;

export const CHECKING_TODAY = 745;
export const PAYCHECK = { amount: 1680, day: 24 } as const;

export const BILLS: Bill[] = [
  { id: "car", name: "Car payment", amount: 310, dueDay: 20 },
  { id: "phone", name: "Phone", amount: 65, dueDay: 22 },
  { id: "electric", name: "Electric", amount: 95, dueDay: 25 },
  { id: "insurance", name: "Car insurance", amount: 120, dueDay: 27 },
  { id: "card", name: "Store card minimum", amount: 45, dueDay: 28 },
];

export const EVERYDAY: Line[] = [
  { id: "groceries", name: "Groceries", amount: 280 },
  { id: "gas", name: "Gas", amount: 100 },
  { id: "eating-out", name: "Eating out", amount: 60 },
  { id: "personal", name: "Personal", amount: 50 },
];

/** The late-October paycheck covers November 1 rent, the usual biweekly-pay puzzle. */
export const NEXT_RENT: Line = { id: "rent", name: "November rent (due Nov 1)", amount: 1150 };

export const INCOME = [CHECKING_TODAY, PAYCHECK.amount];
export const PLANNED_BEFORE_WIN = [...BILLS.map((b) => b.amount), ...EVERYDAY.map((e) => e.amount), NEXT_RENT.amount];

/** Money with no job yet after bills, everyday spending and rent: this becomes the first win. */
export const UNASSIGNED = leftToPlan(INCOME, PLANNED_BEFORE_WIN);

export const WIN = {
  target: UNASSIGNED,
  fund: { label: "Starter emergency fund", total: 1000 },
  debt: { label: "Store card", balance: 480 },
} as const;

export type WinChoice = "fund" | "debt";

export const FIRST_MOVE = 40;

export const NEW_TXNS: Txn[] = [
  { id: "t1", payee: "Corner Market", amount: 43.18, suggested: "Groceries" },
  { id: "t2", payee: "Fuel Stop", amount: 38, suggested: "Gas" },
];

export const COMEBACK = {
  lastActive: DAY.firstStep,
  checking: 1412.36,
  sortLaterCount: 11,
  over: { line: "Groceries", planned: 280, spent: 318 },
  cover: { line: "Eating out", planned: 60, spent: 12 },
} as const;

export const COMEBACK_QUIET = quietDays(COMEBACK.lastActive, DAY.comeback);
export const OVER_BY = COMEBACK.over.spent - COMEBACK.over.planned;

export const MONTH_TWO = {
  paychecks: [
    { day: 7, amount: 1680 },
    { day: 21, amount: 1680 },
  ],
  nextWin: 250,
} as const;

export const firstPlanDays = daysLeft(DAY.start, MONTH.days);
export const totalIncome = sum(INCOME);
export const fundPercentAfterWin = goalPercent(WIN.target, WIN.fund.total);

/** "Oct 14", "Nov 1": the date shown in the phone's status bar. */
export function dateLabel(day: number): string {
  return day > MONTH.days ? `${NEXT_MONTH.short} ${day - MONTH.days}` : `${MONTH.short} ${day}`;
}
