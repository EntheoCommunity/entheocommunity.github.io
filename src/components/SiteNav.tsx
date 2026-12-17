"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookOpen, CalendarDays, Leaf, Menu, MessageCircleQuestion, MessagesSquare, X, type LucideIcon } from "lucide-react";
import type { Room, RoomIcon } from "@/data/nav";

const icons: Record<RoomIcon, LucideIcon> = {
  questions: MessageCircleQuestion,
  handbook: BookOpen,
  ask: MessagesSquare,
  calendar: CalendarDays,
  own: Leaf,
};

interface Props {
  rooms: Room[];
  name: string;
  markSrc: string;
  text: { label: string; open: string; close: string; menu: string; home: string; front: string };
}

/**
 * The header row: the name (to the front page) with the room you are in beside it, the rooms on a wide screen, and a
 * menu button on a narrow one. The room you are in is marked for the eye and for a screen reader. The menu closes on
 * Escape (and gives the focus back to its button), on a click outside it, and when a room is chosen.
 */
export default function SiteNav({ rooms, name, markSrc, text }: Props) {
  const pathname = usePathname();
  const here = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const current = rooms.find((r) => !r.external && here.startsWith(r.href));
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // A new page closes the menu (React's "adjust state while rendering" pattern).
  if (openedAt !== pathname) {
    setOpenedAt(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !button.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const link = (r: Room, where: "bar" | "panel") => {
    const Icon = icons[r.icon];
    const isHere = current?.href === r.href;
    const cls = `room-link${isHere ? " is-here" : ""}${where === "panel" ? " in-panel" : ""}`;
    const inner = (
      <>
        <Icon aria-hidden="true" className="room-icon" strokeWidth={1.75} />
        <span>{r.label}</span>
      </>
    );
    return r.external ? (
      <a href={r.href} rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={r.href} className={cls} aria-current={isHere ? "page" : undefined} onClick={() => setOpen(false)}>
        {inner}
      </Link>
    );
  };

  return (
    <div className="site-nav">
      <Link href="/" className="brand" aria-label={text.home}>
        {/* eslint-disable-next-line @next/next/no-img-element -- a static export: no image server */}
        <img src={markSrc} alt="" width={28} height={28} className="brand-mark" />
        <span className="brand-name">{name}</span>
        <span className="brand-here" aria-hidden="true">
          {current ? current.label : here === "/" ? text.front : ""}
        </span>
      </Link>

      <nav aria-label={text.label} className="rooms-bar">
        <ul>
          {rooms.map((r) => (
            <li key={r.href}>{link(r, "bar")}</li>
          ))}
        </ul>
      </nav>

      <button
        ref={button}
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="rooms-panel"
        aria-label={open ? text.close : text.open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X aria-hidden="true" className="room-icon" /> : <Menu aria-hidden="true" className="room-icon" />}
        <span>{text.menu}</span>
      </button>

      <div ref={panel} id="rooms-panel" className="rooms-panel" hidden={!open}>
        <nav aria-label={text.label}>
          <ul>
            {rooms.map((r) => (
              <li key={r.href}>{link(r, "panel")}</li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
