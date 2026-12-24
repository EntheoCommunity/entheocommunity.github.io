"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent } from "react";
import { Maximize2, Minus } from "lucide-react";
import LexiBud from "@/components/LexiBud";
import { companionText as t } from "@/data/ask";
import { keep, opensByItself, recall, shelfIn, smallAs, stepsAside, type News } from "@/lib/companion";

// The box, its words and its search come only when someone opens the drawer.
const AskBox = dynamic(() => import("@/components/AskBox"), { ssr: false, loading: () => <p className="ask-small">{t.loading}</p> });

const never = () => () => {};
const shelf = () => shelfIn(window);
const narrow = () => window.matchMedia("(max-width: 47.99rem)").matches;

/**
 * L.E.X.I. on every page. Resting: a small bud in the corner. Open: a panel beside the page (a drawer from the foot of a
 * phone) with the same box as the Ask page. Made small again with a question in it, it holds that question and says
 * when the answer has come. On the Ask page it steps aside.
 *
 * It never opens unasked: only on a visitor's own press, or on a wide screen where that visitor left it open. Without
 * JavaScript the bud is a link to the Ask page.
 */
export default function Companion() {
  const pathname = usePathname();
  const ready = useSyncExternalStore(never, () => true, () => false);
  const [open, setOpen] = useState(false);
  /** Once opened, the box stays in the page (hidden while small), so a question in it is not lost. */
  const [used, setUsed] = useState(false);
  const [byHand, setByHand] = useState(false);
  const [news, setNews] = useState<News | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const bud = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const away = stepsAside(pathname);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!opensByItself(recall(shelf), narrow())) return;
      setUsed(true);
      setOpen(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // The box arrives a moment after the first opening; the keyboard goes to it then. On a touch screen it goes to the
  // drawer's title instead, so the on-screen keyboard does not cover what just opened.
  useEffect(() => {
    if (!open || !byHand || away) return;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    let tries = 0;
    const timer = setInterval(() => {
      const input = panel.current?.querySelector<HTMLInputElement>("input");
      if (input || touch || ++tries > 40) {
        clearInterval(timer);
        (touch ? title.current : input)?.focus({ preventScroll: true });
      }
    }, 50);
    return () => clearInterval(timer);
  }, [open, byHand, away]);

  if (away) return null;

  function show() {
    setUsed(true);
    setByHand(true);
    setOpen(true);
    keep(shelf, "open");
  }

  function fold(giveBack: boolean) {
    setOpen(false);
    keep(shelf, "closed");
    if (giveBack) requestAnimationFrame(() => bud.current?.focus({ preventScroll: true }));
  }

  // Escape first does its work in the box (stop, let go, clear). With nothing left to do there, it makes L.E.X.I. small.
  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== "Escape" || e.defaultPrevented) return;
    e.preventDefault();
    fold(true);
  }

  // On a phone the drawer covers the page, so following a result to a page of this site makes room for it.
  function onClick(e: MouseEvent) {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
    if (link && !link.getAttribute("href")?.startsWith("#") && link.origin === window.location.origin && narrow()) fold(false);
  }

  const small = smallAs(news);
  const face = (
    <>
      <LexiBud open={false} />
      <span className="lexi-words">
        {small === "holding" && news ? (
          <>
            <span className="lexi-held">{news.question}</span>
            <span className="lexi-state">{news.busy ? t.reading : t.held}</span>
          </>
        ) : (
          <span className="lexi-label">{t.label}</span>
        )}
      </span>
    </>
  );

  return (
    <div className="lexi">
      {used ? (
        <div ref={panel} id="lexi-panel" role="dialog" aria-labelledby="lexi-title" className="lexi-panel" hidden={!open} data-by-hand={byHand || undefined} onKeyDown={onKeyDown} onClick={onClick}>
          <div className="lexi-head">
            <LexiBud open={open} />
            <h2 id="lexi-title" ref={title} tabIndex={-1}>
              {t.name}
            </h2>
            <Link href="/ask/" className="lexi-tool" aria-label={t.full} title={t.full}>
              <Maximize2 aria-hidden="true" strokeWidth={1.9} />
            </Link>
            <button type="button" className="lexi-tool" aria-label={t.fold} title={t.fold} onClick={() => fold(true)}>
              <Minus aria-hidden="true" strokeWidth={2.2} />
            </button>
          </div>
          <div className="lexi-body">
            <AskBox small onNews={setNews} />
          </div>
        </div>
      ) : null}
      {open ? null : ready ? (
        <button ref={bud} type="button" className="lexi-bud" data-small={small} aria-expanded={false} aria-label={news ? `${t.open}. ${news.question}. ${news.busy ? t.reading : t.held}` : t.open} onClick={show}>
          {face}
        </button>
      ) : (
        <a href="/ask/" className="lexi-bud" data-small="resting" aria-label={t.label}>
          {face}
        </a>
      )}
      <p role="status" className="sr-only">
        {!open && news && !news.busy ? t.arrived : ""}
      </p>
    </div>
  );
}
