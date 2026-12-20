/*
 * The rooms of this site, in the order the navigation shows them: the order of the community's own site (About,
 * Events, Ministers, and its own way in at the end), so a visitor from entheo.community finds them where they expect. The front page stays quiet and lists them under its
 * button; every other page shows them in the header, with the one you are in marked. Calendar appears only when
 * `calendarUrl` in site.ts is filled in.
 */
import { site } from "@/data/site";

export type RoomIcon = "questions" | "handbook" | "ask" | "calendar" | "own";

export interface Room {
  href: string;
  label: string;
  icon: RoomIcon;
  /** true for an address on another site. */
  external?: boolean;
}

export const navText = {
  label: "This site",
  open: "Open the menu",
  close: "Close the menu",
  menu: "Menu",
  home: "Entheo Community on GitHub, the front page",
  where: "Where you are",
  front: "Front page",
};

export function rooms(): Room[] {
  const list: Room[] = [{ href: "/faq/", label: "Questions", icon: "questions" }];
  if (site.calendarUrl) {
    list.push({ href: site.calendarUrl, label: "Calendar", icon: "calendar", external: /^https?:/.test(site.calendarUrl) });
  }
  list.push(
    { href: "/handbook/", label: "The handbook", icon: "handbook" },
    { href: "/ask/", label: "Ask L.E.X.I.", icon: "ask" },
    { href: "https://www.entheo.community/", label: "entheo.community", icon: "own", external: true },
  );
  return list;
}
