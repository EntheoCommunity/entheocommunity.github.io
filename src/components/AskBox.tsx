"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { BookOpen, CalendarDays, House, MessageCircleQuestion, MessagesSquare, Search, type LucideIcon } from "lucide-react";
import AskAnswer, { Standing } from "@/components/AskAnswer";
import AskEntry from "@/components/AskEntry";
import AskWait from "@/components/AskWait";
import LexiName from "@/components/LexiName";
import { askText, companionText } from "@/data/ask";
import { askService, atOnce, MAX_QUESTION, type Reply } from "@/lib/ask";
import type { News } from "@/lib/companion";
import { guard, isCrisis } from "@/lib/guard";
import type { Room, SearchRecord } from "@/lib/records";
import { excerpt, lookUp, mark, search, warmUp } from "@/lib/search";

interface Exchange {
  id: number;
  question: string;
  reply: Reply;
}

const ROOM_ICONS: Record<Room, LucideIcon> = { home: House, questions: MessageCircleQuestion, handbook: BookOpen, ask: MessagesSquare, calendar: CalendarDays };
const FEW = 5;
const PAUSE_MS = 90;

const Marked = ({ text, query }: { text: string; query: string }) => mark(text, query).map((p, i) => (p.hit ? <mark key={i}>{p.text}</mark> : p.text));

function Result({ r, query, option }: { r: SearchRecord; query: string; option?: { id: string; chosen: boolean } }) {
  const Icon = ROOM_ICONS[r.room];
  const words = <Marked text={excerpt(r.text, query)} query={query} />;
  return (
    <AskEntry
      href={r.url}
      title={<Marked text={r.title} query={query} />}
      words={r.quoted ? <>&ldquo;{words}&rdquo;</> : words}
      foot={
        <>
          <Icon aria-hidden="true" className="entry-icon" strokeWidth={1.75} />
          <span className="entry-room">{askText.rooms[r.room]}</span>
          <span>
            <Marked text={r.from} query={query} />
          </span>
        </>
      }
      accent={r.quoted ? "wine" : "leaf"}
      option={option}
    />
  );
}

/**
 * One box that searches and asks. Typing searches this site, in the browser. Enter (or Ask) asks L.E.X.I. The search
 * results stay whatever L.E.X.I. does. Nothing is stored: the conversation lives in this tab's memory only.
 *
 * `small` is the same box in the companion's drawer: fewer first questions and results, and no links or keys of its own.
 * `onNews` tells the companion which question it holds.
 */
