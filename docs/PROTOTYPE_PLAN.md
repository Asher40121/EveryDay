# Prototype plan: First Win

## What gets built
One public web page that works two ways:
- **Presenting (laptop):** a phone-sized prototype in the middle, with a presenter panel beside it that can be hidden.
- **Hands-on (phone):** the panel scans a QR code and taps the prototype full screen.

## Sections of the page
1. **The problem:** 4 real quotes and the Month Close signal.
2. **The bet:** one sentence.
3. **The prototype:** live and tappable (screens below).
4. **How we'd know:** the metrics and the test plan.
5. **What I cut and why**
6. **The one-page brief:** printable.

## The fictional user
**Jordan, 29, a nurse paid every two weeks.** Jordan downloads the app on the **14th**: mid-month, the moment that makes people feel "behind." Biweekly pay covers a known complaint. All numbers are fictional.

## Screens (each one is a step in the presenter panel)
| # | Moment | Screen | What it shows |
|---|---|---|---|
| 1 | Start today | Welcome | "Let’s plan the 18 days left in October," not a blank month |
| 2 | Start today | Quick setup | 3 questions: money in the bank, next paycheck, bills still due |
| 3 | Start today | Pick your first win | Suggested goal: $150 to a starter emergency fund, or extra on the smallest debt |
| 4 | Next step | Home | The plan, one "next step" card and goal progress |
| 5 | Next step | Doing a step | Assign a paycheck, check 2 transactions, move $40 to the goal |
| 6 | Comeback | Reminder | A notification naming the goal: "You’re $110 from your first $150 win" |
| 7 | Comeback | 3-step return | Confirm balance, check upcoming bills, adjust the plan; old items go to "sort later" |
| 8 | The win | Month-end | Dollars moved, what it means, and a fresh start for next month that keeps history |
| 9 | Month two | New home | A full month planned, the next goal set |

**Time controls:** presenter buttons jump to **Oct 14, Oct 18, Oct 27 (after 9 quiet days), Oct 31 and Nov 1**, so you never have to fake it live.

## Look and feel
- An original design: warm neutrals and one green accent. No EveryDollar or Ramsey logos, colors or fonts.
- Uses EveryDollar's ideas and vocabulary (zero-based plan, planned and remaining) so it reads as a feature that fits inside the app.
- Visible label: "Unofficial concept. Not affiliated with Ramsey Solutions."
- Large tap targets and readable text. Works in light and dark mode.

## How it's built
- Same tools as Long Game: Next.js, TypeScript and Tailwind, published as a static site on GitHub Pages.
- **No accounts, no tracking, no bank connections.** Any taps stay in the visitor's browser.
- Tests for the money math (days left, money left to plan, goal progress).
- A secrets scan before every push.
- **Going public:** the repo switches from private to public when the first version deploys. I'll ask before flipping it.

## Order of work
1. Screens 1–5 (start today plus next step), plus the presenter panel. **I'll show you this first.**
2. Screens 6–7 (comeback).
3. Screens 8–9 (win and month two), plus the time controls.
4. The story sections, the printable brief, QR code, quality check, deploy.
