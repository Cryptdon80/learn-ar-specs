import { FAILURE_CASES, diagnoseKnotCheck, getLesson } from "./core.js";

// Check my knot: tick what you see, get the failure and the fix.
// One tap on the demo button fills a common failure so the result
// is visible straight away, then the learner can change the ticks.
const knotRow = document.getElementById("failKnots");
const signsBox = document.getElementById("failSigns");
const resultBox = document.getElementById("failResult");
const checkBtn = document.getElementById("failCheckBtn");
const demoBtn = document.getElementById("failDemoBtn");
const clearBtn = document.getElementById("failClearBtn");
let activeKnot = "bowline";

function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function renderKnots() {
  knotRow.innerHTML = Object.keys(FAILURE_CASES).map((id) =>
    `<button type="button" class="fail-knot${id === activeKnot ? " active" : ""}" data-knot="${id}" aria-pressed="${id === activeKnot}">${esc(getLesson(id).name)}</button>`
  ).join("");
  knotRow.querySelectorAll("[data-knot]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeKnot = btn.dataset.knot;
      renderKnots();
      renderSigns();
      resultBox.hidden = true;
    });
  });
}

function renderSigns(checked = []) {
  const cases = FAILURE_CASES[activeKnot];
  signsBox.innerHTML = cases.map((c) =>
    `<label class="fail-sign"><input type="checkbox" value="${c.id}"${checked.includes(c.id) ? " checked" : ""}><span>${esc(c.sign)}</span></label>`
  ).join("") +
    `<label class="fail-sign good"><input type="checkbox" value="all-good"${checked.includes("all-good") ? " checked" : ""}><span>All three good checks pass on my knot</span></label>`;
}

function selected() {
  return [...signsBox.querySelectorAll("input:checked")].map((i) => i.value);
}

function showResult() {
  const result = diagnoseKnotCheck(activeKnot, selected());
  resultBox.className = `fail-result ${result.status}`;
  resultBox.hidden = false;
  const items = result.failures.map((f) =>
    `<div class="fail-item"><h4>${esc(f.failure)}</h4>` +
    `<p><strong>Why it matters.</strong> ${esc(f.why)}</p>` +
    `<p><strong>Fix.</strong> ${esc(f.fix)}</p></div>`
  ).join("");
  resultBox.innerHTML =
    `<p class="fail-verdict">${esc(result.name)}: ${esc(result.verdict)}</p>` +
    items +
    `<p class="fail-next">${esc(result.nextStep)}</p>`;
}

if (knotRow && signsBox && resultBox) {
  renderKnots();
  renderSigns();
  checkBtn.addEventListener("click", showResult);
  demoBtn.addEventListener("click", () => {
    // Show the most common failure for the selected knot, checked.
    renderSigns([FAILURE_CASES[activeKnot][0].id]);
    showResult();
    resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  clearBtn.addEventListener("click", () => {
    renderSigns();
    resultBox.hidden = true;
  });
  signsBox.addEventListener("change", () => { resultBox.hidden = true; });
}
