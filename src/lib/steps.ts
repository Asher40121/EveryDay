// Presenter notes: one entry per step of the prototype. Quotes are from public reviews,
// attributed by source and approximate date only.

export type Moment = "Start today" | "One next step" | "Comeback" | "The win";

export type StepNote = {
  moment: Moment;
  title: string;
  say: string;
  evidence: string;
  source: string;
};

export const STEPS: StepNote[] = [
  {
    moment: "Start today",
    title: "No waiting for the 1st",
    say: "Jordan downloads the app on October 14. Instead of a blank month that already feels half over, the plan covers the 18 days that are left.",
    evidence: "“…if I was inputting after the 1st of the month I was just behind.”",
    source: "A person explaining why they quit, Reddit, 2024",
  },
  {
    moment: "Start today",
    title: "Three questions, about five minutes",
    say: "Setup asks only what Jordan already knows: what's in checking, the next paycheck, and the bills still due. No bank login needed to get started.",
    evidence: "“Spent 15 minutes entering my budget only for it to tell me ABSOLUTELY NOTHING.”",
    source: "App Store review, 2026",
  },
  {
    moment: "Start today",
    title: "Setup ends with something to win",
    say: "The $150 with no job yet becomes Jordan's first goal: real dollars, reachable inside the free trial. Jordan picks where it goes.",
    evidence: "Savings reminders that named a person's own goal raised savings about 16%. Generic reminders had no significant effect.",
    source: "Karlan et al., randomized field experiments (NBER)",
  },
  {
    moment: "One next step",
    title: "One card instead of a blank budget",
    say: "Four days later, Jordan opens the app and sees one thing to do. The full zero-based plan is right below it: every dollar still has a job.",
    evidence: "The effort of keeping up with entries is the best-documented reason people stop budgeting.",
    source: "Epstein et al., CHI 2016",
  },
  {
    moment: "One next step",
    title: "Small, finished, rewarding",
    say: "Two purchases, two taps. Then the card offers the first $40 toward the goal. Each step has a clear end, so Jordan leaves the app done, not behind.",
    evidence: "Loyal users talk about outcomes, not features: “We've made huge strides in our debt payoff and can actually see the end.”",
    source: "App Store review, Dec 2026",
  },
  {
    moment: "Comeback",
    title: "Nine quiet days: normal life",
    say: "Jordan gets busy and doesn't open the app for nine days. The reminder talks about Jordan's goal, not the backlog.",
    evidence: "“Life gets really busy sometimes… sometimes I fall behind, but that's ok because I know where I left off.”",
    source: "App Store review, Nov 2026",
  },
  {
    moment: "Comeback",
    title: "Pick up where you are",
    say: "Three steps from today forward: confirm the balance, check the bills still ahead, adjust the rest of the month. Old purchases wait in “Sort later”: kept, never required.",
    evidence: "When a late-2026 update locked past months, about 20% of 200 recent App Store reviews pushed back. Long-time users said they routinely catch up later.",
    source: "Hand-coded sample of App Store reviews, Jul–Dec 2026",
  },
  {
    moment: "The win",
    title: "Proof in dollars",
    say: "October ends with $150 in Jordan's starter emergency fund, and the comeback counts as part of the win, not a broken streak.",
    evidence: "Finance apps keep only about 4.5–9% of installers at day 30, so the first win has to land early.",
    source: "Adjust, AppsFlyer and OneSignal benchmarks, 2023–2024",
  },
  {
    moment: "The win",
    title: "A fresh start for month two",
    say: "One tap starts November with October's plan carried over and history kept, plus a next goal. This is the moment the habit takes hold.",
    evidence: "People recommit to goals at fresh starts such as a new week or month.",
    source: "Dai, Milkman & Riis, 2014",
  },
];
