"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import AskAnswer, { Standing, Waiting } from "@/components/AskAnswer";
import AskResults from "@/components/AskResults";
import { PAUSE_MS, useFinder } from "@/components/useFinder";
import { askText } from "@/data/ask";
import { keptGroups } from "@/data/kept";
import { askService, asText, atOnce, MAX_QUESTION, nextQuestions, type Reply, type Source } from "@/lib/ask";
import { closest } from "@/lib/closest";
import { guard, isCrisis } from "@/lib/guard";
import { warmUp } from "@/lib/search";

interface Turn {
  id: number;
  question: string;
  /** Null while L.E.X.I. is reading. */
  reply: Reply | null;
  near: Source[];
}

/** What a screen reader hears when a reply arrives: the words themselves, then how many sources stand beside them. */
function spoken(reply: Reply): string {
  if (reply.kind === "answer") return `${askText.said.ready} ${asText("", reply.answer, [], "").trim()} ${askText.said.from.replace("{n}", String(reply.sources.length))}`;
  if (reply.kind === "nothing") return `${askText.nothingTitle}. ${askText.nothingLine}`;
  if (reply.kind === "cannot") return askText.cannot[reply.why];
  if (reply.kind === "search") return askText.searched;
  return `${askText.said.ready} ${askText.fixed}`;
}

/** Copy the answer with its sources, share it, or copy a link that brings the question back. */
function Take({ question, reply, say }: { question: string; reply: Extract<Reply, { kind: "answer" }>; say: (words: string) => void }) {
  const [done, setDone] = useState<"answer" | "link" | null>(null);
  const text = () => asText(question, reply.answer, reply.sources, askText.signature);
  async function copy(what: "answer" | "link") {
    try {
      await navigator.clipboard.writeText(what === "answer" ? text() : `${window.location.origin}/ask/?q=${encodeURIComponent(question)}`);
      setDone(what);
      say(what === "answer" ? askText.copied : askText.linkCopied);
    } catch {
      setDone(null);
    }
  }
  return (
    <p className="ask-actions">
      <button type="button" onClick={() => void copy("answer")}>
        {done === "answer" ? askText.copied : askText.copy}
      </button>
      {"share" in navigator ? (
        <button type="button" onClick={() => void navigator.share({ title: question, text: text() }).catch(() => {})}>
          {askText.share}
        </button>
      ) : null}
      <button type="button" onClick={() => void copy("link")}>
        {done === "link" ? askText.linkCopied : askText.copyLink}
      </button>
    </p>
  );
}

/**
 * The Ask page's room. It opens with one box and the first questions. Once something is asked it is a conversation: each
 * question with its answer and its pages, and the box at its foot for the next one. `children` is the opening itself
 * (the title and the two lines), which stays above the conversation.
 *
 * Nothing is stored: the conversation lives in this tab's memory only. The service is asked only when a visitor asks.
 */
