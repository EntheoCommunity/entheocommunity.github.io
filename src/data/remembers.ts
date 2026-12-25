/*
 * What this site remembers: the one list of everything this site keeps on a visitor's device, and every word on the card
 * that the cookie at the foot of the page opens. It is one thing, whether L.E.X.I. was left open (src/lib/companion.ts),
 * or, once a visitor asks the site not to remember, that answer in its place.
 *
 * The cookie is public/cookie/cookie.js and src/styles/cookie.css, copied unchanged from my-template patterns/the-cookie.
 * Before this site keeps anything else, the name goes here first; python3 -I scripts/check-remembers.py . must print ok.
 */
const connected = /^https:\/\//.test(process.env.NEXT_PUBLIC_ASK_ENDPOINT ?? "");
const quiet = "Every file a page needs, the typefaces too, comes from this address: there are no trackers and no cookies. The cookie at the foot of the page is a drawing.";

export const remembers = {
  /* The prefix every name of this site starts with. The AstroLog and the calendar have names of their own. */
  prefix: "lexi",
  address: "entheocommunity.github.io",

  items: [
    {
      key: "lexi",
      name: "L.E.X.I. in the corner",
      text: "Whether you left L.E.X.I. open or closed, so the next page opens the same way. The calendar, the record and the reading room at this address read the same word.",
      shown: true,
    },
  ],

  answer: {
    key: "lexi-remember",
    name: "Your answer",
    text: "Kept only if you ask this site not to remember: the one word “no”. While it is there, nothing else above is kept.",
    shown: true,
  },

  /* Other pages at this same address share its storage (read from their own repositories on 24 December 2026). */
  beside: [
    {
      title: "Kept by the pages beside this one",
      lead: "The AstroLog and the calendar are separate sets of pages at this same address, so what they keep sits in the same storage.",
      items: [
        { key: "entheocommunity-astrolog", name: "How the AstroLog looks", text: "The light, the motion and the size of the words, once you choose them there, and that you have seen its welcome.", shown: false },
        { key: "entheocommunity-astrolog:visits", name: "The last visit there", text: "When those pages were last opened on this device, so they can show what is new since.", shown: false },
        { key: "entheocommunity-astrolog:remember", name: "The answer given there", text: "Kept only if you ask those pages not to remember.", shown: true },
        { key: "entheo-calendar-view", name: "The calendar's view", text: "Which view of the calendar you chose last.", shown: true },
      ],
      caveat: "The button here clears these too. The AstroLog and the calendar may keep their own again when you next use them.",
    },
  ],

  /* The only file here that touches the browser's storage. */
  writers: {
    "src/lib/companion.ts": "reads and keeps whether L.E.X.I. was left open, and only when keeping is allowed",
    "tests/companion.test.ts": "a test, with a stand-in for the storage; it is not part of the site",
  },

  /* Every file a page needs comes from this address: the typefaces are built in when the site is built. */
  loadsFrom: [],

  words: {
    label: "What this site remembers",
    title: "What this site remembers",
    lead: "What this site keeps is kept on this device, in this browser's own storage, under the names below. There is nothing else.",
    sent: connected
      ? `${quiet} One thing can leave this page: a question goes to L.E.X.I.'s helper service when you press Ask, and only then. The Ask page says what happens to it.`
      : `${quiet} Nothing you type is sent anywhere.`,
    close: "Close",
  },
};
