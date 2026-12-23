// The prototype's state machine: which screen is showing, what day it is, and what Jordan has done.
// Pure functions only, so every transition and presenter jump can be tested.
import { DAY, FIRST_MOVE, NEW_TXNS, WIN, type WinChoice } from "./scenario";

export type Screen =
  | "welcome"
  | "setup"
  | "win"
  | "home"
  | "review"
  | "reminder"
  | "comeback"
  | "monthEnd"
  | "monthTwo";

/** Comeback stages: 0 welcome back, 1 confirm balance, 2 bills ahead, 3 adjust, 4 done. */
export type ComebackStage = 0 | 1 | 2 | 3 | 4;

export type State = {
  screen: Screen;
  day: number;
  win: WinChoice;
  saved: number;
  reviewed: string[];
  comebackStage: ComebackStage;
  adjusted: boolean;
  /** A short celebration message shown once after an action. */
  toast: string | null;
};

export type Action =
  | { type: "start" }
  | { type: "setupDone" }
  | { type: "chooseWin"; win: WinChoice }
  | { type: "lockWin" }
  | { type: "openReview" }
  | { type: "confirmTxn"; id: string }
  | { type: "move"; amount: number }
  | { type: "openComeback" }
  | { type: "comebackNext" }
  | { type: "adjust" }
  | { type: "comebackDone" }
  | { type: "toMonthEnd" }
  | { type: "freshStart" }
  | { type: "dismissToast" }
  | { type: "jump"; step: number };

const base: State = {
  screen: "welcome",
  day: DAY.start,
  win: "fund",
  saved: 0,
  reviewed: [],
  comebackStage: 0,
  adjusted: false,
  toast: null,
};

export const initialState = (): State => ({ ...base });

const allReviewed = NEW_TXNS.map((t) => t.id);

/** The state each presenter step starts from. Steps are numbered 1 to 9. */
export function presetFor(step: number, win: WinChoice = "fund"): State {
  const s = { ...base, win };
  switch (step) {
    case 1: return s;
    case 2: return { ...s, screen: "setup" };
    case 3: return { ...s, screen: "win" };
    case 4: return { ...s, screen: "home", day: DAY.firstStep };
    case 5: return { ...s, screen: "review", day: DAY.firstStep };
    case 6: return { ...s, screen: "reminder", day: DAY.comeback, saved: FIRST_MOVE, reviewed: allReviewed };
    case 7: return { ...s, screen: "comeback", day: DAY.comeback, saved: FIRST_MOVE, reviewed: allReviewed };
    case 8: return { ...s, screen: "monthEnd", day: DAY.monthEnd, saved: WIN.target, reviewed: allReviewed, comebackStage: 4, adjusted: true };
    case 9: return { ...s, screen: "monthTwo", day: DAY.monthTwo, saved: WIN.target, reviewed: allReviewed, comebackStage: 4, adjusted: true };
    default: throw new RangeError(`No step ${step}`);
  }
}

export const STEP_COUNT = 9;

/** Which presenter step a state belongs to, so the panel can follow along as someone taps. */
export function stepOf(state: State): number {
  switch (state.screen) {
    case "welcome": return 1;
    case "setup": return 2;
    case "win": return 3;
    case "home": return state.day >= DAY.comeback ? 7 : state.reviewed.length === NEW_TXNS.length ? 5 : 4;
    case "review": return 5;
    case "reminder": return 6;
    case "comeback": return 7;
    case "monthEnd": return 8;
    case "monthTwo": return 9;
  }
}

export type NextStep =
  | { kind: "review"; title: string; detail: string }
  | { kind: "move"; amount: number; title: string; detail: string }
  | { kind: "wait"; title: string; detail: string }
  | { kind: "won"; title: string; detail: string };

/** The single most useful thing to do next: the card that replaces the blank budget. */
export function nextStep(state: State): NextStep {
  const remaining = WIN.target - state.saved;
  if (state.reviewed.length < NEW_TXNS.length) {
    const left = NEW_TXNS.length - state.reviewed.length;
    return { kind: "review", title: `Check ${left} new purchase${left === 1 ? "" : "s"}`, detail: "About 30 seconds" };
  }
  if (remaining <= 0) {
    return { kind: "won", title: "Your first win is in", detail: "October wraps up on the 31st. Nice work." };
  }
  if (state.day < DAY.comeback && state.saved >= FIRST_MOVE) {
    return { kind: "wait", title: "You're set until payday", detail: "Next step on Oct 24: give your paycheck a job." };
  }
  const amount = state.day < DAY.comeback ? FIRST_MOVE : remaining;
  const finish = amount === remaining;
  return {
    kind: "move",
    amount,
    title: finish ? `Move $${amount} to finish your first win` : `Move $${amount} toward your first win`,
    detail: finish ? "That's the whole goal." : "Start small. It all counts.",
  };
}

export function reduce(state: State, action: Action): State {
  switch (action.type) {
    case "start": return { ...state, screen: "setup" };
    case "setupDone": return { ...state, screen: "win" };
    case "chooseWin": return { ...state, win: action.win };
    case "lockWin":
      return { ...state, screen: "home", day: DAY.firstStep, toast: "First win locked in. Here's your plan." };
    case "openReview": return { ...state, screen: "review" };
    case "confirmTxn": {
      if (state.reviewed.includes(action.id)) return state;
      const reviewed = [...state.reviewed, action.id];
      const done = reviewed.length === NEW_TXNS.length;
      return { ...state, reviewed, screen: done ? "home" : "review", toast: done ? "All caught up." : null };
    }
    case "move": {
      const saved = Math.min(WIN.target, state.saved + action.amount);
      const toast = saved >= WIN.target ? "First win complete! 🎉" : `$${saved} is in. That's real money.`;
      return { ...state, saved, toast };
    }
    case "openComeback": return { ...state, screen: "comeback", comebackStage: 0 };
    case "comebackNext":
      return { ...state, comebackStage: Math.min(4, state.comebackStage + 1) as ComebackStage };
    case "adjust": return { ...state, adjusted: true };
    case "comebackDone":
      return { ...state, screen: "home", comebackStage: 4, toast: "You're back on track." };
    case "toMonthEnd": return { ...state, screen: "monthEnd", day: DAY.monthEnd };
    case "freshStart": return { ...state, screen: "monthTwo", day: DAY.monthTwo, toast: "November is planned." };
    case "dismissToast": return { ...state, toast: null };
    case "jump": return presetFor(action.step, state.win);
  }
}

/** Demo time controls: each date jumps to the step where that day's story begins. */
export const TIME_STOPS: { day: number; step: number }[] = [
  { day: DAY.start, step: 1 },
  { day: DAY.firstStep, step: 4 },
  { day: DAY.comeback, step: 6 },
  { day: DAY.monthEnd, step: 8 },
  { day: DAY.monthTwo, step: 9 },
];

