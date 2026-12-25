/*
 * The questions page (/faq/). Two kinds of answer, kept apart on purpose:
 *
 *   - "About this site": written by the people who set this home up, about this home only.
 *   - Everything else: Entheo Community's own public words, quoted exactly, each with the page it was read on and the
 *     day. Nothing is summarised, nothing is written in the community's voice, and nothing here goes beyond what the
 *     community's own public pages say. Where a subject is the community's to explain (law, safety, sourcing,
 *     services), the answer is a link to its own page, not a summary.
 *
 * To change an answer: change the words between the quote marks. To quote a page of theirs, copy its words exactly
 * and fill in `source` with the page's address and the day you read it.
 */

import { READ } from "./read.ts";

export interface FaqSource {
  /** The page's name, as a reader would say it. */
  label: string;
  href: string;
  /** The day the quoted words were read on that page, YYYY-MM-DD. */
  read: string;
}

export interface FaqItem {
  id: string;
  question: string;
  /** Plain words. A quoted answer is the community's own words, exactly. */
  answer: string;
  /** true when `answer` is a quotation from `source`. */
  quoted?: boolean;
  source?: FaqSource;
  /** Optional: one more of the community's own pages to read. */
  more?: { label: string; href: string };
}

export interface FaqCategory {
  id: string;
  title: string;
  /** One line under the title. */
  lead: string;
  /** A name from the icon set used by the page (see src/app/faq/page.tsx). */
  icon: "info" | "quote" | "calendar" | "users" | "book";
  /** "wine" or "leaf": the category's accent, both from the community's own site. */
  accent: "wine" | "leaf";
  items: FaqItem[];
}

const HOME = { label: "Entheo Community's home page", href: "https://www.entheo.community/", read: READ };
const FOUNDED = { label: "Why was Entheo Community founded?", href: "https://www.entheo.community/about/faqs/why-we-were-founded", read: READ };
const TERMS = { label: "Why do you call Entheo Community a church?", href: "https://www.entheo.community/about/faqs/terminology", read: READ };
const WHO = { label: "Is Entheo Community a good fit for me?", href: "https://www.entheo.community/about/faqs/who-were-for", read: READ };
const ASSEMBLY = { label: "Weekly Assembly", href: "https://www.entheo.community/events/weekly-assembly", read: READ };
const EVENTS = { label: "Events", href: "https://www.entheo.community/events", read: READ };
const ORDINATIONS = { label: "What are Entheo Community's ordinations?", href: "https://www.entheo.community/about/faqs/ordinations", read: READ };
const MINISTERS = { label: "Ministers", href: "https://www.entheo.community/ministers", read: READ };
const SACRAMENT_MINISTERS = { label: "Sacrament Ministers", href: "https://www.entheo.community/ministers/sacrament-ministers", read: READ };

export const faqIntro = {
  title: "Questions",
  lead: "About this site first. Then Entheo Community, only in its own public words, each answer with the page it comes from and the day it was read.",
  review: "Set up by a member of the community: nothing here speaks for Entheo Community, and the community decides what stays.",
  legend: "On this page",
  sourceWord: "From",
  readWord: "read",
  moreWord: "Read more on their site",
  back: "Back to the front page",
};

