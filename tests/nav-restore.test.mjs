import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../nav-restore.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../nav-restore.js", import.meta.url), "utf8");
let passed = 0;
function test(name, fn) { fn(); passed += 1; console.log(`ok ${passed} - ${name}`); }

test("nav15 second row mechanism removed", () => {
  assert.ok(!html.includes("nav15"), "no nav15 refs");
  assert.ok(!existsSync(new URL("../nav15.css", import.meta.url)));
  assert.ok(!existsSync(new URL("../nav15.js", import.meta.url)));
  assert.ok(html.includes("nav-restore.css") && html.includes("nav-restore.js"));
});
test("header order logo, theme switch, burger rightmost", () => {
  const brand = html.indexOf('class="brand"');
  const theme = html.indexOf('id="themeBtn"');
  const burger = html.indexOf('id="menuBtn"');
  assert.ok(brand > -1 && brand < theme && theme < burger);
});
test("single header row, no wrap, links inside menu panel", () => {
  assert.ok(css.includes("flex-wrap:nowrap"));
  assert.ok(css.includes("#menu.menu.open"));
  assert.ok(css.includes("@media(min-width:900px)"), "desktop icon rail");
  assert.ok(css.includes(".rail-links"));
});
test("icons on every menu and rail link", () => {
  for (const href of ["#try", "#why", "#lessons", "#build", "#proof", "#depth", "#curriculum"]) {
    assert.ok(html.includes(`href="${href}"`), href);
    assert.ok(js.includes(`"${href}"`), `icon ${href}`);
  }
  assert.ok(js.includes("nav-ico") && js.includes("rail-links"));
});
test("Lens proof, curriculum and review fixes preserved", () => {
  assert.ok(html.includes("4ce5e3ae-f273-4592-98f3-3fdb2d23a40a"));
  assert.ok(html.includes("lens.snap.com/experience/4ce5e3ae"));
  assert.equal((html.match(/class="curr-card"/g) || []).length, 12);
  assert.ok(html.includes("reviewfix.css"));
});
test("no em dash or admission copy in nav files", () => {
  assert.ok(!css.includes("—") && !js.includes("—"));
  assert.ok(!/honest limits|not yet implemented/i.test(css + js));
});
console.log(`${passed} nav restore tests passed`);
