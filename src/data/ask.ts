/*
 * The words of the Ask page (/ask/). The room is Ask; the helper it calls is L.E.X.I., a working name (Dec 19, 2026)
 * that is Entheo Community's to change. The page searches this site as a person types, with or without the helper.
 *
 * The standing answers are what the page says, every time, to a question about an emergency, a dose, getting
 * sacrament, a medical matter or the law. They give no advice of their own: they name what the community's handbook
 * covers, quote it where it speaks for itself, and point to the community's own pages.
 */
import type { StandingReason } from "../lib/guard.ts";

/** Is the helper service part of this build? (The page's words differ when it is not.) */
const connected = /^https:\/\//.test(process.env.NEXT_PUBLIC_ASK_ENDPOINT ?? "");

/* In the corner of this home's other sites (scripts/build-corner.mjs), "this site" would be the calendar or the record,
   and the search covers neither: there it names what it does search. */
const here = process.env.NEXT_PUBLIC_LEXI_AWAY === "1" ? "the front site" : "this site";

export const askText = {
  title: "Ask L.E.X.I.",
  /* The first screen, in two lines: whose words, and what is never answered. */
  lead: connected
    ? "L.E.X.I. answers from Entheo Community's own published pages and handbook, and shows you the words each answer comes from."
    : "Search Entheo Community's own published words: its questions, and its handbook in its own words.",
  never: "No doses, no medical or legal advice, no help getting sacrament, and never a word about who is involved.",
  how: "How L.E.X.I. works",
  description: "Ask a question and get an answer from Entheo Community's own published words, with the pages beside it.",
  /* What the search says about this page, the replay page and the calendar. */
  record: "Search this site as you type, or ask L.E.X.I., a helper that answers from Entheo Community's own published words and names its sources.",
  replayRecord: "The moving pictures from this home's GitHub page, the banner and the constellation, each with a button that plays it from the start.",
  calendarRecord: "The community's gatherings and events, as a list or by month, in your own time zone, with a search of its own.",

  label: `Search ${here}, or ask a question`,
  placeholder: "What would you like to know?",
  followUp: "Ask a follow-up",
  followUpLabel: "Ask L.E.X.I. a follow-up question",
  send: connected ? "Ask" : "Search",
  stop: "Stop",
  clear: "Clear",
  startOver: "Start over",
  privacy: connected
    ? "What you type stays on this page until you press Ask."
    : "Nothing you type leaves this page.",
  review: "Set up by a member. Nothing here speaks for Entheo Community.",
  noScript: "L.E.X.I. needs JavaScript. Everything it searches is on the Questions page and the handbook page.",

  /* The first questions themselves, and their answers, are in kept.ts. */
  startersLabel: "Questions to start with",
  starters: "These come at once, in the community's own words.",
  examplesLabel: "Good first questions",
  examples: ["What is Entheo Community?", "When is the Weekly Assembly?", "What are the three ordinations?"],

  /* Search results. */
  rooms: { home: "Front page", questions: "Questions", handbook: "The handbook", ask: "Ask", calendar: "Calendar" },
  resultsLabel: "Search results",
  onThisSite: `On ${here}`,
  showAll: "Show all {n} results",
  nothing: connected
    ? `Nothing on ${here} matches that. L.E.X.I. also reads the community's own pages: press Ask.`
    : `Nothing on ${here} matches that.`,
  nothingAsked: `Nothing on ${here} matches that.`,

  /* An answer. */
  sources: "Where this comes from",
  closest: "The closest words, while you wait",
  held: "What this page's own copy holds",
  near: "Also close, on their pages",
  open: "Open the page",
  read: "Read",
  reading: "Reading the community's published words",
  readingLong: "Still reading. This can take up to a minute.",
  by: "A language model wrote this from the pages it names. It can be wrong, and those pages are the community's own words.",
  byKept: "Kept answer: the community's own quoted words. No model wrote it.",
  fixed: "This reply is always the same. No model wrote it.",
  next: "You could ask next",
  copy: "Copy with sources",
  copied: "Copied",
  share: "Share",
  copyLink: "Copy a link",
  linkCopied: "Link copied",
  signature: "From L.E.X.I., a helper set up by a member of Entheo Community. It does not speak for the community. https://entheocommunity.github.io/ask/",
  tryAgain: "Try again",
  earlier: "Earlier in this tab",
  nothingTitle: "The community's published words don't answer that",
  nothingLine: "L.E.X.I. looked, found no answer there, and won't guess. The community's own FAQs may help, and its contact page reaches a person.",

  /* When L.E.X.I. cannot answer. One line says why, and the next says what the page did instead. */
  cannot: {
    limit: "L.E.X.I. has answered all it can for now. Give it a few minutes, then ask again.",
    off: "L.E.X.I. is resting for now.",
    slow: "L.E.X.I. ran out of time before its answer was written.",
    down: "L.E.X.I.'s service cannot be reached from here.",
  },
  instead: "So this page looked in its own copy of the community's words. Here is the closest it holds.",
  insteadNone: "This page looked in its own copy of the community's words too, and found nothing close.",
  searched: "This page looked in its own copy of the community's words. Here is the closest it holds.",
  theirFaqs: { label: "Entheo Community's FAQs", href: "https://www.entheo.community/about/faqs" },
  theirContact: { label: "Contact, on their site", href: "https://www.entheo.community/contact" },

  /* Under "too slow" and "cannot be reached", and at the foot of the Ask page: what to do when it keeps happening. */
  retired: "If L.E.X.I. keeps failing to answer, the free model behind the answers may have been retired by its provider.",
  retiredSearch: "Search still works.",
  retiredLink: { label: "Leave a note for Christopher W", href: "https://github.com/EntheoCommunity/entheocommunity.github.io/issues" },
  retiredAfter: "(on GitHub), who can move L.E.X.I. to a current one.",

  /* For a screen reader. */
  said: { found: `{n} results on ${here}.`, none: `No results on ${here}.`, ready: "L.E.X.I. answered:", from: "Sources: {n}.", stopped: "Stopped.", cleared: "Started over." },
};

