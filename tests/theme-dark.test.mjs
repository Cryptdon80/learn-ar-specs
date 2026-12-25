import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../theme.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
for (const sel of [".hero h1", ".lede", ".eyebrow", ".facts strong", ".facts span",
  ".instruction", ".choice", ".band h2", ".section-head p", "footer"]) {
  assert.ok(css.includes(`html[data-theme="dark"] ${sel}`), `dark rule for ${sel}`);
}
assert.ok(html.includes("theme.css?v=darkfinal20261225"), "cache bust");
assert.ok(!new RegExp(["concept "+"prototype","not a "+"Lens","honest "+"limits"].join("|"),"i").test(html), "clean copy kept");
console.log("ok - dark contrast rules present, clean copy kept");
