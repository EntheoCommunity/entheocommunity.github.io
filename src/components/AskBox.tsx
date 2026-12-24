"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import AskAnswer, { Standing, Waiting } from "@/components/AskAnswer";
import AskResults from "@/components/AskResults";
import LexiName from "@/components/LexiName";
import { PAUSE_MS, useFinder } from "@/components/useFinder";
import { askText, companionText } from "@/data/ask";
import { askService, atOnce, MAX_QUESTION, type Reply, type Source } from "@/lib/ask";
import { closest } from "@/lib/closest";
import type { News } from "@/lib/companion";
import { guard, isCrisis } from "@/lib/guard";
import { warmUp } from "@/lib/search";

interface Exchange {
  id: number;
  question: string;
  reply: Reply;
  near: Source[];
}

/**
 * The box in the corner's drawer: it searches the front site as a visitor types, and asks L.E.X.I. on Enter. The Ask
 * page has a room of its own (AskRoom.tsx) with the same answers and the same search. Nothing is stored: the
 * conversation lives in this tab's memory only. `onNews` tells the companion which question it holds.
 */
export default function AskBox({ onNews }: { onNews?: (news: News | null) => void }) {
  const [text, setText] = useState("");
  const [asked, setAsked] = useState<Exchange | null>(null);
  const [waiting, setWaiting] = useState<{ near: Source[] } | null>(null);
  const [earlier, setEarlier] = useState<Exchange[]>([]);
  const [said, setSaid] = useState("");
  const finder = useFinder(3, setSaid);
  const { query, shown, chosen } = finder;

  const box = useRef<HTMLInputElement>(null);
  const count = useRef(0);
  const stop = useRef<AbortController | null>(null);

  const typing = !asked && !waiting && query !== "";
  const crisis = typing ? guard(text) : null;

  function setAside() {
    if (asked) setEarlier((e) => [asked, ...e]);
    setAsked(null);
  }

  function type(v: string) {
    setAside();
    onNews?.(null);
    finder.setChosen(-1); // at once: Enter right after a new letter must not open the choice made for the old words
    setText(v);
    finder.find(v, PAUSE_MS, true);
  }

  async function ask(raw: string) {
    const question = raw.trim().slice(0, MAX_QUESTION);
    if (!question || waiting) return;
    const before = [...earlier].reverse().concat(asked ?? []).filter((x) => x.reply.kind === "answer" || x.reply.kind === "nothing").map((x) => x.question);
    setAside();
    setText(question);
    finder.find("", 0, false);
    // On a touch screen the keyboard would cover the answer.
    if (window.matchMedia("(pointer: coarse)").matches) box.current?.blur();

    let reply = atOnce(question);
    const near = reply && reply.kind !== "search" ? [] : closest(question);
    if (!reply || reply.kind === "search") {
      setWaiting({ near });
      onNews?.({ question, busy: true });
      setSaid(askText.reading);
      stop.current = new AbortController();
      reply ??= await askService(question, before, stop.current.signal);
      setWaiting(null);
      if (!reply) {
        setSaid(askText.said.stopped);
        onNews?.(null);
        return;
      }
    }
    setAsked({ id: ++count.current, question, reply, near });
    onNews?.({ question, busy: false });
    setSaid(reply.kind === "cannot" ? askText.cannot[reply.why] : reply.kind === "nothing" ? askText.nothingTitle : `${askText.said.ready} ${question}`);
  }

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
    else void ask(text);
  }

  const idle = !typing && !asked && !waiting;

  return (
    <div className="ask">
      <form role="search" className="ask-form" onSubmit={onSubmit}>
        <label htmlFor="ask-question" className="sr-only">
          {askText.label}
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
            enterKeyHint="search"
            maxLength={MAX_QUESTION}
            placeholder={companionText.placeholder}
            value={text}
            readOnly={waiting !== null}
            onFocus={() => void warmUp()}
            onChange={(e) => type(e.target.value)}
            onKeyDown={onKeyDown}
          />
          {text && !waiting ? (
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
        <p className="ask-small ask-under">
          <span id="ask-privacy">{askText.privacy}</span> {askText.review} {companionText.remembers}
        </p>
      </form>
      <p className="sr-only" role="status">
        {said}
      </p>

      {idle ? (
        <>
          <LexiName small />
          <div className="ask-examples">
            <h2>{askText.examplesLabel}</h2>
            <ul>
              {askText.examples.map((ex) => (
                <li key={ex}>
                  <button type="button" onClick={() => void ask(ex)}>
                    {ex}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : null}

      {isCrisis(crisis) ? <Standing reason={crisis} /> : null}
      {waiting ? <Waiting near={waiting.near} /> : null}
      {asked ? (
        <article className="ask-turn">
          <h2>{asked.question}</h2>
          <AskAnswer id={`source-${asked.id}`} reply={asked.reply} near={asked.near} />
        </article>
      ) : null}
      {/* A standing answer stands alone: results beside a crisis line would only be in the way. */}
      {typing && !isCrisis(crisis) ? <AskResults query={query} found={finder.found} shown={shown} typing chosen={chosen} onAll={() => finder.setAll(true)} /> : null}

      {earlier.length ? (
        <section className="ask-earlier">
          <h2>{askText.earlier}</h2>
          {earlier.map((x) => (
            <details key={x.id}>
              <summary>{x.question}</summary>
              <AskAnswer id={`source-${x.id}`} reply={x.reply} near={x.near} />
            </details>
          ))}
        </section>
      ) : null}
    </div>
  );
}
