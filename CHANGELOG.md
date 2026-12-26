## 2026-12-26, own hamburger restored

- Removed the green navigation panel and menu-full.css. Mobile hamburger opens Knotwise own white full-screen accordion menu: Learn, Glasses, Proof, search, close, twin coach and Lens CTAs, all 7 current links.
- Wide screens keep the dark green icon rail with 7 icon links. Header order logo, theme switch, burger rightmost.
- Lens, 12 knot curriculum, coach, 3D, contrast fix and clean copy preserved.

# Changelog

## 2026-12-25, review fixes

- 12 knot curriculum listed in learning order, foundation to field,
  each with job, visible check and caution. Status per knot: three
  coach lessons in the card today, nine in the curriculum sequence.
- Safety guidance section: dress and set, tail length, inspect
  before load, human check for life safety, rope condition, and
  matching knot to job and load.
- Check my knot failure demo: pick bowline, figure eight or clove
  hitch, tick what you see, get the failure, why it matters and the
  exact fix, with retie, redress, inspect and ready verdicts. Show a
  common failure fills a failing case in one tap.
- Engine data and diagnosis live in core.js with new tests in
  tests/reviewfix.test.mjs. White default, icon rail, dark readable
  styling, 3D cards and the Published Lens proof kept.

## 2026-12-25, dark final

- Theme stylesheet loads last with a fresh cache version and critical dark
  hero colours inline, so the headline, lede, eyebrow and facts stay bright
  in dark mode on every phone. Professional proof and roadmap copy kept.

## 2026-12-25, dark mode contrast fix

- Dark mode now restyles the hero headline, lede, eyebrow, facts row, coach
  card interior, trust row, planner, depth tools and footer, so no word sits
  dim on the dark background. Lime band heading stays dark on lime.
- Theme switch gets a visible backing circle in both modes.

## 2026-12-25, clean copy and icon rail nav

- Professional proof and roadmap copy across the site, README, writeup,
  research and engine notes.
- Minimal icon rail navigation with modern icons, white mode default,
  3D coach card and every feature preserved.

## 2026-12-23, universal build pass

Research first. Found a direct lane competitor, Knot Master AR on Devpost
from November 2026, plus phone knot apps with 250 to 450 plus knots in 3D.
Knotwise now pitches coaching your own rope, not copying a floating model.

Added, all live in the Lens preview:

- Job based knot picker. Five jobs, each maps to a knot with a reason.
- Weak step drill. Misses are recorded per move across runs. The drill asks
  only the moves you miss, worst first, from memory.
- Final inspection checklist per knot, three visible checks each, with what
  a failed check means. The knot counts only when all three are seen.
- Left hand mirror that flips the drawing and swaps left and right in the
  instruction words.
- Read aloud through speech synthesis. Voice commands through browser
  speech recognition where available, clear fallback where not. Voice
  words: one, two, three, hint, read, mirror, restart.
- Keyboard control. 1, 2, 3 pick a move, H for hint, R to restart.
- Session timer shown in the coach card and in the finish summary.
- Saved progress in localStorage. Mastery, missed moves and runs survive a
  reload, with reset and a practice log JSON download.
- Interactive SPECS target planner. Distance and size sliders judged by the
  same tested targetCheck function.
- Proof and roadmap section on the page, plus how this differs from a
  floating 3D knot model.
- Dynamic band facts that follow the selected knot.

Fixed:

- A render bug from this pass that left the instruction blank. Caught by a
  headless browser console check, fixed, and re-verified.
- Removed a rope trace animation that could leave the rope invisible in a
  screenshot or a paused demo frame.

Verified:

- 20 automated tests pass, up from 12. New tests cover job picking, weak
  steps, the drill, final inspection, voice parsing, mirror wording,
  elapsed formatting and the practice log.
- Headless click through: job pick to clove hitch, a wrong move diagnosed,
  full knot finished at 375 of 400, all three checks ticked, weak step
  recorded, progress saved, drill opened on the missed move, menu opened
  with hamburger to X state and aria-expanded true.
- Fresh screenshots at 1440 px and 390 px, inspected visually.
- No em dash or en dash anywhere in the project text.

Roadmap: Devpost Learn skill pack, Lens Studio, CLAD, rope and hand
tracking, preview video, Round 3 submission.
## Super cycle, 23 December 2026

- Rope maths and load check depth page: tail length, efficiency derating,
  load margin verdicts that refuse thin setups.
- Spaced review schedule from mastery and a per step anchor plan checked
  against SPECS target minimums.
- Depth page in the hamburger menu, words with arrows, lines closed and
  X open. Tests up to 23.

- Menu corrected to square half-screen panel top right (width equals height), white mode default kept.
- 2026-12-23: Chainlink-style white panel navigation. Brand left, search and X right, accordion rows with hairline dividers and chevrons (one open at a time), plain last row, twin bottom CTAs pinned (solid plus outline), search filters menu links. Mechanism only, no copied branding. Knotwise panel is white, not green, and white mode stays default.
