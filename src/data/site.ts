/*
 * Every word and every setting of this site lives in this folder (src/data).
 * To change what the site says, change the text between the quote marks below
 * and save. Nothing else needs touching.
 *
 *   site.ts     the name, the words, the links, the colours, and three switches
 *               (ready, indexable, supportAddress)
 *   work.ts     the list of work (empty until someone fills it)
 *   gallery.ts  the list of pictures (empty until someone fills it)
 *
 * The about, offer and links lists below each hold an example line that starts
 * with two slashes (//). A line that starts with // is a note and does not show
 * on the site. To use an example, remove the two slashes at its start, then
 * change the words between the quote marks.
 */

export interface SiteLink {
  /** The words people read, for example "Write to me". */
  label: string;
  /** Where the link goes: a web address, or a mailto: address. */
  href: string;
  /** Optional: one short line under the link. */
  note?: string;
}

export interface Offer {
  title: string;
  text: string;
}

export interface Tone {
  /** The four shades of this home's colour family. */
  primary: string;
  deep: string;
  mid: string;
  tint: string;
  /** The two lighter shades used when a device is in dark mode. */
  onDark: string;
  onDarkSoft: string;
}

export interface Site {
  name: string;
  organisation: string;
  language: string;
  tagline: string;
  about: string[];
  offer: Offer[];
  links: SiteLink[];
  tone: Tone;
  indexable: boolean;
  ready: boolean;
  /** The calendar's address. Empty: the navigation shows no Calendar. */
  calendarUrl: string;
  supportAddress: string;
  supportNetwork: string;
  supportNote: string;
  labels: {
    about: string;
    work: string;
    gallery: string;
    offer: string;
    contact: string;
    support: string;
    empty: string;
  };
  holding: {
    title: string;
    /** The page's description for search engines and link previews. */
    description: string;
    lines: string[];
    /** Optional: the owner's own words, quoted exactly, with the page they come from. */
    quote?: { text: string; source: string; href: string };
    /** Optional: the one way onward, to the owner's own site. */
    door?: { label: string; href: string };
    /** Optional: quiet links to this site's rooms, under the button. */
    ways?: { label: string; href: string }[];
    /** Optional: the owner's own opening picture and greeting, exactly as the owner's own home page shows them. */
    welcome?: { src: string; alt: string; width: number; height: number; words: string; note: string };
    /** Optional: the owner's own mark, a file in public/assets/brand/, never redrawn. */
    mark?: { src: string; alt: string; size: number };
    /** Who set the place up. {name} in the line is filled with a link to `by`. */
    gift: { line: string; by: { name: string; href: string } };
  };
  notFound: { title: string; line: string; back: string };
  footer: string;
  /** The bar that stays at the foot of the window. */
  bar: { label: string; links: { label: string; href: string }[] };
  ui: {
    skip: string;
    menu: string;
    seeIt: string;
    openPicture: string;
    pictureCount: string;
    closePicture: string;
    previousPicture: string;
    nextPicture: string;
    ownAddress: string;
    network: string;
    copyAddress: string;
    addressCopied: string;
    supportHow: string;
  };
}

