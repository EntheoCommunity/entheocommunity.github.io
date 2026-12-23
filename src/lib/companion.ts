/*
 * What the companion decides, kept apart from how it looks so it can be tested: what the device remembers, how the
 * companion comes back on the next page, and what it shows while it is small.
 */

/** The one thing this site keeps on a device: whether L.E.X.I. was left open. */
export const KEY = "lexi";
export type Kept = "open" | "closed";

type Shelf = Pick<Storage, "getItem" | "setItem">;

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
