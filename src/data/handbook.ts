/*
 * The handbook page (/handbook/): deeper dives, quoted word for word from Entheo Community's own Minister of
 * Sacrament Ordination Training Handbook, in the handbook's own sections. Entheo publishes the handbook itself: its page
 * "How is Entheo Community's Sacrament Sourced?" links it as "Sacrament Carrier Handbook" (a public document, read on
 * 2026-12-17). Every quotation below was checked, character for character, against that public text.
 *
 * What stays in the handbook, named and pointed to, never repeated here: doses and the sacrament pages, the steps for
 * storage and transport, the table of words, and the guidance on speaking with authorities and on court appearances.
 * The order of the sections follows the subjects of the Sacrament Minister Ordination Assessment (ceremony and
 * intentionality, safety, ethics and consent, storage and transport, terminology, legal, the sacraments); nothing
 * else from the assessment is here.
 *
 * To change an answer: copy the handbook's words exactly, and keep `section` and `page` true to it.
 */

import { READ } from "./read.ts";

export interface HandbookItem {
  id: string;
  question: string;
  /** The handbook's own sentences, each quoted exactly. */
  quotes: string[];
  /** The handbook's section the quotes come from, as its table of contents names it. */
  section: string;
  page: number;
}

export interface HandbookCategory {
  id: string;
  title: string;
  lead: string;
  icon: "role" | "ceremony" | "safety" | "consent" | "storage" | "words" | "rights" | "sacraments";
  accent: "wine" | "leaf";
  items: HandbookItem[];
  /** What stays in the handbook, said plainly. */
  note?: string;
}

export const handbookSource = {
  title: "Minister of Sacrament Ordination Training Handbook",
  href: "https://docs.google.com/document/d/1lqO1uW1rlbscVpJObPjRSyZyvRhXbWVWFgvMCr9bxKI/edit?usp=sharing",
  read: READ,
  /** Where Entheo links it from, publicly. */
  linkedFrom: {
    label: "How is Entheo Community's Sacrament Sourced?",
    href: "https://www.entheo.community/about/faqs/sourcing",
    as: "Sacrament Carrier Handbook",
  },
};

export const handbookIntro = {
  title: "The handbook, in its own words",
  lead: "Deeper dives into Entheo Community's own Minister of Sacrament Ordination Training Handbook, quoted word for word, in the handbook's own sections. Its practical specifics stay in the handbook.",
  legend: "Sections",
  fromWord: "From the handbook",
  pageWord: "page",
};

