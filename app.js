import {
  LESSONS, JOBS, getLesson, createSession, currentStep, choicesForStep,
  answer, useHint, progress, sessionSummary, updateMastery, recommendNext,
  recommendForJob, updateStepStats, weakSteps, createDrill, drillStep,
  answerDrill, evaluateChecks, parseVoiceCommand, swapHandedness,
  formatElapsed, practiceLog, targetCheck, ropeMaths, loadCheck, spacedReview, anchorPlan,
} from "./core.js";

const $ = (id) => document.getElementById(id);

// Menu: hamburger lines when closed, X when open.
const menuBtn = $("menuBtn");
const menu = $("menu");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) closeMenu();
});
function closeMenu() {
  menu.classList.remove("open");
  menuBtn.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Open menu");
}

// Stylised rope shapes per step. These are drawings that change with the
// lesson state. They do not track a real rope.
const SCENES = {
  bowline: [
    { d: "M35 190 C95 190 120 165 145 140 C125 110 150 78 185 80 C222 82 235 118 212 140 C192 159 160 152 158 126 C156 102 185 92 215 108 C255 130 295 160 325 180", d2: "M35 190 C80 188 115 172 140 152", x: 188, y: 112 },
    { d: "M40 185 C110 185 130 120 175 118 C215 116 220 150 190 158 C165 165 155 135 185 95 C205 68 255 70 285 105 C305 128 315 155 320 175", d2: "M185 95 C175 130 180 155 195 170", x: 185, y: 105 },
    { d: "M40 185 C110 185 130 120 175 118 C215 116 220 150 190 158 C165 165 155 135 185 95 C205 68 255 70 285 105 C305 128 315 155 320 175", d2: "M185 95 C160 80 120 95 95 130", x: 130, y: 105 },
    { d: "M40 185 C110 185 130 120 175 118 C215 116 220 150 190 158 C170 163 160 140 180 120 C195 105 230 85 265 95 C300 105 315 145 320 175", d2: "M180 120 C175 145 185 165 205 175", x: 182, y: 138 },
    { d: "M30 180 C100 180 125 125 170 122 C212 119 218 152 188 160 C162 167 150 138 178 124 C215 106 275 120 300 150 C312 164 318 172 330 178", d2: "M178 124 C190 145 215 155 245 152", x: 180, y: 140 },
  ],
  "figure-eight": [
    { d: "M40 185 C110 180 140 115 185 112 C228 109 235 148 200 158 C172 166 155 140 185 128 C220 114 275 145 320 175", d2: "M40 185 C90 182 120 155 148 142", x: 192, y: 130 },
    { d: "M40 185 C110 180 140 115 185 112 C228 109 235 148 200 158 C172 166 155 140 185 128 C215 115 250 130 285 150", d2: "M185 128 C160 105 120 105 95 135", x: 135, y: 112 },
    { d: "M40 185 C105 180 135 110 182 108 C225 106 232 145 198 156 C170 165 152 138 182 124 C205 114 225 128 238 150 C255 178 290 178 320 172", d2: "M182 124 C178 150 190 170 215 180", x: 190, y: 140 },
    { d: "M35 182 C100 178 130 108 180 106 C226 104 234 146 198 157 C168 166 150 136 182 122 C214 108 238 132 252 158 C268 186 300 182 328 174", d2: "M182 122 C200 145 230 155 260 150", x: 198, y: 132 },
  ],
  "clove-hitch": [
    { d: "M40 185 C100 180 130 150 150 110 C168 74 205 62 232 84 C258 105 250 150 215 162 C190 170 170 155 178 132", d2: "M150 110 C185 130 225 128 255 105", x: 195, y: 92 },
    { d: "M40 185 C100 180 130 150 150 110 C168 74 205 62 232 84 C258 105 250 150 215 162 C185 172 162 150 175 122 C186 98 220 88 252 100 C282 111 305 145 322 172", d2: "M150 150 C190 120 230 118 262 138", x: 205, y: 128 },
    { d: "M40 185 C100 180 130 150 150 110 C168 74 205 62 232 84 C258 105 250 150 215 162 C185 172 162 150 175 122 C186 98 220 88 252 100 C282 111 305 145 322 172", d2: "M252 100 C235 128 210 145 180 150", x: 222, y: 132 },
    { d: "M35 182 C98 178 128 148 148 108 C166 72 205 60 234 83 C260 104 252 150 216 163 C186 173 162 150 175 121 C187 96 222 86 254 99 C284 110 308 144 326 170", d2: "M148 150 C190 118 232 116 264 138", x: 205, y: 128 },
  ],
};

