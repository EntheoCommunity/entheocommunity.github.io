/*
 * Ask: one question in, one reply out, in this order.
 *
 *   1. The guard (guard.ts): a crisis, a dose, sourcing, a medical matter or the law gets the standing answer, here,
 *      with no request.
 *   2. A question whose answer is kept on this site (src/data/kept.ts) gets it, here, with no request.
 *   3. The helper service, when NEXT_PUBLIC_ASK_ENDPOINT was set for the build (an https address). It is sent
 *      { tenant, question, history }: the question, and the visitor's own last questions in this tab (three at most).
 *      It answers { answer, sources, refused, reason }.
 *   4. When the service cannot answer (its limit, a time-out, no connection, switched off), the reply says why, and the
 *      page shows the closest words it holds itself (closest.ts). Search never depends on the service.
 */
import { kept, type Kept } from "../data/kept.ts";
import { READ } from "../data/read.ts";
import { guard, isAbout, plain, type StandingReason } from "./guard.ts";
import { day } from "./records.ts";

export const ENDPOINT: string = (() => {
  const v = process.env.NEXT_PUBLIC_ASK_ENDPOINT ?? "";
  return /^https:\/\//.test(v) ? v : "";
})();
export const TENANT = "entheo";
/** The longest question, in characters (the helper service takes no more). */
export const MAX_QUESTION = 1000;
/** The service uses the visitor's last three questions as context, so no more are sent. */
export const MAX_EARLIER = 3;
/** The service itself stops at 60 seconds. */
export const PATIENCE_MS = 62_000;

export interface Source {
  title: string;
  url: string;
  quote?: string;
}

/** Why the helper could not answer. */
export type Why = "limit" | "off" | "slow" | "down";

export type Reply =
  | { kind: "standing"; reason: StandingReason }
  /** `kept`: the answer is one of this site's own (src/data/kept.ts), and no model wrote it. */
  | { kind: "answer"; answer: string; sources: Source[]; kept?: true }
  /** The service looked, and the community's words hold no answer. */
  | { kind: "nothing"; answer: string; sources: Source[] }
  /** The service's own fixed reply: a question it leaves to people or to the community's pages. */
  | { kind: "fixed"; answer: string }
  /** `near`: the pages the service found before it ran out of time. */
  | { kind: "cannot"; why: Why; near?: Source[] }
  /** No service is set for this build: the search results are the reply. */
  | { kind: "search" };

/** "[2] Weekly Assembly" is how the service numbers its sources. The page shows the number itself. */
const unnumbered = (title: string) => title.replace(/^\[\d+\]\s*/, "");