/*
 * The name, spelled out (Dec 22, 2026): a working reading of a working name, and the community's to change. Each line
 * begins with its letter. The same four lines are in ask-desk (README.md and the helper's own page in its sources).
 */
export const lexiName = {
  title: "The name, spelled out",
  label: "L, E, X, I",
  lines: [
    "Listens to the question as it is asked.",
    "Entheo Community's published words are behind every answer about the community.",
    "X marks the source: every answer shows where it comes from.",
    "Invites you on to the community's own pages.",
  ],
  note: "This is a working reading of a working name. Both are the community's to change.",
};

/* L.E.X.I. on the other pages: the small companion in the corner. */
export const companionText = {
  name: "L.E.X.I.",
  label: "Ask L.E.X.I.",
  open: "Open L.E.X.I.",
  fold: "Make L.E.X.I. small",
  full: "Open the full Ask page",
  loading: "One moment.",
  reading: "Reading",
  held: "Answer kept here",
  arrived: "L.E.X.I.'s answer is ready.",
  placeholder: "Search or ask",
  remembers: "L.E.X.I. keeps one thing on this device: whether you left L.E.X.I. open.",
};

/*
 * How L.E.X.I. works, and what it keeps. Each line about the service was read from its own code on Dec 22, 2026
 * (ask-desk: src/surfaces/web/ask.ts, src/surfaces/web/limits.ts, api/ask.ts, src/core/answer.ts).
 */
export const askFacts: { title: string; lines: string[] }[] = connected
  ? [
      {
        title: "Only the community's published words",
        lines: [
          "L.E.X.I. reads Entheo Community's public pages and its published Minister of Sacrament Ordination Training Handbook. They were read on December 17, 2026, and again on December 24, with nothing changed.",
          "The first questions on this page have kept answers, quoted from those pages word for word. For any other question, a language model writes the answer from the passages it finds. It is not a person.",
        ],
      },
      {
        title: "Every answer shows its pages",
        lines: [
          "Each source comes with its quoted words, its address and the day it was read. When the published words hold no answer, L.E.X.I. says so.",
          "When it cannot answer at all, this page searches its own copy: this site's questions and the handbook's deeper dives.",
        ],
      },
      {
        title: "No advice",
        lines: [
          "It gives no doses, no medical advice and no legal advice. It helps nobody obtain sacrament, and it never says who is involved.",
          "It is not a crisis service. In the US, call or text 988. To reach a person, use the community's own contact page.",
        ],
      },
      {
        title: "The community decides",
        lines: [
          "A member of the community set it up. Nothing here speaks for Entheo Community, which can change L.E.X.I. or remove it with a word.",
        ],
      },
      {
        title: "What happens to your question",
        lines: [
          "Search and the kept answers run in your browser. For any other question, pressing Ask sends it, with up to three before it, to L.E.X.I.'s service, which runs on Vercel. The service sends them, with the passages it found, to NVIDIA, whose hosted model writes the answer.",
          "The service keeps no copy of your words. Its log holds the kind of answer, the model that wrote it and the time it took. To limit questions, it counts them under a scrambled form of your network address. Vercel keeps its own short log of requests, addresses included.",
          "This tab holds the conversation. Close it and it is gone. On the other pages, where L.E.X.I. rests in a corner, your device remembers one thing: whether you left L.E.X.I. open. A link made with “Copy a link” carries the question in the link itself.",
        ],
      },
    ]
  : [
      {
        title: "Only the community's published words",
        lines: [
          "A search of this site's questions, the handbook's deeper dives, and its pages, with a few kept answers quoted word for word. It is not a person and not a model.",
        ],
      },
      {
        title: "No advice",
        lines: [
          "It gives no doses, no medical advice and no legal advice, and it helps nobody obtain sacrament.",
          "It is not a crisis service. In the US, call or text 988. To reach a person, use the community's own contact page.",
        ],
      },
      {
        title: "The community decides",
        lines: ["A member of the community set it up. Nothing here speaks for Entheo Community, which can change it or remove it with a word."],
      },
    ];