let mode = "learn";
let session = createSession("bowline", mode);
let locked = false;
let mirrored = false;
let drill = null;
let startedAt = Date.now();
let timerId = null;

// Progress survives a reload. Stored in this browser only.
const STORE_KEY = "knotwise.v1";
let saved = { mastery: {}, stats: {}, runs: [] };
try {
  const raw = localStorage.getItem(STORE_KEY);
  if (raw) saved = { ...saved, ...JSON.parse(raw) };
} catch { /* private mode, practice still works for the session */ }
let mastery = saved.mastery || {};
let stats = saved.stats || {};
let runs = saved.runs || [];
function persist() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify({ mastery, stats, runs })); } catch { /* ignore */ }
}
function hand(text) { return mirrored ? swapHandedness(text) : text; }
function startTimer() {
  startedAt = Date.now();
  clearInterval(timerId);
  $("timerLabel").textContent = "0 sec";
  timerId = setInterval(() => {
    if (!session.complete && !drill) $("timerLabel").textContent = formatElapsed(Date.now() - startedAt);
  }, 1000);
}

const picker = $("lessonPicker");
for (const lesson of LESSONS) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "pick" + (lesson.id === session.lessonId ? " active" : "");
  b.textContent = lesson.name;
  b.dataset.lesson = lesson.id;
  b.addEventListener("click", () => start(lesson.id));
  picker.appendChild(b);
}

const jobPicker = $("jobPicker");
for (const job of JOBS) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "job";
  b.textContent = job.label;
  b.addEventListener("click", () => {
    const rec = recommendForJob(job.id);
    document.querySelectorAll(".job").forEach((x) => x.classList.toggle("active", x === b));
    $("jobReason").textContent = rec.reason;
    start(rec.lessonId);
  });
  jobPicker.appendChild(b);
}

document.querySelectorAll("[data-mode]").forEach((b) => {
  b.addEventListener("click", () => {
    mode = b.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach((x) => x.classList.toggle("active", x === b));
    start(session.lessonId);
  });
});

function start(lessonId) {
  drill = null;
  session = createSession(lessonId, mode, 7);
  locked = false;
  startTimer();
  document.querySelectorAll(".pick").forEach((x) => x.classList.toggle("active", x.dataset.lesson === lessonId));
  setFeedback("", "");
  render();
}

function paintScene(scene) {
  const flip = mirrored ? "translate(360 0) scale(-1 1)" : "";
  for (const id of ["ropePath", "ropePath2"]) {
    $(id).setAttribute("d", id === "ropePath" ? scene.d : scene.d2);
    if (flip) $(id).setAttribute("transform", flip); else $(id).removeAttribute("transform");
    // Retrigger the trace so the eye follows the rope path each step.
    $(id).classList.remove("trace"); void $(id).getBoundingClientRect(); $(id).classList.add("trace");
  }
  const x = mirrored ? 360 - scene.x : scene.x;
  $("anchorRing").setAttribute("cx", x);
  $("anchorRing").setAttribute("cy", scene.y);
  $("anchorDot").setAttribute("cx", x);
  $("anchorDot").setAttribute("cy", scene.y);
  const label = $("anchorLabel");
  label.setAttribute("x", x);
  label.setAttribute("y", Math.max(28, scene.y - 42));
}

function setFeedback(text, kind) {
  const f = $("feedback");
  f.textContent = text;
  f.className = "feedback" + (kind ? " " + kind : "");
}