/** Read the service's reply. Anything that is not one is "down". */
export function readReply(status: number, data: unknown): Reply {
  if (status < 200 || status > 299 || !data || typeof data !== "object") return { kind: "cannot", why: "down" };
  const d = data as Record<string, unknown>;
  if (typeof d.answer !== "string" || !d.answer.trim()) return { kind: "cannot", why: "down" };
  if (d.refused === true && d.reason === "limit") return { kind: "cannot", why: "limit" };
  if (d.refused === true && d.reason === "off") return { kind: "cannot", why: "off" };
  const sources: Source[] = (Array.isArray(d.sources) ? d.sources : [])
    .filter((s): s is Record<string, unknown> => !!s && typeof s === "object")
    .map((s) => ({ title: unnumbered(String(s.title ?? "")), url: String(s.url ?? ""), quote: s.quote ? String(s.quote) : undefined }))
    .filter((s) => /^https:\/\//.test(s.url));
  if (d.refused !== true) return { kind: "answer", answer: d.answer, sources };
  if (d.reason === "unavailable") {
    // Its own page says nothing about the community, so it is never a page to read instead.
    const near = sources.filter((s) => !s.url.startsWith(OWN_PAGE));
    return near.length ? { kind: "cannot", why: "slow", near } : { kind: "cannot", why: "slow" };
  }
  return d.reason === "no-source" ? { kind: "nothing", answer: d.answer, sources } : { kind: "fixed", answer: d.answer };
}

const OWN_PAGE = "https://entheocommunity.github.io/ask";

/** A question with its case, marks and greeting taken off, so that two ways of typing one question are the same. */
const bare = (q: string) =>
  plain(q)
    .toLowerCase()
    .replace(/[^a-z0-9' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(hi|hello|hey|so|please) /, "");

let byWords: Map<string, Kept> | null = null;

/** The answer kept on this site for this very question, if there is one. */
export function keptFor(question: string): Kept | undefined {
  if (isAbout(question)) return kept.find((k) => k.id === "about");
  byWords ??= new Map(kept.flatMap((k) => [k.question, ...k.asks].map((q) => [bare(q), k] as const)));
  return byWords.get(bare(question));
}

/** The next questions to offer: not asked yet, and starting from the one just answered. */
export function nextQuestions(asked: string[], most = 3): string[] {
  const done = new Set(asked.map((q) => keptFor(q)?.id));
  const at = kept.findIndex((k) => k.id === keptFor(asked[asked.length - 1] ?? "")?.id);
  return [...kept.slice(at + 1), ...kept.slice(0, at + 1)].filter((k) => !done.has(k.id)).slice(0, most).map((k) => k.question);
}

const THEIRS = /^https:\/\/((www\.)?entheo\.community|docs\.google\.com)(\/|$)/;

/** The day a source was read, for the community's own pages and its handbook. */
export const readOn = (url: string): string | null => (THEIRS.test(url) ? day(READ) : null);

/** The same page, opened at the quoted words where the browser can (a text fragment). Elsewhere it opens at the top. */
export function atWords({ url, quote }: Source): string {
  if (!quote || url.includes("#") || !/^https:\/\/(www\.)?entheo\.community\//.test(url)) return url;
  const words = quote.split("…").map((p) => p.trim().split(/\s+/)).sort((a, b) => b.length - a.length)[0];
  const part = (w: string[]) => encodeURIComponent(w.join(" ")).replace(/-/g, "%2D");
  return `${url}#:~:text=${words.length > 12 ? `${part(words.slice(0, 5))},${part(words.slice(-4))}` : part(words)}`;
}

/** A question, its answer and its sources as plain text, to copy or to share. */
export function asText(question: string, answer: string, sources: Source[], signature: string): string {
  const words = answer.replace(/\*\*?([^*]+)\*\*?/g, "$1").replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, "$1 ($2)");
  const from = sources.map((s, i) => {
    const read = readOn(s.url);
    return [`[${i + 1}] ${s.title}`, s.quote ? `    “${s.quote}”` : "", `    ${s.url}`, read ? `    Read ${read}` : ""].filter(Boolean).join("\n");
  });
  return [question, words, ...from, signature].join("\n\n");
}

/** A reply the page can give by itself, at once. */
export function atOnce(question: string): Reply | null {
  const reason = guard(question);
  if (reason) return { kind: "standing", reason };
  const own = keptFor(question);
  if (own) return { kind: "answer", answer: own.answer, sources: own.sources, kept: true };
  return ENDPOINT ? null : { kind: "search" };
}

/** Ask the service. `stop` is the visitor's own Stop: it gives null, and nothing is shown. */
export async function askService(question: string, earlier: string[], stop: AbortSignal, endpoint = ENDPOINT, patience = PATIENCE_MS): Promise<Reply | null> {
  const tooLong = AbortSignal.timeout(patience);
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tenant: TENANT, question: question.slice(0, MAX_QUESTION), history: earlier.slice(-MAX_EARLIER).map((text) => ({ role: "user", text })) }),
      signal: AbortSignal.any([stop, tooLong]),
    });
    const data: unknown = await res.json().catch(() => null);
    // 503 is the service saying that no model answered in time. It still names the pages it found.
    if (res.status === 503) return readReply(200, { answer: "-", ...(data as object), refused: true, reason: "unavailable" });
    return readReply(res.status, data);
  } catch {
    if (stop.aborted) return null;
    return { kind: "cannot", why: tooLong.aborted ? "slow" : "down" };
  }
}
