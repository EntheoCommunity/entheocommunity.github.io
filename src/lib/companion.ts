/*
 * What the companion decides, kept apart from how it looks so it can be tested: what the device remembers, how the
 * companion comes back on the next page, and what it shows while it is small.
 */

/** The one thing this site keeps on a device: whether L.E.X.I. was left open. A visitor who asks the site not to remember
    (the cookie at the foot of every page) has it cleared, and then only that answer is kept. */
export const KEY = "lexi";
export const ANSWER = "lexi-remember";
export type Kept = "open" | "closed";

type Shelf = Pick<Storage, "getItem" | "setItem">;

/** Where it is kept. Nowhere when the browser sends the Global Privacy Control signal: this home's calendar and record say
    they keep nothing then, and L.E.X.I. rests in their corners too. Nowhere, either, once the visitor has asked. */
export function shelfIn(w: { localStorage: Shelf; navigator: object }): Shelf {
  if ((w.navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl === true) throw new Error("asked to keep nothing");
  if (w.localStorage.getItem(ANSWER) === "no") throw new Error("asked to keep nothing");
  return w.localStorage;
}

/** Reads it. A device that keeps nothing (a private window, storage switched off) simply starts closed. */
export function recall(shelf: () => Shelf): Kept {
  try {
    return shelf().getItem(KEY) === "open" ? "open" : "closed";
  } catch {
    return "closed";
  }
}

export function keep(shelf: () => Shelf, kept: Kept): void {
  try {
    shelf().setItem(KEY, kept);
  } catch {
    // Nothing to do: the companion works the same, and starts closed next time.
  }
}

/** On a phone the drawer covers most of the page, so a new page always starts with the page itself. */
export const opensByItself = (kept: Kept, narrow: boolean) => kept === "open" && !narrow;

/** What the box tells the companion about: the question it holds, and whether an answer is still on its way. */
export interface News {
  question: string;
  busy: boolean;
}

/** Small, the companion either rests (nothing asked) or holds a question for the visitor. */
export const smallAs = (news: News | null): "resting" | "holding" => (news ? "holding" : "resting");

/** On its own page L.E.X.I. is already there in full, so the companion steps aside. */
export const stepsAside = (pathname: string) => /^\/ask(\/|$)/.test(pathname);
