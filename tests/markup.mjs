import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(
  new URL("../dist/index.html", import.meta.url),
  "utf8",
);
assert.doesNotMatch(html, /<[^>]*\sdata-[\w-]+(?=[\s=>])/i);
assert.match(html, /A Luzir Studio Project/);
assert.match(html, /© Luzir Studio/);
