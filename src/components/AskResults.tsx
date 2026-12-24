import { BookOpen, CalendarDays, House, MessageCircleQuestion, MessagesSquare, type LucideIcon } from "lucide-react";
import AskEntry from "@/components/AskEntry";
import { askText } from "@/data/ask";
import type { Room, SearchRecord } from "@/lib/records";
import { excerpt, mark } from "@/lib/search";

const ROOM_ICONS: Record<Room, LucideIcon> = { home: House, questions: MessageCircleQuestion, handbook: BookOpen, ask: MessagesSquare, calendar: CalendarDays };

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

interface Props {
  query: string;
  found: SearchRecord[];
  shown: SearchRecord[];
  /** While a visitor types, the results are the box's own list, and `chosen` is where the arrow keys are. */
  typing: boolean;
  chosen: number;
  onAll: () => void;
}

/** What the search found on this site. */
export default function AskResults({ query, found, shown, typing, chosen, onAll }: Props) {
  return (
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
          <button type="button" onClick={onAll}>
            {askText.showAll.replace("{n}", String(found.length))}
          </button>
        </p>
      ) : null}
    </section>
  );
}
