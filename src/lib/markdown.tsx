import type { ReactNode } from "react";

/**
 * A small, safe Markdown renderer for the helper service's answers: paragraphs, "- " and "1. " lists, **bold**,
 * *emphasis*, `code`, and [links](https://…). Everything else is shown as plain text. It never writes raw HTML: every
 * piece of text becomes a React text node, so a tag in an answer is shown as written, not run. A link must be http(s)
 * or a path on this site. With `cite`, a source's number, [1], becomes a link to its card.
 */
type Cite = (n: number) => { href: string; label: string } | null;

function inline(text: string, key: string, cite?: Cite): ReactNode[] {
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
      const to = cite?.(Number(m[6]));
      out.push(
        to ? (
          <a key={k} href={to.href} aria-label={to.label} className="cite">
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
  const blocks = md.replace(/\r\n/g, "\n").replace(/[ \t]+(?=\[\d{1,2}\](?!\())/g, "\u00a0").split(/\n{2,}/);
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