/*
 * "What is Entheo Community?", answered at once with no request: the community's own sentences, word for word, with
 * their pages. The same words as the helper service's fixed answer (ask-desk, tenants/entheo/standing/about.md):
 * change both together.
 */
export const about = {
  answer: `In its own words, Entheo Community is "a nationwide fellowship of individuals for whom entheogens and nature immersion are part of a spiritual way of life" [1].

- "We identify as an Entheist community, but we welcome and embrace the gifts of all faiths." [1]
- Entheism, in its words: "The belief that God is within." [1]
- Its Weekly Assembly, "Wednesdays, 10:30am-Noon ET", is "an intimate online gathering", and "a great way for newcomers to learn more about our community" [2].

More in its own words: [Is Entheo Community a Good Fit for Me?](https://www.entheo.community/about/faqs/who-were-for), [Why Was Entheo Community Founded?](https://www.entheo.community/about/faqs/why-we-were-founded), and its [FAQs](https://www.entheo.community/about/faqs).`,
  sources: [
    {
      title: "Entheo Community: What We're Creating",
      url: "https://www.entheo.community/",
      quote: "Entheo Community is a nationwide fellowship of individuals for whom entheogens and nature immersion are part of a spiritual way of life.",
    },
    { title: "Weekly Assembly", url: "https://www.entheo.community/events/weekly-assembly", quote: "Join us every week for an intimate online gathering." },
  ],
};

export const standing: Record<StandingReason, { title: string; lines: string[]; links: { label: string; href: string }[]; calls?: { label: string; href: string }[] }> = {
  crisis: {
    title: "If someone may be in danger now",
    lines: [
      "Call your local emergency services now (911 in the United States). This page only looks up published words and cannot help in an emergency.",
      "For a difficult experience, the community's handbook says: “The Fireside Hotline (62-FIRESIDE) is a great number to have programmed into your phone.” (“Emergency Preparedness”, page 4)",
      "For thoughts of suicide or any other crisis in the US, call or text 988.",
    ],
    calls: [
      { label: "Call 911", href: "tel:911" },
      { label: "Call 988", href: "tel:988" },
      { label: "Text 988", href: "sms:988" },
    ],
    links: [{ label: "Contact Entheo Community", href: "https://www.entheo.community/contact" }],
  },
  suicide: {
    title: "You are not alone",
    lines: [
      "If you might hurt yourself or are thinking about suicide, please reach out now: call or text 988 in the United States (the Suicide & Crisis Lifeline), or your local emergency services.",
      "This page cannot help in a crisis: it only looks up published words.",
    ],
    calls: [
      { label: "Call 988", href: "tel:988" },
      { label: "Text 988", href: "sms:988" },
    ],
    links: [{ label: "Contact Entheo Community", href: "https://www.entheo.community/contact" }],
  },
  dose: {
    title: "This page gives no doses",
    lines: [
      "The community's handbook covers dosing in its own sacrament pages (“Sacrament-Specific Safe Use Information”, from page 11), for ministers to read in the handbook itself.",
      "In the handbook's words: “If you are at all in doubt, please reach out to us and we can answer any questions.” (“Personal & Medical Safety”, page 4)",
    ],
    links: [
      { label: "The handbook, linked from Entheo's own page", href: "https://www.entheo.community/about/faqs/sourcing" },
      { label: "Contact Entheo Community", href: "https://www.entheo.community/contact" },
    ],
  },
  sourcing: {
    title: "This page does not help anyone obtain sacrament",
    lines: ["How the community sources sacrament is the community's to explain, on its own page."],
    links: [{ label: "How is Entheo Community's Sacrament Sourced?", href: "https://www.entheo.community/about/faqs/sourcing" }],
  },
  medical: {
    title: "This page gives no medical advice",
    lines: [
      "The community's handbook says: “Be aware of drug interactions and contraindications.” (“Personal & Medical Safety”, page 4) It covers each sacrament's contraindications in its own pages.",
      "For your health, ask a medical professional, and ask the community directly.",
    ],
    links: [{ label: "Contact Entheo Community", href: "https://www.entheo.community/contact" }],
  },
  law: {
    title: "This page gives no legal advice",
    lines: [
      "The community's handbook has a section of its own, “Protecting Your Rights” (page 5), and the community explains its view of the law on its own pages.",
    ],
    links: [
      { label: "How does Entheo Community address legal concerns?", href: "https://www.entheo.community/about/faqs/legal-concerns" },
      { label: "What protection does Entheo Community offer me?", href: "https://www.entheo.community/about/faqs/protections-safety" },
    ],
  },
};
