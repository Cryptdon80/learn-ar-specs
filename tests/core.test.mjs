import assert from "node:assert/strict";
import {
  LESSONS, validateLesson, createSession, currentStep, choicesForStep,
  answer, useHint, pointsFor, progress, grade, updateMastery,
  recommendNext, targetCheck, seededShuffle, sessionSummary,
  JOBS, recommendForJob, updateStepStats, weakSteps, createDrill,
  drillStep, answerDrill, evaluateChecks, parseVoiceCommand,
  swapHandedness, formatElapsed, practiceLog,
} from "../core.js";

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`ok ${passed} - ${name}`);
}

test("every lesson is valid with exactly one correct choice per step", () => {
  for (const lesson of LESSONS) assert.deepEqual(validateLesson(lesson), [], lesson.id);
});

test("unknown lesson throws", () => {
  assert.throws(() => createSession("nope"), /unknown lesson/);
});

test("correct answer advances, scores 100, builds streak", () => {
  let s = createSession("bowline");
  const step = currentStep(s);
  const right = step.choices.find((c) => c.correct);
  const r = answer(s, right.id);
  assert.equal(r.ok, true);
  assert.equal(r.points, 100);
  assert.equal(r.session.stepIndex, 1);
  assert.equal(r.session.streak, 1);
  assert.equal(r.session.score, 100);
});

test("wrong answer stays on step, resets streak, gives a reason", () => {
  let s = createSession("bowline");
  const wrong = currentStep(s).choices.find((c) => !c.correct);
  const r = answer(s, wrong.id);
  assert.equal(r.ok, false);
  assert.equal(r.session.stepIndex, 0);
  assert.equal(r.session.mistakes, 1);
  assert.ok(r.feedback.length > 10);
});

test("hint costs 30 points and is only charged once per step", () => {
  let s = createSession("figure-eight");
  const first = useHint(s);
  assert.equal(first.charged, true);
  assert.ok(first.hint.length > 5);
  const second = useHint(first.session);
  assert.equal(second.charged, false);
  assert.equal(second.session.hintsUsed, 1);
  assert.equal(pointsFor(second.session), 70);
});

test("points floor at 20 after hint plus repeated misses", () => {
  let s = createSession("clove-hitch");
  s = useHint(s).session;
  const wrong = currentStep(s).choices.find((c) => !c.correct);
  for (let i = 0; i < 5; i++) s = answer(s, wrong.id).session;
  assert.equal(pointsFor(s), 20);
});

test("full clean run completes with clean tie grade", () => {
  let s = createSession("figure-eight");
  while (!s.complete) {
    const right = currentStep(s).choices.find((c) => c.correct);
    s = answer(s, right.id).session;
  }
  assert.equal(progress(s).ratio, 1);
  assert.equal(s.score, 400);
  assert.equal(grade(s).label, "Clean tie");
  const after = answer(s, "a");
  assert.equal(after.ok, false);
});

test("quiz mode shuffles deterministically and keeps all choices", () => {
  const a = createSession("bowline", "quiz", 42);
  const b = createSession("bowline", "quiz", 42);
  assert.deepEqual(choicesForStep(a).map((c) => c.id), choicesForStep(b).map((c) => c.id));
  assert.equal(choicesForStep(a).length, currentStep(a).choices.length);
  assert.deepEqual(seededShuffle([1, 2, 3], 9), seededShuffle([1, 2, 3], 9));
});

test("mastery moves toward run ratio and recommendation picks weakest", () => {
  let s = createSession("bowline");
  while (!s.complete) {
    const right = currentStep(s).choices.find((c) => c.correct);
    s = answer(s, right.id).session;
  }
  const mastery = updateMastery({}, s);
  assert.equal(mastery.bowline, 0.45);
  const rec = recommendNext(mastery);
  assert.notEqual(rec.lessonId, "bowline");
  assert.ok(rec.reason.length > 10);
  const untouched = recommendNext({});
  assert.ok(untouched.reason.includes("untouched"));
});

test("incomplete session does not change mastery", () => {
  const s = createSession("bowline");
  assert.deepEqual(updateMastery({ bowline: 0.5 }, s), { bowline: 0.5 });
});

test("SPECS target check enforces minimum target sizes", () => {
  assert.equal(targetCheck(110, 3.5).ok, true);
  assert.equal(targetCheck(110, 2).ok, false);
  assert.equal(targetCheck(60, 2.5).ok, true);
  assert.equal(targetCheck(60, 2).ok, false);
  assert.equal(targetCheck(0, 3).ok, false);
  assert.ok(targetCheck(110, 6).angularDeg > 3);
});

test("summary reports score, mistakes, hints and grade", () => {
  let s = createSession("clove-hitch", "quiz", 3);
  s = useHint(s).session;
  while (!s.complete) {
    const right = currentStep(s).choices.find((c) => c.correct);
    s = answer(s, right.id).session;
  }
  const sum = sessionSummary(s);
  assert.equal(sum.lesson, "Clove hitch");
  assert.equal(sum.hintsUsed, 1);
  assert.equal(sum.maxScore, 400);
  assert.equal(sum.score, 370);
  assert.ok(sum.grade.label.length > 0);
});