export default function AskRoom({ children }: { children: ReactNode }) {
  const [text, setText] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [said, setSaid] = useState("");
  const finder = useFinder(5, setSaid);
  const { query, shown, chosen } = finder;

  const box = useRef<HTMLInputElement>(null);
  const count = useRef(0);
  const stop = useRef<AbortController | null>(null);
  /** Counts up at "Start over", so an answer still on its way does not come back into an empty room. */
  const visit = useRef(0);

  const talking = turns.length > 0;
  const last = turns[turns.length - 1];
  const waiting = talking && last.reply === null;
  const typing = !talking && query !== "";
  const crisis = text ? guard(text) : null;

  function type(v: string) {
    finder.setChosen(-1); // at once: Enter right after a new letter must not open the choice made for the old words
    setText(v);
    if (!talking) finder.find(v, PAUSE_MS, true);
  }

  async function ask(raw: string, by: "box" | "press", from: Turn[] = turns) {
    const question = raw.trim().slice(0, MAX_QUESTION);
    if (!question || waiting) return;
    const before = from.filter((t) => t.reply?.kind === "answer" || t.reply?.kind === "nothing").map((t) => t.question);
    const id = ++count.current;
    const mine = visit.current;

    const own = atOnce(question);
    const alone = own && own.kind !== "search";
    setTurns([...from, { id, question, reply: alone ? own : null, near: alone ? [] : closest(question) }]);
    setText("");
    finder.find("", 0, false);
    // A pressed question's button is gone, and on a touch screen the keyboard would cover the answer: the question
    // itself takes the focus. Someone typing keeps the box.
    const move = by === "press" || window.matchMedia("(pointer: coarse)").matches;
    requestAnimationFrame(() => {
      const title = document.getElementById(`turn-${id}`);
      if (move) title?.focus({ preventScroll: true });
      title?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
    if (alone) return setSaid(spoken(own));

    setSaid(askText.reading);
    stop.current = new AbortController();
    const reply = own ?? (await askService(question, before, stop.current.signal));
    if (mine !== visit.current) return;
    if (!reply) {
      // Stopped: the question goes back into the box, ready to be changed.
      setTurns(from);
      setText(question);
      setSaid(askText.said.stopped);
      box.current?.focus();
      return;
    }
    setTurns((all) => all.map((t) => (t.id === id ? { ...t, reply } : t)));
    setSaid(spoken(reply));
  }

  function startOver() {
    visit.current++;
    stop.current?.abort();
    setTurns([]);
    type("");
    finder.find("", 0, false);
    setSaid(askText.said.cleared);
    window.scrollTo({ top: 0 });
    box.current?.focus({ preventScroll: true });
  }

  // A link can bring a question (/ask/?q=…). One this page answers by itself is answered at once. Any other is put in
  // the box and searched, and asked only when the visitor presses Ask: opening a link sends nothing to the service.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q")?.trim().slice(0, MAX_QUESTION);
    const t = setTimeout(() => {
      if (!q || box.current?.value) return;
      const own = atOnce(q);
      if (own && own.kind !== "search") return void ask(q, "press");
      setText(q);
      finder.find(q, 0, true);
      box.current?.focus({ preventScroll: true });
    }, 0);
    // "/" reaches for the box from anywhere on the page, as many sites with a search have it.
    const onKey = (e: globalThis.KeyboardEvent) => {
      const at = e.target as HTMLElement | null;
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || at?.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      box.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
    // Once, when the page opens: the link's question is read then and never again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && typing && shown.length) {
      e.preventDefault();
      finder.step(e.key === "ArrowDown");
    } else if (e.key === "Enter" && typing && chosen >= 0) {
      e.preventDefault();
      document.getElementById(`ask-option-${chosen}`)?.click();
    } else if (e.key === "Escape") {
      if (waiting) stop.current?.abort();
      else if (chosen >= 0) finder.setChosen(-1);
      else if (text) type("");
      else return;
      e.preventDefault();
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (waiting) stop.current?.abort();
    else void ask(text, "box");
  }

  const next = talking && !waiting && last.reply?.kind !== "standing" ? nextQuestions(turns.map((t) => t.question)) : [];

  return (
    <div className="ask room" data-talking={talking || undefined}>
      {children}

      <div className="room-thread">
        {turns.map((t) => (
          <article key={t.id} className="ask-turn" aria-labelledby={`turn-${t.id}`} aria-busy={t.reply === null}>
            <h2 id={`turn-${t.id}`} tabIndex={-1}>
              {t.question}
            </h2>
            {t.reply ? <AskAnswer id={`source-${t.id}`} reply={t.reply} near={t.near} /> : <Waiting near={t.near} />}
            {t.reply?.kind === "answer" ? <Take question={t.question} reply={t.reply} say={setSaid} /> : null}
            {t === last && t.reply?.kind === "cannot" && t.reply.why !== "off" ? (
              <p className="ask-actions">
                <button type="button" onClick={() => void ask(t.question, "press", turns.slice(0, -1))}>
                  {askText.tryAgain}
                </button>
              </p>
            ) : null}
          </article>
        ))}
        {next.length ? (
          <section className="room-next" aria-labelledby="room-next">
            <h2 id="room-next">{askText.next}</h2>
            <ul>
              {next.map((q) => (
                <li key={q}>
                  <button type="button" onClick={() => void ask(q, "press")}>
                    {q}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      {/* A crisis is answered as it is typed, above the box so that nothing covers it. */}
      {isCrisis(crisis) ? <Standing reason={crisis} /> : null}

      <form role="search" className="ask-form room-form" onSubmit={onSubmit}>
        <label htmlFor="ask-question" className="sr-only">
          {talking ? askText.followUpLabel : askText.label}
        </label>
        <div className="ask-field">
          <input
            id="ask-question"
            ref={box}
            type="text"
            role="combobox"
            aria-expanded={typing && shown.length > 0}
            aria-controls="ask-results"
            aria-autocomplete="list"
            aria-activedescendant={typing && chosen >= 0 ? `ask-option-${chosen}` : undefined}
            aria-describedby="ask-privacy"
            autoComplete="off"
            enterKeyHint="send"
            maxLength={MAX_QUESTION}
            placeholder={talking ? askText.followUp : askText.placeholder}
            value={text}
            readOnly={waiting}
            onFocus={() => void warmUp()}
            onChange={(e) => type(e.target.value)}
            onKeyDown={onKeyDown}
          />
          {text && !talking ? (
            <button
              type="button"
              className="ask-clear"
              onClick={() => {
                type("");
                box.current?.focus();
              }}
            >
              {askText.clear}
            </button>
          ) : null}
          <button type="submit" className="ask-send" disabled={!waiting && !text.trim()}>
            {waiting ? askText.stop : askText.send}
          </button>
        </div>
        {talking ? (
          <button type="button" className="room-over" onClick={startOver}>
            {askText.startOver}
          </button>
        ) : null}
        <p className="ask-small ask-under">
          <span id="ask-privacy">{askText.privacy}</span> {askText.review}
        </p>
      </form>
      <noscript>
        <p className="ask-cannot">{askText.noScript}</p>
      </noscript>
      <p className="sr-only" role="status">
        {said}
      </p>

      {typing && !isCrisis(crisis) ? <AskResults query={query} found={finder.found} shown={shown} typing chosen={chosen} onAll={() => finder.setAll(true)} /> : null}

      {!talking && !typing ? (
        <section className="starters" aria-labelledby="starters">
          <h2 id="starters" className="sr-only">
            {askText.startersLabel}
          </h2>
          <p className="ask-small">{askText.starters}</p>
          <dl>
            {keptGroups.map((g) => (
              <div key={g.title}>
                <dt>{g.title}</dt>
                {g.items.map((k) => (
                  <dd key={k.id}>
                    <button type="button" onClick={() => void ask(k.question, "press")}>
                      {k.question}
                    </button>
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </section>
      ) : null}
    </div>
  );
}
