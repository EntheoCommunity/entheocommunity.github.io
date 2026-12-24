import { Fragment, type MouseEvent, type ReactNode } from "react";
import { runs } from "@/lib/runs";

/**
 * A small, safe Markdown renderer for the helper service's answers: paragraphs, "- " and "1. " lists, **bold**,
 * *emphasis*, `code`, and [links](https://…). Everything else is shown as plain text. It never writes raw HTML: every
 * piece of text becomes a React text node, so a tag in an answer is shown as written, not run. A link must be http(s)
 * or a path on this site. With `cite`, a source's number, [1], becomes a link to its card, and the sentence it stands
 * behind is wrapped, so that the page can show which words came from which source.
 */
export interface Cite {
  to: (n: number) => { href: string; label: string } | null;
  /** The source a visitor is pointing at. */
  lit: number | null;
  /** A visitor points at a source (or at none), or presses its number. */
  point: (n: number | null) => void;
  press: (n: number, e: MouseEvent<HTMLAnchorElement>) => void;
}

function inline(text: string, key: string, cite?: Cite): ReactNode[] {
  if (!cite) return pieces(text, key);
  return runs(text).map((r, i) => {
    const k = `${key}.${i}`;
    const inside = pieces(r.text, k, cite);
    const from = r.from.filter((n) => cite.to(n));
    return from.length ? (
      <span key={k} className="claim" data-lit={(cite.lit !== null && from.includes(cite.lit)) || undefined}>
        {inside}
      </span>
    ) : (
      <Fragment key={k}>{inside}</Fragment>
    );
  });
}

function pieces(text: string, key: string, cite?: Cite): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)|\[(\d{1,2})\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${i++}`;
    if (m[1] !== undefined) out.push(<strong key={k}>{m[1]}</strong>);
    else if (m[2] !== undefined) out.push(<em key={k}>{m[2]}</em>);
    else if (m[3] !== undefined) out.push(<code key={k}>{m[3]}</code>);
    else if (m[6] !== undefined) {
      const n = Number(m[6]);
      const to = cite?.to(n);
      out.push(
        to ? (
          <a
            key={k}
            href={to.href}
            aria-label={to.label}
            className="cite"
            onMouseEnter={() => cite?.point(n)}
            onMouseLeave={() => cite?.point(null)}
            onFocus={() => cite?.point(n)}
            onBlur={() => cite?.point(null)}
            onClick={(e) => cite?.press(n, e)}
          >
            {m[6]}
          </a>
        ) : (
          m[0]
        ),
      );
    } else {
      const href = m[5];
      const safe = /^https?:\/\//.test(href) || (href.startsWith("/") && !href.startsWith("//"));
      out.push(
        safe ? (
          <a key={k} href={href} rel="noopener noreferrer" className="text-link">
            {m[4]}
          </a>
        ) : (
          m[4]
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function renderMarkdown(md: string, cite?: Cite): ReactNode[] {
  // A source's number never starts a line: it is tied to the word before it.
  // A list right under a line of text is a list all the same.
  const listed = md.replace(/\r\n/g, "\n").replace(/^(?!\s*(?:[-*]|\d+[.)])\s)(.*\S.*)\n(?=\s*(?:[-*]|\d+[.)])\s)/gm, "$1\n\n");
  const blocks = listed.replace(/[ \t]+(?=\[\d{1,2}\](?!\())/g, "\u00a0").split(/\n{2,}/);
  return blocks.map((block, b) => {
    const lines = block.split("\n").filter((l) => l.trim() !== "");
    if (lines.length && lines.every((l) => /^\s*[-*]\s+/.test(l)))
      return (
        <ul key={b} className="md-list">
          {lines.map((l, i) => (
            <li key={i}>{inline(l.replace(/^\s*[-*]\s+/, ""), `${b}-${i}`, cite)}</li>
          ))}
        </ul>
      );
    if (lines.length && lines.every((l) => /^\s*\d+[.)]\s+/.test(l)))
      return (
        <ol key={b} className="md-list">
          {lines.map((l, i) => (
            <li key={i}>{inline(l.replace(/^\s*\d+[.)]\s+/, ""), `${b}-${i}`, cite)}</li>
          ))}
        </ol>
      );
    const text = lines.join(" ").replace(/^#{1,6}\s+/, "");
    return <p key={b}>{inline(text, `${b}`, cite)}</p>;
  });
}