export const faqData: FaqCategory[] = [
  {
    id: "about-this-site",
    title: "About this site",
    lead: "What this corner of GitHub is, who set it up, and what it never does.",
    icon: "info",
    accent: "leaf",
    items: [
      {
        id: "what-is-this",
        question: "What is this site?",
        answer:
          "A quiet corner of GitHub for Entheo Community: its name, its own mark, its own first sentence, and the way to its own site. It was set up by a member of the community, Christopher W (drasticstatic on GitHub), who looks after it.",
      },
      {
        id: "speaks-for",
        question: "Does this site speak for Entheo Community?",
        answer:
          "No. Nothing here is written in the community's voice. Where a page here says what Entheo Community is, it quotes the community's own public pages word for word, and names the page and the day it was read.",
      },
      {
        id: "own-home",
        question: "Where is Entheo Community's own home?",
        answer:
          "At entheo.community. Membership, events, donations, and everything about the community, in its own words, live there.",
        more: { label: "entheo.community", href: "https://www.entheo.community/" },
      },
      {
        id: "who-set-it-up",
        question: "Who set it up?",
        answer:
          "Christopher W (drasticstatic on GitHub), a member of Entheo Community, with his helpers. He looks after it today, and an owner's seat is kept for the community whenever it wants one.",
      },
      {
        id: "why-github",
        question: "Why GitHub?",
        answer:
          "GitHub keeps files with a record of every change: who changed what, when, and why. A home here can keep the community's mark, its ways of doing things, and anything written for it, with nothing lost and every change able to be traced or undone. It does not replace the community's own site.",
      },
      {
        id: "search",
        question: "Is this site listed by search engines?",
        answer: "Not yet. It asks them not to list it, until the community says otherwise.",
      },
      {
        id: "change-it",
        question: "Can it be changed, handed over or taken down?",
        answer:
          "Yes, any of the three, with one word from the community. Every page here can be changed, the whole home can be handed to the community, or it can be closed.",
      },
      {
        id: "tracking",
        question: "Does this site track visitors?",
        answer:
          "No. No cookies, no analytics, no sign-in. A visitor's browser asks this site for its own files and nothing else.",
      },
      {
        id: "remembers",
        question: "What does this site remember?",
        answer:
          "One small thing, on your own device: whether you left L.E.X.I., the helper in the corner, open. The cookie at the foot of every page, which is a drawing, shows it, and has a button that asks this site not to remember: then only that answer is kept. Clearing this site's data in your browser removes either. The site keeps no record of who visits or what they read. The search runs in the browser, on the Ask page and in the corner alike, and a conversation lives only in the open tab and is gone when the tab closes. When L.E.X.I. is connected to its helper service, the page says so: a question goes there only when a visitor presses Ask, with up to three earlier questions from the same tab, and nothing else does. The page lists what that service does with it.",
      },
      {
        id: "ask",
        question: "What is the Ask page?",
        answer:
          "One box that searches and asks. As a visitor types, it searches this site: its questions, the handbook's deeper dives and its pages. The first questions on the page have answers kept there, in the community's own quoted words. For any other question L.E.X.I., the helper (a working name, the community's to change), answers from Entheo Community's own published words: a language model writes the answer from those words alone and names the pages it used. It is not a person. When it finds nothing it says so, and when it cannot answer, the page shows what its own copy of those words holds. On every other page L.E.X.I. rests in the corner and opens the same box.",
        more: { label: "Ask L.E.X.I.", href: "/ask/" },
      },
      {
        id: "handbook-page",
        question: "What is the handbook page?",
        answer:
          "Deeper dives into Entheo Community's own Minister of Sacrament Ordination Training Handbook, which the community publishes itself, quoted word for word in the handbook's own sections. Its practical specifics, such as doses and the guidance on authorities, stay in the handbook.",
        more: { label: "The handbook, in its own words", href: "/handbook/" },
      },
    ],
  },
  {
    id: "in-its-own-words",
    title: "Entheo Community, in its own words",
    lead: "Quoted exactly from the community's own public pages.",
    icon: "quote",
    accent: "wine",
    items: [
      {
        id: "what-is-ec",
        question: "What is Entheo Community?",
        answer:
          "Entheo Community is a nationwide fellowship of individuals for whom entheogens and nature immersion are part of a spiritual way of life.",
        quoted: true,
        source: HOME,
      },
      {
        id: "founded",
        question: "When was it founded?",
        answer:
          "… culminating on October 3, 2023 with the official ratification of Entheo Community’s founding documents and the intention to become a nationwide network of active local entheogenic communities, grounded in a religious and educational framework.",
        quoted: true,
        source: FOUNDED,
      },
      {
        id: "faiths",
        question: "Is it tied to one faith?",
        answer: "We identify as an Entheist community, but we welcome and embrace the gifts of all faiths.",
        quoted: true,
        source: HOME,
      },
      {
        id: "persuade",
        question: "Does it try to persuade anyone?",
        answer:
          "Our sacraments and beliefs are only for those who feel aligned with them; and we do not attempt to persuade anyone of our beliefs or practices.",
        quoted: true,
        source: HOME,
      },
      {
        id: "church",
        question: "Why does it call itself a church?",
        answer:
          "So why do we sometimes refer to Entheo Community as a church? … they can lead people to think we are a Christian church when really we’re a syncretic church. … We also use the term sacrament in the religious model instead of the term medicine, which belongs to the healthcare model.",
        quoted: true,
        source: TERMS,
      },
      {
        id: "who-for",
        question: "Who is it for?",
        answer: "Below we've listed 10 common archetypes of Entheo Community members.",
        quoted: true,
        source: WHO,
        more: { label: "the ten archetypes, on their page", href: "https://www.entheo.community/about/faqs/who-were-for" },
      },
    ],
  },
  {
    id: "gatherings",
    title: "Gatherings",
    lead: "When and where the community meets, as its own pages list it.",
    icon: "calendar",
    accent: "leaf",
    items: [
      {
        id: "assembly",
        question: "When does the community meet?",
        answer:
          "Wednesdays, 10:30am-Noon ET … Join us every week for an intimate online gathering. … We begin each meeting with a short meditation and inspirational quote, followed by brief introductions and reflections on the quote, and finally we move into the main shares where each person is given an opportunity to go more in depth into a topic that is on their mind or heart.",
        quoted: true,
        source: ASSEMBLY,
      },
      {
        id: "guests",
        question: "Can someone who is not a member come?",
        answer:
          "Non-members are welcome to join any of the Entheo Community Public Events but must become a member to attend any events involving legally controlled sacraments.",
        quoted: true,
        source: HOME,
      },
      {
        id: "events-list",
        question: "Where are the events listed?",
        answer:
          "Click the button to view our Event Showcase, which is a full list of our events that can be filtered by state, type, audience, and more",
        quoted: true,
        source: EVENTS,
        more: { label: "Events, on their site", href: "https://www.entheo.community/events" },
      },
    ],
  },
  {
    id: "membership-and-ordination",
    title: "Membership and ordination",
    lead: "The paths the community's own pages describe.",
    icon: "users",
    accent: "wine",
    items: [
      {
        id: "members",
        question: "What may members attend?",
        answer: "All members of our church are allowed to attend all church events, including facilitated ceremonies with sacrament.",
        quoted: true,
        source: ORDINATIONS,
      },
      {
        id: "ministers",
        question: "What are its ministers?",
        answer:
          "Our ministers are those who are allowed to perform more privileged functions within the community. We have three levels of minister ordinations:",
        quoted: true,
        source: MINISTERS,
        more: { label: "Sacrament, Fellowship and Ceremony Ministers, on their site", href: "https://www.entheo.community/ministers" },
      },
      {
        id: "sacrament-minister-training",
        question: "What does the first ordination's training cover?",
        answer:
          "safe sourcing, handling, storage and transport; as well as proper dosing, personal & medical safety, intentional ceremonial practice, aligned terminology, interaction with law enforcement, emergency preparedness, ethics and informed consent",
        quoted: true,
        source: SACRAMENT_MINISTERS,
        more: { label: "Become a Member, on their site", href: "https://www.entheo.community/" },
      },
    ],
  },
  {
    id: "read-more",
    title: "Read more, on their own site",
    lead: "These subjects are the community's to explain. They are linked here, never summarised.",
    icon: "book",
    accent: "leaf",
    items: [
      {
        id: "their-faqs",
        question: "Where are the community's own answers?",
        answer:
          "Entheo Community keeps its own questions and answers on its site: who it is for, why it was founded, its beliefs, protections and safety, legal concerns, terminology, ordinations and sourcing. Read them there, in the community's own words.",
        more: { label: "Entheo Community's FAQs", href: "https://www.entheo.community/about/faqs" },
      },
      {
        id: "contact",
        question: "How do I reach the community?",
        answer: "Through its own contact page.",
        more: { label: "Contact, on their site", href: "https://www.entheo.community/contact" },
      },
    ],
  },
];