export const handbookData: HandbookCategory[] = [
  {
    id: "the-role",
    title: "The Sacrament Minister's role",
    lead: "What the first ordination is, and what it is not.",
    icon: "role",
    accent: "wine",
    items: [
      {
        id: "role-certifies",
        question: "What does the first ordination certify?",
        quotes: ["The Sacrament Minister ordination certifies that you have been trained in the safe handling and personal use of sacrament."],
        section: "Scope of the Sacrament Minister Role",
        page: 3,
      },
      {
        id: "role-not",
        question: "What does it not allow?",
        quotes: ["Until those ordinations are received, the Sacrament Minister role should be understood as personal practice and peer exchange only among equally trained ministers."],
        section: "Scope of the Sacrament Minister Role",
        page: 3,
      },
    ],
  },
  {
    id: "ceremony",
    title: "Ceremony and intentionality",
    lead: "How the handbook frames the practice.",
    icon: "ceremony",
    accent: "leaf",
    items: [
      {
        id: "ceremony-practice",
        question: "How does the handbook frame the practice?",
        quotes: ["We consider the communion with mind-altering sacraments to be a spiritual practice. As such we encourage this to be a highly intentional process."],
        section: "Intentionality",
        page: 4,
      },
      {
        id: "ceremony-set-setting",
        question: "What do set and setting mean?",
        quotes: ["Set = Mindset.", "Setting = Physical surroundings: Choose a space for your practice where you will be safe to allow the experience to go where it needs to go."],
        section: "Set & Setting",
        page: 4,
      },
    ],
  },
  {
    id: "safety",
    title: "Safety",
    lead: "Sourcing, personal and medical safety, and emergencies, in the handbook's general terms.",
    icon: "safety",
    accent: "wine",
    items: [
      {
        id: "safety-sourcing",
        question: "What is safe sourcing?",
        quotes: ["Safe sourcing comes down to two parts: Trusting your source and testing your materials."],
        section: "Safe Sourcing",
        page: 3,
      },
      {
        id: "safety-personal",
        question: "What about personal and medical safety?",
        quotes: ["Be aware of drug interactions and contraindications.", "If you are at all in doubt, please reach out to us and we can answer any questions."],
        section: "Personal & Medical Safety",
        page: 4,
      },
      {
        id: "safety-emergency",
        question: "And in an emergency?",
        quotes: ["Make sure you have someone you can turn to in case of an emergency.", "The Fireside Hotline (62-FIRESIDE) is a great number to have programmed into your phone."],
        section: "Emergency Preparedness",
        page: 4,
      },
    ],
    note: "If someone is in danger right now, call your local emergency services (911 in the United States).",
  },
  {
    id: "consent",
    title: "Ethics and consent",
    lead: "The care a minister owes everyone else in the room.",
    icon: "consent",
    accent: "leaf",
    items: [
      {
        id: "consent-whose-safety",
        question: "Whose safety does a minister hold?",
        quotes: ["A Minister of Sacrament carries the responsibility of helping maintain a culture of safety, respect, and personal sovereignty."],
        section: "Consent, Ethics, and Safety with Others",
        page: 8,
      },
      {
        id: "consent-informed",
        question: "What is informed consent?",
        quotes: [
          "Informed consent means that everyone present during practice with sacrament clearly understands what they are agreeing to and freely chooses to participate without pressure.",
          "Consent should always be explicit rather than assumed. Silence or lack of objection is not consent.",
          "Consent can be withdrawn at any time, and that boundary must always be respected immediately.",
        ],
        section: "Informed Consent",
        page: 8,
      },
      {
        id: "consent-hold-space",
        question: "What is a minister's role beside someone else's journey?",
        quotes: [
          "A minister’s role is to hold space, not to guide or control another person’s internal process.",
          "You may create a safe container, but do not attempt to manage someone else's journey.",
        ],
        section: "Suggestibility; Respecting Personal Autonomy",
        page: 9,
      },
      {
        id: "consent-power",
        question: "What about power dynamics?",
        quotes: ["Be transparent about your role and training level."],
        section: "Power Dynamics",
        page: 9,
      },
      {
        id: "consent-culture",
        question: "How is a culture of safety made?",
        quotes: ["Safe environments are created through shared expectations and clear communication."],
        section: "Creating a Culture of Safety",
        page: 10,
      },
    ],
  },
  {
    id: "storage",
    title: "Storage and transport",
    lead: "The principle, in the handbook's words.",
    icon: "storage",
    accent: "wine",
    items: [
      {
        id: "storage-principle",
        question: "What is the principle?",
        quotes: ["We must ensure that nobody gains access to sacrament accidentally; that all movement of sacrament in and out of its storage places is intentional."],
        section: "Safe Storage & Transport",
        page: 3,
      },
    ],
    note: "The handbook's practical steps for storage and transport stay in the handbook.",
  },
  {
    id: "terminology",
    title: "Terminology",
    lead: "Why words matter to the community.",
    icon: "words",
    accent: "leaf",
    items: [
      {
        id: "terminology-why",
        question: "Why do words matter here?",
        quotes: ["Our terminology is formal, respectful, and above all, accurate.", "Nobody is going to rebuke you if you use the wrong word, but being mindful of our speech is important."],
        section: "Terminology",
        page: 6,
      },
    ],
    note: "The handbook's table of words to prefer stays in the handbook. Entheo's own public page on terminology is on the Questions page.",
  },
  {
    id: "rights",
    title: "Protecting your rights",
    lead: "What the section is for. Not legal advice.",
    icon: "rights",
    accent: "wine",
    items: [
      {
        id: "rights-purpose",
        question: "What is this section for?",
        quotes: [
          "Much of the instruction provided in this document is designed to help you ensure that you are in alignment with safe and sincere religious practice while handling and exchanging scheduled substances, so that you are lawfully protected under the First Amendment and RFRA.",
        ],
        section: "Protecting Your Rights",
        page: 5,
      },
    ],
    note: "Not legal advice. The handbook's guidance on speaking with authorities, and its note on court appearances, are for ministers to read in the handbook itself; this page does not restate them.",
  },
  {
    id: "sacraments",
    title: "Sacrament-specific safe use",
    lead: "Named here; read in the handbook.",
    icon: "sacraments",
    accent: "leaf",
    items: [],
    note: "The handbook gives each sacrament its own pages: MDMA & MDA, Psilocybin Mushrooms, Ketamine, LSD, DMT, 2C-B and Cannabis, each with its overview and effects, appearance, dosing, contraindications, caveats and where to read more. They stay in the handbook. This page names them and does not repeat them.",
  },
];
