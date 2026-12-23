import { describe, expect, it } from "vitest";
import { daysLeft, formatMoney, goalPercent, leftToPlan, needsComeback, quietDays, stillAhead } from "@/lib/money";
import { BILLS, COMEBACK_QUIET, DAY, FIRST_MOVE, NEW_TXNS, UNASSIGNED, WIN, dateLabel, firstPlanDays } from "@/lib/scenario";
import { STEP_COUNT, TIME_STOPS, initialState, nextStep, presetFor, reduce, stepOf, type State } from "@/lib/flow";

describe("money math", () => {
  it("formats whole dollars, cents and negatives", () => {
    expect(formatMoney(1150)).toBe("$1,150");
    expect(formatMoney(43.18)).toBe("$43.18");
    expect(formatMoney(-38)).toBe("−$38");
    expect(formatMoney(0)).toBe("$0");
  });
  it("counts days left including today", () => {
    expect(daysLeft(14, 31)).toBe(18);
    expect(daysLeft(1, 30)).toBe(30);
    expect(daysLeft(31, 31)).toBe(1);
    expect(() => daysLeft(0, 31)).toThrow();
  });
  it("computes money left to plan without float drift", () => {
    expect(leftToPlan([0.1, 0.2], [0.3])).toBe(0);
    expect(leftToPlan([100], [140])).toBe(-40);
  });
  it("keeps goal percent between 0 and 100", () => {
    expect(goalPercent(40, 150)).toBe(27);
    expect(goalPercent(200, 150)).toBe(100);
    expect(goalPercent(10, 0)).toBe(0);
  });
  it("offers a comeback after 7 quiet days", () => {
    expect(quietDays(18, 27)).toBe(9);
    expect(needsComeback(6)).toBe(false);
    expect(needsComeback(7)).toBe(true);
  });
  it("lists only bills still ahead, in date order", () => {
    expect(stillAhead(BILLS, 26).map((b) => b.id)).toEqual(["insurance", "card"]);
  });
});

describe("Jordan's scenario", () => {
  it("starts mid-month with 18 days to plan", () => {
    expect(firstPlanDays).toBe(18);
  });
  it("has exactly the first win left after bills, everyday spending and rent", () => {
    expect(UNASSIGNED).toBe(150);
    expect(WIN.target).toBe(150);
  });
  it("goes quiet long enough to trigger the comeback", () => {
    expect(needsComeback(COMEBACK_QUIET)).toBe(true);
  });
  it("labels dates across the month boundary", () => {
    expect(dateLabel(14)).toBe("Oct 14");
    expect(dateLabel(DAY.monthTwo)).toBe("Nov 1");
  });
});

const run = (state: State, ...actions: Parameters<typeof reduce>[1][]) => actions.reduce(reduce, state);

describe("flow", () => {
  it("walks the whole story by tapping, from the 14th to month two", () => {
    let s = run(initialState(), { type: "start" }, { type: "setupDone" }, { type: "chooseWin", win: "debt" }, { type: "lockWin" });
    expect(s.screen).toBe("home");
    expect(s.win).toBe("debt");
    expect(nextStep(s).kind).toBe("review");

    s = run(s, { type: "openReview" }, ...NEW_TXNS.map((t) => ({ type: "confirmTxn" as const, id: t.id })));
    expect(s.screen).toBe("home");
    const move = nextStep(s);
    expect(move).toMatchObject({ kind: "move", amount: FIRST_MOVE });

    s = run(s, { type: "move", amount: FIRST_MOVE });
    expect(nextStep(s).kind).toBe("wait");

    s = run(s, { type: "jump", step: 7 });
    expect(s.win).toBe("debt"); // jumping keeps the chosen win
    s = run(s, { type: "comebackNext" }, { type: "comebackNext" }, { type: "comebackNext" }, { type: "adjust" }, { type: "comebackDone" });
    expect(s.screen).toBe("home");
    expect(nextStep(s)).toMatchObject({ kind: "move", amount: WIN.target - FIRST_MOVE });

    s = run(s, { type: "move", amount: WIN.target - FIRST_MOVE });
    expect(s.saved).toBe(WIN.target);
    expect(nextStep(s).kind).toBe("won");

    s = run(s, { type: "toMonthEnd" }, { type: "freshStart" });
    expect(s.screen).toBe("monthTwo");
    expect(stepOf(s)).toBe(9);
  });

  it("ignores a purchase confirmed twice and never saves past the goal", () => {
    let s = presetFor(5);
    s = run(s, { type: "confirmTxn", id: "t1" }, { type: "confirmTxn", id: "t1" });
    expect(s.reviewed).toEqual(["t1"]);
    s = run(presetFor(7), { type: "move", amount: 999 });
    expect(s.saved).toBe(WIN.target);
  });

  it("maps every preset back to its own step", () => {
    for (let step = 1; step <= STEP_COUNT; step++) expect(stepOf(presetFor(step))).toBe(step);
    expect(() => presetFor(10)).toThrow();
  });

  it("time stops point at steps that start on that day", () => {
    for (const stop of TIME_STOPS) expect(presetFor(stop.step).day).toBe(stop.day);
  });
});
