import type { ReactNode } from "react";

interface Props {
  href: string;
  title: ReactNode;
  words?: ReactNode;
  foot: ReactNode;
  /** The wine rule marks the community's own words; the leaf rule, this site's. */
  accent: "wine" | "leaf";
  /** A source's number, as the answer cites it. */
  number?: number;
  /** Set when the entry is a choice in the box's list (arrow keys), and not a link in the page. */
  option?: { id: string; chosen: boolean };
}

/** One entry: a search result and an answer's source look the same, because they are the same thing: a place to read. */
export default function AskEntry({ href, title, words, foot, accent, number, option }: Props) {
  const choice = option ? ({ role: "option", id: option.id, "aria-selected": option.chosen, tabIndex: -1 } as const) : {};
  return (
    <a href={href} rel="noopener noreferrer" className="entry" data-accent={accent} data-chosen={option?.chosen || undefined} {...choice}>
      <span className="entry-title">
        {number ? <span className="entry-number">{number}</span> : null}
        <span>{title}</span>
      </span>
      {words ? <span className="entry-words">{words}</span> : null}
      <span className="entry-foot">{foot}</span>
    </a>
  );
}
