/*
 * The first questions on the Ask page, each with an answer kept here: the community's own sentences, quoted word for
 * word, with their pages. They come at once: no model writes them and nothing is sent. Ask gives the same answer to
 * someone who types one of these questions (`asks` lists the other ways of putting it), and to nothing else: a longer or
 * a different question goes to L.E.X.I.
 *
 * To change one: copy the page's words exactly, between "straight marks", and end the sentence with its source's
 * number. Then read the page again and set the day in read.ts. Doses, sourcing, medicine and the law are never here:
 * guard.ts answers those.
 */
import type { Source } from "../lib/ask.ts";
import { about } from "./ask.ts";

export interface Kept {
  id: string;
  question: string;
  asks: string[];
  answer: string;
  sources: Source[];
}

const SITE = "https://www.entheo.community";
const HOME = `${SITE}/`;
const ASSEMBLY = `${SITE}/events/weekly-assembly`;
const TERMS = `${SITE}/about/faqs/terminology`;
const ORDINATIONS = `${SITE}/about/faqs/ordinations`;
const HANDBOOK = "https://docs.google.com/document/d/1lqO1uW1rlbscVpJObPjRSyZyvRhXbWVWFgvMCr9bxKI/edit?usp=sharing";
const inHandbook = (section: string, page: string) => `The handbook: ${section}, page ${page}`;