export default function AskBox({ small = false, onNews }: { small?: boolean; onNews?: (news: News | null) => void }) {
  const few = small ? 3 : FEW;
  const [text, setText] = useState("");
  /** What the results on the page were found for. */
  const [query, setQuery] = useState("");
  const [found, setFound] = useState<SearchRecord[]>([]);
  const [all, setAll] = useState(false);
  const [chosen, setChosen] = useState(-1);
  const [asked, setAsked] = useState<Exchange | null>(null);
  const [waiting, setWaiting] = useState("");
  const [earlier, setEarlier] = useState<Exchange[]>([]);
  const [said, setSaid] = useState("");
  const [copied, setCopied] = useState(false);

  const box = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const turn = useRef(0);
  const count = useRef(0);
  const stop = useRef<AbortController | null>(null);

  const typing = !asked && !waiting && query !== "";
  const shown = all ? found : found.slice(0, few);
  const crisis = typing ? guard(text) : null;

  /** Find `q` after a short pause, and let only the newest search write to the page. */
  function find(q: string, pause: number, tell: boolean) {
    clearTimeout(timer.current);
    const mine = ++turn.current;
    timer.current = setTimeout(async () => {
      const show = (list: SearchRecord[]) => {
        if (mine !== turn.current) return;
        setQuery(q.trim());
        setFound(list);
        setAll(false);
        setChosen(-1);
      };
      if (!q.trim()) {
        setSaid("");
        return show([]);
      }
      show(lookUp(q));
      const list = await search(q);
      show(list);
      if (tell && mine === turn.current) setSaid(list.length ? askText.said.found.replace("{n}", String(list.length)) : askText.said.none);
    }, pause);
  }

  function setAside() {
    if (asked && asked.reply.kind !== "search") setEarlier((e) => [asked, ...e]);
    setAsked(null);
    setCopied(false);
  }

  function type(v: string) {
    setAside();
    onNews?.(null);
    setChosen(-1); // at once: Enter right after a new letter must not open the choice made for the old words
    setText(v);
    find(v, PAUSE_MS, true);
  }

  async function ask(raw: string) {
    const question = raw.trim().slice(0, MAX_QUESTION);
    if (!question || waiting) return;
    const before = [...earlier].reverse().concat(asked ?? []).filter((x) => x.reply.kind === "answer" || x.reply.kind === "declined").map((x) => x.question);
    setAside();
    setText(question);
    find(question, 0, false);
    // On a touch screen the keyboard would cover the answer.
    if (window.matchMedia("(pointer: coarse)").matches) box.current?.blur();

    let reply = atOnce(question);
    if (!reply) {
      setWaiting(question);
      onNews?.({ question, busy: true });
      setSaid(askText.reading);
      stop.current = new AbortController();
      reply = await askService(question, before, stop.current.signal);
      setWaiting("");
      if (!reply) {
        setSaid(askText.said.stopped);
        onNews?.(null);
        return;
      }
    }
    setAsked({ id: ++count.current, question, reply });
    onNews?.({ question, busy: false });
    setSaid(reply.kind === "cannot" ? askText.cannot[reply.why] : reply.kind === "search" ? "" : askText.said.ready);
  }

  function startAgain() {
    type("");
    box.current?.focus();
  }

  // A link can bring a question (/ask/?q=…). It is searched at once, and asked only when the visitor presses Enter:
  // opening a link should not send anything to the helper service.
  useEffect(() => {
    if (small) return;
    const q = new URLSearchParams(window.location.search).get("q")?.trim().slice(0, MAX_QUESTION);
    const t = setTimeout(() => {
      if (!q || box.current?.value) return;
      setText(q);
      find(q, 0, true);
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
  }, [small]);

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && typing && shown.length) {
      e.preventDefault();
      const n = shown.length + 1;
      const next = ((chosen + 1 + (e.key === "ArrowDown" ? 1 : -1) + n) % n) - 1;
      setChosen(next);
      document.getElementById(`ask-option-${next}`)?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && typing && chosen >= 0) {
      e.preventDefault();
      document.getElementById(`ask-option-${chosen}`)?.click();
    } else if (e.key === "Escape") {
      if (waiting) stop.current?.abort();
      else if (chosen >= 0) setChosen(-1);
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

  async function copyLink(question: string) {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/ask/?q=${encodeURIComponent(question)}`);
      setCopied(true);
      setSaid(askText.copied);
    } catch {
      setCopied(false);
    }
  }

  const idle = !typing && !asked && !waiting;
  const answered = asked && asked.reply.kind !== "search";
  // A standing answer stands alone: results beside a crisis line would only be in the way.
  const quiet = asked?.reply.kind === "standing" || isCrisis(crisis);

  return (
    <div className="ask">
      <form role="search" className="ask-form" onSubmit={onSubmit}>
        <label htmlFor="ask-question" className="sr-only">
          {askText.label}
        </label>
        <div className="ask-field" data-waiting={waiting ? true : undefined}>
          <Search aria-hidden="true" className="ask-glass" strokeWidth={2} />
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
            placeholder={small ? companionText.placeholder : askText.placeholder}
            value={text}
            readOnly={waiting !== ""}
            onFocus={() => void warmUp()}
            onChange={(e) => type(e.target.value)}
            onKeyDown={onKeyDown}
          />
          {text && !waiting ? (
            <button type="button" className="ask-clear" onClick={startAgain}>
              {askText.clear}
            </button>
          ) : null}
          <button type="submit" className="ask-send" disabled={!waiting && !text.trim()}>
            {waiting ? askText.stop : askText.send}
          </button>
        </div>
        <p className="ask-small ask-under">
          <span id="ask-privacy">{askText.privacy}</span> {askText.review}
          {small ? ` ${companionText.remembers}` : <span className="ask-keys">{askText.keys}</span>}
        </p>
      </form>
      <noscript>
        <p className="ask-cannot">{askText.noScript}</p>
      </noscript>
      <p className="sr-only" role="status">
        {said}
      </p>

      {idle && small ? <LexiName small /> : null}
      {idle ? (
        <div className="ask-examples">
          <h2>{askText.examplesLabel}</h2>
          <ul>
            {(small ? askText.examples.slice(0, 3) : askText.examples).map((ex) => (
              <li key={ex}>
                <button type="button" onClick={() => void ask(ex)}>
                  {ex}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {isCrisis(crisis) ? <Standing reason={crisis} /> : null}
      {waiting ? <AskWait /> : null}
      {asked && answered ? (
        <>
          <AskAnswer id={`source-${asked.id}`} question={asked.question} reply={asked.reply} />
          {asked.reply.kind === "answer" || asked.reply.kind === "declined" ? (
            <p className="ask-actions">
              <button type="button" onClick={startAgain}>
                {askText.again}
              </button>
              <button type="button" onClick={() => void copyLink(asked.question)}>
                {copied ? askText.copied : askText.copyLink}
              </button>
            </p>
          ) : null}
        </>
      ) : null}

      {!idle && !quiet ? (
        <section className="ask-results" aria-label={askText.resultsLabel}>
          {typing ? null : <h2>{askText.onThisSite}</h2>}
          {shown.length ? (
            <div id="ask-results" className="entries" role={typing ? "listbox" : undefined} aria-label={typing ? askText.resultsLabel : undefined}>
              {shown.map((r, i) => (
                <Result key={r.id} r={r} query={query} option={typing ? { id: `ask-option-${i}`, chosen: i === chosen } : undefined} />
              ))}
            </div>
          ) : (
            <p className="ask-nothing">{typing ? askText.nothing : askText.nothingAsked}</p>
          )}
          {found.length > shown.length ? (
            <p className="ask-actions">
              <button type="button" onClick={() => setAll(true)}>
                {askText.showAll.replace("{n}", String(found.length))}
              </button>
            </p>
          ) : null}
        </section>
      ) : null}

      {earlier.length ? (
        <section className="ask-earlier">
          <h2>{askText.earlier}</h2>
          {earlier.map((x) => (
            <details key={x.id}>
              <summary>{x.question}</summary>
              <AskAnswer id={`source-${x.id}`} question={x.question} reply={x.reply} />
            </details>
          ))}
        </section>
      ) : null}
    </div>
  );
}
