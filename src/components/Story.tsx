// The story around the prototype, written for someone who has never used EveryDollar:
// context, the problem, what customers say, the idea, the prototype, how we'd know, what was cut.
import type { ReactNode } from "react";
import { formatMoney, sum } from "@/lib/money";
import { BILLS, EVERYDAY, NEXT_RENT, UNASSIGNED, totalIncome } from "@/lib/scenario";
import { PrototypeDemo } from "./Prototype";

const REPO = "https://github.com/Asher40121/EveryDay";

export const SECTIONS = [
  { id: "context", label: "What is EveryDollar?" },
  { id: "problem", label: "The problem" },
  { id: "customers", label: "What customers say" },
  { id: "idea", label: "The idea" },
  { id: "prototype", label: "Try it" },
  { id: "measure", label: "How we'd know" },
  { id: "cut", label: "What I left out" },
] as const;

type SectionId = (typeof SECTIONS)[number]["id"];

export function Story() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Context />
        <Problem />
        <Customers />
        <Idea />
        <Section id="prototype" title="See it work: one month with Jordan">
          <Lead>
            Jordan is fictional: 29, a nurse paid every two weeks, who downloads the app on <b>October 14</b>, halfway through the month.
            Tap the phone the way Jordan would, or press <b>Next</b> to walk through the nine steps. The notes beside the phone explain each
            screen and the customer evidence behind it.
          </Lead>
          <div className="mt-8">
            <PrototypeDemo />
          </div>
        </Section>
        <Measure />
        <Cut />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- Layout helpers ---------- */

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2.5">
        <a href="#top" className="mr-auto text-lg font-bold">First Win</a>
        <p className="text-xs text-muted">Unofficial concept for EveryDollar · Not affiliated with Ramsey Solutions · Fictional data</p>
      </div>
      <nav aria-label="Sections" className="mx-auto max-w-6xl overflow-x-auto px-4 pb-2">
        <ol className="flex gap-1 text-sm whitespace-nowrap">
          {SECTIONS.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block rounded-full px-3 py-1 text-muted hover:bg-surface-2 hover:text-ink">
                <span className="tabular-nums">{i + 1}.</span> {s.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </header>
  );
}

