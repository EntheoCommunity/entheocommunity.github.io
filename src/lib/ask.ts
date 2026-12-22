/*
 * Ask: one question in, one reply out, in this order.
 *
 *   1. The guard (guard.ts): a crisis, a dose, sourcing, a medical matter or the law gets the standing answer, here,
 *      with no request.
 *   2. "What is Entheo Community?" gets its fixed answer, here, with no request.
 *   3. The helper service, when NEXT_PUBLIC_ASK_ENDPOINT was set for the build (an https address). It is sent
 *      { tenant, question, history }: the question, and the visitor's own last questions in this tab (three at most).
 *      It answers { answer, sources, refused, reason }.
 *   4. When the service cannot answer (its limit, a time-out, no connection, switched off), the reply says why, and the
 *      page keeps its search results. Search never depends on the service.
 */
import { about } from "../data/ask.ts";
import { guard, isAbout, type StandingReason } from "./guard.ts";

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
  | { kind: "answer"; answer: string; sources: Source[] }
  /** The service looked and has no answer to give (nothing in the sources, or a question it leaves to people). */
  | { kind: "declined"; answer: string; sources: Source[] }
  | { kind: "cannot"; why: Why }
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
  if (d.refused === true && d.reason === "unavailable") return { kind: "cannot", why: "slow" };
  const sources: Source[] = (Array.isArray(d.sources) ? d.sources : [])
    .filter((s): s is Record<string, unknown> => !!s && typeof s === "object")
    .map((s) => ({ title: unnumbered(String(s.title ?? "")), url: String(s.url ?? ""), quote: s.quote ? String(s.quote) : undefined }))
    .filter((s) => /^https:\/\//.test(s.url));
  return { kind: d.refused === true ? "declined" : "answer", answer: d.answer, sources };
}

/** A reply the page can give by itself, at once. */
export function atOnce(question: string): Reply | null {
  const reason = guard(question);
  if (reason) return { kind: "standing", reason };
  if (isAbout(question)) return { kind: "answer", answer: about.answer, sources: about.sources };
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
    // 503 is the service saying that no model answered in time.
    if (res.status === 503) return { kind: "cannot", why: "slow" };
    return readReply(res.status, await res.json().catch(() => null));
  } catch {
    if (stop.aborted) return null;
    return { kind: "cannot", why: tooLong.aborted ? "slow" : "down" };
  }
}
