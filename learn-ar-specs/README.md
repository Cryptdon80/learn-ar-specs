# Knotwise

Learn the knot while your hands are already on the rope.

Knotwise is a concept prototype for Learn AR with SPECS Round 3, the Snap
and Devpost hackathon that closes January 25, 2027 at 5:00 pm Eastern.
It coaches three knots, bowline, figure eight and clove hitch, one
instruction at a time, with the instruction anchored on the rope itself.
The idea is built for glasses: both hands hold the rope, eyes stay on
the crossing, and the next move appears where the rope already is.

## What is in this folder

- `index.html`, `styles.css`, `app.js`. A static page that simulates the
  SPECS view in the browser. Pick a knot, work the steps, use a hint if
  you need one, then try quiz mode where the instruction is hidden and
  you pick the next move from memory.
- `core.js`. The pure lesson and spatial quiz engine. Lesson data,
  scoring, hints, streaks, mastery, next knot recommendation, and a
  SPECS target size check. No DOM, so it ports cleanly to Lens Studio
  TypeScript and tests in Node.
- `tests/core.test.mjs`. Node tests for the engine.
- `RESEARCH.md`. Verified rules, rubric, past winners, design guidance,
  concept reasoning, honest limits, and sources.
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
  recognition where available, with honest fallback text where it is not.
  Keys 1, 2, 3 and H work everywhere.
- Mastery, missed moves and finished runs save in localStorage, survive a
  reload, can be reset, and export as a practice log JSON download.

## From prototype to submittable Lens

The rules require a specific route, and none of it is done yet:

1. Register on Devpost and install Lens Studio, Node.js and Git.
2. Install the Devpost Learn skill pack with
   `npx skills add challengepost/learn-specs --all -y` and run the
   plan-lens skill. Keep the planning docs it writes in the devpost
   folder of the repo.
3. Port `core.js` to Lens Studio TypeScript as the state machine.
   Spatial anchors, a ring mesh, and one instruction card at about
   110 cm replace the web scene. Pinch and short voice words replace
   clicks, behind one input interface with a preview fallback.
4. Build through the CLAD plugin and the Lens Studio MCP, and prove the
   Lens runs in the Lens Studio preview. No SPECS hardware is required.
5. Record the preview in a public YouTube demo under two minutes, push
   the repo with Lens Studio project files and the devpost folder, and
   submit with a short description before the deadline.

## Honest limits

- This is a concept prototype, not a Lens. It has not run in Lens
  Studio, and no SPECS hardware was used or claimed.
- The rope drawing changes per step. It does not track a real rope,
  real hands, or a real post. That tracking is the hard part of the
  Lens build and still has to be solved and tested in the preview.
- Voice commands work on this page only where the browser offers speech
  recognition. In the Lens they must run through the SPECS speech module
  and be proven in the Lens Studio preview.
- A knot tied wrong can fail under load. Knotwise teaches sequence and
  visible checks, and it is not a substitute for a human check before
  life safety use.
- Nothing here has been registered, deployed as an entry, or submitted.

## Super cycle depth page

Rope maths, load margin check, spaced review schedule and the per step
anchor plan for the Lens build. Open the hamburger menu, Rope maths and
review. Efficiency figures are teaching estimates, not a safety rating.
