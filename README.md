# First Win

**Live prototype: https://asher40121.github.io/EveryDay/**

An unofficial product concept for the EveryDollar budgeting app: a guided first month that ends in a real money win, with a judgment-free way back after falling behind. **Not affiliated with Ramsey Solutions. All people and numbers are fictional.**

## The idea in one sentence
If a new budgeter makes one real money move in month one, and can never fall too far behind to come back, they'll start month two, which is where the habit takes hold.

See the [one-page brief](docs/BRIEF.md) for the problem, the evidence, the metrics and what was cut.

## Presenting it
- **On a laptop:** the phone sits beside presenter notes with a talking point and evidence for each of the nine steps. Use **Next/Back**, the **← →** keys, or tap the phone. **Demo time** buttons jump to Oct 14, 18, 27, 31 and Nov 1.
- **On a phone:** open the link and tap through it. Hide the notes for a clean view.
- [Customer interview script](docs/INTERVIEW_SCRIPT.md) · [Prototype plan](docs/PROTOTYPE_PLAN.md)

## Privacy
No accounts, tracking, analytics or bank connections. Nothing is stored; reloading starts over.

## Development
```bash
npm install
npm run dev          # http://localhost:3000
npm test             # money math and flow tests
npm run build:demo   # static site in build-export/ for GitHub Pages
npm run scan         # run before every push
```
Built with Next.js, TypeScript and Tailwind CSS. The money math and story flow live in [src/lib](src/lib) as pure, tested functions.
