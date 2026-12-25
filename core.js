// Knotwise core: pure lesson and spatial quiz logic.
// No DOM here, so the same engine can be ported to Lens Studio TypeScript
// and unit tested in Node. All copy avoids the em dash character.

export const LESSONS = [
  {
    id: "bowline",
    name: "Bowline",
    use: "A fixed loop that still unties after load. Boats, rescue lines, tying to a post.",
    minutes: 3,
    difficulty: "Core",
    checks: [
      { id: "tail-inside", label: "Tail ends inside the big loop", fail: "Tail outside the loop can mean a slipped or capsized bowline. Retie it." },
      { id: "loop-size", label: "Big loop kept the size you set", fail: "If the loop shrank, you pulled the tail while dressing. Redress holding the loop." },
      { id: "tail-length", label: "Tail is about a hand width long", fail: "A very short tail can work loose. Leave more tail and dress again." },
    ],
    steps: [
      {
        id: "b1",
        instruction: "Make a small loop in the standing line.",
        detail: "Hold the standing line in your left hand. The small loop sits on top of it, not under it.",
        anchor: "Small loop",
        hint: "Think of the small loop as a hole the rabbit will come out of.",
        choices: [
          { id: "a", label: "Small loop on top of the standing line", correct: true, why: "Right. The loop on top sets up every move that follows." },
          { id: "b", label: "Small loop under the standing line", correct: false, why: "That flips the knot. Put the loop on top so the working end can rise through it." },
          { id: "c", label: "Tie an overhand knot first", correct: false, why: "No knot yet. A plain loop is all you need at this stage." },
        ],
      },
      {
        id: "b2",
        instruction: "Bring the working end up through the small loop.",
        detail: "Leave enough tail to form the big loop you actually want. That big loop is the point of a bowline.",
        anchor: "Up through the loop",
        hint: "The rabbit comes out of the hole.",
        choices: [
          { id: "a", label: "Down through the small loop", correct: false, why: "Down first makes a different knot that can slip. Come up through it." },
          { id: "b", label: "Up through the small loop", correct: true, why: "Right. Working end up, with the big loop sized before you go further." },
          { id: "c", label: "Around the standing line twice", correct: false, why: "Too early. The wrap comes after the working end is through the loop." },
        ],
      },
      {
        id: "b3",
        instruction: "Pass the working end behind the standing line.",
        detail: "One pass behind, snug but not tight. Keep hold of the big loop so it does not shrink.",
        anchor: "Behind the standing line",
        hint: "The rabbit goes around the tree.",
        choices: [
          { id: "a", label: "In front of the standing line", correct: false, why: "In front leaves nothing locking the loop. Go behind the standing line." },
          { id: "b", label: "Behind the standing line, once", correct: true, why: "Right. One pass behind is the lock." },
          { id: "c", label: "Behind the standing line, three times", correct: false, why: "Extra wraps add bulk, not strength, and make untying harder." },
        ],
      },
      {
        id: "b4",
        instruction: "Send the working end back down the small loop.",
        detail: "Same hole it came out of. The tail should end inside the big loop.",
        anchor: "Back down the loop",
        hint: "The rabbit goes back down the hole.",
        choices: [
          { id: "a", label: "Back down the small loop", correct: true, why: "Right. Down the same hole, tail inside the big loop." },
          { id: "b", label: "Down beside the small loop", correct: false, why: "Beside the loop does not lock anything. Use the same hole." },
          { id: "c", label: "Through the big loop", correct: false, why: "That closes the wrong loop. The small loop is the door." },
        ],
      },
      {
        id: "b5",
        instruction: "Hold the big loop and pull the standing line to dress it.",
        detail: "Dressing means the knot sits neat and snug. Leave a tail about as long as your hand is wide.",
        anchor: "Pull to dress",
        hint: "Pull the standing line, not the tail.",
        choices: [
          { id: "a", label: "Pull the tail hard", correct: false, why: "Pulling the tail shrinks the big loop you just sized." },
          { id: "b", label: "Hold the big loop, pull the standing line", correct: true, why: "Right. The knot dresses down and the big loop keeps its size." },
          { id: "c", label: "Shake it and hope", correct: false, why: "An undressed bowline can work loose. Dress it every time." },
        ],
      },
    ],
  },
  {
    id: "figure-eight",
    name: "Figure eight",
    use: "A stopper knot that stops a rope running through a hole or a hand. Climbing and sailing basics.",
    minutes: 2,
    difficulty: "Starter",
    checks: [
      { id: "eight-shape", label: "The knot reads as a clear 8", fail: "No 8 shape usually means an overhand. Undo and pass behind the standing line." },
      { id: "lobes-even", label: "Both lobes sit even, no twist over the top", fail: "Twisted lobes dress badly. Work the slack out from both ends." },
      { id: "snug", label: "Knot is snug with a usable tail", fail: "A loose stopper can roll. Dress it snug before you trust it." },
    ],
    steps: [
      {
        id: "f1",
        instruction: "Make a loop near the end of the rope.",
        detail: "Working end on top, with a tail long enough to finish the knot.",
        anchor: "First loop",
        hint: "Start like an overhand, but do not finish it yet.",
        choices: [
          { id: "a", label: "Loop with the working end on top", correct: true, why: "Right. That sets the crossing in the right place." },
          { id: "b", label: "Loop with the working end underneath", correct: false, why: "Underneath gives you a plain overhand shape. Keep it on top." },
          { id: "c", label: "Fold the rope in half", correct: false, why: "A fold is a bight, not the start of this knot." },
        ],
      },
      {
        id: "f2",
        instruction: "Pass the working end behind the standing line.",
        detail: "This extra pass is what turns an overhand into a figure eight.",
        anchor: "Behind the standing line",
        hint: "Behind, not in front. That is the whole trick.",
        choices: [
          { id: "a", label: "In front of the standing line", correct: false, why: "In front finishes an overhand. Go behind." },
          { id: "b", label: "Behind the standing line", correct: true, why: "Right. Behind is what builds the second lobe." },
          { id: "c", label: "Around your wrist", correct: false, why: "Your wrist is not part of the knot. Keep it on the rope." },
        ],
      },
      {
        id: "f3",
        instruction: "Bring the working end down through the first loop.",
        detail: "Down through the loop you made first. The shape should now read as an 8.",
        anchor: "Down through the loop",
        hint: "Look for the 8 shape before you pull anything tight.",
        choices: [
          { id: "a", label: "Up through the first loop", correct: false, why: "Up undoes the crossing. Come down through it." },
          { id: "b", label: "Down through the first loop", correct: true, why: "Right. There is your 8." },
          { id: "c", label: "Through the gap beside the loop", correct: false, why: "Beside the loop collapses the shape. Use the loop itself." },
        ],
      },
      {
        id: "f4",
        instruction: "Pull both ends to dress the knot.",
        detail: "Work the slack out evenly so the two lobes sit side by side.",
        anchor: "Dress both lobes",
        hint: "Even lobes, no twists crossing over each other.",
        choices: [
          { id: "a", label: "Yank the working end only", correct: false, why: "One sided pulling twists the lobes. Dress both ends." },
          { id: "b", label: "Pull both ends, lobes even", correct: true, why: "Right. Neat, even, and easy to check at a glance." },
          { id: "c", label: "Leave it loose", correct: false, why: "A loose stopper can roll and spill. Dress it snug." },
        ],
      },
    ],
  },
  {
    id: "clove-hitch",
    name: "Clove hitch",
    use: "Fast hitch to a post or rail. Fenders, tarps, and starting a lashing.",
    minutes: 2,
    difficulty: "Starter",
    checks: [
      { id: "x-visible", label: "An X shows on the post", fail: "No X, no clove hitch. Undo it and cross over the standing line on the second wrap." },
      { id: "tail-tucked", label: "Tail is trapped under the second wrap", fail: "A tail over the top will fall off. Tuck it under the last wrap." },
      { id: "both-ends", label: "Both ends pulled, hitch does not roll", fail: "If it rolls when loaded from one side, add a backup half hitch or pick another hitch." },
    ],
    steps: [
      {
        id: "c1",
        instruction: "Wrap the rope around the post.",
        detail: "One full wrap. Keep tension on the standing line with your other hand.",
        anchor: "First wrap",
        hint: "Around the post, crossing over the standing line.",
        choices: [
          { id: "a", label: "One wrap around the post", correct: true, why: "Right. First wrap down, tension held." },
          { id: "b", label: "Three wraps around the post", correct: false, why: "Extra wraps bury the hitch. One wrap is the start." },
          { id: "c", label: "Tie a loop and drop it on", correct: false, why: "A dropped loop is not a clove hitch and can roll off." },
        ],
      },
      {
        id: "c2",
        instruction: "Cross over the standing line and wrap again.",
        detail: "The cross is what makes the X shape you will check at the end.",
        anchor: "Cross and wrap",
        hint: "You are drawing an X on the post.",
        choices: [
          { id: "a", label: "Wrap again without crossing", correct: false, why: "No cross, no grip. Cross over the standing line." },
          { id: "b", label: "Cross over, then wrap again", correct: true, why: "Right. The X is forming." },
          { id: "c", label: "Unwrap and start over", correct: false, why: "You are one move from done. Keep going." },
        ],
      },
      {
        id: "c3",
        instruction: "Tuck the working end under the second wrap.",
        detail: "Under the wrap you just made, so the tail points back along the post.",
        anchor: "Tuck under",
        hint: "Under the last wrap, not over it.",
        choices: [
          { id: "a", label: "Over the second wrap", correct: false, why: "Over the top just falls off. Tuck under it." },
          { id: "b", label: "Under the second wrap", correct: true, why: "Right. That tuck is the lock." },
          { id: "c", label: "Under the first wrap", correct: false, why: "Wrong wrap. The second wrap is the one that traps the tail." },
        ],
      },
      {
        id: "c4",
        instruction: "Pull both ends and check for the X.",
        detail: "If you cannot see an X on the post, it is not a clove hitch. Redo it before you trust it.",
        anchor: "Check the X",
        hint: "No X, no hitch. That check takes one second.",
        choices: [
          { id: "a", label: "Pull both ends, X visible", correct: true, why: "Right. X showing, hitch holding." },
          { id: "b", label: "Pull one end, skip the check", correct: false, why: "Skipping the check is how a wrong hitch gets trusted." },
          { id: "c", label: "Add a third wrap to be safe", correct: false, why: "More wraps hide a bad hitch. Check the X instead." },
        ],
      },
    ],
  },
];

