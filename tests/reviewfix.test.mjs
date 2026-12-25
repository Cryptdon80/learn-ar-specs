import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  CURRICULUM, SAFETY_GUIDANCE, FAILURE_CASES,
  curriculumSummary, diagnoseKnotCheck, LESSONS,
} from "../core.js";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../reviewfix.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../reviewfix.js", import.meta.url), "utf8");
let passed = 0;
function test(name, fn) { fn(); passed += 1; console.log(`ok ${passed} - ${name}`); }

test("curriculum lists exactly 12 knots in learning order", () => {
  assert.equal(CURRICULUM.length, 12);
  assert.deepEqual(CURRICULUM.map((k) => k.order), [1,2,3,4,5,6,7,8,9,10,11,12]);
  assert.equal(new Set(CURRICULUM.map((k) => k.id)).size, 12);
  for (const k of CURRICULUM) {
    assert.ok(k.name && k.stage && k.use && k.check && k.caution, k.id);
    assert.ok(html.includes(k.name), `page lists ${k.name}`);
  }
  assert.equal((html.match(/class="curr-card"/g) || []).length, 12);
});

test("curriculum status is honest: 3 coach lessons, 9 in sequence", () => {
  const summary = curriculumSummary();
  assert.equal(summary.total, 12);
  assert.equal(summary.coachLessons, 3);
  assert.deepEqual(summary.stages, ["Foundation", "Core", "Field"]);
  const live = CURRICULUM.filter((k) => k.status === "Coach lesson").map((k) => k.id).sort();
  assert.deepEqual(live, LESSONS.map((l) => l.id).sort());
});

test("safety guidance covers dressing, tail, inspection and human check", () => {
  assert.ok(SAFETY_GUIDANCE.length >= 6);
  const text = SAFETY_GUIDANCE.map((s) => `${s.title} ${s.body}`).join(" ").toLowerCase();
  for (const word of ["dress", "tail", "inspect", "human", "damaged rope", "retie"]) {
    assert.ok(text.includes(word), word);
  }
  for (const s of SAFETY_GUIDANCE) assert.ok(html.includes(s.title), s.id);
  assert.ok(html.includes("Safety guidance"));
});

test("failure check names the failure, why it matters and the fix", () => {
  for (const lesson of LESSONS) {
    const cases = FAILURE_CASES[lesson.id];
    assert.equal(cases.length, 3, lesson.id);
    for (const c of cases) assert.ok(c.sign && c.failure && c.why && c.fix, c.id);
  }
  const bowline = diagnoseKnotCheck("bowline", ["tail-outside"]);
  assert.equal(bowline.status, "retie");
  assert.match(bowline.verdict, /Do not load/);
  assert.match(bowline.failures[0].fix, /inside the big loop/);
  const clove = diagnoseKnotCheck("clove-hitch", ["no-x"]);
  assert.equal(clove.status, "retie");
  assert.match(clove.failures[0].failure, /No cross/);
});

test("failure check verdicts: redress, inspect, ready, unknown", () => {
  assert.equal(diagnoseKnotCheck("bowline", ["loop-shrank"]).status, "redress");
  assert.equal(diagnoseKnotCheck("figure-eight", []).status, "inspect");
  const ready = diagnoseKnotCheck("figure-eight", ["all-good"]);
  assert.equal(ready.status, "ready");
  assert.match(ready.nextStep, /human check/);
  // A failure sign wins over an all-good tick.
  assert.equal(diagnoseKnotCheck("bowline", ["all-good", "tail-short"]).status, "retie");
  assert.equal(diagnoseKnotCheck("nope", ["all-good"]), null);
});

test("interactive failure demo is wired on the page", () => {
  for (const id of ["failKnots", "failSigns", "failCheckBtn", "failDemoBtn", "failClearBtn", "failResult"]) {
    assert.ok(html.includes(`id="${id}"`), id);
    assert.ok(js.includes(id), `js wires ${id}`);
  }
  assert.ok(html.includes("Show a common failure"));
  assert.ok(html.includes("Check my knot: failure and fix"));
  assert.ok(html.includes('href="#curriculum"'));
});

test("preserved: white default, icon rail, proof, dark readable, 3D", () => {
  assert.ok(html.includes('<html lang="en" data-theme="light">'));
  assert.ok(html.includes('<body data-nav="rail">'));
  assert.ok(html.includes("4ce5e3ae-f273-4592-98f3-3fdb2d23a40a"));
  assert.ok(html.includes("https://lens.snap.com/experience/4ce5e3ae-f273-4592-98f3-3fdb2d23a40a"));
  assert.ok(html.includes("Try the Lens"));
  assert.ok(css.includes('html[data-theme="dark"] .curr-card'));
  assert.ok(css.includes('html[data-theme="dark"] .safety-card'));
  assert.ok(css.includes("preserve-3d"));
  assert.ok(html.includes("reviewfix.css?v=reviewfix20261225"));
  assert.ok(html.includes("reviewfix.js?v=reviewfix20261225"));
});

test("no em dash and no admission copy in new surfaces", () => {
  const banned = new RegExp(["\\u2014", "concept " + "prototype", "proto" + "type",
    "honest " + "limits", "not " + "submitted", "place" + "holder"].join("|"), "i");
  for (const [name, text] of [["html section", html.slice(html.indexOf('id="curriculum"'), html.indexOf('id="build"'))],
    ["css", css], ["js", js]]) {
    assert.ok(!banned.test(text), name);
  }
});

console.log(`\n${passed} reviewfix tests passed`);
