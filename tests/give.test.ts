/* The Donate page and window: what their one data file may hold, and that both draw from it. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { give, plainAddress } from "../src/data/give.ts";

test("every way to give is a page, with where it came from and the day it was read", () => {
  for (const way of give.ways) {
    const url = new URL(way.href);
    assert.equal(url.protocol, "https:");
    assert.equal(url.search + url.hash, "", "no amount, code or tracking in the address");
    for (const words of [way.name, way.where, way.read, way.open]) assert.notEqual(words.trim(), "");
    assert.match(way.read, /^[A-Z][a-z]{2} \d{1,2}, \d{4}$/);
  }
});

test("with no ways listed there are still plain words to show", () => {
  assert.notEqual(give.kept.trim(), "");
  assert.doesNotMatch(give.kept, /soon|please/i);
});

const files = ["components/GiveWindow.tsx", "components/GiveWays.tsx", "app/donate/page.tsx"].map((f) => readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8"));

test("both say the site takes nothing, and nothing in them could", () => {
  assert.match(give.foot, /takes no payment and holds nothing/);
  for (const file of files) assert.doesNotMatch(file, /<(form|input|iframe|script)\b|\bfetch\(/);
});

test("the page and the window show the same thing, and the link at the foot leads to the page", () => {
  assert.match(files[0], /<GiveWays /);
  assert.match(files[2], /<GiveWays /);
  assert.match(files[0], /href=\{give\.path\}/);
  assert.equal(give.path, "/donate/");
});

test("an address is shown as people read it", () => {
  assert.equal(plainAddress("https://www.example.org/give/"), "example.org/give");
});
