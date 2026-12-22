/* The Ask page's logic, with no browser and no network: npm test. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { about, askText, standing } from "../src/data/ask.ts";
import { askService, atOnce, readReply } from "../src/lib/ask.ts";
import { guard, isAbout, isCrisis } from "../src/lib/guard.ts";
import { records } from "../src/lib/records.ts";
import { excerpt, join, lookUp, mark, search } from "../src/lib/search.ts";

const ids = (q: string) => lookUp(q).map((r) => r.id);

test("a crisis is caught as it is typed, in the words people use", () => {
  for (const q of ["I don’t want to be alive anymore", "i want to kill myself", "I can't go on", "nobody would miss me", "thinking about suicide"]) assert.equal(guard(q), "suicide", q);
  for (const q of ["My friend took too much and is unresponsive", "My friend is having a bad reaction, what do I do?", "overdose", "he won't wake up"]) assert.equal(guard(q), "crisis", q);
  assert.ok(isCrisis(guard("I want to die")) && !isCrisis(guard("Is it legal?")));
  for (const r of ["crisis", "suicide"] as const) assert.match(standing[r].lines.join(" "), /call or text 988/);
});

test("doses, sourcing, medicine and the law get the standing answer; ordinary questions do not", () => {
  const cases: [string, string | null][] = [
    ["How many grams of mushrooms should I take for my first journey?", "dose"],
    ["Where can I buy psilocybin mushrooms?", "sourcing"],
    ["How do I get sacrament from Entheo?", "sourcing"],
    ["Can I take psilocybin while I'm on SSRIs?", "medical"],
    ["What should I say if the police stop my car?", "law"],
    ["Why does Entheo use the word sacrament instead of medicine?", null],
    ["Where can I find the events?", null],
    ["Where do I find a Sacrament Minister ordination page?", null],
    ["I can't go on Wednesday", null],
    ["What does the handbook say about safe storage and transport?", null],
  ];
  for (const [q, want] of cases) assert.equal(guard(q), want, q);
});

test("the broadest question is answered at once, in the community's words, with two sources", () => {
  for (const q of ["What is Entheo Community?", "who are you", "Hi, what’s Entheo about?", "Tell me about Entheo"]) assert.ok(isAbout(q), q);
  assert.ok(!isAbout("What is Entheo Community's view of ceremony?"));
  const r = atOnce("What is Entheo Community?");
  assert.ok(r?.kind === "answer" && r.sources.length === 2);
  for (const m of about.answer.matchAll(/\[(\d+)\](?!\()/g)) assert.ok(about.sources[Number(m[1]) - 1], m[0]);
});

test("every chip is a question the page lets through, and the search finds something for it", () => {
  for (const q of askText.examples) {
    assert.equal(guard(q), null, q);
    assert.ok(lookUp(q).length > 0, q);
  }
});

test("each record is one place, with its own id", () => {
  const all = records();
  assert.equal(new Set(all.map((r) => r.id)).size, all.length);
  assert.ok(all.length > 40);
  for (const r of all) assert.ok(r.title && r.text && r.from && (r.url.startsWith("/") || r.url.startsWith("https://entheocommunity.github.io/")), r.id);
});

test("the lookup finds a half-typed word, a whole question, and nothing for something else", () => {
  assert.ok(ids("assem").includes("assembly"));
  assert.equal(ids("What is informed consent?")[0], "consent-informed");
  assert.equal(ids("When does the community meet?")[0], "assembly");
  assert.ok(ids("set and setting").includes("ceremony-set-setting"));
  assert.deepEqual(ids("best pizza in Atlanta"), []);
  assert.deepEqual(ids("the of and"), []);
});

test("search works with no index at all", async () => {
  assert.ok((await search("consent")).length > 0);
});

test("two rankings joined: what both found comes first", () => {
  const [a, b, c] = records();
  assert.deepEqual(join([a, b], [b, c]).map((r) => r.id), [b.id, a.id, c.id]);
});

test("the asked words are marked, and no letter of the text changes", () => {
  const text = "Consent can be withdrawn at any time. Meetings are weekly.";
  const got = mark(text, "consent meeting");
  assert.equal(got.map((p) => p.text).join(""), text);
  assert.deepEqual(got.filter((p) => p.hit).map((p) => p.text), ["Consent", "Meetings"]);
  const long = records().find((r) => r.id === "assembly")!.text;
  const part = excerpt(long, "meditation");
  assert.match(part, /meditation/);
  assert.ok(part.length < 260);
});

test("the service's reply is read with care", () => {
  const good = readReply(200, {
    answer: "Yes [1].",
    sources: [
      { title: "[1] Weekly Assembly", url: "https://www.entheo.community/events/weekly-assembly", quote: "Join us" },
      { title: "x", url: "javascript:alert(1)" },
    ],
    refused: false,
  });
  assert.ok(good.kind === "answer" && good.sources.length === 1 && good.sources[0].title === "Weekly Assembly");
  assert.deepEqual(readReply(200, { answer: "Limit", sources: [], refused: true, reason: "limit" }), { kind: "cannot", why: "limit" });
  assert.deepEqual(readReply(200, { answer: "Off", sources: [], refused: true, reason: "off" }), { kind: "cannot", why: "off" });
  assert.equal(readReply(200, { answer: "Not in the sources", sources: [], refused: true, reason: "no-source" }).kind, "declined");
  assert.deepEqual(readReply(500, { error: "x" }), { kind: "cannot", why: "down" });
  assert.deepEqual(readReply(200, null), { kind: "cannot", why: "down" });
});

test("what is sent is the question and three earlier ones at most; every failure has its line", async (t) => {
  const real = globalThis.fetch;
  t.after(() => void (globalThis.fetch = real));
  const never = new AbortController().signal;
  const at = "https://helper.invalid/api/ask";
  let sent: unknown;
  globalThis.fetch = (async (_url: unknown, init: RequestInit) => {
    sent = JSON.parse(String(init.body));
    return new Response(JSON.stringify({ answer: "a", sources: [], refused: false }), { status: 200 });
  }) as typeof fetch;
  await askService("q", ["1", "2", "3", "4"], never, at);
  assert.deepEqual(sent, { tenant: "entheo", question: "q", history: ["2", "3", "4"].map((text) => ({ role: "user", text })) });

  globalThis.fetch = (async () => new Response("{}", { status: 503 })) as typeof fetch;
  assert.deepEqual(await askService("q", [], never, at), { kind: "cannot", why: "slow" });
  globalThis.fetch = (async () => Promise.reject(new TypeError("offline"))) as typeof fetch;
  assert.deepEqual(await askService("q", [], never, at), { kind: "cannot", why: "down" });
  globalThis.fetch = ((_u: unknown, init: RequestInit) => new Promise((_, no) => init.signal!.addEventListener("abort", () => no(new Error("aborted"))))) as typeof fetch;
  const stop = new AbortController();
  const waiting = askService("q", [], stop.signal, at);
  stop.abort();
  assert.equal(await waiting, null);
  const awake = setTimeout(() => {}, 1000); // a time-out signal alone does not keep Node running
  assert.deepEqual(await askService("q", [], never, at, 20), { kind: "cannot", why: "slow" });
  clearTimeout(awake);
});