export function getLesson(id) {
  return LESSONS.find((l) => l.id === id) || null;
}

export function validateLesson(lesson) {
  const errors = [];
  if (!lesson || !Array.isArray(lesson.steps) || lesson.steps.length === 0) {
    return ["lesson has no steps"];
  }
  const seen = new Set();
  for (const step of lesson.steps) {
    if (seen.has(step.id)) errors.push(`duplicate step id ${step.id}`);
    seen.add(step.id);
    const correct = step.choices.filter((c) => c.correct).length;
    if (correct !== 1) errors.push(`step ${step.id} has ${correct} correct choices`);
    if (step.choices.length < 2) errors.push(`step ${step.id} needs at least 2 choices`);
    if (!step.instruction || !step.anchor || !step.hint) errors.push(`step ${step.id} missing copy`);
  }
  if (!Array.isArray(lesson.checks) || lesson.checks.length < 2) errors.push("lesson needs at least 2 final checks");
  return errors;
}

// Deterministic shuffle so a quiz round is reproducible in tests and in a demo video.
export function seededShuffle(items, seed) {
  const out = [...items];
  let s = (seed >>> 0) || 1;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function createSession(lessonId, mode = "learn", seed = 7) {
  const lesson = getLesson(lessonId);
  if (!lesson) throw new Error(`unknown lesson ${lessonId}`);
  return {
    lessonId,
    mode: mode === "quiz" ? "quiz" : "learn",
    seed,
    stepIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    hintsUsed: 0,
    attemptsOnStep: 0,
    hintOnStep: false,
    complete: false,
    history: [],
  };
}

export function currentStep(session) {
  const lesson = getLesson(session.lessonId);
  if (!lesson || session.complete) return null;
  return lesson.steps[session.stepIndex] || null;
}

export function choicesForStep(session) {
  const step = currentStep(session);
  if (!step) return [];
  if (session.mode === "learn") return [...step.choices];
  return seededShuffle(step.choices, session.seed + session.stepIndex * 31);
}

// Points for a correct answer: base 100, less for a hint or a prior miss,
// never below 20 so finishing a step always counts for something.
export function pointsFor(session) {
  let points = 100;
  if (session.hintOnStep) points -= 30;
  points -= session.attemptsOnStep * 25;
  return Math.max(20, points);
}

export function useHint(session) {
  const step = currentStep(session);
  if (!step || session.hintOnStep) return { session, hint: step ? step.hint : null, charged: false };
  const next = { ...session, hintOnStep: true, hintsUsed: session.hintsUsed + 1 };
  return { session: next, hint: step.hint, charged: true };
}

export function answer(session, choiceId) {
  const step = currentStep(session);
  if (!step) return { session, ok: false, feedback: "Lesson already complete.", points: 0 };
  const choice = step.choices.find((c) => c.id === choiceId);
  if (!choice) return { session, ok: false, feedback: "That choice is not on this step.", points: 0 };

  if (!choice.correct) {
    const next = {
      ...session,
      mistakes: session.mistakes + 1,
      attemptsOnStep: session.attemptsOnStep + 1,
      streak: 0,
      history: [...session.history, { stepId: step.id, choiceId, ok: false, points: 0 }],
    };
    return { session: next, ok: false, feedback: choice.why, points: 0 };
  }

  const points = pointsFor(session);
  const streak = session.streak + 1;
  const lesson = getLesson(session.lessonId);
  const isLast = session.stepIndex >= lesson.steps.length - 1;
  const next = {
    ...session,
    score: session.score + points,
    streak,
    bestStreak: Math.max(session.bestStreak, streak),
    stepIndex: isLast ? session.stepIndex : session.stepIndex + 1,
    attemptsOnStep: 0,
    hintOnStep: false,
    complete: isLast,
    history: [...session.history, { stepId: step.id, choiceId, ok: true, points }],
  };
  return { session: next, ok: true, feedback: choice.why, points };
}

export function progress(session) {
  const lesson = getLesson(session.lessonId);
  const total = lesson.steps.length;
  const done = session.complete ? total : session.stepIndex;
  return { done, total, ratio: total === 0 ? 1 : done / total };
}

export function maxScore(session) {
  return getLesson(session.lessonId).steps.length * 100;
}

export function grade(session) {
  if (!session.complete) return null;
  const ratio = session.score / maxScore(session);
  if (ratio >= 0.95 && session.mistakes === 0) return { label: "Clean tie", note: "No misses, no hints needed. Try it in quiz mode, then with your eyes on the rope only." };
  if (ratio >= 0.8) return { label: "Solid", note: "You have the shape. One more run for speed and a neater dress." };
  if (ratio >= 0.55) return { label: "Getting there", note: "The order is landing. Run it again and watch the step you missed." };
  return { label: "Keep practicing", note: "Slow down on each anchor. The knot is a sequence, not a guess." };
}

// Mastery is a 0 to 1 estimate per lesson. A finished run moves it toward
// the run ratio, weighted so one lucky run does not claim mastery.
export function updateMastery(mastery, session) {
  const prev = mastery[session.lessonId] ?? 0;
  if (!session.complete) return { ...mastery };
  const ratio = session.score / maxScore(session);
  const next = prev + (ratio - prev) * 0.45;
  return { ...mastery, [session.lessonId]: Math.round(next * 1000) / 1000 };
}

export function recommendNext(mastery) {
  const ranked = [...LESSONS].sort((a, b) => (mastery[a.id] ?? 0) - (mastery[b.id] ?? 0));
  const pick = ranked[0];
  const level = mastery[pick.id] ?? 0;
  return {
    lessonId: pick.id,
    reason: level === 0
      ? `${pick.name} is untouched. Start there.`
      : `${pick.name} is your weakest knot at ${Math.round(level * 100)} percent mastery. Practice that one next.`,
  };
}

// SPECS design guardrail from Snap guidance: minimum target 3.5 cm at 110 cm,
// 2.5 cm at 60 cm. This checks a planned target before it goes into Lens Studio.
export function targetCheck(distanceCm, sizeCm) {
  if (!(distanceCm > 0) || !(sizeCm > 0)) return { ok: false, angularDeg: 0, minCm: null, note: "Distance and size must be positive." };
  const angularDeg = (2 * Math.atan(sizeCm / 2 / distanceCm) * 180) / Math.PI;
  const minCm = distanceCm <= 60 ? 2.5 : 3.5;
  const ok = sizeCm >= minCm;
  return {
    ok,
    angularDeg: Math.round(angularDeg * 100) / 100,
    minCm,
    note: ok
      ? `${sizeCm} cm at ${distanceCm} cm clears the ${minCm} cm minimum target.`
      : `${sizeCm} cm at ${distanceCm} cm is under the ${minCm} cm minimum target. Make it bigger or bring it closer.`,
  };
}

export function sessionSummary(session) {
  const lesson = getLesson(session.lessonId);
  return {
    lesson: lesson.name,
    mode: session.mode,
    complete: session.complete,
    score: session.score,
    maxScore: maxScore(session),
    mistakes: session.mistakes,
    hintsUsed: session.hintsUsed,
    bestStreak: session.bestStreak,
    grade: grade(session),
  };
}


// Pick a knot by the job in front of you, not by name. This is the first
// question the Lens asks, because beginners know the job, not the knot.
export const JOBS = [
  { id: "fixed-loop", label: "A loop that must not shrink", lessonId: "bowline", reason: "Bowline. A fixed loop that still unties after it has carried load." },
  { id: "stopper", label: "Stop a rope running through a hole", lessonId: "figure-eight", reason: "Figure eight. A bulky stopper that is easy to check and easy to untie." },
  { id: "post", label: "Tie fast to a post or rail", lessonId: "clove-hitch", reason: "Clove hitch. Two wraps and a tuck, and the X on the post proves it." },
  { id: "fender", label: "Hang a fender or a tarp", lessonId: "clove-hitch", reason: "Clove hitch. Quick to tie, quick to adjust, quick to remove." },
  { id: "rescue-loop", label: "A loop for a rescue line", lessonId: "bowline", reason: "Bowline, with a human check before any person trusts it. Sequence first, then the tail inside the loop check." },
];

export function recommendForJob(jobId) {
  const job = JOBS.find((j) => j.id === jobId) || null;
  if (!job) return null;
  return { ...job, lesson: getLesson(job.lessonId) };
}

// Per step record across runs. A step you keep missing is worth more
// practice than a whole knot you already know.
export function updateStepStats(stats, lessonId, history) {
  const next = { ...(stats || {}) };
  for (const h of history || []) {
    const key = `${lessonId}:${h.stepId}`;
    const prev = next[key] || { lessonId, stepId: h.stepId, seen: 0, misses: 0, clean: 0 };
    next[key] = {
      ...prev,
      seen: prev.seen + 1,
      misses: prev.misses + (h.ok ? 0 : 1),
      clean: prev.clean + (h.ok && h.points >= 100 ? 1 : 0),
    };
  }
  return next;
}

export function weakSteps(stats, limit = 5) {
  return Object.values(stats || {})
    .filter((r) => r.misses > 0)
    .sort((a, b) => b.misses - a.misses || a.clean - b.clean)
    .slice(0, limit)
    .map((r) => {
      const lesson = getLesson(r.lessonId);
      const step = lesson ? lesson.steps.find((x) => x.id === r.stepId) : null;
      return { ...r, lessonName: lesson ? lesson.name : r.lessonId, anchor: step ? step.anchor : r.stepId, instruction: step ? step.instruction : "" };
    });
}

// A drill is only the moves you actually miss, in quiz form, worst first.
export function createDrill(stats, limit = 5) {
  const queue = weakSteps(stats, limit).map((r) => ({ lessonId: r.lessonId, stepId: r.stepId, misses: r.misses }));
  return { queue, index: 0, correct: 0, complete: queue.length === 0 };
}

export function drillStep(drill) {
  if (!drill || drill.complete || drill.index >= drill.queue.length) return null;
  const item = drill.queue[drill.index];
  const lesson = getLesson(item.lessonId);
  const step = lesson.steps.find((x) => x.id === item.stepId);
  return { ...item, lesson, step, stepIndex: lesson.steps.indexOf(step) };
}

export function answerDrill(drill, choiceId) {
  const current = drillStep(drill);
  if (!current) return { drill, ok: false, feedback: "Drill already complete." };
  const choice = current.step.choices.find((c) => c.id === choiceId);
  if (!choice) return { drill, ok: false, feedback: "That choice is not on this step." };
  if (!choice.correct) return { drill, ok: false, feedback: choice.why };
  const index = drill.index + 1;
  return {
    drill: { ...drill, index, correct: drill.correct + 1, complete: index >= drill.queue.length },
    ok: true,
    feedback: choice.why,
  };
}

// Final inspection. Tying the sequence is half the skill. Checking the
// finished knot against visible signs is the other half.
export function evaluateChecks(lessonId, checkedIds) {
  const lesson = getLesson(lessonId);
  if (!lesson) return { done: 0, total: 0, ready: false, missing: [] };
  const checked = new Set(checkedIds || []);
  const missing = lesson.checks.filter((c) => !checked.has(c.id));
  return { done: lesson.checks.length - missing.length, total: lesson.checks.length, ready: missing.length === 0, missing };
}

// Voice words for when both hands hold the rope. Short, distinct, and
// forgiving of how speech recognition hears numbers.
export function parseVoiceCommand(raw) {
  const text = String(raw || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  if (!text) return { action: "none" };
  if (/\b(hint|help|stuck)\b/.test(text)) return { action: "hint" };
  if (/\b(restart|start over|again from)\b/.test(text)) return { action: "restart" };
  if (/\b(read|repeat|say it)\b/.test(text)) return { action: "read" };
  if (/\b(mirror|left hand|left handed)\b/.test(text)) return { action: "mirror" };
  if (/\b(check|done|finished)\b/.test(text)) return { action: "check" };
  const words = { one: 0, first: 0, "1": 0, two: 1, second: 1, "2": 1, three: 2, third: 2, "3": 2 };
  for (const token of text.split(" ")) {
    if (token in words) return { action: "choice", index: words[token] };
  }
  return { action: "none", heard: text };
}

// Left hand mirror swaps the words as well as the drawing, so the
// instruction still matches the hands holding the rope.
export function swapHandedness(text) {
  return String(text || "")
    .replace(/\bleft\b/gi, "\u0001")
    .replace(/\bright\b/gi, "left")
    .replace(/\u0001/g, "right");
}

export function formatElapsed(ms) {
  const total = Math.max(0, Math.round((ms || 0) / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m > 0 ? `${m} min ${s} sec` : `${s} sec`;
}

// Everything the page has learned about the learner, as one portable
// record. This is also the shape the Lens build would sync.
export function practiceLog(mastery, stats, runs) {
  return {
    app: "Knotwise",
    exportedAt: new Date().toISOString(),
    mastery: mastery || {},
    weakSteps: weakSteps(stats, 10),
    runs: runs || [],
    note: "Knotwise practice record. Scores are practice signals for your next drill.",
  };
}

// --- Super cycle: rope maths, load derating, spaced review, anchor plan ---
// Planning estimates for teaching. Knot efficiency figures are the commonly
// cited ranges from rope references, rounded down. They are never a life
// safety rating. The Lens says so on the card, and so does this page.
export const KNOT_EFFICIENCY = {
  "bowline": 0.60, "figure-eight": 0.75, "clove-hitch": 0.65,
};
export function ropeMaths(diameterMm, lessonId = "bowline") {
  const d = Math.min(40, Math.max(2, Number(diameterMm) || 10));
  const eff = KNOT_EFFICIENCY[lessonId] ?? 0.6;
  return { diameterMm: d, lessonId,
    tailCm: Math.round(d * 1.0),            // about ten diameters of tail
    workingEndCm: Math.round(d * 6),        // rope to have in hand to tie
    efficiencyPct: Math.round(eff * 100),
    strengthKeptNote: "A tied knot keeps roughly " + Math.round(eff * 100) +
      " percent of the rope strength in reference tests. Planning estimate only.",
    check: "Leave about " + Math.round(d) + " cm of tail, dress the knot, then load it slowly and watch the tail." };
}
export function loadCheck(ropeRatingKg, lessonId, loadKg) {
  const eff = KNOT_EFFICIENCY[lessonId] ?? 0.6;
  const knotted = Math.round((Number(ropeRatingKg) || 0) * eff);
  const load = Number(loadKg) || 0;
  const margin = load > 0 ? +(knotted / load).toFixed(1) : null;
  return { knottedRatingKg: knotted, loadKg: load, margin,
    verdict: margin === null ? "Enter a load to see the margin."
      : margin >= 5 ? "Comfortable margin on paper. Still check the knot by eye and by hand."
      : margin >= 2 ? "Thin margin. Use a stronger rope or share the load."
      : "Too close. Do not trust this setup. Change the rope or the plan.",
    note: "Reference efficiency estimate, not a certification. Never the only check for a person." };
}
// Spaced review from mastery. Weak knots come back tomorrow, strong ones
// stretch out. Dates are offsets so the Lens can schedule without a server.
export function spacedReview(mastery = {}) {
  return LESSONS.map(l => {
    const m = Math.min(1, Math.max(0, Number(mastery[l.id]) || 0));
    const days = m < .4 ? 1 : m < .7 ? 3 : m < .9 ? 7 : 14;
    return { lessonId: l.id, title: l.name || l.id, mastery: +m.toFixed(2),
      reviewInDays: days,
      cue: days === 1 ? "Tomorrow. It is not in your hands yet."
        : days === 3 ? "In three days, quiz mode first."
        : days === 7 ? "In a week, one clean run to keep it."
        : "In two weeks. Teach it to someone else." };
  }).sort((a, b) => a.reviewInDays - b.reviewInDays);
}
// Anchor plan for the Lens build. Where each step instruction sits relative
// to the rope, and how big the target must be at arm length. This is the
// spec CLAD builds from, checked by targetCheck before it ships.
export function anchorPlan(lessonId, distanceCm = 60) {
  const lesson = getLesson(lessonId);
  if (!lesson) return null;
  return { lessonId, distanceCm,
    steps: lesson.steps.map((s, i) => ({ step: i + 1, anchor: s.anchor || "On the crossing",
      targetCm: distanceCm <= 60 ? 2.5 : 3.5,
      passes: targetCheck(distanceCm, distanceCm <= 60 ? 2.5 : 3.5).ok })),
    note: "Anchor labels come from the lesson data. Roadmap: positions locked to the rope in the Lens Studio preview." };
}

// --- Review fix: 12 knot curriculum, safety guidance, failure check ---
// The three coach lessons above run in the coach card today. The full
// curriculum lists all 12 knots in learning order, each with the job it
// does, the visible check that proves it, and the caution that matters.
// Status is stated per knot so the list never claims a lesson that is
// still in the curriculum sequence.
export const CURRICULUM = [
  { order: 1, id: "overhand", name: "Overhand knot", stage: "Foundation", status: "Curriculum", use: "First stopper and the start of several other knots.", check: "One neat crossing, tail clear of the knot.", caution: "Hard to untie after load. Use figure eight when untying matters." },
  { order: 2, id: "figure-eight", name: "Figure eight", stage: "Foundation", status: "Coach lesson", use: "Stopper knot that stops rope running through a hole or a hand.", check: "Clear 8 shape, both lobes even, snug with a usable tail.", caution: "A loose stopper can roll. Dress both lobes before load." },
  { order: 3, id: "clove-hitch", name: "Clove hitch", stage: "Foundation", status: "Coach lesson", use: "Fast hitch to a post or rail for fenders, tarps and lashings.", check: "An X shows on the post and the tail is trapped under the second wrap.", caution: "Can roll or slip when load direction changes. Add a backup half hitch." },
  { order: 4, id: "bowline", name: "Bowline", stage: "Core", status: "Coach lesson", use: "Fixed loop that still unties after load, for boats and rescue lines.", check: "Tail ends inside the big loop and the loop kept its size.", caution: "A short tail can work loose under repeated slack and load cycles." },
  { order: 5, id: "sheet-bend", name: "Sheet bend", stage: "Core", status: "Curriculum", use: "Joins two ropes, including ropes of different thickness.", check: "Both tails end on the same side of the finished bend.", caution: "Tails on opposite sides make a weaker finish. Retie and check sides." },
  { order: 6, id: "reef-knot", name: "Reef knot", stage: "Core", status: "Curriculum", use: "Ties two ends of the same rope around an object, such as a bundle or sail tie.", check: "Flat knot, each tail sits beside its own standing part.", caution: "Not a bend for joining two loaded ropes. Pick sheet bend or double fisherman for that job." },
  { order: 7, id: "double-fishermans", name: "Double fisherman", stage: "Core", status: "Curriculum", use: "Joins two rope ends into a loop or a longer line.", check: "Two barrels sit snug against each other with tails showing.", caution: "Dress both barrels evenly. A loose barrel can creep under load." },
  { order: 8, id: "alpine-butterfly", name: "Alpine butterfly", stage: "Field", status: "Curriculum", use: "Fixed loop in the middle of a rope that can take load from either side.", check: "Loop stands clear and the knot body shows two neat wraps.", caution: "Check the loop size before dressing. It is hard to resize after load." },
  { order: 9, id: "truckers-hitch", name: "Trucker hitch", stage: "Field", status: "Curriculum", use: "Tensioning line for loads, tarps and tie downs.", check: "Loop holds, tension stays after the finishing half hitches.", caution: "Extra tension can damage light rope or the load. Tension by hand and watch both." },
  { order: 10, id: "anchor-hitch", name: "Anchor hitch", stage: "Field", status: "Curriculum", use: "Attaches rope to a ring, post or anchor point.", check: "Two turns around the point, then half hitches trapped on the standing part.", caution: "Leave a clear tail after the last half hitch and dress each turn." },
  { order: 11, id: "prusik", name: "Prusik hitch", stage: "Field", status: "Curriculum", use: "Friction hitch that grips a rope and slides when unloaded.", check: "Wraps sit parallel, grip under a test pull, slide when pushed unloaded.", caution: "Cord size and condition change grip. Test grip low and close to the ground first." },
  { order: 12, id: "figure-eight-follow-through", name: "Figure eight follow through", stage: "Field", status: "Curriculum", use: "Ties a rope into a harness or around a closed point.", check: "Parallel strands trace a clear 8 with a hand width of tail.", caution: "Life safety use needs a qualified human check every time, before load." },
];

export function curriculumSummary() {
  return {
    total: CURRICULUM.length,
    coachLessons: CURRICULUM.filter((k) => k.status === "Coach lesson").length,
    stages: [...new Set(CURRICULUM.map((k) => k.stage))],
  };
}

export const SAFETY_GUIDANCE = [
  { id: "dress-set", title: "Dress it, then set it", body: "Neaten every crossing, work slack out strand by strand, then pull the knot snug. An undressed knot can change shape under its first load." },
  { id: "tail", title: "Leave a real tail", body: "Leave about a hand width of tail, more on slippery rope. A tail you can barely see is a tail that can pull through." },
  { id: "inspect", title: "Inspect before load", body: "Run the visible check for the knot, touch each crossing, then load slowly and watch the tail. If a check fails, retie. Do not patch a wrong knot." },
  { id: "human-check", title: "Human check for life safety", body: "Any knot holding a person, a boat or a heavy load gets a check from a qualified human as well. Knotwise teaches sequence and checks. It never replaces that person." },
  { id: "rope-condition", title: "Check the rope, not only the knot", body: "Look for cuts, glazing, flat spots and stiff sections before you tie. A perfect knot in damaged rope is still a weak system." },
  { id: "right-knot", title: "Match knot to job and load", body: "Hitches can roll when load direction changes and some bends slip in slick rope. Pick the knot for the job, the rope and the direction of pull, then back it up where the guidance says to." },
];

// Common failure signs for the three coach knots. The learner ticks what
// they can actually see on their own rope. The check names the failure,
// why it matters, and the exact fix, in that order.
export const FAILURE_CASES = {
  "bowline": [
    { id: "tail-outside", sign: "Tail ends outside the big loop", severity: "retie", failure: "Wrong finish for this bowline", why: "Tail outside the loop can mean a slipped or capsized bowline under load.", fix: "Undo the last pass. Send the tail back down the small loop so it ends inside the big loop, then dress holding the big loop." },
    { id: "loop-shrank", sign: "Big loop is smaller than the size I set", severity: "redress", failure: "Loop pulled down while dressing", why: "The loop you sized is the loop you need. A shrunken loop may not fit the post, ring or hand it was made for.", fix: "Loosen the knot body, reset the loop size, hold the loop and pull only the standing line to dress it." },
    { id: "tail-short", sign: "Tail is shorter than a hand width", severity: "retie", failure: "Tail too short to trust", why: "A very short tail can work loose as the knot cycles between slack and load.", fix: "Retie with more working end in hand. Finish with a tail about as long as your hand is wide." },
  ],
  "figure-eight": [
    { id: "no-eight", sign: "Knot does not read as a clear 8", severity: "retie", failure: "Overhand shape, not a figure eight", why: "Without the pass behind the standing line there is no second lobe, and the stopper behaves like a different knot.", fix: "Undo it. Make the loop, pass the working end behind the standing line, then down through the first loop." },
    { id: "lobes-twisted", sign: "Lobes are twisted over the top", severity: "redress", failure: "Twisted lobes", why: "Twisted lobes dress badly, jam harder and hide the shape you need to check at a glance.", fix: "Work slack out from both ends until both lobes sit even and side by side." },
    { id: "loose-stopper", sign: "Knot is loose or the tail is very short", severity: "retie", failure: "Loose stopper", why: "A loose stopper can roll, spill or pull through the hole it was meant to block.", fix: "Retie with a usable tail, then pull both ends to dress it snug." },
  ],
  "clove-hitch": [
    { id: "no-x", sign: "No X shows on the post", severity: "retie", failure: "No cross, no clove hitch", why: "Without the cross over the standing line the wraps have little grip and can slide or roll off.", fix: "Undo it. Wrap once, cross over the standing line, wrap again, then tuck under the second wrap." },
    { id: "tail-over", sign: "Tail sits over the top wrap", severity: "retie", failure: "Tail not trapped", why: "A tail over the top is not locked by the wrap and can fall free when tension changes.", fix: "Tuck the working end under the second wrap so the tail points back along the post." },
    { id: "hitch-rolls", sign: "Hitch rolls when pulled from one side", severity: "redress", failure: "Rolling hitch under side load", why: "A clove hitch can roll when load direction changes, working itself loose over time.", fix: "Add a backup half hitch around the standing line, or switch to anchor hitch for a fixed point." },
  ],
};

export function diagnoseKnotCheck(knotId, observedIds) {
  const cases = FAILURE_CASES[knotId];
  const lesson = getLesson(knotId);
  if (!cases || !lesson) return null;
  const seen = new Set(observedIds || []);
  const failures = cases.filter((c) => seen.has(c.id));
  const allGood = seen.has("all-good");
  if (failures.length === 0 && allGood) {
    return { knotId, name: lesson.name, status: "ready", verdict: "Checks pass. Ready for a human check before load.", failures: [], nextStep: "Load slowly, watch the tail, and get a qualified human check for any life safety use." };
  }
  if (failures.length === 0) {
    return { knotId, name: lesson.name, status: "inspect", verdict: "Tick what you can see on your rope.", failures: [], nextStep: "Look at the finished knot, not the diagram. Tick a failure sign, or tick that all three good checks pass." };
  }
  const mustRetie = failures.some((f) => f.severity === "retie");
  return {
    knotId,
    name: lesson.name,
    status: mustRetie ? "retie" : "redress",
    verdict: mustRetie ? "Do not load this knot. Retie it." : "Do not load it yet. Dress it and check again.",
    failures,
    nextStep: mustRetie
      ? "Undo the knot fully and retie from step one. Patching a wrong finish hides the mistake."
      : "Dress the knot as the fix describes, then run this check again before any load.",
  };
}
