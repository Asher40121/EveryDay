"use client";
// The page: a tappable phone prototype, demo time controls and a presenter panel that follows along.
import { useEffect, useReducer, useState, type Dispatch } from "react";
import { STEP_COUNT, TIME_STOPS, initialState, reduce, stepOf, type Action, type State } from "@/lib/flow";
import { dateLabel } from "@/lib/scenario";
import { STEPS } from "@/lib/steps";
import { Comeback, Home, MonthEnd, MonthTwo, PickWin, Reminder, Review, Setup, Welcome } from "./Screens";
import { Check } from "./ui";

const REPO = "https://github.com/Asher40121/EveryDay";

export function Prototype() {
  const [state, dispatch] = useReducer(reduce, undefined, initialState);
  const [notes, setNotes] = useState(true);
  const step = stepOf(state);

  // Arrow keys move between presenter steps, except while typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === "ArrowRight" && step < STEP_COUNT) dispatch({ type: "jump", step: step + 1 });
      if (e.key === "ArrowLeft" && step > 1) dispatch({ type: "jump", step: step - 1 });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <div className="mr-auto">
            <h1 className="text-lg leading-tight font-bold">First Win</h1>
            <p className="text-sm text-muted">Keeping first-time budgeters going into month two</p>
          </div>
          <p className="rounded-full border border-line px-3 py-1 text-xs text-muted">
            Unofficial concept for EveryDollar · Not affiliated with Ramsey Solutions · Fictional data
          </p>
          <button
            type="button"
            onClick={() => setNotes((n) => !n)}
            aria-pressed={notes}
            className="rounded-full border border-line px-3 py-1 text-xs font-semibold"
          >
            {notes ? "Hide presenter notes" : "Show presenter notes"}
          </button>
        </div>
      </header>

      <main className={`mx-auto grid w-full max-w-6xl flex-1 gap-8 px-4 py-6 ${notes ? "lg:grid-cols-[400px_minmax(0,1fr)]" : ""}`}>
        <div className="flex flex-col items-center gap-4">
          <Phone state={state} dispatch={dispatch} />
          <TimeBar day={state.day} dispatch={dispatch} />
        </div>
        {notes && <Presenter step={step} dispatch={dispatch} />}
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted">
          <p>
            <span className="font-semibold text-ink">How this works and what&rsquo;s stored:</span> nothing. No accounts, no tracking, no bank
            connections. What you tap stays in this browser tab and resets when you reload. Jordan and every number are fictional. Quotes come
            from public app reviews and published research.{" "}
            <a className="underline" href={REPO}>Source on GitHub</a>.
          </p>
        </div>
      </footer>
    </div>
  );
}