function Section({ id, title, children, tint = false }: { id: SectionId; title: string; children: ReactNode; tint?: boolean }) {
  const n = SECTIONS.findIndex((s) => s.id === id) + 1;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-28 border-t border-line ${tint ? "bg-surface" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <p className="text-sm font-semibold tracking-wide text-accent uppercase">
          {n} of {SECTIONS.length} · {SECTIONS[n - 1].label}
        </p>
        <h2 id={`${id}-title`} className="mt-2 max-w-3xl text-3xl leading-tight font-bold sm:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">{children}</p>;
}

function Box({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-3xl border border-line bg-surface p-6 ${className}`}>{children}</div>;
}

function Source({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-xs text-muted">{children}</p>;
}

/* ---------- Sections ---------- */

function Hero() {
  const summary = [
    {
      label: "The problem",
      text: "Most people who start a budgeting app stop within a month. New budgeters quit when month one gives them nothing back, or when they fall behind and feel they've failed.",
    },
    {
      label: "The idea",
      text: "First Win: a first month that starts today, always shows one next step, welcomes people back after a quiet week, and ends with real dollars saved.",
    },
    {
      label: "How we'd know",
      text: "More first-time budgeters save or pay down real dollars in month one, and then plan a month two.",
    },
  ];
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:pt-16">
      <p className="text-sm font-semibold tracking-wide text-accent uppercase">A product concept for the EveryDollar budgeting app</p>
      <h1 className="mt-3 max-w-4xl text-4xl leading-[1.1] font-bold sm:text-5xl">
        Help first-time budgeters get a real win in month one, so they come back for month two.
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
        This page tells the story in seven short parts: what the app is, where new users get stuck, what they say in their own words, one
        idea to fix it, a working prototype, and how we&rsquo;d measure success. It takes about five minutes to read, or you can skip ahead
        and try the prototype.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#context" className="rounded-full bg-accent px-5 py-3 font-semibold text-accent-ink">Start the story ↓</a>
        <a href="#prototype" className="rounded-full border border-line px-5 py-3 font-semibold">Skip to the prototype</a>
      </div>

      <h2 className="mt-14 text-sm font-semibold tracking-wide text-muted uppercase">In 30 seconds</h2>
      <div className="mt-3 grid gap-4 md:grid-cols-3">
        {summary.map((s, i) => (
          <Box key={s.label}>
            <p className="flex items-center gap-2 font-semibold">
              <span className="grid size-7 place-items-center rounded-full bg-accent-soft text-sm text-accent tabular-nums">{i + 1}</span>
              {s.label}
            </p>
            <p className="mt-3 leading-relaxed">{s.text}</p>
          </Box>
        ))}
      </div>
    </section>
  );
}

function Context() {
  const bills = sum(BILLS.map((b) => b.amount));
  const everyday = sum(EVERYDAY.map((e) => e.amount));
  const plan = [
    { label: "Rent", amount: NEXT_RENT.amount },
    { label: "Bills (car, phone, electric…)", amount: bills },
    { label: "Groceries, gas, eating out", amount: everyday },
    { label: "Savings goal", amount: UNASSIGNED },
  ];
  const words = [
    ["Zero-based budget", "Plan every dollar you expect this month until nothing is left without a job."],
    ["Left to budget", "Money that doesn't have a job yet. The goal is $0."],
    ["Starter emergency fund", "A first savings cushion for surprises, often $1,000."],
    ["Month two", "A new budgeter's second month. If they plan it, the habit usually sticks."],
  ];
  return (
    <Section id="context" title="First, what is EveryDollar?" tint>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-5 text-lg leading-relaxed">
          <p>
            <b>EveryDollar is a budgeting app</b> from Ramsey Solutions, a personal finance company. It is popular: <b>4.7 stars from about
            84,000 ratings</b> on the App Store.
          </p>
          <p>
            It uses <b>zero-based budgeting</b>. At the start of each month you list the money coming in and give every dollar a job, such as
            rent, groceries, savings or extra on a debt, until nothing is left over. Then, through the month, you log what you spend against
            that plan.
          </p>
          <p>
            The free version is used by typing purchases in by hand. A paid <b>Premium</b> plan, with a <b>14-day free trial</b>, connects to
            your bank.
          </p>
          <p>
            <b>Why keeping it up matters:</b> a budget pays off over months, not days. Long-time users credit the app with paying off debt and
            getting on the same page with a spouse. None of that happens if someone stops in week three.
          </p>
        </div>

        <Box>
          <p className="text-sm font-semibold text-muted">Example: a zero-based plan</p>
          <div className="mt-3 flex items-baseline justify-between text-lg font-semibold">
            <span>Money coming in</span>
            <span className="tabular-nums">{formatMoney(totalIncome)}</span>
          </div>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {plan.map((p) => (
              <li key={p.label} className="flex justify-between gap-3 py-2">
                <span className="text-muted">{p.label}</span>
                <span className="tabular-nums">{formatMoney(p.amount)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-baseline justify-between rounded-xl bg-accent-soft px-3 py-2 font-semibold text-accent">
            <span>Left to budget</span>
            <span className="tabular-nums">{formatMoney(totalIncome - sum(plan.map((p) => p.amount)))}</span>
          </div>
          <Source>Fictional numbers from the prototype, grouped.</Source>
        </Box>
      </div>

      <h3 className="mt-12 text-sm font-semibold tracking-wide text-muted uppercase">Words used on this page</h3>
      <dl className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {words.map(([term, def]) => (
          <div key={term} className="rounded-2xl border border-line bg-bg p-4">
            <dt className="font-semibold">{term}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{def}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Problem() {
  const stats = [
    {
      big: "4.5–9%",
      text: "of people who install a finance app are still using it 30 days later.",
      source: "Adjust, AppsFlyer and OneSignal benchmarks, 2023–2024",
    },
    {
      big: "14 days",
      text: "is the Premium free trial, so people decide whether to pay before their first month is even over.",
      source: "EveryDollar trial terms",
    },
    {
      big: "84%",
      text: "of people with a monthly budget say they go over it. Slipping up is normal, not a sign of failure.",
      source: "NerdWallet budgeting survey, 2023",
    },
  ];
  const journey = [
    { when: "Day 1", title: "Starts mid-month", text: "The month is already half gone, so they feel behind before they begin." },
    { when: "First session", title: "Gets nothing back", text: "Fifteen minutes of typing in bills and amounts, with no clear next step and no reward." },
    { when: "Week 2 or 3", title: "Life gets busy", text: "A week of purchases piles up. Catching up feels like homework, and opening the app means facing a mistake." },
    { when: "Month end", title: "No proof it worked", text: "Without a win to point to, there's no reason to plan month two. They quietly stop." },
  ];
  return (
    <Section id="problem" title="The first month decides whether someone keeps budgeting">
      <Lead>
        Getting people to download a budgeting app is the easy part. Keeping them is hard, and almost all of the loss happens in the first few
        weeks.
      </Lead>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <Box key={s.big}>
            <p className="text-4xl font-bold text-accent tabular-nums">{s.big}</p>
            <p className="mt-2 leading-relaxed">{s.text}</p>
            <Source>{s.source}</Source>
          </Box>
        ))}
      </div>

      <h3 className="mt-14 text-xl font-bold">Where a new budgeter&rsquo;s first month goes wrong</h3>
      <ol className="mt-5 grid gap-4 md:grid-cols-4">
        {journey.map((j, i) => (
          <li key={j.title} className="relative rounded-3xl border border-line bg-surface p-5">
            <p className="text-xs font-semibold tracking-wide text-warn uppercase">{j.when}</p>
            <p className="mt-2 text-lg font-semibold">
              <span className="text-muted tabular-nums">{i + 1}.</span> {j.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{j.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
        Research backs up the last two steps: people avoid checking their money when the news is bad, and people who stop tracking often
        feel worse, which makes it harder to start again (Epstein et al., CHI 2016).
      </p>
    </Section>
  );
}

function Customers() {
  const quotes = [
    {
      pain: "“I’m already behind”",
      quote: "It made it seem like if I was inputting after the 1st of the month I was just behind.",
      source: "A person explaining why they quit, Reddit, 2024",
    },
    {
      pain: "“It gave me nothing back”",
      quote: "Spent 15 minutes entering my budget only for it to tell me ABSOLUTELY NOTHING.",
      source: "App Store review, 2026",
    },
    {
      pain: "“Even loyal users fall behind”",
      quote: "Life gets really busy sometimes… sometimes I fall behind, but that’s ok because I know where I left off.",
      source: "App Store review, Nov 2026",
    },
    {
      pain: "Why people stay: results",
      quote: "We’ve made huge strides in our debt payoff and can actually see the end.",
      source: "App Store review, Dec 2026",
      good: true,
    },
  ];
  return (
    <Section id="customers" title="In their own words: where it goes wrong, and why people stay" tint>
      <Lead>
        I read the 200 most recent App Store reviews (July to December 2026), sorted them by theme, and compared them with published research
        on why people quit budgeting. Quotes are credited by source and date only.
      </Lead>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {quotes.map((q) => (
          <figure key={q.pain} className="flex flex-col rounded-3xl border border-line bg-bg p-6">
            <p className={`self-start rounded-full px-3 py-1 text-sm font-semibold ${q.good ? "bg-accent-soft text-accent" : "bg-warn-soft text-warn"}`}>
              {q.pain}
            </p>
            <blockquote className="mt-4 flex-1 text-xl leading-snug">&ldquo;{q.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm text-muted">{q.source}</figcaption>
          </figure>
        ))}
      </div>

      <Box className="mt-8 border-accent">
        <p className="text-sm font-semibold tracking-wide text-accent uppercase">The loudest signal</p>
        <p className="mt-2 text-lg leading-relaxed">
          In late 2026, an update locked past months so they could no longer be edited. <b>About 1 in 5 of the 200 reviews pushed back</b>,
          mostly from people who had used the app for years. They said falling behind and catching up later is simply how they budget.
        </p>
        <p className="mt-3 text-lg leading-relaxed">
          <b>The insight:</b> long-time users have learned that catching up is safe. New users haven&rsquo;t learned that yet, so they stop.
        </p>
      </Box>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted">
        <b>Limits of this evidence:</b> reviews lean toward unhappy, long-time iPhone users, and people who quit in week one rarely write
        reviews. Reddit couldn&rsquo;t be read directly. That&rsquo;s why the first step in section 6 is interviewing 10 real people.
      </p>
    </Section>
  );
}

function Idea() {
  const moments = [
    {
      name: "Start today",
      pain: "“I’m already behind.”",
      fix: "The first plan covers only the days left in this month. Three quick questions, about five minutes, no bank login needed.",
    },
    {
      name: "One next step",
      pain: "“It gave me nothing back.”",
      fix: "Setup ends with one personal goal, like $150 into a starter emergency fund. The home screen always shows the single most useful thing to do next.",
    },
    {
      name: "Comeback",
      pain: "“I fell behind, so I stopped.”",
      fix: "After 7 quiet days, a friendly reminder names the person's own goal. Three steps get them current from today. Old purchases wait in a “Sort later” pile.",
    },
    {
      name: "The win, then month two",
      pain: "“Nothing to show for it.”",
      fix: "The month ends with real dollars saved or debt paid. One tap starts a fresh month that keeps the history and sets the next goal.",
    },
  ];
  return (
    <Section id="idea" title="The idea: First Win">
      <div className="mt-8 rounded-3xl bg-accent p-6 text-accent-ink sm:p-8">
        <p className="text-sm font-semibold tracking-wide uppercase opacity-80">The bet</p>
        <p className="mt-2 max-w-4xl text-2xl leading-snug font-semibold sm:text-3xl">
          If a new budgeter makes one real money move in month one, and can never fall too far behind to come back, they&rsquo;ll start month
          two. Month two is where the habit takes hold.
        </p>
      </div>

      <h3 className="mt-12 text-xl font-bold">Four moments, each answering one customer problem</h3>
      <ol className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {moments.map((m, i) => (
          <li key={m.name} className="flex flex-col rounded-3xl border border-line bg-surface p-5">
            <span className="grid size-8 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-ink tabular-nums">{i + 1}</span>
            <p className="mt-3 text-lg font-bold">{m.name}</p>
            <p className="mt-3 text-xs font-semibold tracking-wide text-warn uppercase">Customer problem</p>
            <p className="mt-1 italic">{m.pain}</p>
            <p className="mt-3 text-xs font-semibold tracking-wide text-accent uppercase">What First Win does</p>
            <p className="mt-1 text-sm leading-relaxed">{m.fix}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 max-w-3xl leading-relaxed text-muted">
        <b className="text-ink">It fits inside the app as it is.</b> The zero-based plan doesn&rsquo;t change. First Win changes what a new
        user sees around it during their first 60 days.
      </p>
    </Section>
  );
}

function Measure() {
  const metrics = [
    { kind: "Main measure", text: "The share of new budgeters who save or pay down real dollars in month one and then create a month-two budget." },
    { kind: "Outcome", text: "Dollars saved and extra debt paid per new user by day 60." },
    { kind: "Comeback", text: "The share of people who go quiet for 7+ days, come back, and are still active 30 days later." },
    { kind: "Business", text: "More trial users choosing to pay, because the win lands inside the 14-day trial. Then renewal at month 12." },
  ];
  const tests = [
    { title: "Talk to 10 people", text: "5 who recently quit and 5 in their first month. Is “behind” really why people stop?" },
    { title: "Watch 8 people use the prototype", text: "No instructions. Do first-time budgeters reach the win on their own?" },
    { title: "Ship in small pieces", text: "Start today first, then Comeback, then the month-end win. Measure each one on its own." },
  ];
  return (
    <Section id="measure" title="How we'd know it works" tint>
      <Lead>Success means lives changed: money saved and debt paid. Not time spent in the app.</Lead>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {metrics.map((m, i) => (
          <Box key={m.kind} className={i === 0 ? "border-accent md:col-span-3" : "bg-bg"}>
            <p className="text-sm font-semibold tracking-wide text-accent uppercase">{m.kind}</p>
            <p className={`mt-2 leading-relaxed ${i === 0 ? "text-xl font-semibold" : ""}`}>{m.text}</p>
          </Box>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">
        <b className="text-ink">Deliberately not measured:</b> screen time, app opens or streak length.
      </p>

      <h3 className="mt-12 text-xl font-bold">Test it before building it</h3>
      <ol className="mt-5 grid gap-4 md:grid-cols-3">
        {tests.map((t, i) => (
          <li key={t.title} className="rounded-3xl border border-line bg-bg p-5">
            <p className="text-sm font-semibold text-accent">Step {i + 1}</p>
            <p className="mt-1 text-lg font-semibold">{t.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-muted">
        The interview script is ready: <a className="underline" href={`${REPO}/blob/main/docs/INTERVIEW_SCRIPT.md`}>read it on GitHub</a>.
      </p>
    </Section>
  );
}

function Cut() {
  const cut = [
    { name: "Faster categorizing", why: "One-click suggestions already exist. A bulk version lives inside Comeback instead." },
    { name: "Couples budget meetings", why: "Spouse sharing already exists, and couples rarely complain. Worth exploring later." },
    { name: "A “Can I afford it?” check", why: "A real gap, but I found no evidence that customers are asking for it." },
    { name: "More streaks or badges", why: "These already exist. The win has to be dollars, not points." },
  ];
  const open = [
    "Does a smaller first plan feel less “real” than a full monthly budget?",
    "Can the win land for free users, who type purchases in by hand?",
    "Is 7 quiet days the right time for the comeback, and is the wording right?",
  ];
  return (
    <Section id="cut" title="What I left out, and why">
      <Lead>One excellent thing beats five fine ones. These ideas were considered and set aside.</Lead>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {cut.map((c) => (
          <Box key={c.name}>
            <p className="font-semibold">
              <span aria-hidden className="mr-2 text-muted">✕</span>
              {c.name}
            </p>
            <p className="mt-2 leading-relaxed text-muted">{c.why}</p>
          </Box>
        ))}
      </div>
      <h3 className="mt-12 text-xl font-bold">Open questions the tests need to answer</h3>
      <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-lg leading-relaxed">
        {open.map((q) => <li key={q}>{q}</li>)}
      </ul>
    </Section>
  );
}

function Closing() {
  return (
    <section className="border-t border-line bg-accent-soft">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <p className="text-sm font-semibold tracking-wide text-accent uppercase">In one sentence</p>
        <p className="mt-2 max-w-4xl text-2xl leading-snug font-semibold">
          Give every new budgeter a real dollar win in month one, and a guilt-free way back when life gets busy, so they come back for month
          two.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
          <a className="rounded-full bg-accent px-4 py-2 text-accent-ink" href="#prototype">Try the prototype again</a>
          <a className="rounded-full border border-accent px-4 py-2 text-accent" href={`${REPO}/blob/main/docs/BRIEF.md`}>One-page brief</a>
          <a className="rounded-full border border-accent px-4 py-2 text-accent" href={REPO}>Source on GitHub</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-5 text-xs leading-relaxed text-muted">
        <p>
          <span className="font-semibold text-ink">How this works and what&rsquo;s stored:</span> nothing. No accounts, no tracking, no bank
          connections. What you tap stays in this browser tab and resets when you reload. Jordan and every number are fictional. Quotes come
          from public app reviews and published research.
        </p>
        <p className="mt-2">
          An unofficial concept. Not affiliated with, or endorsed by, Ramsey Solutions. EveryDollar is mentioned only to
          describe the product this concept is for.
        </p>
      </div>
    </footer>
  );
}
