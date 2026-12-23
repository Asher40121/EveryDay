"use client";
// The phone app's screens. Everything shown is Jordan's fictional data from lib/scenario.
import type { Dispatch } from "react";
import { nextStep, type Action, type State } from "@/lib/flow";
import { daysLeft, formatMoney, goalPercent, stillAhead, sum } from "@/lib/money";
import {
  BILLS, CHECKING_TODAY, COMEBACK, COMEBACK_QUIET, DAY, EVERYDAY, MONTH, MONTH_TWO, NEW_TXNS, NEXT_MONTH, NEXT_RENT,
  OVER_BY, PAYCHECK, PERSON, UNASSIGNED, WIN, dateLabel, firstPlanDays, totalIncome, type WinChoice,
} from "@/lib/scenario";
import { AppMark, Card, Check, Kicker, Primary, Progress, Row, Secondary } from "./ui";

type Props = { state: State; dispatch: Dispatch<Action> };

const billsTotal = sum(BILLS.map((b) => b.amount));
const everydayTotal = sum(EVERYDAY.map((e) => e.amount));

function Screen({ children }: { children: React.ReactNode }) {
  return <div className="rise flex min-h-full flex-col gap-4 px-5 pt-3 pb-6">{children}</div>;
}

function AppBar({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <AppMark />
      <div>
        <p className="text-sm leading-tight font-semibold">{title}</p>
        {sub && <p className="text-xs text-muted">{sub}</p>}
      </div>
    </div>
  );
}

export function Welcome({ dispatch }: Props) {
  const points = ["3 quick questions", `A plan for the ${firstPlanDays} days left`, `Your first win by ${MONTH.short} ${MONTH.days}`];
  return (
    <Screen>
      <AppBar title="My Plan" />
      <div className="mt-6 flex-1">
        <h2 className="text-[28px] leading-tight font-bold">
          Let&rsquo;s plan the {firstPlanDays} days left in {MONTH.name}.
        </h2>
        <p className="mt-3 text-base text-muted">No need to wait for the 1st. You&rsquo;re not behind. You&rsquo;re starting.</p>
        <ul className="mt-6 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-3">
              <span className="grid size-7 place-items-center rounded-full bg-accent-soft text-accent"><Check className="size-4" /></span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <Primary onClick={() => dispatch({ type: "start" })}>Let&rsquo;s go</Primary>
      <p className="text-center text-xs text-muted">About 5 minutes</p>
    </Screen>
  );
}

function Answer({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <Card>
      <p className="text-sm text-muted">{q}</p>
      <div className="mt-1.5">{children}</div>
    </Card>
  );
}

export function Setup({ dispatch }: Props) {
  return (
    <Screen>
      <AppBar title="Quick setup" sub="Filled in with Jordan's answers" />
      <Answer q="1. What's in checking right now?">
        <p className="text-2xl font-bold tabular-nums">{formatMoney(CHECKING_TODAY)}</p>
      </Answer>
      <Answer q="2. When's your next paycheck?">
        <p className="text-2xl font-bold tabular-nums">
          {formatMoney(PAYCHECK.amount)} <span className="text-base font-medium text-muted">on {MONTH.short} {PAYCHECK.day}</span>
        </p>
      </Answer>
      <Answer q="3. Which bills are still due?">
        <ul className="text-sm">
          {[...BILLS, { ...NEXT_RENT, dueDay: 0 }].map((b) => (
            <li key={b.id} className="flex justify-between border-b border-line py-1.5 last:border-0">
              <span>{b.name}{b.dueDay > 0 && <span className="text-muted"> · {MONTH.short} {b.dueDay}</span>}</span>
              <span className="tabular-nums">{formatMoney(b.amount)}</span>
            </li>
          ))}
        </ul>
      </Answer>
      <Card className="bg-surface-2">
        <Row label="Coming in" value={formatMoney(totalIncome)} />
        <Row label="Bills and rent" value={`−${formatMoney(billsTotal + NEXT_RENT.amount)}`} />
        <Row label={`Everyday spending, ${firstPlanDays} days`} value={`−${formatMoney(everydayTotal)}`} />
        <div className="mt-1 border-t border-line pt-1">
          <Row strong label="No job yet" value={formatMoney(UNASSIGNED)} />
        </div>
      </Card>
      <Primary onClick={() => dispatch({ type: "setupDone" })}>Looks right</Primary>
    </Screen>
  );
}

