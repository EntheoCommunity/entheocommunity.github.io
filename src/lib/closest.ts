/*
 * The closest words this page holds, for a whole question, at once and with no request. The search as you type
 * (search.ts) wants to be sure before it shows a result. This one is for a person who has asked and is waiting, or whose
 * question got no answer: it offers the nearest quotations it has, says that is what they are, and offers nothing when
 * no word of weight is shared.
 */
import { kept } from "../data/kept.ts";
import { passages } from "../data/passages.ts";
import type { Source } from "./ask.ts";
import { records } from "./records.ts";
import { excerpt, tokens } from "./search.ts";

interface Held {
  source: Source;
  words: Set<string>;
}

/** Words that are in most of the community's sentences, and so tell none of them apart. */
const EVERYWHERE = new Set(tokens("entheo community people someone like person want know need thing"));

let held: Held[] | null = null;
let weight = new Map<string, number>();

function hold(): Held[] {
  if (held) return held;
  const all: { source: Source; finds: string }[] = [
    ...passages.map(({ finds, ...source }) => ({ source, finds: `${finds} ${source.title}` })),
    ...kept.flatMap((k) => k.sources.map((source) => ({ source, finds: `${k.question} ${k.asks.join(" ")} ${source.title}` }))),
    ...records().flatMap((r) => (r.quoted && r.source ? [{ source: { ...r.source, quote: r.text }, finds: `${r.title} ${r.also}` }] : [])),
  ];
  const seen = new Set<string>();
  held = all
    .filter(({ source }) => !seen.has(source.quote ?? "") && seen.add(source.quote ?? ""))
    .map(({ source, finds }) => ({ source, words: new Set(tokens(`${finds} ${source.quote}`)) }));
  const count = new Map<string, number>();
  for (const h of held) for (const w of h.words) count.set(w, (count.get(w) ?? 0) + 1);
  weight = new Map([...count].map(([w, n]) => [w, Math.log(1 + held!.length / n)]));
  return held;
}

export function closest(question: string, most = 3): Source[] {
  const list = hold();
  const asked = [...new Set(tokens(question))].filter((w) => !EVERYWHERE.has(w));
  const scored = list
    .map((h) => ({ h, s: asked.reduce((sum, w) => sum + (h.words.has(w) ? (weight.get(w) ?? 0) : 0), 0) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
  const out: Source[] = [];
  for (const { h, s } of scored) {
    if (out.length === most || s < 0.55 * scored[0].s) break;
    // Two quotations from one page are one place to read.
    if (!out.some((o) => o.title === h.source.title)) out.push({ ...h.source, quote: excerpt(h.source.quote ?? "", question) });
  }
  return out;
}
