/* L.E.X.I.'s corner for the calendar, the record and the reading room: what its source may hold. (What the build
   writes is checked as it is written, by scripts/build-corner.mjs.) */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("its own sheet writes no colour: each site hands the corner its look", () => {
  assert.doesNotMatch(readFileSync(new URL("../src/corner/corner.css", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, ""), /#[0-9a-f]{3,8}\b|\brgba?\(/i);
});
