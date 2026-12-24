/* The Donate window: what its one data file may hold. */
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

test("the window says the site takes nothing, and nothing in it could", () => {
  assert.match(give.foot, /takes no payment and holds nothing/);
  assert.doesNotMatch(readFileSync(new URL("../src/components/GiveWindow.tsx", import.meta.url), "utf8"), /<(form|input|iframe|script)\b|\bfetch\(/);
});

test("an address is shown as people read it", () => {
  assert.equal(plainAddress("https://www.example.org/give/"), "example.org/give");
});
