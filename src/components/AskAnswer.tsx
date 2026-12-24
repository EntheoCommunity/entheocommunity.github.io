"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import AskWait from "@/components/AskWait";
import RetiredLine from "@/components/RetiredLine";
import SourceLeaf from "@/components/SourceLeaf";
import { askText, standing } from "@/data/ask";
import type { Reply, Source } from "@/lib/ask";
import type { StandingReason } from "@/lib/guard";
import { renderMarkdown } from "@/lib/markdown";

const Out = ({ to }: { to: { label: string; href: string } }) => (
  <a href={to.href} rel="noopener noreferrer" className="text-link">
    {to.label}
  </a>
);

/** Where to ask instead: the community's own FAQs and its contact page. */
const Onward = () => (
  <p className="ask-links">
    <Out to={askText.theirFaqs} />
    <Out to={askText.theirContact} />
  </p>
);

/** A reply that is always the same: calm, in one place, and plainly not an error. */
export function Standing({ reason }: { reason: StandingReason }) {
  const s = standing[reason];
  return (
    <div className="ask-standing" data-urgent={s.calls ? true : undefined}>
      <h3>{s.title}</h3>
      {s.calls ? (
        <p className="ask-calls">
          {s.calls.map((c) => (
            <a key={c.href} href={c.href}>
              {c.label}
            </a>
          ))}
        </p>
      ) : null}
      {s.lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
      <p className="ask-links">
        {s.links.map((k) => (
          <Out key={k.href} to={k} />
        ))}
      </p>
      {s.calls ? null : <p className="ask-small">{askText.fixed}</p>}
    </div>
  );
}

/** Pages to read that no sentence cites: the closest words this page holds, or the pages the service had found. */
function Leaves({ title, sources }: { title: string; sources: Source[] }) {
  return sources.length ? (
    <section className="ask-sources" aria-label={title}>
      <h3>{title}</h3>
      <ul>
        {sources.map((s) => (
          <SourceLeaf key={s.url + s.title} source={s} />
        ))}
      </ul>
    </section>
  ) : null;
}

/** The words on one side and their pages on the other (under them on a narrow screen). */
const Spread = ({ words, pages }: { words: ReactNode; pages?: ReactNode }) => (
  <div className="ask-answer" data-alone={pages ? undefined : true}>
    <div className="ask-words">{words}</div>
    {pages}
  </div>
);

/** While L.E.X.I. reads, the closest words this page holds are already there to read. */
export function Waiting({ near }: { near: Source[] }) {
  return <Spread words={<AskWait />} pages={near.length ? <Leaves title={askText.closest} sources={near} /> : undefined} />;
}

/** An answer. Pointing at a number lights its page, and pointing at a page lights the sentences that came from it. */
function Answered({ id, answer, sources, kept }: { id: string; answer: string; sources: Source[]; kept?: boolean }) {
  const [lit, setLit] = useState<number | null>(null);
  const cite = {
    lit,
    point: setLit,
    to: (n: number) => (sources[n - 1] ? { href: `#${id}-${n}`, label: `Source ${n}: ${sources[n - 1].title}` } : null),
    press(n: number, e: MouseEvent<HTMLAnchorElement>) {
      const leaf = document.getElementById(`${id}-${n}`);
      if (!leaf || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      leaf.scrollIntoView({ block: "nearest" });
      leaf.querySelector("a")?.focus({ preventScroll: true });
      setLit(n);
    },
  };
  return (
    <Spread
      words={
        <>
          <div className="ask-md">{renderMarkdown(answer, cite)}</div>
          <p className="ask-small">{kept ? askText.byKept : askText.by}</p>
        </>
      }
      pages={
        sources.length ? (
          <section className="ask-sources" aria-label={askText.sources}>
            <h3>{askText.sources}</h3>
            <ol>
              {sources.map((s, i) => (
                <SourceLeaf
                  key={s.url + s.title}
                  id={`${id}-${i + 1}`}
                  source={s}
                  number={i + 1}
                  lit={lit === i + 1}
                  onPoint={(on) => setLit(on ? i + 1 : null)}
                  onBack={() => document.querySelector<HTMLElement>(`a.cite[href="#${id}-${i + 1}"]`)?.focus()}
                />
              ))}
            </ol>
          </section>
        ) : undefined
      }
    />
  );
}

/** What came back for one question. `near` is what this page's own search holds on it. */
export default function AskAnswer({ id, reply, near }: { id: string; reply: Reply; near: Source[] }) {
  switch (reply.kind) {
    case "standing":
      return <Standing reason={reply.reason} />;
    case "answer":
      return <Answered id={id} answer={reply.answer} sources={reply.sources} kept={reply.kept} />;
    case "fixed":
      return (
        <div className="ask-standing">
          <div className="ask-md">{renderMarkdown(reply.answer)}</div>
          <p className="ask-small">{askText.fixed}</p>
        </div>
      );
    case "nothing":
      return (
        <Spread
          words={
            <>
              <h3 className="ask-plain-title">{askText.nothingTitle}</h3>
              <p>{askText.nothingLine}</p>
              <Onward />
            </>
          }
          pages={near.length ? <Leaves title={askText.held} sources={near} /> : undefined}
        />
      );
    case "search":
    case "cannot": {
      const also = reply.kind === "cannot" ? (reply.near ?? []).filter((s) => !near.some((n) => n.url === s.url)) : [];
      const missed = reply.kind === "cannot" && (reply.why === "slow" || reply.why === "down");
      return (
        <Spread
          words={
            <>
              {reply.kind === "cannot" ? <h3 className="ask-plain-title">{askText.cannot[reply.why]}</h3> : null}
              <p>{near.length ? (reply.kind === "search" ? askText.searched : askText.instead) : askText.insteadNone}</p>
              {also.length ? (
                <>
                  <p>{askText.near}:</p>
                  <ul className="md-list">
                    {also.map((s) => (
                      <li key={s.url}>
                        <Out to={{ label: s.title, href: s.url }} />
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
              <Onward />
              {missed ? <RetiredLine /> : null}
            </>
          }
          pages={near.length ? <Leaves title={askText.held} sources={near} /> : undefined}
        />
      );
    }
  }
}
