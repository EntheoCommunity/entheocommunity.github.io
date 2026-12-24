"use client";

import Link from "next/link";
import { useRef } from "react";
import type { MouseEvent } from "react";
import { X } from "lucide-react";
import GiveWays from "@/components/GiveWays";
import { give } from "@/data/give";

/**
 * The Donate link at the foot of every page, and the window it opens. It is a link first: without JavaScript, or with Cmd,
 * Ctrl, Shift or Alt held, it goes to the page (give.path), which shows the same thing. The window is the browser's own
 * modal dialog: the keyboard goes into it and comes back to the link, the page behind it cannot be reached, and Escape
 * closes it. So does a press outside it. It takes nothing and sends nothing.
 */
export default function GiveWindow() {
  const dialog = useRef<HTMLDialogElement>(null);

  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!dialog.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    /* Safari does not focus a link on a press, and focus comes back to whatever had it. */
    event.currentTarget.focus({ preventScroll: true });
    dialog.current.showModal();
  };

  /* The card fills the dialog edge to edge, so a press whose target is the dialog itself landed outside the card. */
  const outside = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) dialog.current?.close();
  };

  return (
    <>
      <Link href={give.path} prefetch={false} aria-haspopup="dialog" onClick={open}>
        {give.button}
      </Link>
      <dialog ref={dialog} className="give" aria-labelledby="give-title" onClick={outside}>
        <div className="give-card">
          <div className="give-head">
            <h2 id="give-title">{give.title}</h2>
            <button type="button" className="give-close" onClick={() => dialog.current?.close()}>
              <X aria-hidden="true" />
              {give.close}
            </button>
          </div>
          <GiveWays heading="h3" />
        </div>
      </dialog>
    </>
  );
}
