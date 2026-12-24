/* Which words of an answer came from which source. */

/** One run of text: a sentence with the numbers that follow it, or anything else. */
export interface Run {
  text: string;
  from: number[];
}

/** Cut a line into sentences that carry sources and the text between them. No letter is lost. */
export function runs(text: string): Run[] {
  const out: Run[] = [];
  const re = /((?:\s*\[\d{1,2}\](?!\())+)([.,;:!?]*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const before = text.slice(last, m.index);
    // The sentence starts after the last full stop before the number. A cut inside bold words is no cut.
    let at = 0;
    for (const s of before.matchAll(/[.!?:]["”’)*]*\s+/g)) {
      const cut = s.index + s[0].length;
      if (cut < before.length && (before.slice(0, cut).match(/\*\*/g)?.length ?? 0) % 2 === 0) at = cut;
    }
    if (at) out.push({ text: before.slice(0, at), from: [] });
    out.push({ text: before.slice(at) + m[0], from: [...m[1].matchAll(/\d+/g)].map((d) => Number(d[0])) });
    last = re.lastIndex;
  }
  if (last < text.length) out.push({ text: text.slice(last), from: [] });
  return out;
}
