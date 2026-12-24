/* The Ask page's logic, with no browser and no network: npm test. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { about, askText, standing } from "../src/data/ask.ts";
import { kept, keptGroups } from "../src/data/kept.ts";
import { askService, asText, atOnce, atWords, keptFor, nextQuestions, readOn, readReply } from "../src/lib/ask.ts";
import { closest } from "../src/lib/closest.ts";
import { guard, isAbout, isCrisis } from "../src/lib/guard.ts";
import { records } from "../src/lib/records.ts";
import { runs } from "../src/lib/runs.ts";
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
  assert.equal(readReply(200, { answer: "Not in the sources", sources: [], refused: true, reason: "no-source" }).kind, "nothing");
  assert.equal(readReply(200, { answer: "I never say who", sources: [], refused: true, reason: "safety" }).kind, "fixed");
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
  // Out of time, but it had found pages: they are kept, without the helper's page about itself.
  const found = { answer: "Unavailable", refused: true, reason: "unavailable", sources: [{ title: "Entheo Community", url: "https://www.entheo.community/" }, { title: "About L.E.X.I.", url: "https://entheocommunity.github.io/ask/" }] };
  globalThis.fetch = (async () => new Response(JSON.stringify(found), { status: 503 })) as typeof fetch;
  const late = await askService("q", [], never, at);
  assert.ok(late?.kind === "cannot" && late.why === "slow" && late.near?.length === 1);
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

test("every first question is answered on the page, with a source behind each number", () => {
  assert.equal(new Set(kept.map((k) => k.id)).size, kept.length);
  assert.equal(kept.length, keptGroups.reduce((n, g) => n + g.items.length, 0));
  const ways = new Map<string, string>();
  for (const k of kept)
    for (const q of [k.question, ...k.asks]) {
      assert.equal(guard(q), null, q);
      assert.equal(keptFor(q)?.id, k.id, q);
      assert.equal(keptFor(` hello, ${q.toUpperCase()} `)?.id, k.id, q);
      assert.ok(!ways.has(q), `${q} is in two answers`);
      ways.set(q, k.id);
    }
  for (const k of kept) {
    const cited = [...k.answer.matchAll(/\[(\d+)\](?!\()/g)].map((m) => Number(m[1]));
    assert.deepEqual([...new Set(cited)].sort(), k.sources.map((_, i) => i + 1), k.id);
    assert.ok(k.sources.every((s) => s.quote && readOn(s.url)), k.id);
  }
  // Only the very question: anything longer goes on to the helper, and a guarded one never gets here.
  assert.equal(keptFor("What is informed consent for a group of ten?"), undefined);
  assert.equal(atOnce("How many grams should I take when I join?")?.kind, "standing");
});

test("the next questions are ones not asked yet, starting after the last", () => {
  assert.deepEqual(nextQuestions(["What is Entheo Community?"]), kept.slice(1, 4).map((k) => k.question));
  assert.deepEqual(nextQuestions(kept.map((k) => k.question)), []);
  assert.equal(nextQuestions(["Something of my own"]).length, 3);
});

test("an answer is cut into the sentences its sources stand behind, and no letter is lost", () => {
  for (const line of [...kept.flatMap((k) => k.answer.split("\n")), "It meets every Wednesday [1][2]. A donation is optional [1]; there is no fee.", "[1] These are listed.", "Plain words."])
    assert.equal(runs(line).map((r) => r.text).join(""), line);
  assert.deepEqual(runs("First thing. Second thing [1][2]. Third."), [
    { text: "First thing. ", from: [] },
    { text: "Second thing [1][2].", from: [1, 2] },
    { text: " Third.", from: [] },
  ]);
  assert.equal(runs("See **Bold. Words** here [1].").length, 1); // never cut inside bold words
  assert.deepEqual(runs("[a page](https://x.y/) only"), [{ text: "[a page](https://x.y/) only", from: [] }]);
});

test("a source opens the community's page at its quoted words", () => {
  const url = "https://www.entheo.community/events/weekly-assembly";
  assert.equal(atWords({ title: "", url, quote: "Join us every week - online." }), `${url}#:~:text=Join%20us%20every%20week%20%2D%20online.`);
  assert.match(atWords({ title: "", url, quote: "one two three four five six seven eight nine ten eleven twelve thirteen" }), /text=one%20two%20three%20four%20five,ten%20eleven%20twelve%20thirteen$/);
  assert.match(atWords({ title: "", url, quote: "… Join us every week. … So" }), /text=Join%20us/);
  assert.equal(atWords({ title: "", url }), url);
  const doc = "https://docs.google.com/document/d/x/edit?usp=sharing";
  assert.equal(atWords({ title: "", url: doc, quote: "a" }), doc);
  assert.equal(readOn("https://entheocommunity.github.io/ask/"), null);
});

test("what the page's own copy holds is only ever the community's quoted words", () => {
  // Questions a newcomer asked on Dec 24, 2026 that the service did not answer in time.
  for (const [q, page] of [["What happens at a ceremony?", "ceremony"], ["Is there a gathering near Atlanta?", "event"], ["How much does membership cost?", "entheo.community/"], ["What do you believe about God?", "entheo.community/"]]) {
    const near = closest(q);
    assert.ok(near.length > 0 && near.length <= 3, q);
    assert.ok(near.some((s) => s.url.includes(page)), q);
    for (const s of near) assert.ok(s.quote && readOn(s.url), s.title);
  }
  assert.deepEqual(closest("best pizza in Atlanta"), []);
});

test("copied, an answer keeps its question, its sources and whose words they are not", () => {
  const k = kept.find((x) => x.id === "events")!;
  const text = asText(k.question, k.answer, k.sources, askText.signature);
  for (const part of [k.question, "[1] Upcoming Events", k.sources[0].url, "Read December", "(https://entheocommunity.github.io/calendar/)", "does not speak for the community"]) assert.ok(text.includes(part), part);
  assert.doesNotMatch(text, /\*\*/);
});
