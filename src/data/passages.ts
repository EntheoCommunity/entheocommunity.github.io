/*
 * The page's own small copy: single sentences from the community's public pages, quoted word for word, that L.E.X.I.'s
 * page can show while an answer is on its way, or when none comes. Together with the quotations on the Questions page, on
 * the handbook page and in kept.ts, this is everything it holds. Never whole pages: the community's site has those.
 *
 * `finds` lists plain words a visitor might use for the same thing. They are searched and never shown.
 */
const SITE = "https://www.entheo.community";
const HOME = { title: "Entheo Community", url: `${SITE}/` };
const ORDINATIONS = { title: "What Are Entheo Community's Ordinations?", url: `${SITE}/about/faqs/ordinations` };
const ASSEMBLY = { title: "Weekly Assembly", url: `${SITE}/events/weekly-assembly` };
const WHO = { title: "Is Entheo Community a Good Fit for Me?", url: `${SITE}/about/faqs/who-were-for` };

export interface Passage {
  title: string;
  url: string;
  quote: string;
  finds: string;
}

export const passages: Passage[] = [
  { ...HOME, quote: "Become a Member to gain access to a variety of facilitated individual and group ceremonies, educational workshops, talks, social gatherings, and more nationwide.", finds: "join joining membership sign up cost price fee benefits" },
  { ...HOME, quote: "Non-members are welcome to join any of the Entheo Community Public Events but must become a member to attend any events involving legally controlled sacraments.", finds: "guest visitor friend partner bring attend come along open ceremony" },
  { ...HOME, quote: "We believe in the existence of a transcendent and divine presence that is the source of, and is manifest in, all that exists in the physical and nonphysical world.", finds: "belief beliefs god faith religion spirit believe" },
  { ...HOME, quote: "It cannot be named, though we can relate to its aspects using terms such as God, Source, Creator, Spirit, or Universe.", finds: "belief beliefs believe" },
  { ...HOME, quote: "This religious practice of cultivating inner awareness to connect to Source is called Entheism: The belief that God is within.", finds: "entheist meaning belief believe" },
  { ...HOME, quote: "Our sacraments and beliefs are only for those who feel aligned with them; and we do not attempt to persuade anyone of our beliefs or practices.", finds: "convert pressure cult recruit leave believe" },
  { ...HOME, quote: "Even those who choose to practice with our sacraments may also choose to stop doing so at any point, just as followers of any tradition or modality may choose to stop when they feel they have outgrown their need for that practice.", finds: "leave quit stop cult pressure" },
  { ...HOME, quote: "Our sacraments are the practices by which we alter and explore the consciousness in order to achieve a deeper awareness of our true nature.", finds: "sacrament meaning practice" },
  { ...ASSEMBLY, quote: "Join us every week for an intimate online gathering.", finds: "meeting meet zoom remote gather when where weekly" },
  { ...ASSEMBLY, quote: "We begin each meeting with a short meditation and inspirational quote, followed by brief introductions and reflections on the quote", finds: "happens expect assembly gathering like" },
  { ...ASSEMBLY, quote: "Donation is optional and very much appreciated.", finds: "cost price pay fee free money charge expensive assembly" },
  { title: "Upcoming Events", url: `${SITE}/events`, quote: "Click the button to view our Event Showcase, which is a full list of our events that can be filtered by state, type, audience, and more", finds: "gathering near nearby local city area calendar dates when retreat workshop ceremony" },
  { title: "Upcoming Events", url: `${SITE}/events`, quote: "You can also see our upcoming events on Meetup if you prefer.", finds: "near local gathering" },
  { ...WHO, quote: "You may feel uncertain but deeply drawn to learn more.", finds: "newcomer beginner new first time nervous someone like me" },
  { ...WHO, quote: "You’re supporting someone you love on their spiritual or entheogenic journey.", finds: "caregiver partner family friend husband wife loved" },
  { title: "Fellowship Ministers", url: `${SITE}/ministers/fellowship-ministers`, quote: "A Fellowship Minister sustains a regularly-meeting group of people in their area (or online) by offering regular weekly or monthly events for their fellowship.", finds: "local group start host lead" },
  { title: "Ceremony Ministers", url: `${SITE}/ministers/ceremony-ministers`, quote: "Our Ceremony Ministers are those trained and authorized to hold facilitated private & group ceremonies under the Entheo Community umbrella.", finds: "facilitator guide leads happens" },
  { ...ORDINATIONS, quote: "All members of our church are allowed to attend all church events, including facilitated ceremonies with sacrament.", finds: "member membership ceremony come" },
  { ...ORDINATIONS, quote: "The ordination process begins with selecting a mentor from among Entheo Community's Ministers of Ceremony.", finds: "become ceremony minister training long take start" },
  { ...ORDINATIONS, quote: "You will shadow and co-facilitate six journeys each with increasing levels of responsibility, so that you can learn through direct experience.", finds: "become ceremony minister training long take" },
];