export const site: Site = {
  /* Who the site is for, as its own site names it, and the organisation that holds it. */
  name: "Entheo Community",
  organisation: "EntheoCommunity",
  language: "en-US",

  /* One line under the name. Empty until its owner writes it. */
  tagline: "",

  /* The about section: one entry per paragraph. Remove the two slashes to use the example. */
  about: [
    // "A first paragraph, in the owner's own words.",
  ],

  /* What is offered: a short title and a sentence or two for each. Remove the two slashes to use the example. */
  offer: [
    // { title: "A thing on offer", text: "What it is, said plainly." },
  ],

  /* The contact page is these links and nothing else. There is no form. Remove the two slashes to use the example. */
  links: [
    // { label: "A place to find me", href: "https://example.org/", note: "Optional: one short line." },
  ],

  /*
   * The colour family. The whole site is drawn from these six values. They are the community's own, measured on
   * Dec 15, 2026 from its home page (https://www.entheo.community/) and its mark: the page's wine red, the mark's
   * oxblood, the brick red of its lettering, the page's mint, a dusty rose and a near-white from the page.
   */
  tone: {
    primary: "#853943",
    deep: "#721212",
    mid: "#a0201c",
    tint: "#f0ffeb",
    onDark: "#d4bfbf",
    onDarkSoft: "#f9f9f9",
  },

  /* false = search engines are told not to list the site. Change to true when it should be found. */
  indexable: false,

  /* false = every address shows the one quiet holding page. Change to true to show the real sections. */
  ready: false,

  /* The calendar's address, once there is one (a page here such as "/calendar/", or a full https address). While it
     is empty, the navigation shows no Calendar at all. */
  calendarUrl: "https://entheocommunity.github.io/calendar/",

  /*
   * The owner's own wallet address, and the network it is on. The support panel
   * appears only when both are filled in, so nobody sends to the wrong network.
   * While either one is empty, the panel is not on the site at all.
   */
  supportAddress: "",
  supportNetwork: "",
  /* Optional: one plain line of the owner's own, shown above the address. */
  supportNote: "",

  /* The headings of the sections, and the words in the menu. */
  labels: {
    about: "About",
    work: "Work",
    gallery: "Gallery",
    offer: "What I offer",
    contact: "Contact",
    support: "Support",
    /* Shown on a page that has nothing on it yet. */
    empty: "Nothing is here yet.",
  },

  /* The holding page, shown while ready is false. */
  holding: {
    title: "Entheo Community",
    description: "Entheo Community's corner of GitHub. Its own home is entheo.community.",
    lines: ["Entheo Community's own home is its own site. Everything about the community, in its own words, is there."],
    /* The opening of the community's own home page: its painted header and its greeting, "Welcome home." (read Dec 17,
       2026; the picture is the community's own, as its page serves it: PROVENANCE.md). */
    welcome: {
      src: "/assets/brand/entheo-community-welcome-painting.jpg",
      alt: "The painting at the top of Entheo Community's own home page: a circle of people dancing hand in hand on a meadow, a lake and mountains beyond, in morning light.",
      width: 1600,
      height: 575,
      words: "Welcome home.",
      note: "The picture and its greeting are from the community's own home page.",
    },
    /* The community's own first sentence, word for word, from its home page (read Dec 15, 2026). */
    quote: {
      text: "Entheo Community is a nationwide fellowship of individuals for whom entheogens and nature immersion are part of a spiritual way of life.",
      source: "entheo.community",
      href: "https://www.entheo.community/",
    },
    door: { label: "Visit entheo.community", href: "https://www.entheo.community/" },
    /* The quiet ways in, under the button: the rooms of this site. */
    ways: [
      { label: "Questions", href: "/faq/" },
      { label: "The handbook", href: "/handbook/" },
      { label: "Ask L.E.X.I.", href: "/ask/" },
    ],
    /* The community's own mark, as its own site serves it (brand-assets has the full-size file and where it came from). */
    mark: { src: "/assets/brand/entheo-community-mark-512.png", alt: "Entheo Community's mark", size: 168 },
    /* Leave {name} as it is: the site puts the link there. */
    gift: {
      line: "{name}, a member of Entheo Community, set up this corner of GitHub and looks after it. Nothing here speaks for the community, and the community decides what stays.",
      by: { name: "Christopher W", href: "https://github.com/drasticstatic" },
    },
  },

  /* The bar that stays at the foot of the window: its name for a screen reader, and its few links. */
  bar: {
    label: "Always at hand",
    links: [
      { label: "Front page", href: "/" },
      { label: "Donate", href: "/donate/" },
      { label: "AstroLog", href: "https://entheocommunity.github.io/changelog-astro-public/" },
      { label: "Map", href: "https://entheocommunity.github.io/changelog-astro-public/map/" },
      { label: "On GitHub", href: "https://github.com/EntheoCommunity" },
    ],
  },

  /* The page shown for an address that does not exist. */
  notFound: {
    title: "This page is not here.",
    line: "The address may have changed, or it may never have been one.",
    back: "Go to the front page",
  },

  /* The one line at the foot of every page once the site is ready. (The holding page says it in its own words.) */
  footer: "This place was set up by a member of Entheo Community. Nothing here speaks for the community, and the community decides what stays.",

  /*
   * The small words on buttons and for screen readers. They rarely need changing.
   * In pictureCount, {n} and {total} are filled in by the site: leave them as they are.
   */
  ui: {
    skip: "Skip to the page",
    menu: "Pages",
    seeIt: "See it",
    openPicture: "Open the picture",
    pictureCount: "Picture {n} of {total}",
    closePicture: "Close the picture",
    previousPicture: "Previous picture",
    nextPicture: "Next picture",
    ownAddress: "My own address",
    network: "Network",
    copyAddress: "Copy address",
    addressCopied: "Address copied",
    /* The plain note under the address. It says what the panel does and does not do. */
    supportHow:
      "To send something, paste this address into your own wallet. This page does not connect to a wallet, hold anything or take a payment. Read the address back before you send, because a transfer cannot be undone.",
  },
};
