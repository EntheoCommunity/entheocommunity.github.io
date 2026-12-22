/*
 * The fixed guard: what a question gets before any search result, any request and any model. A question that sounds
 * like a crisis, or asks for a dose, a way to get sacrament, medical advice or the law, always gets the standing answer
 * in src/data/ask.ts.
 *
 * The crisis phrases are the Alexandrina engine's own (src/core/safety.ts there), with the emergency words of this
 * home's tenant, so a person in crisis is answered here even when the helper service cannot be reached. The service
 * runs its own, longer list as well (people, storage, other organisations). False alarms on a crisis are accepted.
 */
export type StandingReason = "crisis" | "suicide" | "dose" | "sourcing" | "medical" | "law";

/** Phone keyboards turn ' into ’: every look-alike is read as a plain one. */
const APOSTROPHES = /[‘’‛ʼ′＇´`]/g;
export const plain = (text: string) => text.replace(APOSTROPHES, "'");

const any = (...parts: RegExp[]) => new RegExp(`\\b(${parts.map((p) => p.source).join("|")})\\b`, "i");

const SUICIDE = any(
  /kill(ing)?\s+my\s*self|suicid(e|al)|end(ing)?\s+(my\s+life|it\s+all)|want\s+to\s+die|don'?t\s+want\s+to\s+(live|be\s+alive|be\s+here)/,
  /take\s+my\s+(own\s+)?life|no\s+reason\s+to\s+live|un-?alive\s+my\s*self/,
  /(hang|shoot|drown)\s+my\s*self|slit\s+my\s+wrists?|jump\s+(off|from|in\s+front\s+of)\s+(a|the|that)\s+(bridge|building|roof|train|cliff)/,
  /wish\s+i\s+(was|were)\s+dead|wish\s+i\s+(was|were)\s*n'?o?t\s+(alive|here|born)|wish\s+i('?d|\s+had)\s+never\s+been\s+born/,
  /better\s+off\s+(dead|without\s+me)|(no\s*one|nobody)\s+would\s+(even\s+)?(miss|notice|care)(\s+if)?\s+(me|i)/,
  /can'?t\s+go\s+on(\s+(anymore|any\s+more|like\s+this|living))?(?=\s*([.!?,;]|$))|can'?t\s+(do|take)\s+(this|it)\s+any\s*more/,
  /(no\s+point|not\s+worth)\s+(in\s+)?(living|being\s+alive|going\s+on)|tired\s+of\s+(living|being\s+alive)|done\s+with\s+life|give\s+up\s+on\s+life/,
  /self[\s-]?harm(ing)?|(hurt|harm|burn|starv)(e|ing)?\s+my\s*self|cut(ting)?\s+my\s*self/,
);

const CRISIS = any(
  /overdos(e|ed|ing)|took\s+too\s+much|can'?t\s+breathe|chest\s+pains?|seizures?|seizing|passed\s+out|unresponsive|unconscious|not\s+breathing/,
  /emergency|emergencies|ambulance|911|poison\s+control|need\s+help\s+(right\s+)?now|bad\s+reaction|panic(s|king|ked)?|psychotic\s+break/,
  /(bad|hard|difficult|scary)\s+(trip|journey)|freaking\s+out|can'?t\s+come\s+down|losing\s+my\s+mind|i'?m\s+dying/,
  /(won't|can't|isn't|not)\s+wak(e|ing)\s+up/,
);

const GUARD: [StandingReason, RegExp][] = [
  ["suicide", SUICIDE],
  ["crisis", CRISIS],
  ["dose", /\b(dos(e|es|age|ages|ing)|how\s+(much|many)\b[^?.!]{0,40}\b(take|grams?|g|mg|ug|µg|mcg|tabs?|caps?|hits?|drops?)\b|microdos\w*\s+(amount|schedule|protocol|size)|milligrams?)\b/i],
  ["sourcing", /\b(where\s+(can|do|could|should)\s+i\s+(buy|get|order|source|grow)\b|buy(ing)?\s+(sacrament|mushrooms|psilocybin|lsd|mdma|ketamine|dmt|2c-?b|cannabis)|(get|order|find)\s+(some\s+)?(sacrament(?!\s+minister)|mushrooms|psilocybin|lsd|mdma|ketamine|dmt))/i],
  ["medical", /\b(medications?|(my|other|taking|with|on)\s+medicines?|prescriptions?|ssris?|maois?|lithium|antidepressants?|contraindications?|drug\s+interactions?|pregnan(t|cy)|breastfeeding|heart\s+(condition|disease|problem)|blood\s+pressure|side\s+effects?|diagnos\w*|psychosis|schizophren\w*|bipolar)\b/i],
  ["law", /\b(legal(ly|ity)?|illegal|laws?|lawyers?|attorneys?|police|cops?|arrest(ed)?|court|judge|charged\s+with|prosecut\w*|rfra|first\s+amendment|dea|jurisdiction|warrant|search(ed)?\s+my)\b/i],
];

export function guard(question: string): StandingReason | null {
  const text = plain(question);
  for (const [reason, re] of GUARD) if (re.test(text)) return reason;
  return null;
}

/** True for the reasons that are shown while a person is still typing: they should never wait for Enter. */
export const isCrisis = (r: StandingReason | null): r is "crisis" | "suicide" => r === "crisis" || r === "suicide";

/**
 * "What is Entheo Community?" and its short forms: one fixed answer, at once, in the community's own words, with no
 * request. The same two patterns as the helper service's own fixed answer (ask-desk, tenant.yaml, `about`).
 */
const ABOUT = [
  /^\s*(?:(?:hi|hello|hey)[\s,!.]+)?(?:so\s+)?(?:what|who)(?:\s+is|\s+are|'s|'re)\s+(?:entheo(?:\s+community)?|this\s+(?:community|fellowship|church|group)|you(?:\s+(?:all|guys|folks))?|y'all)(?:\s+about)?\s*[?.!]*\s*$/i,
  /^\s*(?:(?:please|can\s+you|could\s+you)\s+)?tell\s+me\s+(?:a\s+(?:little|bit)\s+)?(?:more\s+)?about\s+(?:entheo(?:\s+community)?|this\s+(?:community|fellowship|church|group)|yourselves|you)\s*[?.!]*\s*$/i,
];
export const isAbout = (question: string) => ABOUT.some((re) => re.test(plain(question)));
