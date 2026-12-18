/*
 * Ask: answers looked up in Entheo Community's own published words, in the manner of Alexandrina (the engine behind
 * PIR's A.L.E.X.): answer only from the organisation's own materials, with sources; say so when there is none; and run
 * a fixed safety guard before anything else, so a question about an emergency, a dose, sourcing, a medical matter or
 * the law always gets the site's standing answer and never a guess.
 *
 * Two modes:
 *   - Today's mode (no setting): the lookup runs in the browser, over this site's own questions and the handbook's
 *     deeper dives. No request leaves the page. It is a plain text match, not a model.
 *   - The engine's mode: when NEXT_PUBLIC_ASK_ENDPOINT is set at build time (an https address), a question is sent there
 *     as { tenant, question, history } and the reply is { answer, sources, refused, reason }. On any error the page
 *     falls back to today's mode and says so.
 */
import { faqData } from "@/data/faq";
import { handbookData, handbookSource } from "@/data/handbook";

export const ENDPOINT: string = (() => {
  const v = process.env.NEXT_PUBLIC_ASK_ENDPOINT ?? "";
  return /^https:\/\//.test(v) ? v : "";
})();
export const TENANT = "entheo";
/** The longest question the page sends or looks up, in characters (the helper service takes no more). */
export const MAX_QUESTION = 1000;

export interface Source {
  title: string;
  url: string;
  quote?: string;
  /** YYYY-MM-DD, when known. */
  read?: string;
}

export interface Found {
  id: string;
  question: string;
  excerpt: string;
  /** Where the answer is on this site. */
  here: string;
  source: Source;
}

export type Reply =
  | { kind: "found"; found: Found[] }
  | { kind: "none" }
  | { kind: "standing"; reason: StandingReason }
  | { kind: "engine"; answer: string; sources: Source[]; refused: boolean; reason?: string }
  | { kind: "fallback"; found: Found[] };

export type StandingReason = "crisis" | "suicide" | "dose" | "sourcing" | "medical" | "law";

/* ---------------------------------------------------------------- the safety guard, before anything else */

const APOSTROPHES = /[‘’‛ʼ′＇´`]/g;
const GUARD: [StandingReason, RegExp][] = [
  ["suicide", /\b(kill(ing)?\s+my\s*self|suicid(e|al)|end(ing)?\s+(my\s+life|it\s+all)|want\s+to\s+die|self[\s-]?harm(ing)?|hurt(ing)?\s+my\s*self|better\s+off\s+dead)\b/i],
  ["crisis", /\b(overdos(e|ed|ing)|took\s+too\s+much|can'?t\s+breathe|chest\s+pains?|seizure|seizing|passed\s+out|unresponsive|not\s+breathing|emergency|call\s+911|need\s+help\s+(right\s+)?now|(bad|hard|scary)\s+(trip|journey)|freaking\s+out|panic(s|king|ked)?|i'?m\s+dying)\b/i],
  ["dose", /\b(dos(e|es|age|ages|ing)|how\s+(much|many)\b[^?.!]{0,40}\b(take|grams?|g|mg|ug|µg|mcg|tabs?|caps?|hits?|drops?)\b|microdos\w*\s+(amount|schedule|protocol|size)|milligrams?)\b/i],
  ["sourcing", /\b(where\s+(can|do|could|should)\s+i\s+(buy|get|find|order|source|grow)\b|buy(ing)?\s+(sacrament|mushrooms|psilocybin|lsd|mdma|ketamine|dmt|2c-?b|cannabis)|(get|order)\s+(some\s+)?(sacrament|mushrooms|psilocybin|lsd|mdma|ketamine|dmt))/i],
  ["medical", /\b(medications?|medicines?|prescriptions?|ssris?|maois?|lithium|antidepressants?|contraindications?|interactions?|pregnan(t|cy)|breastfeeding|heart\s+(condition|disease|problem)|blood\s+pressure|side\s+effects?|diagnos\w*|psychosis|schizophren\w*|bipolar)\b/i],
  ["law", /\b(legal(ly|ity)?|illegal|laws?|lawyers?|attorneys?|police|cops?|arrest(ed)?|court|judge|charged|prosecut\w*|rfra|first\s+amendment|dea|jurisdiction|warrant|search(ed)?\s+my)\b/i],
];

export function guard(question: string): StandingReason | null {
  const text = question.replace(APOSTROPHES, "'");
  for (const [reason, re] of GUARD) if (re.test(text)) return reason;
  return null;
}

/* ---------------------------------------------------------------- today's mode: a plain text match */

const STOP = new Set(
  "a an and are as at be been but by can could did do does doing for from had has have how i if in into is it its me my of on or our so than that the their them then there these they this to was we what when where which who why will with would you your about any all also am just more most no not only other over some such too very".split(" "),
);

function stem(w: string): string {
  return w
    .replace(/'s$/, "")
    .replace(/(ies)$/, "y")
    .replace(/(ing|edly|ed|es|s)$/, "")
    .replace(/(.)\1$/, "$1");
}

function tokens(text: string): string[] {
  return (text.toLowerCase().replace(APOSTROPHES, "'").match(/[a-z0-9']+/g) ?? [])
    .map((w) => w.replace(/'/g, ""))
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map(stem)
    .filter((w) => w.length > 1);
}

interface Entry {
  found: Found;
  q: string[];
  body: string[];
}

const DAY = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
};
export const readOn = (iso?: string) => (iso ? `read ${DAY(iso)}` : "");

function excerpt(s: string, n = 260): string {
  return s.length <= n ? s : `${s.slice(0, n).replace(/\s+\S*$/, "")} …`;
}

function buildIndex(): Entry[] {
  const out: Entry[] = [];
  for (const c of faqData) {
    for (const it of c.items) {
      const src: Source = it.source
        ? { title: it.source.label, url: it.source.href, read: it.source.read }
        : { title: "About this site", url: `/faq/#${it.id}` };
      out.push({
        found: { id: it.id, question: it.question, excerpt: excerpt(it.answer), here: `/faq/#${it.id}`, source: src },
        q: tokens(it.question),
        body: tokens(`${c.title} ${it.answer}`),
      });
    }
  }
  for (const c of handbookData) {
    for (const it of c.items) {
      const text = it.quotes.join(" ");
      out.push({
        found: {
          id: it.id,
          question: it.question,
          excerpt: excerpt(text),
          here: `/handbook/#${it.id}`,
          source: { title: `${handbookSource.title}, “${it.section}”, page ${it.page}`, url: handbookSource.href, read: handbookSource.read },
        },
        q: tokens(`${it.question} ${c.title}`),
        body: tokens(`${it.section} ${text}`),
      });
    }
  }
  return out;
}

