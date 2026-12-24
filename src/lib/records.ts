/*
 * What the search covers: one record for each question, each deeper dive of the handbook, each section note, and each
 * room of this site. The build's index (scripts/build-search.mjs), the page's own lookup and the cards on the Ask page
 * all read this one list, so what is found is always what the pages say. Nothing here comes from outside this
 * repository: the community's own site and the calendar are linked, not indexed.
 */
import { faqData, faqIntro } from "../data/faq.ts";
import { handbookData, handbookIntro, handbookSource } from "../data/handbook.ts";
import { site } from "../data/site.ts";
import { askText } from "../data/ask.ts";
import { give } from "../data/give.ts";

export type Room = "home" | "questions" | "handbook" | "ask" | "calendar";

export interface SearchRecord {
  id: string;
  /** Where it is on this site. */
  url: string;
  room: Room;
  title: string;
  /** The words searched and shown, exactly as the page has them. */
  text: string;
  /** Extra words that find it but are not shown (a section's name). */
  also: string;
  /** Who is speaking: the community's own words, quoted, or this site's. */
  quoted: boolean;
  /** Where the words come from, said for a person. */
  from: string;
  /** The community's own page or section the words are quoted from. */
  source?: { title: string; url: string };
}

export const day = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
};

function build(): SearchRecord[] {
  const out: SearchRecord[] = [];
  for (const c of faqData)
    for (const it of c.items)
      out.push({
        id: it.id,
        url: `/faq/#${it.id}`,
        room: "questions",
        title: it.question,
        text: it.answer,
        also: `${c.title} ${it.source?.label ?? ""} ${it.more?.label ?? ""}`,
        quoted: it.quoted === true,
        from: it.source ? `${it.source.label}, read ${day(it.source.read)}` : c.title,
        source: it.quoted && it.source ? { title: it.source.label, url: it.source.href } : undefined,
      });
  for (const c of handbookData) {
    for (const it of c.items)
      out.push({
        id: it.id,
        url: `/handbook/#${it.id}`,
        room: "handbook",
        title: it.question,
        text: it.quotes.join(" "),
        also: `${c.title} ${it.section}`,
        quoted: true,
        from: `“${it.section}”, page ${it.page}`,
        source: { title: `The handbook: ${it.section}, page ${it.page}`, url: handbookSource.href },
      });
    if (c.note) out.push({ id: `${c.id}-note`, url: `/handbook/#${c.id}`, room: "handbook", title: c.title, text: c.note, also: c.lead, quoted: false, from: "What stays in the handbook" });
  }
  const rooms: [Room, string, string, string][] = [
    ["home", "/", "The front page", `${site.holding.lines.join(" ")} ${site.holding.quote?.text ?? ""}`],
    ["questions", "/faq/", faqIntro.title, faqIntro.lead],
    ["handbook", "/handbook/", handbookIntro.title, handbookIntro.lead],
    ["ask", "/ask/", askText.title, askText.record],
    ["home", "/replay/", "Play it again", askText.replayRecord],
    ["home", give.path, give.title, give.ways.length ? give.lead : give.kept],
  ];
  if (site.calendarUrl) rooms.push(["calendar", site.calendarUrl, "The calendar", askText.calendarRecord]);
  for (const [room, url, title, text] of rooms)
    out.push({ id: `page-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`, url, room, title, text, also: "", quoted: false, from: "A page of this home" });
  return out;
}

let all: SearchRecord[] | null = null;
export const records = (): SearchRecord[] => (all ??= build());
export const handbookRead = day(handbookSource.read);