const WIN_OPTIONS: { id: WinChoice; title: string; body: string; tag?: string }[] = [
  {
    id: "fund",
    title: "Starter emergency fund",
    body: `${formatMoney(UNASSIGNED)} of ${formatMoney(WIN.fund.total)}. Covers a flat tire or a co-pay without a credit card.`,
    tag: "Suggested",
  },
  {
    id: "debt",
    title: "Extra on the store card",
    body: `${formatMoney(UNASSIGNED)} off a ${formatMoney(WIN.debt.balance)} balance, on top of the minimum.`,
  },
];

export function PickWin({ state, dispatch }: Props) {
  return (
    <Screen>
      <AppBar title="Your first win" />
      <div>
        <h2 className="text-2xl leading-tight font-bold">You have {formatMoney(UNASSIGNED)} with no job yet.</h2>
        <p className="mt-2 text-muted">Give it the best job. This is your first win for {MONTH.name}.</p>
      </div>
      <fieldset className="space-y-3">
        <legend className="sr-only">Choose your first win</legend>
        {WIN_OPTIONS.map((o) => {
          const on = state.win === o.id;
          return (
            <label
              key={o.id}
              className={`block cursor-pointer rounded-2xl border-2 p-4 transition ${on ? "border-accent bg-accent-soft" : "border-line bg-surface"}`}
            >
              <input
                type="radio"
                name="win"
                className="sr-only"
                checked={on}
                onChange={() => dispatch({ type: "chooseWin", win: o.id })}
              />
              <span className="flex items-center justify-between gap-2">
                <span className="font-semibold">{o.title}</span>
                {o.tag && <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-accent-ink">{o.tag}</span>}
              </span>
              <span className="mt-1 block text-sm text-muted">{o.body}</span>
            </label>
          );
        })}
      </fieldset>
      <div className="flex-1" />
      <p className="text-center text-xs text-muted">You&rsquo;ll move it in small steps. We&rsquo;ll remind you.</p>
      <Primary onClick={() => dispatch({ type: "lockWin" })}>Lock in my first win</Primary>
    </Screen>
  );
}

function GoalCard({ state }: { state: State }) {
  const pct = goalPercent(state.saved, WIN.target);
  return (
    <Card>
      <div className="flex items-baseline justify-between">
        <p className="font-semibold">First win</p>
        <p className="text-sm text-muted">{state.win === "fund" ? "Emergency fund" : "Store card"}</p>
      </div>
      <p className="mt-1 text-2xl font-bold tabular-nums">
        {formatMoney(state.saved)} <span className="text-base font-medium text-muted">of {formatMoney(WIN.target)}</span>
      </p>
      <div className="mt-2"><Progress value={pct} label="First win progress" /></div>
    </Card>
  );
}

function PlanCard() {
  const groups = [
    { name: "Bills", amount: billsTotal },
    { name: "Everyday", amount: everydayTotal },
    { name: "November rent", amount: NEXT_RENT.amount },
    { name: "First win", amount: WIN.target },
  ];
  return (
    <Card>
      <div className="flex items-center justify-between">
        <p className="font-semibold">{MONTH.name} plan</p>
        <p className="flex items-center gap-1 text-sm font-semibold text-accent"><Check className="size-4" /> Every dollar has a job</p>
      </div>
      <div className="mt-2 text-sm">
        {groups.map((g) => <Row key={g.name} label={g.name} value={formatMoney(g.amount)} />)}
        <div className="mt-1 border-t border-line pt-1">
          <Row strong label="Left to plan" value="$0" />
        </div>
      </div>
    </Card>
  );
}

export function Home({ state, dispatch }: Props) {
  const step = nextStep(state);
  const left = daysLeft(state.day, MONTH.days);
  const back = state.day >= DAY.comeback;
  return (
    <Screen>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-muted">Hi {PERSON.name}</p>
          <h2 className="text-2xl font-bold">{MONTH.name}</h2>
        </div>
        <p className="text-sm text-muted">{left} day{left === 1 ? "" : "s"} left</p>
      </div>

      <div className="rounded-2xl bg-accent-soft p-4">
        <Kicker>{step.kind === "won" ? "Done" : "Next step"}</Kicker>
        <p className="mt-1 text-lg leading-snug font-semibold">{step.title}</p>
        <p className="mt-0.5 text-sm text-muted">{step.detail}</p>
        {step.kind === "review" && <Primary className="mt-3" onClick={() => dispatch({ type: "openReview" })}>Check them</Primary>}
        {step.kind === "move" && (
          <Primary className="mt-3" onClick={() => dispatch({ type: "move", amount: step.amount })}>
            Move {formatMoney(step.amount)}
          </Primary>
        )}
        {step.kind === "won" && (
          <Primary className="mt-3" onClick={() => dispatch({ type: "toMonthEnd" })}>See how {MONTH.name} ends</Primary>
        )}
      </div>

      <GoalCard state={state} />
      {back && (
        <p className="rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-muted">
          <span className="font-semibold text-ink">{COMEBACK.sortLaterCount} purchases in Sort later.</span> Saved. Sort them anytime, or never.
        </p>
      )}
      <PlanCard />
    </Screen>
  );
}

export function Review({ state, dispatch }: Props) {
  return (
    <Screen>
      <AppBar title={`New purchases · ${dateLabel(state.day)}`} />
      <div>
        <h2 className="text-2xl font-bold">Check {NEW_TXNS.length} new purchases</h2>
        <p className="mt-1 text-muted">Tap to confirm. You stay in control of every dollar.</p>
      </div>
      <ul className="space-y-3">
        {NEW_TXNS.map((t) => {
          const done = state.reviewed.includes(t.id);
          return (
            <li key={t.id}>
              <Card className={done ? "opacity-60" : ""}>
                <div className="flex items-baseline justify-between">
                  <p className="font-semibold">{t.payee}</p>
                  <p className="font-semibold tabular-nums">{formatMoney(t.amount)}</p>
                </div>
                <p className="mt-0.5 text-sm text-muted">Suggested budget line: <span className="font-medium text-ink">{t.suggested}</span></p>
                {done ? (
                  <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-accent"><Check className="size-4" /> Confirmed</p>
                ) : (
                  <Primary className="mt-3 py-2.5 text-sm" onClick={() => dispatch({ type: "confirmTxn", id: t.id })}>
                    Confirm {t.suggested}
                  </Primary>
                )}
              </Card>
            </li>
          );
        })}
      </ul>
    </Screen>
  );
}

export function Reminder({ state, dispatch }: Props) {
  const remaining = WIN.target - state.saved;
  return (
    <div className="rise flex min-h-full flex-col items-center px-4 pt-10 pb-8 text-white" style={{ background: "var(--lock)" }}>
      <p className="text-sm opacity-80">{MONTH.name} {DAY.comeback}</p>
      <p className="text-7xl font-semibold tracking-tight">9:41</p>
      <button
        type="button"
        onClick={() => dispatch({ type: "openComeback" })}
        className="mt-10 w-full rounded-3xl bg-white/85 p-3.5 text-left text-[#1f1d1a] shadow-lg backdrop-blur transition active:scale-[0.98]"
      >
        <span className="flex items-center gap-2 text-xs text-[#5e5850]">
          <AppMark className="size-5 rounded-md" /> MY PLAN <span className="ml-auto">now</span>
        </span>
        <span className="mt-1.5 block font-semibold">You&rsquo;re {formatMoney(remaining)} from your first {formatMoney(WIN.target)} win.</span>
        <span className="block text-sm">Pick up where you are. About 3 minutes.</span>
      </button>
      <p className="mt-auto text-xs opacity-70">Tap the notification · {COMEBACK_QUIET} days since Jordan last opened the app</p>
    </div>
  );
}

function StepDots({ at }: { at: number }) {
  return (
    <div className="flex items-center gap-2" aria-label={`Step ${at} of 3`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= at ? "bg-accent" : "bg-surface-2"}`} />
      ))}
    </div>
  );
}

function SortLater() {
  return (
    <p className="rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-muted">
      <span className="font-semibold text-ink">{COMEBACK.sortLaterCount} older purchases</span> ({MONTH.short} {DAY.firstStep + 1}–{DAY.comeback - 1}) are in
      Sort later. They&rsquo;re saved. You don&rsquo;t need them to get back on track.
    </p>
  );
}

export function Comeback({ state, dispatch }: Props) {
  const next = () => dispatch({ type: "comebackNext" });
  const s = state.comebackStage;
  if (s === 0) {
    return (
      <Screen>
        <AppBar title="My Plan" />
        <div className="mt-4 flex-1">
          <h2 className="text-[28px] leading-tight font-bold">Welcome back, {PERSON.name}.</h2>
          <p className="mt-3 text-muted">
            Life happens. {COMEBACK_QUIET} days away doesn&rsquo;t undo anything. Let&rsquo;s pick up where you are, not where you left off.
          </p>
          <ol className="mt-6 space-y-3">
            {["Confirm today's balance", "Check the bills still ahead", "Adjust the rest of October"].map((t, i) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid size-7 place-items-center rounded-full bg-accent-soft text-sm font-semibold text-accent">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">Your first win: {formatMoney(state.saved)} of {formatMoney(WIN.target)}. Still yours.</p>
        </div>
        <Primary onClick={next}>Start · about 3 minutes</Primary>
      </Screen>
    );
  }
  if (s === 1) {
    return (
      <Screen>
        <StepDots at={1} />
        <Kicker>Step 1 of 3</Kicker>
        <h2 className="text-2xl font-bold">Is this today&rsquo;s checking balance?</h2>
        <Card className="text-center">
          <p className="text-4xl font-bold tabular-nums">{formatMoney(COMEBACK.checking)}</p>
          <p className="mt-1 text-sm text-muted">Includes your {MONTH.short} {PAYCHECK.day} paycheck</p>
        </Card>
        <p className="text-sm text-muted">We&rsquo;ll fit the rest of the month to what&rsquo;s really there.</p>
        <div className="flex-1" />
        <SortLater />
        <Primary onClick={next}>Yes, that&rsquo;s right</Primary>
      </Screen>
    );
  }
  if (s === 2) {
    const ahead = stillAhead(BILLS, DAY.comeback);
    return (
      <Screen>
        <StepDots at={2} />
        <Kicker>Step 2 of 3</Kicker>
        <h2 className="text-2xl font-bold">Bills still ahead</h2>
        <Card>
          <ul className="text-sm">
            {ahead.map((b) => (
              <li key={b.id} className="flex justify-between border-b border-line py-2">
                <span>{b.name} <span className="text-muted">· {b.dueDay === DAY.comeback ? "today" : `${MONTH.short} ${b.dueDay}`}</span></span>
                <span className="tabular-nums">{formatMoney(b.amount)}</span>
              </li>
            ))}
            <li className="flex justify-between py-2">
              <span>{NEXT_RENT.name}</span>
              <span className="flex items-center gap-1 font-semibold text-accent"><Check className="size-4" /> Set aside</span>
            </li>
          </ul>
        </Card>
        <p className="text-sm text-muted">Everything else this month is already paid.</p>
        <div className="flex-1" />
        <Primary onClick={next}>Got it</Primary>
      </Screen>
    );
  }
  return (
    <Screen>
      <StepDots at={3} />
      <Kicker>Step 3 of 3</Kicker>
      <h2 className="text-2xl font-bold">Adjust the rest of {MONTH.name}</h2>
      <Card>
        <p className="font-semibold">{COMEBACK.over.line} ran {formatMoney(OVER_BY)} over.</p>
        <p className="mt-0.5 text-sm text-muted">
          {COMEBACK.cover.line} has {formatMoney(COMEBACK.cover.planned - COMEBACK.cover.spent)} left. Cover it from there?
        </p>
        {state.adjusted ? (
          <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-accent"><Check className="size-4" /> Moved. {COMEBACK.over.line} is covered.</p>
        ) : (
          <Primary className="mt-3 py-2.5 text-sm" onClick={() => dispatch({ type: "adjust" })}>
            Move {formatMoney(OVER_BY)} from {COMEBACK.cover.line}
          </Primary>
        )}
      </Card>
      <div className="flex-1" />
      <Primary disabled={!state.adjusted} onClick={() => dispatch({ type: "comebackDone" })}>I&rsquo;m back on track</Primary>
      {!state.adjusted && <Secondary onClick={() => dispatch({ type: "comebackDone" })}>Skip for now</Secondary>}
    </Screen>
  );
}

export function MonthEnd({ state, dispatch }: Props) {
  const fund = state.win === "fund";
  return (
    <Screen>
      <AppBar title={`${MONTH.name} wrap-up`} />
      <div className="mt-2 text-center">
        <div className="mx-auto grid size-36 place-items-center rounded-full border-8 border-accent bg-accent-soft">
          <div>
            <p className="text-3xl font-bold tabular-nums">{formatMoney(WIN.target)}</p>
            <p className="text-xs font-semibold text-accent uppercase">First win</p>
          </div>
        </div>
        <h2 className="mt-4 text-2xl leading-tight font-bold">
          {fund ? "In your starter emergency fund." : "Paid on your store card."}
        </h2>
        <p className="mt-1 text-muted">
          {fund
            ? `${goalPercent(WIN.target, WIN.fund.total)}% of the way to ${formatMoney(WIN.fund.total)}.`
            : `Balance: ${formatMoney(WIN.debt.balance)} → ${formatMoney(WIN.debt.balance - WIN.target)}.`}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          [`${firstPlanDays}`, "days planned"],
          ["1", "comeback"],
          ["$0", "without a job"],
        ].map(([n, l]) => (
          <Card key={l} className="px-2 py-3">
            <p className="text-xl font-bold">{n}</p>
            <p className="text-xs text-muted">{l}</p>
          </Card>
        ))}
      </div>
      <p className="rounded-2xl bg-accent-soft px-4 py-3 text-sm">
        You came back after {COMEBACK_QUIET} days and finished anyway. <span className="font-semibold">That&rsquo;s the habit.</span>
      </p>
      <div className="flex-1" />
      <Primary onClick={() => dispatch({ type: "freshStart" })}>Start {NEXT_MONTH.name} fresh</Primary>
      <p className="text-center text-xs text-muted">Keeps your plan and your history.</p>
    </Screen>
  );
}

export function MonthTwo({ state }: Props) {
  const income = sum(MONTH_TWO.paychecks.map((p) => p.amount));
  const fund = state.win === "fund";
  const nextTotal = WIN.target + MONTH_TWO.nextWin;
  return (
    <Screen>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-muted">Month two</p>
          <h2 className="text-2xl font-bold">{NEXT_MONTH.name}</h2>
        </div>
        <p className="text-sm text-muted">{NEXT_MONTH.days} days</p>
      </div>
      <div className="rounded-2xl bg-accent-soft p-4">
        <Kicker>Next win</Kicker>
        <p className="mt-1 text-lg leading-snug font-semibold">
          {formatMoney(MONTH_TWO.nextWin)} more by {NEXT_MONTH.short} {NEXT_MONTH.days}
        </p>
        <p className="mt-0.5 text-sm text-muted">
          {fund ? `Emergency fund: ${formatMoney(WIN.target)} → ${formatMoney(nextTotal)}` : `Store card: ${formatMoney(WIN.debt.balance - WIN.target)} → ${formatMoney(WIN.debt.balance - nextTotal)}`}
        </p>
        <div className="mt-3">
          <Progress value={goalPercent(WIN.target, fund ? WIN.fund.total : WIN.debt.balance)} label="Progress toward the bigger goal" />
        </div>
      </div>
      <Card>
        <p className="font-semibold">{NEXT_MONTH.name} plan</p>
        <div className="mt-2 text-sm">
          {MONTH_TWO.paychecks.map((p) => (
            <Row key={p.day} label={`Paycheck · ${NEXT_MONTH.short} ${p.day}`} value={formatMoney(p.amount)} />
          ))}
          <Row label="Rent · paid from October" value={<span className="flex items-center gap-1 text-accent"><Check className="size-4" /> Covered</span>} />
          <div className="mt-1 border-t border-line pt-1">
            <Row strong label="To plan this month" value={formatMoney(income)} />
          </div>
        </div>
      </Card>
      <Card className="bg-surface-2 text-sm">
        <p className="font-semibold">Carried over from October</p>
        <p className="mt-0.5 text-muted">Your budget lines, amounts and history. Change anything in a tap.</p>
      </Card>
    </Screen>
  );
}
