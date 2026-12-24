/*
 * The Donate page (/donate/) and the Donate window, opened from the foot of every page. Both show the same words and the
 * same ways to give, and all of them are in this one file.
 *
 * Each way is one the community already publishes, on a page of the community's own, in the community's own words, with
 * the page they come from and the day it was read. To add a way, add a row to `ways`. To take one away, take its row
 * out. With no rows, both say so plainly (`kept`) and links to nothing.
 *
 * NO HELPER EVER SUPPLIES, INVENTS OR GUESSES a way to give: no address, handle, code or amount. This site takes no
 * payment and holds nothing: it only leads out to the community's own page.
 */
export interface WayToGive {
  /** What the community's own page calls it. */
  name: string;
  /** Optional: the community's own words about it, quoted exactly. */
  quote?: string;
  /** Where it is, and where a visitor finds the same page on the community's own site. */
  where: string;
  /** The day the page was read. */
  read: string;
  /** The link's words. */
  open: string;
  /** The community's own page. An https address, never a page with an amount already in it. */
  href: string;
}

export const give = {
  /* The page. The link at the foot goes here when it cannot open the window. */
  path: "/donate/",
  /* The word in the community's own menu. */
  button: "Donate",
  title: "Donate",
  lead: "This is where the community takes donations: a page of its own, away from this site.",
  /* Shown in place of the lead and the rows while `ways` is empty. */
  kept: "No way to give is listed here. The community decides when one is.",
  foot: "This site takes no payment and holds nothing.",
  close: "Close",
  ways: [
    {
      name: "Entheo Community, on Zeffy",
      quote: "Below you can create a recurring membership donation, RSVP for one of our donation-based events, or just donate!",
      where: "The community's own words, from its page on Zeffy. “Donate” in the menu of entheo.community opens the same page.",
      read: "Dec 24, 2026",
      open: "Open the community's page",
      href: "https://www.zeffy.com/en-US/organizations/entheo-community",
    },
  ] as WayToGive[],
};

/** An address as people read it: without the https and the www. */
export const plainAddress = (href: string) => href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
