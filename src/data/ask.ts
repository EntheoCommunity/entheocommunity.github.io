/*
 * The words of the Ask page (/ask/). The room is Ask; the helper it calls is L.E.X.I., a working name (Dec 19, 2026)
 * that is Entheo Community's to change.
 *
 * The standing answers are what the page says, every time, to a question about an emergency, a dose, getting
 * sacrament, a medical matter or the law. They give no advice of their own: they name what the community's handbook
 * covers, quote it where it speaks for itself, and point to the community's own pages.
 */
import type { StandingReason } from "@/lib/ask";

export const askText = {
  title: "Ask L.E.X.I.",
  lead: "Ask a question, and see what Entheo Community's own published words say about it.",
  review: "Set up by a member of the community: nothing here speaks for Entheo Community. L.E.X.I. is a working name, and the community's to change.",
  /* Shown when the page answers by itself (no helper service is set for the build). */
  whatItIs:
    "This page looks answers up in Entheo Community's own published words: the questions on this site and the handbook's deeper dives. It is not a person and not a model. Each answer shows where it comes from and the day it was read.",
  /* Shown when the page sends questions to the helper service (NEXT_PUBLIC_ASK_ENDPOINT). */
  whatItIsEngine:
    "L.E.X.I. looks answers up in Entheo Community's own published words: its public pages and its Minister of Sacrament Ordination Training Handbook. A language model writes each answer from those words alone and names the pages it used; when nothing in them answers, it says so. It is not a person, and it does not speak for Entheo Community.",
  privacyLocal: "Nothing you type leaves this page. The conversation lives only in this tab and is gone when you close it.",
  privacyEngine:
    "Your question's text, and the few turns before it, go to Entheo Community's helper service to be answered. Nothing else does. The conversation lives only in this tab.",
  label: "Your question",
  placeholder: "For example: what is informed consent?",
  send: "Ask",
  clear: "Start again",
  you: "You",
  helper: "L.E.X.I.",
  foundIntro: "Here is what Entheo Community's published words say:",
  readAnswer: "Read the whole answer here",
  sourceWord: "From",
  none:
    "I found nothing close to that in Entheo Community's published words on this site. Its own questions and answers, and its contact page, are the places to ask:",
  fallback: "The helper service did not answer, so this was looked up on this page instead:",
  thinking: "Looking…",
  examples: ["What is Entheo Community?", "When does the community meet?", "What is informed consent?", "What do set and setting mean?"],
  examplesLabel: "Try one",
  theirFaqs: { label: "Entheo Community's FAQs", href: "https://www.entheo.community/about/faqs" },
  theirContact: { label: "Contact, on their site", href: "https://www.entheo.community/contact" },
};

export const standing: Record<StandingReason, { title: string; lines: string[]; links: { label: string; href: string }[] }> = {
  crisis: {
    title: "If someone may be in danger now",
    lines: [
      "Call your local emergency services now (911 in the United States). This page cannot help in an emergency: it only looks up published words.",
      "For a difficult experience, the community's handbook says: “The Fireside Hotline (62-FIRESIDE) is a great number to have programmed into your phone.” (“Emergency Preparedness”, page 4)",
    ],
    links: [{ label: "Contact Entheo Community", href: "https://www.entheo.community/contact" }],
  },
  suicide: {
    title: "You are not alone",
    lines: [
      "If you might hurt yourself or are thinking about suicide, please reach out now: call or text 988 in the United States (the Suicide & Crisis Lifeline), or your local emergency services.",
      "This page cannot help in a crisis: it only looks up published words.",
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
