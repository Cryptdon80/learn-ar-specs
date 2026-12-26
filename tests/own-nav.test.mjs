import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../own-nav.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../own-nav.js", import.meta.url), "utf8");
let passed = 0;
function test(name, fn) { fn(); passed += 1; console.log(`ok ${passed} - ${name}`); }
test("green square panel removed, own white panel wired", () => {
  assert.ok(!html.includes("menu-full.css"));
  assert.ok(!existsSync(new URL("../menu-full.css", import.meta.url)));
  assert.ok(html.includes("own-nav.css") && html.includes("own-nav.js"));
  assert.ok(css.includes("background:#fff!important"));
  assert.ok(!css.includes("menu-square"));
});
test("own accordion groups carry all 7 current links", () => {
  for (const href of ["#try","#why","#lessons","#build","#proof","#depth","#curriculum"]) assert.ok(js.includes(`'${href}'`), href);
  for (const label of ["Learn","Glasses","Proof","12 knot curriculum","Proof and roadmap"]) assert.ok(js.includes(label), label);
  assert.ok(!/honest limits/i.test(js));
});
test("desktop icon rail and header order preserved", () => {
  assert.ok(html.includes("nav-restore.css") && html.includes("nav-restore.js"));
  const brand = html.indexOf('class="brand"'), theme = html.indexOf('id="themeBtn"'), burger = html.indexOf('id="menuBtn"');
  assert.ok(brand < theme && theme < burger);
});
test("search, close, dark panel present, no em dash", () => {
  assert.ok(js.includes("own-search") && js.includes("own-close"));
  assert.ok(css.includes('html[data-theme="dark"]'));
  assert.ok(!css.includes("—") && !js.includes("—"));
});
console.log(`${passed} own nav tests passed`);