test("every lesson carries final inspection checks", () => {
  for (const lesson of LESSONS) assert.ok(lesson.checks.length >= 3, lesson.id);
});

test("job picker maps the job to a knot with a reason", () => {
  assert.equal(recommendForJob("post").lessonId, "clove-hitch");
  assert.equal(recommendForJob("fixed-loop").lessonId, "bowline");
  assert.equal(recommendForJob("nope"), null);
  for (const job of JOBS) assert.ok(recommendForJob(job.id).lesson, job.id);
});

test("weak steps come from real misses, worst first", () => {
  let stats = updateStepStats({}, "bowline", [
    { stepId: "b2", ok: false, points: 0 },
    { stepId: "b2", ok: false, points: 0 },
    { stepId: "b1", ok: true, points: 100 },
  ]);
  stats = updateStepStats(stats, "clove-hitch", [{ stepId: "c3", ok: false, points: 0 }]);
  const weak = weakSteps(stats);
  assert.equal(weak.length, 2);
  assert.equal(weak[0].stepId, "b2");
  assert.equal(weak[0].misses, 2);
  assert.ok(weak[0].anchor.length > 0);
});

test("drill only asks missed moves and needs the right move to advance", () => {
  const stats = updateStepStats({}, "bowline", [{ stepId: "b3", ok: false, points: 0 }]);
  let drill = createDrill(stats);
  assert.equal(drill.queue.length, 1);
  const current = drillStep(drill);
  assert.equal(current.step.id, "b3");
  const wrong = current.step.choices.find((c) => !c.correct);
  assert.equal(answerDrill(drill, wrong.id).ok, false);
  const right = current.step.choices.find((c) => c.correct);
  const done = answerDrill(drill, right.id);
  assert.equal(done.ok, true);
  assert.equal(done.drill.complete, true);
  assert.equal(createDrill({}).complete, true);
});

test("final inspection needs every visible check", () => {
  const lesson = LESSONS[0];
  const partial = evaluateChecks(lesson.id, [lesson.checks[0].id]);
  assert.equal(partial.ready, false);
  assert.equal(partial.missing.length, lesson.checks.length - 1);
  assert.ok(partial.missing[0].fail.length > 10);
  const full = evaluateChecks(lesson.id, lesson.checks.map((c) => c.id));
  assert.equal(full.ready, true);
});

test("voice words parse numbers and commands, ignore noise", () => {
  assert.deepEqual(parseVoiceCommand("two"), { action: "choice", index: 1 });
  assert.deepEqual(parseVoiceCommand("Hint please"), { action: "hint" });
  assert.equal(parseVoiceCommand("start over").action, "restart");
  assert.equal(parseVoiceCommand("left hand").action, "mirror");
  assert.equal(parseVoiceCommand("banana").action, "none");
  assert.equal(parseVoiceCommand("").action, "none");
});

test("mirror swaps left and right in the words", () => {
  assert.equal(swapHandedness("Hold it in your left hand"), "Hold it in your right hand");
  assert.equal(swapHandedness("left over right"), "right over left");
});

test("elapsed formatting and practice log shape", () => {
  assert.equal(formatElapsed(45000), "45 sec");
  assert.equal(formatElapsed(125000), "2 min 5 sec");
  const log = practiceLog({ bowline: 0.45 }, {}, [{ lesson: "Bowline" }]);
  assert.equal(log.app, "Knotwise");
  assert.equal(log.runs.length, 1);
  assert.ok(log.note.includes("Not a Lens Studio build"));
});

const core2 = await import("../core.js");
test("rope maths scales tail with diameter", () => {
  assert.equal(core2.ropeMaths(10, "bowline").tailCm, 10);
  assert.equal(core2.ropeMaths(20, "bowline").tailCm, 20);
  assert.equal(core2.ropeMaths(10, "figure-eight").efficiencyPct, 75);
});
test("load check derates and warns", () => {
  const okLoad = core2.loadCheck(1000, "figure-eight", 100);
  assert.equal(okLoad.knottedRatingKg, 750);
  assert.ok(okLoad.margin >= 5);
  assert.match(core2.loadCheck(200, "bowline", 150).verdict, /Too close/);
  assert.match(okLoad.note, /not a certification/);
});
test("spaced review and anchor plan", () => {
  const plan = core2.spacedReview({ bowline: 0.2, "figure-eight": 0.8, "clove-hitch": 0.95 });
  assert.equal(plan[0].lessonId, "bowline");
  assert.equal(plan[0].reviewInDays, 1);
  assert.equal(plan[2].reviewInDays, 14);
  const anchors = core2.anchorPlan("bowline", 60);
  assert.equal(anchors.steps.length, 5);
  assert.ok(anchors.steps.every(s => s.passes));
  assert.equal(core2.anchorPlan("nope"), null);
});
console.log(`\n${passed} tests passed`);