function Phone({ state, dispatch }: { state: State; dispatch: Dispatch<Action> }) {
  const { toast } = state;
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => dispatch({ type: "dismissToast" }), 2600);
    return () => clearTimeout(id);
  }, [toast, dispatch]);

  const lock = state.screen === "reminder";
  const props = { state, dispatch };
  const screens: Record<State["screen"], React.ReactNode> = {
    welcome: <Welcome {...props} />,
    setup: <Setup {...props} />,
    win: <PickWin {...props} />,
    home: <Home {...props} />,
    review: <Review {...props} />,
    reminder: <Reminder {...props} />,
    comeback: <Comeback {...props} />,
    monthEnd: <MonthEnd {...props} />,
    monthTwo: <MonthTwo {...props} />,
  };
  // Re-mount the scroll area per screen and stage, so each one starts at the top.
  const key = `${state.screen}-${state.comebackStage}-${state.day}`;

  return (
    <section
      aria-label="Prototype phone app"
      className="w-[min(360px,100%)] rounded-[48px] bg-bezel p-[10px] shadow-2xl shadow-black/20"
    >
      <div className="relative flex h-[min(740px,82svh)] flex-col overflow-hidden rounded-[38px] bg-bg">
        <div className={`flex shrink-0 items-center justify-between px-7 pt-3 pb-1 text-xs font-semibold ${lock ? "absolute inset-x-0 top-0 z-10 text-white" : ""}`}>
          <span>9:41</span>
          <span className="rounded-full bg-black/10 px-2 py-0.5 dark:bg-white/10">{dateLabel(state.day)}</span>
        </div>
        <div key={key} className="flex-1 overflow-y-auto">{screens[state.screen]}</div>
        <div aria-live="polite" className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-center">
          {toast && (
            <p className="rise flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg shadow-lg">
              <Check className="size-4" /> {toast}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function TimeBar({ day, dispatch }: { day: number; dispatch: Dispatch<Action> }) {
  return (
    <nav aria-label="Demo time" className="flex flex-wrap items-center justify-center gap-1.5 text-sm">
      <span className="mr-1 text-xs font-semibold text-muted uppercase">Demo time</span>
      {TIME_STOPS.map((t) => {
        const on = t.day === day;
        return (
          <button
            key={t.day}
            type="button"
            aria-current={on ? "true" : undefined}
            onClick={() => dispatch({ type: "jump", step: t.step })}
            className={`rounded-full border px-3 py-1.5 font-semibold tabular-nums transition ${on ? "border-accent bg-accent text-accent-ink" : "border-line"}`}
          >
            {dateLabel(t.day)}
          </button>
        );
      })}
    </nav>
  );
}

function Presenter({ step, dispatch }: { step: number; dispatch: Dispatch<Action> }) {
  const note = STEPS[step - 1];
  const go = (n: number) => dispatch({ type: "jump", step: n });
  return (
    <aside aria-label="Presenter notes" className="flex flex-col gap-5 lg:pt-2">
      <div className="rounded-3xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="rounded-full bg-accent-soft px-3 py-1 font-semibold text-accent">{note.moment}</span>
          <span className="text-muted tabular-nums">Step {step} of {STEP_COUNT}</span>
        </div>
        <h2 className="mt-4 text-2xl leading-tight font-bold">{note.title}</h2>
        <p className="mt-3 text-base leading-relaxed">{note.say}</p>
        <figure className="mt-4 border-l-4 border-accent pl-4">
          <blockquote className="text-base italic">{note.evidence}</blockquote>
          <figcaption className="mt-1 text-sm text-muted">{note.source}</figcaption>
        </figure>
        <div className="mt-6 flex gap-2">
          <button type="button" disabled={step === 1} onClick={() => go(step - 1)} className="rounded-full border border-line px-4 py-2 text-sm font-semibold disabled:opacity-40">
            ← Back
          </button>
          <button type="button" disabled={step === STEP_COUNT} onClick={() => go(step + 1)} className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink disabled:opacity-40">
            Next →
          </button>
          <button type="button" onClick={() => go(1)} className="ml-auto rounded-full px-3 py-2 text-sm text-muted underline">
            Restart
          </button>
        </div>
        <p className="mt-3 hidden text-xs text-muted lg:block">Tip: the ← and → keys move between steps. Or just tap the phone.</p>
      </div>

      <ol className="grid gap-1 text-sm sm:grid-cols-2 lg:grid-cols-1">
        {STEPS.map((s, i) => {
          const n = i + 1;
          const on = n === step;
          const newMoment = i === 0 || STEPS[i - 1].moment !== s.moment;
          return (
            <li key={s.title} className={newMoment ? "mt-2 first:mt-0" : ""}>
              {newMoment && <p className="mb-1 text-xs font-semibold tracking-wide text-muted uppercase">{s.moment}</p>}
              <button
                type="button"
                aria-current={on ? "step" : undefined}
                onClick={() => go(n)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition ${on ? "bg-accent-soft font-semibold" : "hover:bg-surface-2"}`}
              >
                <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs tabular-nums ${on ? "bg-accent text-accent-ink" : "bg-surface-2"}`}>{n}</span>
                {s.title}
              </button>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
