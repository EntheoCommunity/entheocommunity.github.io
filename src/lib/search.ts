/*
 * Search, all of it in the visitor's browser.
 *
 * Two finders work together, and their two rankings are joined (reciprocal rank, as the Alexandrina engine joins its
 * own):
 *   - Pagefind, from the index the build writes to /pagefind/. It is good while a word is half typed, and with word
 *     forms and small slips. It wants every word to be on the page, so a whole question can find nothing.
 *   - The page's own lookup over the same records. It weighs each word by how rare it is and lets common ones go, so
 *     it is good at whole questions.
 * If Pagefind's files do not load (a development server has none), the lookup carries on alone.
 */
import { plain } from "./guard.ts";
import { records, type SearchRecord } from "./records.ts";

/* ---------------------------------------------------------------- words */

const STOP = new Set(
  "a an and are as at be been but by can could did do does doing for from had has have how i if in into is it its me my of on or our so than that the their them then there these they this to was we what when where which who why will with would you your about any all also am just more most no not only other over some such too very tell please say says".split(" "),
);

export function stem(w: string): string {
  return w
    .replace(/(ies)$/, "y")
    .replace(/(ing|edly|ed|es|s)$/, "")
    .replace(/(.)\1$/, "$1");
}

const lower = (text: string) => plain(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const split = (text: string) => (lower(text).match(/[a-z0-9']+/g) ?? []).map((w) => w.replace(/'s$/, "").replace(/'/g, ""));

/** The words of a text that carry meaning, cut to their stems. */
export const tokens = (text: string): string[] =>
  split(text)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map(stem)
    .filter((w) => w.length > 1);

/* ---------------------------------------------------------------- the page's own lookup */

interface Entry {
  r: SearchRecord;
  title: string[];
  body: string[];
}
let entries: Entry[] | null = null;
let idf = new Map<string, number>();

function index(): Entry[] {
  if (entries) return entries;
  entries = records().map((r) => ({ r, title: tokens(r.title), body: tokens(`${r.also} ${r.text}`) }));
  const df = new Map<string, number>();
  for (const e of entries) for (const t of new Set([...e.title, ...e.body])) df.set(t, (df.get(t) ?? 0) + 1);
  idf = new Map([...df].map(([t, n]) => [t, Math.log(1 + entries!.length / n)]));
  return entries;
}

export function lookUp(query: string): SearchRecord[] {
  const list = index();
  const asked = [...new Set(tokens(query))];
  if (!asked.length) return [];
  // The last word may be half typed: it also matches the words it begins. Not once a space or a mark follows it.
  const open = /[\p{L}\p{N}]$/u.test(query) ? asked[asked.length - 1] : "";
  const has = (words: string[], t: string) => words.includes(t) || (t === open && t.length > 1 && words.some((w) => w.startsWith(t)));
  // A word found nowhere weighs the most, so a question mostly about something else finds nothing.
  const unknown = Math.log(1 + list.length);
  const weight = (t: string) => {
    const known = idf.get(t);
    if (known !== undefined) return known;
    return t === open && [...idf.keys()].some((w) => w.startsWith(t)) ? 1 : unknown;
  };
  const mass = asked.reduce((sum, t) => sum + weight(t), 0);
  const scored = list
    .map((e) => {
      let s = 0;
      let covered = 0;
      for (const t of asked) {
        const inTitle = has(e.title, t);
        if (!inTitle && !has(e.body, t)) continue;
        s += (inTitle ? 2 : 1) * weight(t);
        covered += weight(t);
      }
      const near = e.title.filter((w) => asked.includes(w)).length;
      const closeness = near ? near / new Set(e.title).size : 0;
      return { e, s: s / Math.sqrt(asked.length) + closeness, closeness, coverage: covered / mass };
    })
    .filter((x) => x.s >= 1 && (x.coverage >= 0.5 || (x.closeness >= 0.5 && x.coverage >= 0.3)))
    .sort((a, b) => b.s - a.s);
  const top = scored[0]?.s ?? 0;
  return scored.filter((x) => x.s >= 0.35 * top).map((x) => x.e.r);
}

/* ---------------------------------------------------------------- Pagefind */

interface Pagefind {
  init(): Promise<void>;
  search(q: string): Promise<{ results: { data(): Promise<{ meta?: Record<string, string> }> }[] }>;
}
const WHERE = "/pagefind/pagefind.js";
const MOST = 12;
let loading: Promise<Pagefind | null> | null = null;

/** Fetch Pagefind once, when the visitor first reaches for the box. Never throws. */
export function warmUp(): Promise<Pagefind | null> {
  loading ??= import(/* webpackIgnore: true */ /* turbopackIgnore: true */ WHERE)
    .then(async (pf: Pagefind) => {
      await pf.init();
      return pf;
    })
    .catch(() => null);
  return loading;
}

async function pagefind(pf: Pagefind, query: string): Promise<SearchRecord[]> {
  const byId = new Map(records().map((r) => [r.id, r]));
  const run = async (q: string) => {
    const { results } = await pf.search(q);
    const data = await Promise.all(results.slice(0, MOST).map((r) => r.data()));
    return data.map((d) => byId.get(d.meta?.id ?? "")).filter((r): r is SearchRecord => !!r);
  };
  const whole = await run(query);
  if (whole.length) return whole;
  const words = split(query).filter((w) => w.length > 1 && !STOP.has(w)).join(" ");
  return words && words !== query.trim().toLowerCase() ? run(words) : [];
}

/** Join two rankings: a record high in both comes first. */
export function join(a: SearchRecord[], b: SearchRecord[]): SearchRecord[] {
  const score = new Map<SearchRecord, number>();
  for (const list of [a, b]) list.forEach((r, i) => score.set(r, (score.get(r) ?? 0) + 1 / (8 + i)));
  return [...score].sort((x, y) => y[1] - x[1]).map(([r]) => r);
}

export async function search(query: string): Promise<SearchRecord[]> {
  const own = lookUp(query);
  const q = query.trim();
  if (q.length < 2) return own;
  try {
    const pf = await warmUp();
    return pf ? join(own, await pagefind(pf, q)) : own;
  } catch {
    return own;
  }
}

/* ---------------------------------------------------------------- showing why it was found */

export interface Piece {
  text: string;
  hit: boolean;
}

/** The text in pieces, with the words the search asked for marked. */
export function mark(text: string, query: string): Piece[] {
  const asked = new Set(tokens(query));
  if (!asked.size) return [{ text, hit: false }];
  const hit = (word: string) => {
    const w = split(word)[0] ?? "";
    if (!w || STOP.has(w)) return false;
    return asked.has(stem(w)) || [...asked].some((t) => t.length > 2 && w.startsWith(t));
  };
  const out: Piece[] = [];
  for (const part of text.split(/([\p{L}\p{N}'’]+)/u)) {
    if (!part) continue;
    const h = hit(part);
    const last = out[out.length - 1];
    if (last && last.hit === h) last.text += part;
    else out.push({ text: part, hit: h });
  }
  return out;
}

/** The part of a text that says the most about the query, cut at whole sentences where it can be. */
export function excerpt(text: string, query: string, most = 220): string {
  if (text.length <= most) return text;
  const sentences = text.match(/[^.!?…]+[.!?…]*\s*/g) ?? [text];
  const hits = sentences.map((s) => mark(s, query).filter((p) => p.hit).length);
  const start = Math.max(0, hits.indexOf(Math.max(...hits)));
  let end = start;
  let got = sentences[start];
  while (end + 1 < sentences.length && (got + sentences[end + 1]).trim().length <= most) got += sentences[++end];
  got = got.trim();
  if (got.length > most) got = `${got.slice(0, most).replace(/\s+\S*$/, "")} …`;
  else if (end + 1 < sentences.length && !got.endsWith("…")) got = `${got} …`;
  return start > 0 && !got.startsWith("…") ? `… ${got}` : got;
}
