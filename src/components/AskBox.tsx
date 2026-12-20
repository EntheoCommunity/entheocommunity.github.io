"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { askText, standing } from "@/data/ask";
import { ask, ENDPOINT, MAX_QUESTION, readOn, type Found, type Reply, type Turn } from "@/lib/ask";
import { renderMarkdown } from "@/lib/markdown";

interface Message {
  id: number;
  role: "user" | "helper";
  text: string;
  reply?: Reply;
}

function FoundList({ found }: { found: Found[] }) {
  return (
    <ul className="ask-found">
      {found.map((f) => (
        <li key={f.id}>
          <p className="ask-found-q">{f.question}</p>
          <blockquote>
            <p>&ldquo;{f.excerpt}&rdquo;</p>
          </blockquote>
          <p className="ask-src">
            {f.source.url.startsWith("/") ? (
              <>{f.source.title}</>
            ) : (
              <>
                {askText.sourceWord}{" "}
                <a href={f.source.url} rel="noopener noreferrer" className="text-link">
                  {f.source.title}
                </a>
                {f.source.read ? `, ${readOn(f.source.read)}` : ""}
              </>
            )}
            {" · "}
            <a href={f.here} className="text-link">
              {askText.readAnswer}
            </a>
          </p>
        </li>
      ))}
    </ul>
  );
}

function ReplyView({ reply }: { reply: Reply }) {
  if (reply.kind === "standing") {
    const s = standing[reply.reason];
    return (
      <div className="ask-standing">
        <p className="ask-standing-title">{s.title}</p>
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
  if (reply.kind === "found")
    return (
      <>
        <p>{askText.foundIntro}</p>
        <FoundList found={reply.found} />
      </>
    );
  if (reply.kind === "fallback")
    return (
      <>
        <p>{askText.fallback}</p>
        {reply.found.length ? <FoundList found={reply.found} /> : <NoneView />}
      </>
    );
  if (reply.kind === "engine")
    return (
      <>
        <div className="ask-md">{renderMarkdown(reply.answer)}</div>
        {reply.sources.length ? (
          <ul className="ask-sources">
            {reply.sources.map((s) => (
              <li key={s.url + s.title}>
                <a href={s.url} rel="noopener noreferrer" className="text-link">
                  {s.title || s.url}
                </a>
                {s.quote ? <span className="ask-src"> · &ldquo;{s.quote}&rdquo;</span> : null}
              </li>
            ))}
          </ul>
        ) : null}
      </>
    );
  return <NoneView />;
}

function NoneView() {
  return (
    <>
      <p>{askText.none}</p>
      <p className="ask-links">
        <a href={askText.theirFaqs.href} rel="noopener noreferrer" className="text-link">
          {askText.theirFaqs.label}
        </a>
        <a href={askText.theirContact.href} rel="noopener noreferrer" className="text-link">
          {askText.theirContact.label}
        </a>
      </p>
    </>
  );
}

/** The conversation. Nothing is stored: it lives in this tab only. */
export default function AskBox() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const counter = useRef(0);
  const field = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const last = log.current?.lastElementChild as HTMLElement | null;
    last?.scrollIntoView({ block: "nearest" });
  }, [messages]);

  async function send(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    const history: Turn[] = messages.map((m) => ({ role: m.role, text: m.role === "user" ? m.text : m.reply?.kind === "engine" ? m.reply.answer : "" })).filter((t) => t.text);
    setMessages((ms) => [...ms, { id: ++counter.current, role: "user", text: q }]);
    setText("");
    setBusy(true);
    const reply = await ask(q, history);
    setMessages((ms) => [...ms, { id: ++counter.current, role: "helper", text: "", reply }]);
    setBusy(false);
    field.current?.focus();
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(text);
  }

  return (
    <div className="ask">
      <p className="ask-what">{ENDPOINT ? askText.whatItIsEngine : askText.whatItIs}</p>
      <p className="ask-privacy" role="note">
        {ENDPOINT ? askText.privacyEngine : askText.privacyLocal}
      </p>

      <div ref={log} className="ask-log" aria-live="polite" aria-relevant="additions">
        {messages.map((m) => (
          <div key={m.id} className={`ask-msg ask-${m.role}`}>
            <p className="ask-who">{m.role === "user" ? askText.you : askText.helper}</p>
            {m.role === "user" ? <p>{m.text}</p> : m.reply ? <ReplyView reply={m.reply} /> : null}
          </div>
        ))}
        {busy ? <p className="ask-thinking">{askText.thinking}</p> : null}
      </div>

      {messages.length === 0 ? (
        <div className="ask-examples">
          <p className="ask-src">{askText.examplesLabel}</p>
          <ul>
            {askText.examples.map((ex) => (
              <li key={ex}>
                <button type="button" className="ask-example" onClick={() => void send(ex)}>
                  {ex}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <form className="ask-form" onSubmit={onSubmit}>
        <label htmlFor="ask-question" className="ask-label">
          {askText.label}
        </label>
        <div className="ask-row">
          <textarea
            id="ask-question"
            ref={field}
            rows={2}
            maxLength={MAX_QUESTION}
            aria-describedby="ask-count"
            value={text}
            placeholder={askText.placeholder}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send(text);
              }
            }}
          />
          <button type="submit" className="ask-send" disabled={busy || !text.trim()}>
            <Send aria-hidden="true" className="room-icon" />
            <span>{askText.send}</span>
          </button>
        </div>
        <p id="ask-count" className="ask-src ask-count">
          {text.length} / {MAX_QUESTION}
        </p>
        {messages.length > 0 ? (
          <button type="button" className="ask-clear" onClick={() => setMessages([])}>
            {askText.clear}
          </button>
        ) : null}
      </form>
    </div>
  );
}
