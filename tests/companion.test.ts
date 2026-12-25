/* L.E.X.I. in the corner: what is remembered, and what is shown. No browser. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { lexiName } from "../src/data/ask.ts";
import { ANSWER, keep, KEY, opensByItself, recall, shelfIn, smallAs, stepsAside } from "../src/lib/companion.ts";

test("one thing is remembered, under one name, and it is only ever open or closed", () => {
  const kept = new Map<string, string>();
  const shelf = () => ({ getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) });
  assert.equal(recall(shelf), "closed");
  keep(shelf, "open");
  assert.deepEqual([...kept], [[KEY, "open"]]);
  assert.equal(recall(shelf), "open");
  kept.set(KEY, "something else");
  assert.equal(recall(shelf), "closed");
});

test("a device that keeps nothing still works", () => {
  const none = () => {
    throw new Error("storage is off");
  };
  assert.equal(recall(none), "closed");
  assert.doesNotThrow(() => keep(none, "open"));
});

test("a browser that sends the Global Privacy Control signal has nothing kept or read", () => {
  const kept = new Map<string, string>([[KEY, "open"]]);
  const localStorage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) };
  const asks = () => shelfIn({ localStorage, navigator: { globalPrivacyControl: true } });
  assert.equal(recall(asks), "closed");
  keep(asks, "closed");
  assert.equal(kept.get(KEY), "open");
  assert.equal(recall(() => shelfIn({ localStorage, navigator: {} })), "open");
});

test("a visitor who has asked this site not to remember has nothing more kept or read", () => {
  const kept = new Map<string, string>([[ANSWER, "no"]]);
  const localStorage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) };
  const asked = () => shelfIn({ localStorage, navigator: {} });
  keep(asked, "open");
  assert.deepEqual([...kept], [[ANSWER, "no"]]);
  assert.equal(recall(asked), "closed");
  kept.delete(ANSWER);
  keep(asked, "open");
  assert.equal(recall(asked), "open");
});

test("it comes back open only where it was left open and there is room beside the page", () => {
  assert.equal(opensByItself("open", false), true);
  assert.equal(opensByItself("open", true), false);
  assert.equal(opensByItself("closed", false), false);
});

test("small, it rests or holds a question", () => {
  assert.equal(smallAs(null), "resting");
  assert.equal(smallAs({ question: "What is informed consent?", busy: true }), "holding");
});

test("it steps aside on the Ask page and nowhere else", () => {
  assert.ok(stepsAside("/ask") && stepsAside("/ask/"));
  for (const p of ["/", "/faq/", "/handbook/", "/replay/", "/asking/"]) assert.ok(!stepsAside(p), p);
});

test("the four lines spell the name", () => {
  assert.equal(lexiName.lines.map((l) => l[0]).join(""), "LEXI");
});