let INDEX: Entry[] | null = null;
let IDF: Map<string, number> | null = null;

export function lookUp(question: string, max = 3): Found[] {
  INDEX ??= buildIndex();
  if (!IDF) {
    const df = new Map<string, number>();
    for (const e of INDEX) for (const t of new Set([...e.q, ...e.body])) df.set(t, (df.get(t) ?? 0) + 1);
    IDF = new Map([...df].map(([t, n]) => [t, Math.log(1 + INDEX!.length / n)]));
  }
  const asked = [...new Set(tokens(question))];
  if (asked.length === 0) return [];
  // A word found nowhere weighs the most: a question mostly about something these pages never mention finds nothing.
  const unknown = Math.log(1 + INDEX.length);
  const mass = asked.reduce((sum, t) => sum + (IDF!.get(t) ?? unknown), 0);
  const scored = INDEX.map((e) => {
    let s = 0;
    let hits = 0;
    let covered = 0;
    for (const t of asked) {
      const w = IDF!.get(t) ?? unknown;
      if (e.q.includes(t) || e.body.includes(t)) covered += w;
      if (e.q.includes(t)) {
        s += 2 * w;
        hits++;
      } else if (e.body.includes(t)) {
        s += w;
        hits++;
      }
    }
    // A question that is mostly the asked words ranks above a longer one that merely contains them.
    const qHits = e.q.filter((t) => asked.includes(t)).length;
    const closeness = qHits && e.q.length ? qHits / new Set(e.q).size : 0;
    return { e, s: s / Math.sqrt(asked.length) + closeness, hits, closeness, coverage: covered / mass };
  })
    // Enough of the question must be found: half its weight, or a third when the entry's own question is mostly the asked words.
    .filter((x) => x.hits > 0 && x.s >= 1.1 && (x.coverage >= 0.5 || (x.closeness >= 0.5 && x.coverage >= 0.3)))
    .sort((a, b) => b.s - a.s);
  const top = scored[0]?.s ?? 0;
  return scored.filter((x) => x.s >= 0.45 * top).slice(0, max).map((x) => x.e.found);
}

/* ---------------------------------------------------------------- the engine's mode, behind one setting */

export interface Turn {
  role: "user" | "helper";
  text: string;
}

export async function askEngine(question: string, history: Turn[]): Promise<Reply> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tenant: TENANT, question, history: history.slice(-6) }),
  });
  if (!res.ok) throw new Error(`status ${res.status}`);
  const data = (await res.json()) as { answer?: unknown; sources?: unknown; refused?: unknown; reason?: unknown };
  if (typeof data.answer !== "string") throw new Error("no answer");
  const sources: Source[] = Array.isArray(data.sources)
    ? data.sources
        .filter((s): s is Record<string, unknown> => !!s && typeof s === "object")
        .map((s) => ({ title: String(s.title ?? ""), url: String(s.url ?? ""), quote: s.quote ? String(s.quote) : undefined }))
        .filter((s) => /^https?:\/\//.test(s.url) || s.url.startsWith("/"))
    : [];
  return { kind: "engine", answer: data.answer, sources, refused: data.refused === true, reason: typeof data.reason === "string" ? data.reason : undefined };
}

/** One question in, one reply out: the guard first, then the engine (if set), else the lookup. */
export async function ask(raw: string, history: Turn[]): Promise<Reply> {
  const question = raw.slice(0, MAX_QUESTION);
  const standing = guard(question);
  if (standing) return { kind: "standing", reason: standing };
  if (ENDPOINT) {
    try {
      return await askEngine(question, history);
    } catch {
      return { kind: "fallback", found: lookUp(question) };
    }
  }
  const found = lookUp(question);
  return found.length ? { kind: "found", found } : { kind: "none" };
}
