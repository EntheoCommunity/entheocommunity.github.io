"use client";

import { useRef } from "react";
import type { MouseEvent } from "react";
import { ExternalLink, X } from "lucide-react";
import { give, plainAddress } from "@/data/give";

/**
 * The Donate button at the foot of every page, and the window it opens. The window is the browser's own modal dialog:
 * the keyboard goes into it and comes back to the button, the page behind it cannot be reached, and Escape closes it. So
 * does a press outside it. It lists what src/data/give.ts lists, and nothing else. It takes nothing and sends nothing.
 */
export default function GiveWindow() {
  const dialog = useRef<HTMLDialogElement>(null);
  const kept = give.ways.length === 0;

  /* The card fills the dialog edge to edge, so a press whose target is the dialog itself landed outside the card. */
  const outside = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) dialog.current?.close();
  };

  return (
    <>
      <button type="button" className="give-open" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        {give.button}
      </button>
      <dialog ref={dialog} className="give" aria-labelledby="give-title" onClick={outside}>
        <div className="give-card">
          <div className="give-head">
            <h2 id="give-title">{give.title}</h2>
            <button type="button" className="give-close" onClick={() => dialog.current?.close()}>
              <X aria-hidden="true" />
              {give.close}
            </button>
          </div>
          <p>{kept ? give.kept : give.lead}</p>
          {kept ? null : (
            <ul className="give-ways">
              {give.ways.map((way) => (
                <li key={way.href}>
                  <h3>{way.name}</h3>
                  {way.quote ? <blockquote>“{way.quote}”</blockquote> : null}
                  <p className="give-small">
                    {way.where} Read {way.read}.
                  </p>
                  <a href={way.href} rel="noopener noreferrer" className="give-link">
                    {way.open}
                    <ExternalLink aria-hidden="true" />
                  </a>
                  <p className="give-small give-address">{plainAddress(way.href)}</p>
                </li>
              ))}
            </ul>
          )}
          <p className="give-foot">{give.foot}</p>
        </div>
      </dialog>
    </>
  );
}