/** What people come for, in the order a newcomer tends to ask. */
export const keptGroups: { title: string; items: Kept[] }[] = [
  {
    title: "New here",
    items: [
      { id: "about", question: "What is Entheo Community?", asks: [], ...about },
      {
        id: "fit",
        question: "Is it for someone like me?",
        asks: ["Is Entheo Community a good fit for me?", "Is Entheo Community for me?", "Is this for me?", "Is it for me?", "Is this for someone like me?", "Who is it for?", "Who is Entheo Community for?", "I'm new to all this. Is this for someone like me?"],
        answer: `Its own page describes "10 common archetypes of Entheo Community members" [1]: The Practitioner, The Seeker, The Event Host, The Researcher, The Advocate, The Caregiver, The Spiritual Leader, The Newcomer, The Elder and The Builder.

To the newcomer it says: "You may feel uncertain but deeply drawn to learn more." [1]

And to everyone: "If you see yourself in any of these archetypes, you will certainly find yourself belonging here with us." [1]`,
        sources: [{ title: "Is Entheo Community a Good Fit for Me?", url: `${SITE}/about/faqs/who-were-for`, quote: "Below we've listed 10 common archetypes of Entheo Community members. Do you see yourself in any of these?" }],
      },
      {
        id: "faith",
        question: "Can I keep my own religion?",
        asks: ["Do I have to give up my own religion?", "Do I have to give up my religion?", "Can I keep my religion?", "Can I keep my faith?", "Is it tied to one faith?", "Do I have to be religious?"],
        answer: `"We do not subscribe to a specific faith, but rather faith in general. Therefore, we welcome you to practice our sacraments with or alongside your existing church’s traditions if that feels in alignment for you." [1]

Its home page says it too: "We identify as an Entheist community, but we welcome and embrace the gifts of all faiths." [2]`,
        sources: [
          { title: "Why Do You Call Entheo Community a Church?", url: TERMS, quote: "It is important to note that Entheo Community does not prescribe a specific religion or set of religious doctrines, as we are a syncretic church." },
          { title: "Entheo Community: What We're Creating", url: HOME, quote: "We identify as an Entheist community, but we welcome and embrace the gifts of all faiths." },
        ],
      },
      {
        id: "church",
        question: "Why do you call it a church?",
        asks: ["Why do you call Entheo Community a church?", "Why does it call itself a church?", "Is Entheo Community a church?", "Is it a church?"],
        answer: `"In creating Entheo Community we have thought carefully about the words we use." [1]

- Familiar terms "allow people to relate our religious practice to others that have already been so widely accepted, despite our differences." [1]
- "It is important to note that Entheo Community does not prescribe a specific religion or set of religious doctrines, as we are a syncretic church." [1]

The page also gives a reason to do with the law. That part is the community's to explain, on the page itself.`,
        sources: [{ title: "Why Do You Call Entheo Community a Church?", url: TERMS, quote: "So why do we sometimes refer to Entheo Community as a church?" }],
      },
    ],
  },
  {
    title: "Coming along",
    items: [
      {
        id: "assembly",
        question: "When is the Weekly Assembly?",
        asks: ["When does the community meet?", "When do you meet?", "What time is the Weekly Assembly?", "When is the Weekly Assembly, and do I have to pay?", "Is a donation required for the Weekly Assembly?"],
        answer: `"Wednesdays, 10:30am-Noon ET" [1]. It is online, every week.

"Donation is optional and very much appreciated." [1] You can register on its page, "so that you are reminded of the event when it is about to start" [1].`,
        sources: [{ title: "Weekly Assembly", url: ASSEMBLY, quote: "Join us every week for an intimate online gathering." }],
      },
      {
        id: "assembly-what",
        question: "What happens at the Weekly Assembly?",
        asks: ["What happens at the assembly?", "What happens at the weekly assembly meeting?", "What is the Weekly Assembly?", "What is the Weekly Assembly like?"],
        answer: `"We begin each meeting with a short meditation and inspirational quote, followed by brief introductions and reflections on the quote, and finally we move into the main shares where each person is given an opportunity to go more in depth into a topic that is on their mind or heart." [1]

"Newcomers as well as members come together every Wednesday 10:30am ET to build meaningful relationships, share experiences, receive support, and get answers to all types of questions." [2]`,
        sources: [
          { title: "Weekly Assembly", url: ASSEMBLY, quote: "This meeting is a great place to meet other community members and ask questions, share experiences, or simply connect more deeply to other like-minded individuals." },
          { title: "Entheo Community: Weekly Assembly", url: HOME, quote: "Newcomers as well as members come together every Wednesday 10:30am ET to build meaningful relationships, share experiences, receive support, and get answers to all types of questions." },
        ],
      },
      {
        id: "guest",
        question: "Can I come if I'm not a member?",
        asks: ["Can I come if I am not a member?", "Can non-members come?", "Can someone who is not a member come?", "Do I have to be a member to come?", "Can I come as a guest?"],
        answer: `"Non-members are welcome to join any of the Entheo Community Public Events but must become a member to attend any events involving legally controlled sacraments." [1]

The Weekly Assembly is "a great way for newcomers to learn more about our community" [2].`,
        sources: [
          { title: "Entheo Community: Guest", url: HOME, quote: "Non-members are welcome to join any of the Entheo Community Public Events but must become a member to attend any events involving legally controlled sacraments." },
          { title: "Weekly Assembly", url: ASSEMBLY, quote: "This is a great way for newcomers to learn more about our community, as well as a fantastic way for veteran community members to stay connected to each other." },
        ],
      },
      {
        id: "events",
        question: "Where do I find events near me?",
        asks: ["Where are the events listed?", "Where can I find the events?", "Where are Entheo Community's upcoming events listed?", "What events are coming up?", "Are there events near me?"],
        answer: `The community lists them in its Event Showcase, "a full list of our events that can be filtered by state, type, audience, and more" [1].

L.E.X.I. keeps no dates of its own. This home also has [a calendar of the community's gatherings](https://entheocommunity.github.io/calendar/), in your own time zone.`,
        sources: [{ title: "Upcoming Events", url: `${SITE}/events`, quote: "Click the button to view our Event Showcase, which is a full list of our events that can be filtered by state, type, audience, and more" }],
      },
    ],
  },
  {
    title: "Taking a next step",
    items: [
      {
        id: "member",
        question: "How do I become a member?",
        asks: ["How can I become a member?", "How do I join?", "How can I join?", "How do I join Entheo Community?", "How do I become a member of Entheo Community?"],
        answer: `Through the "Become a Member" button on the community's own home page [1].

Members "gain access to a variety of facilitated individual and group ceremonies, educational workshops, talks, social gatherings, and more nationwide" [1].

Its page on beliefs adds: "It's important to be in agreement with the beliefs of any faith-based organization you join." [2]`,
        sources: [
          { title: "Entheo Community: Member", url: HOME, quote: "Become a Member to gain access to a variety of facilitated individual and group ceremonies, educational workshops, talks, social gatherings, and more nationwide." },
          { title: "What are Entheo Community's Beliefs?", url: `${SITE}/about/faqs/our-beliefs`, quote: "Our beliefs tend to be compatible with spiritual seekers of all faiths. We hope you find them meaningful for yourself, too." },
        ],
      },
      {
        id: "ordinations",
        question: "What are the three ordinations?",
        asks: ["What are the ordinations?", "What are Entheo Community's ordinations?", "What are Entheo Community's minister ordinations?", "Which ordination comes first?", "What order do the ordinations come in?"],
        answer: `They come in this order:

1. **Minister of Sacrament.** "Once you become a member you will have access to our Minister of Sacrament training." [1]
2. **Minister of Fellowship.** "Once you become a Minister of Sacrament you will have access to the Minister of Fellowship training." [1]
3. **Minister of Ceremony.** "Once you become a Minister of Fellowship you may begin the process of training as a Minister of Ceremony." [1]

The community explains each one on its ordinations page [2].`,
        sources: [
          { title: "Entheo Community: Your Path to Realization", url: HOME, quote: "Once you become a Minister of Sacrament you will have access to the Minister of Fellowship training." },
          { title: "What Are Entheo Community's Ordinations?", url: ORDINATIONS, quote: "Becoming a minister will allow you certain additional privileges, and also come with responsibilities." },
        ],
      },
      {
        id: "minister",
        question: "What do its ministers do?",
        asks: ["What do ministers do?", "What are its ministers?", "What does a minister do?", "What can a minister do that a member can't?"],
        answer: `"Our ministers are those who are allowed to perform more privileged functions within the community." [1]

- Fellowship Ministers are "trained and authorized to hold official Entheo Community events" [2].
- Ceremony Ministers are "trained and authorized to hold facilitated private & group ceremonies under the Entheo Community umbrella" [3].

Members need no ordination to come: "All members of our church are allowed to attend all church events, including facilitated ceremonies with sacrament." [4]`,
        sources: [
          { title: "Ministers", url: `${SITE}/ministers`, quote: "We have three levels of minister ordinations:" },
          { title: "Fellowship Ministers", url: `${SITE}/ministers/fellowship-ministers`, quote: "Our Fellowship Ministers are those trained and authorized to hold official Entheo Community events." },
          { title: "Ceremony Ministers", url: `${SITE}/ministers/ceremony-ministers`, quote: "A Ceremony Minister must also be a Fellowship Minister." },
          { title: "What Are Entheo Community's Ordinations?", url: ORDINATIONS, quote: "All members of our church are allowed to attend all church events, including facilitated ceremonies with sacrament." },
        ],
      },
    ],
  },
  {
    title: "How the community practices",
    items: [
      {
        id: "consent",
        question: "What is informed consent?",
        asks: ["What does the handbook say about informed consent?", "What does the handbook say about consent?"],
        answer: `"Informed consent means that everyone present during practice with sacrament clearly understands what they are agreeing to and freely chooses to participate without pressure." [1]

- "Consent should always be explicit rather than assumed. Silence or lack of objection is not consent." [1]
- "Consent can be withdrawn at any time, and that boundary must always be respected immediately." [1]`,
        sources: [{ title: inHandbook("Informed Consent", "8"), url: HANDBOOK, quote: "If there is any uncertainty, pause and ask clearly." }],
      },
      {
        id: "set-setting",
        question: "What do set and setting mean?",
        asks: ["What does the handbook say about set and setting?", "What is set and setting?"],
        answer: `- "Set = Mindset." [1]
- "Setting = Physical surroundings: Choose a space for your practice where you will be safe to allow the experience to go where it needs to go." [1]`,
        sources: [{ title: inHandbook("Set & Setting", "4"), url: HANDBOOK, quote: "You'll also want to be free of responsibility not only for the duration of the journey itself but for integration afterward." }],
      },
      {
        id: "intention",
        question: "What does the handbook say about intention?",
        asks: ["How should I set an intention before a ceremony?", "How do I set an intention?", "What does the handbook say about intentionality?"],
        answer: `"We consider the communion with mind-altering sacraments to be a spiritual practice. As such we encourage this to be a highly intentional process." [1]

"Be specific and simple with your intention. Ask Source or God earnestly for what you'd like, give gratitude for what you have, and make clear what you'd like to let go." [1]`,
        sources: [{ title: inHandbook("Intentionality", "4 and 5"), url: HANDBOOK, quote: "What awareness or new pattern would you like to carry forward from your experience?" }],
      },
      {
        id: "sacrament-word",
        question: "Why say sacrament, not medicine?",
        asks: ["Why does Entheo use the word sacrament instead of medicine?", "Why do you say sacrament instead of medicine?", "Why sacrament and not medicine?"],
        answer: `"We also use the term sacrament in the religious model instead of the term medicine, which belongs to the healthcare model." [1]

"We are just here to facilitate a connection to Source." [1]`,
        sources: [{ title: "Why Do You Call Entheo Community a Church?", url: TERMS, quote: "Words create reality. Word choice is everything." }],
      },
    ],
  },
];

export const kept: Kept[] = keptGroups.flatMap((g) => g.items);