function render() {
  const lesson = getLesson(session.lessonId);
  const step = currentStep(session);
  const prog = progress(session);
  $("lensLesson").textContent = lesson.name;
  $("lensMode").textContent = mode === "quiz" ? "Quiz mode" : "Learn mode";
  $("score").textContent = String(session.score);
  $("streakLabel").textContent = `Streak ${session.streak}`;
  $("progressBar").style.width = `${Math.round(prog.ratio * 100)}%`;

  $("bandKnot").textContent = lesson.name;
  $("bandSteps").textContent = `${lesson.steps.length} moves`;
  const sceneList = SCENES[session.lessonId];
  const scene = sceneList[Math.min(session.stepIndex, sceneList.length - 1)];
  paintScene(scene);

  const completeBox = $("completeBox");
  if (session.complete) {
    const sum = sessionSummary(session);
    $("anchorLabel").textContent = "Check it";
    $("stepLabel").textContent = `Done, ${prog.total} of ${prog.total} steps`;
    $("instruction").textContent = `${lesson.name} tied. Now check it like you mean it.`;
    renderChecklist(lesson);
    $("detail").textContent = lesson.use;
    $("choices").innerHTML = "";
    $("hintBtn").disabled = true;
    completeBox.hidden = false;
    $("gradeLabel").textContent = sum.grade.label;
    $("gradeNote").textContent = sum.grade.note;
    $("summaryLine").textContent = `Score ${sum.score} of ${sum.maxScore}. Mistakes ${sum.mistakes}. Hints ${sum.hintsUsed}. Best streak ${sum.bestStreak}. Time ${formatElapsed(Date.now() - startedAt)}.`;
    renderMastery();
    return;
  }

  completeBox.hidden = true;
  $("hintBtn").disabled = session.hintOnStep;
  $("anchorLabel").textContent = step.anchor;
  $("stepLabel").textContent = `Step ${session.stepIndex + 1} of ${prog.total}`;
  $("instruction").textContent = mode === "quiz"
    ? `Quiz: where does the rope go next? Anchor: ${step.anchor}.`
    : hand(step.instruction);
  $("detail").textContent = mode === "quiz"
    ? "No instruction this time. Pick the next move from memory, the way you would on a boat deck."
    : hand(step.detail);

  const box = $("choices");
  box.innerHTML = "";
  for (const choice of choicesForStep(session)) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "choice";
    b.textContent = hand(choice.label);
    b.addEventListener("click", () => pick(choice.id, b));
    box.appendChild(b);
  }
}

function pick(choiceId, btn) {
  if (locked || session.complete) return;
  const result = answer(session, choiceId);
  session = result.session;
  if (!result.ok) {
    btn.classList.add("wrong");
    btn.disabled = true;
    setFeedback(result.feedback, "bad");
    $("score").textContent = String(session.score);
    $("streakLabel").textContent = `Streak ${session.streak}`;
    return;
  }
  locked = true;
  btn.classList.add("right");
  setFeedback(`${result.feedback} Plus ${result.points} points.`, "good");
  const wasComplete = session.complete;
  if (wasComplete) {
    mastery = updateMastery(mastery, session);
    stats = updateStepStats(stats, session.lessonId, session.history);
    runs = [...runs.slice(-19), { ...sessionSummary(session), grade: sessionSummary(session).grade?.label, seconds: Math.round((Date.now() - startedAt) / 1000), at: new Date().toISOString() }];
    persist();
  }
  setTimeout(() => {
    locked = false;
    render();
    if (!wasComplete) setFeedback("", "");
  }, 1100);
}

$("hintBtn").addEventListener("click", () => {
  if (drill) { setFeedback("Drill is from memory. A wrong pick explains the move.", "hint"); return; }
  const result = useHint(session);
  session = result.session;
  if (result.hint) setFeedback(`Hint: ${result.hint}`, "hint");
  $("hintBtn").disabled = true;
});

$("restartBtn").addEventListener("click", () => start(session.lessonId));
$("nextBtn").addEventListener("click", () => {
  const rec = recommendNext(mastery);
  start(rec.lessonId);
  document.getElementById("try").scrollIntoView({ behavior: "smooth" });
});

