import type { KeyboardEvent } from "react";
import { askText } from "@/data/ask";
import { atWords, readOn, type Source } from "@/lib/ask";

/** The address as a person would read it out. */
const address = (url: string) => {
  const { hostname, pathname } = new URL(url);
  return hostname === "docs.google.com" ? "The handbook, on Google Docs" : `${hostname.replace(/^www\./, "")}${pathname.replace(/\/$/, "")}`;
};

interface Props {
  source: Source;
  id?: string;
  /** The ribbon's number, as the answer cites it. A page that no sentence cites has a plain ribbon. */
  number?: number;
  lit?: boolean;
  onPoint?: (on: boolean) => void;
  /** Escape goes back to the words that led here. */
  onBack?: () => void;
}

/**
 * One source, as a page with a ribbon in it: its title, the quoted words, its address and the day it was read. The
 * whole leaf opens the community's own page, at the quoted words where the browser can.
 */
export default function SourceLeaf({ source, id, number, lit, onPoint, onBack }: Props) {
  const read = readOn(source.url);
  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== "Escape" || !onBack) return;
    e.preventDefault();
    onBack();
  }
  return (
    <li id={id} className="leaf" data-lit={lit || undefined} onMouseEnter={() => onPoint?.(true)} onMouseLeave={() => onPoint?.(false)} onFocus={() => onPoint?.(true)} onBlur={() => onPoint?.(false)} onKeyDown={onKeyDown}>
      <span className="leaf-ribbon" aria-hidden="true">
        {number}
      </span>
      <a href={atWords(source)} rel="noopener noreferrer" className="leaf-title">
        {number ? <span className="sr-only">Source {number}: </span> : null}
        {source.title || address(source.url)}
      </a>
      {source.quote ? <blockquote>&ldquo;{source.quote}&rdquo;</blockquote> : null}
      <p className="leaf-foot">
        <span className="leaf-address">{address(source.url)}</span>
        {read ? (
          <span>
            {askText.read} {read}
          </span>
        ) : null}
      </p>
    </li>
  );
}
