import AskEntry from "@/components/AskEntry";
import RetiredLine from "@/components/RetiredLine";
import { askText, standing } from "@/data/ask";
import type { Reply, Source } from "@/lib/ask";
import type { StandingReason } from "@/lib/guard";
import { renderMarkdown } from "@/lib/markdown";

const host = (url: string) => {
  const h = new URL(url).hostname.replace(/^www\./, "");
  return h === "docs.google.com" ? "The handbook, on Google Docs" : h;
};

export function Standing({ reason }: { reason: StandingReason }) {
  const s = standing[reason];
  return (
    <div className="ask-standing">
      <h2>{s.title}</h2>
      {s.lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
      <p className="ask-links">
        {s.links.map((k) => (
          <a key={k.href} href={k.href} rel="noopener noreferrer" className="text-link">
            {k.label}
          </a>
        ))}
      </p>
    </div>
  );
}

function Sources({ id, sources, numbered }: { id: string; sources: Source[]; numbered: boolean }) {
  return (
    <div className="ask-sources">
      <h3>{numbered ? askText.sources : askText.closest}</h3>
      <ol>
        {sources.map((s, i) => (
          <li key={s.url + s.title} id={`${id}-${i + 1}`}>
            <AskEntry href={s.url} title={s.title || s.url} words={s.quote ? <>&ldquo;{s.quote}&rdquo;</> : null} foot={host(s.url)} accent="wine" number={numbered ? i + 1 : undefined} />
          </li>
        ))}
      </ol>
    </div>
  );
}

/** What came back for one question. `id` keeps the sources of two answers on the page apart. */
export default function AskAnswer({ id, question, reply }: { id: string; question: string; reply: Reply }) {
  if (reply.kind === "standing") return <Standing reason={reply.reason} />;
  if (reply.kind === "cannot")
    return (
      <div className="ask-cannot" role="note">
        <p>{askText.cannot[reply.why]}</p>
        {reply.why === "slow" || reply.why === "down" ? <RetiredLine /> : null}
      </div>
    );
  if (reply.kind === "search") return null;
  const cited = reply.kind === "answer";
  const cite = (n: number) => (cited && reply.sources[n - 1] ? { href: `#${id}-${n}`, label: `Source ${n}: ${reply.sources[n - 1].title}` } : null);
  return (
    <article className="ask-answer" data-alone={reply.sources.length ? undefined : true}>
      <div className="ask-words">
        <h2>{question}</h2>
        <div className="ask-md">{renderMarkdown(reply.answer, cite)}</div>
        {cited ? <p className="ask-small">{askText.by}</p> : null}
      </div>
      {reply.sources.length ? <Sources id={id} sources={reply.sources} numbered={cited} /> : null}
    </article>
  );
}