function renderMastery() {
  const grid = $("masteryGrid");
  grid.innerHTML = "";
  for (const lesson of LESSONS) {
    const level = mastery[lesson.id] ?? 0;
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h3>${lesson.name}</h3>
      <p>${lesson.use}</p>
      <div class="mastery-bar"><div class="mastery-fill" style="width:${Math.round(level * 100)}%"></div></div>
      <p class="mastery-meta">${Math.round(level * 100)} percent mastery. ${lesson.steps.length} steps, about ${lesson.minutes} minutes, ${lesson.difficulty.toLowerCase()} level.</p>`;
    grid.appendChild(card);
  }
  $("recommendLine").textContent = `Next practice: ${recommendNext(mastery).reason}`;
  const weak = weakSteps(stats, 5);
  $("weakBox").hidden = weak.length === 0;
  $("drillBox").hidden = weak.length === 0 || Boolean(drill);
  if (weak.length) {
    $("weakList").innerHTML = weak.map((w) => `<li><strong>${w.lessonName}, ${w.anchor}.</strong> Missed ${w.misses} ${w.misses === 1 ? "time" : "times"}. ${w.instruction}</li>`).join("");
    $("drillNote").textContent = `${weak.length} ${weak.length === 1 ? "move" : "moves"} from your own misses, worst first, in quiz form. No whole knot repeat.`;
  }
}

function renderChecklist(lesson) {
  const box = $("checkList");
  box.innerHTML = "";
  for (const check of lesson.checks) {
    const label = document.createElement("label");
    label.className = "check-item";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = check.id;
    input.addEventListener("change", () => {
      const checked = [...box.querySelectorAll("input:checked")].map((x) => x.value);
      const result = evaluateChecks(lesson.id, checked);
      const status = $("checkStatus");
      if (result.ready) {
        status.textContent = "All checks seen. That knot counts. For life safety use, still get a human check.";
        status.className = "check-status good";
      } else {
        const next = result.missing[0];
        status.textContent = `${result.done} of ${result.total} seen. Next look: ${next.label}. If it fails: ${next.fail}`;
        status.className = "check-status";
      }
    });
    label.append(input, document.createTextNode(check.label));
    box.appendChild(label);
  }
  $("checkStatus").textContent = `0 of ${lesson.checks.length} seen. Look at the knot, not at this list.`;
  $("checkStatus").className = "check-status";
}

// Weak step drill, reusing the coach card.
function renderDrill() {
  const current = drillStep(drill);
  if (!current) {
    $("instruction").textContent = "Drill done. Those moves are yours now.";
    $("detail").textContent = "Run the full knot in quiz mode and see if they hold in sequence.";
    $("choices").innerHTML = "";
    $("stepLabel").textContent = "Drill complete";
    $("completeBox").hidden = true;
    drill = null;
    renderMastery();
    return;
  }
  $("lensLesson").textContent = current.lesson.name;
  $("lensMode").textContent = "Weak step drill";
  $("stepLabel").textContent = `Drill ${drill.index + 1} of ${drill.queue.length}, missed ${current.misses} ${current.misses === 1 ? "time" : "times"} before`;
  $("progressBar").style.width = `${Math.round((drill.index / drill.queue.length) * 100)}%`;
  paintScene(SCENES[current.lessonId][current.stepIndex]);
  $("anchorLabel").textContent = current.step.anchor;
  $("instruction").textContent = `From memory: ${current.step.anchor}. Where does the rope go?`;
  $("detail").textContent = "Only the moves you miss. Get it right to move on.";
  $("completeBox").hidden = true;
  const box = $("choices");
  box.innerHTML = "";
  for (const choice of current.step.choices) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "choice";
    b.textContent = hand(choice.label);
    b.addEventListener("click", () => {
      const result = answerDrill(drill, choice.id);
      if (!result.ok) { b.classList.add("wrong"); b.disabled = true; setFeedback(result.feedback, "bad"); return; }
      drill = result.drill;
      b.classList.add("right");
      setFeedback(result.feedback, "good");
      setTimeout(() => { setFeedback("", ""); renderDrill(); }, 900);
    });
    box.appendChild(b);
  }
}
$("drillBtn").addEventListener("click", () => {
  drill = createDrill(stats, 5);
  if (!drill.queue.length) return;
  $("drillBox").hidden = true;
  setFeedback("", "");
  renderDrill();
  document.getElementById("try").scrollIntoView({ behavior: "smooth" });
});

// Mirror, read aloud, voice, keys.
$("mirrorBtn").addEventListener("click", () => {
  mirrored = !mirrored;
  $("mirrorBtn").setAttribute("aria-pressed", String(mirrored));
  $("mirrorBtn").textContent = mirrored ? "Right hand view" : "Left hand mirror";
  if (drill) renderDrill(); else render();
});
function readAloud() {
  const text = `${$("instruction").textContent} ${$("detail").textContent}`;
  if (!("speechSynthesis" in window)) { $("voiceStatus").textContent = "Read aloud is not available in this browser."; return; }
  speechSynthesis.cancel();
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}
$("readBtn").addEventListener("click", readAloud);

let recognition = null;
$("voiceBtn").addEventListener("click", () => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    $("voiceStatus").textContent = "Voice commands need a browser with speech recognition, such as Chrome. Keys 1, 2, 3 and H still work, and the Lens build would use the SPECS speech module.";
    return;
  }
  if (recognition) { recognition.stop(); return; }
  recognition = new SR();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.onresult = (event) => {
    const heard = event.results[0][0].transcript;
    const cmd = parseVoiceCommand(heard);
    $("voiceStatus").textContent = `Heard "${heard}".`;
    if (cmd.action === "hint") $("hintBtn").click();
    else if (cmd.action === "restart") start(session.lessonId);
    else if (cmd.action === "read") readAloud();
    else if (cmd.action === "mirror") $("mirrorBtn").click();
    else if (cmd.action === "choice") document.querySelectorAll("#choices .choice")[cmd.index]?.click();
    else $("voiceStatus").textContent = `Heard "${heard}". Try one, two, three, hint, read, mirror or restart.`;
  };
  recognition.onend = () => { recognition = null; $("voiceBtn").setAttribute("aria-pressed", "false"); $("voiceBtn").textContent = "Voice commands"; };
  recognition.onerror = () => { $("voiceStatus").textContent = "Voice did not start. Check microphone permission, or use keys 1, 2, 3."; };
  recognition.start();
  $("voiceBtn").setAttribute("aria-pressed", "true");
  $("voiceBtn").textContent = "Listening, tap to stop";
  $("voiceStatus").textContent = "Listening. Say one, two, three, hint, read, mirror or restart.";
});
document.addEventListener("keydown", (e) => {
  if (e.target.matches("input, textarea, select")) return;
  if (["1", "2", "3"].includes(e.key)) document.querySelectorAll("#choices .choice")[Number(e.key) - 1]?.click();
  else if (e.key.toLowerCase() === "h") $("hintBtn").click();
  else if (e.key.toLowerCase() === "r" && !e.metaKey && !e.ctrlKey) start(session.lessonId);
});

// Practice log, reset, target planner.
$("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(practiceLog(mastery, stats, runs), null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "knotwise-practice-log.json";
  a.click();
  URL.revokeObjectURL(a.href);
});
$("resetBtn").addEventListener("click", () => {
  mastery = {}; stats = {}; runs = []; persist(); renderMastery();
  $("recommendLine").textContent = "Saved progress cleared. Next practice: " + recommendNext(mastery).reason;
});
function paintPlanner() {
  const d = Number($("distRange").value);
  const size = Number($("sizeRange").value);
  $("distVal").textContent = `${d} cm`;
  $("sizeVal").textContent = `${size} cm`;
  const check = targetCheck(d, size);
  $("targetNote").textContent = `${check.note} That is about ${check.angularDeg} degrees in view.`;
  $("targetNote").className = "target-note " + (check.ok ? "good" : "bad");
}
$("distRange").addEventListener("input", paintPlanner);
$("sizeRange").addEventListener("input", paintPlanner);
paintPlanner();
startTimer();

renderMastery();
render();

// Depth page: rope maths, load check, spaced review, anchor plan.
(function(){
  const sel=$("depthKnot"); if(!sel) return;
  sel.innerHTML=LESSONS.map(l=>`<option value="${l.id}">${l.name||l.id}</option>`).join("");
  function draw(){
    const dia=Number($("depthDia").value);
    $("depthDiaVal").textContent=dia+" mm";
    const r=ropeMaths(dia,sel.value);
    $("depthRope").textContent=`Leave about ${r.tailCm} cm of tail. Have roughly ${r.workingEndCm} cm of working end in hand. ${r.check}`;
    const lc=loadCheck(Number($("depthRating").value),sel.value,Number($("depthLoad").value));
    $("depthLoadOut").textContent=`Knotted strength estimate ${lc.knottedRatingKg} kg against a ${lc.loadKg} kg load, margin ${lc.margin===null?"not set":lc.margin+"x"}. ${lc.verdict} ${lc.note}`;
    const plan=anchorPlan(sel.value,60);
    $("anchorRows").innerHTML=plan.steps.map(s=>`<div class="depth-row"><b>Step ${s.step}</b><span>${s.anchor}</span><small>Target ${s.targetCm} cm at 60 cm, ${s.passes?"passes":"fails"} the SPECS minimum</small></div>`).join("")+
      `<p class="depth-note">${plan.note}</p>`;
  }
  [sel,$("depthDia"),$("depthRating"),$("depthLoad")].forEach(el=>el.addEventListener("input",draw));
  draw();
  const sample={bowline:.35,"figure-eight":.72,"clove-hitch":.92};
  $("reviewRows").innerHTML=spacedReview(sample).map(r=>`<div class="depth-row"><b>${r.title}</b><span>Mastery ${Math.round(r.mastery*100)} percent, review in ${r.reviewInDays} day${r.reviewInDays===1?"":"s"}</span><small>${r.cue}</small></div>`).join("");
})();
