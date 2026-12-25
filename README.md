# Knotwise

Learn the knot while your hands are already on the rope.

Knotwise is a build for Learn AR with SPECS Round 3, the Snap
and Devpost hackathon that closes January 25, 2027 at 5:00 pm Eastern.
It coaches three knots, bowline, figure eight and clove hitch, one
instruction at a time, with the instruction anchored on the rope itself.
Those three sit inside a 12 knot curriculum listed in learning order
on the page, foundation to field, each with its job, visible check
and caution. Safety guidance and an interactive check my knot failure
demo sit with the curriculum: tick what you see on your rope and the
check names the common failure, why it matters, and the exact fix.
The idea is built for glasses: both hands hold the rope, eyes stay on
the crossing, and the next move appears where the rope already is.

## Try the Lens

The Knotwise Lens is published. Lens ID
4ce5e3ae-f273-4592-98f3-3fdb2d23a40a.

Try the Lens:
https://lens.snap.com/experience/4ce5e3ae-f273-4592-98f3-3fdb2d23a40a

## What is in this folder

- `index.html`, `styles.css`, `app.js`. The Lens preview: the SPECS coach view,
  live in the browser. Pick a knot, work the steps, use a hint if
  you need one, then try quiz mode where the instruction is hidden and
  you pick the next move from memory.
- `core.js`. The pure lesson and spatial quiz engine. Lesson data,
  scoring, hints, streaks, mastery, next knot recommendation, and a
  SPECS target size check. No DOM, so it ports cleanly to Lens Studio
  TypeScript and tests in Node.
- `tests/core.test.mjs`. Node tests for the engine.
- `RESEARCH.md`. Verified rules, rubric, past winners, design guidance,
  design reasoning, proof and roadmap, and sources.
- `screenshot-mobile.png` and `screenshot-laptop.png`. Fresh captures at
  390 px and 1440 px.
- `CHANGELOG.md`, `IDEAS.md`, `LESSONS.md`. What changed in this pass,
  what to build next in Lens Studio, and what the research taught.

## Run it

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Test it

```sh
node tests/core.test.mjs
node tests/theme-dark.test.mjs
node tests/reviewfix.test.mjs
```

## How the engine works

- Each lesson is a sequence of steps. Every step has one instruction,
  one spatial anchor label, one hint, and three choices with exactly one
  correct answer and a plain reason for each choice.
- A correct answer scores 100 points, less 30 if a hint was used on that
  step, less 25 per prior miss on that step, with a floor of 20.
- A wrong answer stays on the step, resets the streak, and explains the
  miss at the exact move where it happened.
- Quiz mode shuffles choices with a seeded shuffle, so a demo round is
  reproducible.
- Mastery is a 0 to 1 estimate per knot that moves toward each finished
  run ratio. The recommendation always points at the weakest knot.
- `targetCheck(distanceCm, sizeCm)` enforces Snap minimum target sizes,
  3.5 cm at 110 cm and 2.5 cm at 60 cm, before a target goes into the Lens.
  The page exposes it as a slider planner so anyone can test a target.
- Job based picking. Beginners know the job, not the knot name, so five
  jobs map to a knot with a plain reason.
- Weak step drill. Every miss is recorded per move. The drill asks only
  the moves you actually miss, worst first, in quiz form.
- Final inspection. Each knot ends with three visible checks, such as the
  bowline tail inside the loop or the clove hitch X on the post, each with
  what a failed check means. The knot only counts when all are seen.
- Left hand mirror flips the drawing and swaps left and right in the words.
- Read aloud uses speech synthesis. Voice commands use browser speech
  recognition where available, with clear fallback text where it is not.
  Keys 1, 2, 3 and H work everywhere.
- Mastery, missed moves and finished runs save in localStorage, survive a
  reload, can be reset, and export as a practice log JSON download.

## Lens Studio build path

The Round 3 route, step by step:

1. Devpost entry, Lens Studio, Node.js and Git.
2. Install the Devpost Learn skill pack with
   `npx skills add challengepost/learn-specs --all -y` and run the
   plan-lens skill. Keep the planning docs it writes in the devpost
   folder of the repo.
3. `core.js` carries into Lens Studio TypeScript as the state machine.
   Spatial anchors, a ring mesh, and one instruction card at about
   110 cm. Pinch and short voice words sit behind one input interface
   with a preview fallback.
4. CLAD plugin and Lens Studio MCP build, run in the Lens Studio
   preview.
5. Preview recording in a public YouTube demo under two minutes, repo
   with Lens Studio project files and the devpost folder, and the
   submission description before the deadline.

## Proof and roadmap

- Proof today: published Knotwise Lens, ID
  4ce5e3ae-f273-4592-98f3-3fdb2d23a40a, Try the Lens at
  https://lens.snap.com/experience/4ce5e3ae-f273-4592-98f3-3fdb2d23a40a,
  plus the live coach preview with the full tested lesson engine.
  Roadmap: SPECS hardware.
- Roadmap: rope, hand and post tracking in the Lens build, anchor ring
  locked to the crossing in your hands.
- Voice words next, hint and check run in the preview today. Roadmap:
  the same words through the SPECS speech module in the Lens.
- A knot tied wrong can fail under load. Knotwise teaches sequence and
  visible checks, and it is not a substitute for a human check before
  life safety use.
- Next release: skill pack planning docs, CLAD build, preview recording
  and the Round 3 submission.

## Super cycle depth page

Rope maths, load margin check, spaced review schedule and the per step
anchor plan for the Lens build. Open the hamburger menu, Rope maths and
review. Efficiency figures are teaching estimates, not a safety rating.
