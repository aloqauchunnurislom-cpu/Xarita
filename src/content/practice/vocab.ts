import type { PracticeLevel } from "./types.ts";

/**
 * Vocabulary level of practice sentences (docs/daraja-mezoni.md §2.2). The word lists are the Cambridge ones
 * (Pre A1 Starters + A1 Movers → A1, A2 Flyers + A2 Key → A2, B1 Preliminary → B1); they are copyrighted, so they stay
 * in manba/tashqi/wordlists.json (git-ignored, built by scripts/build-wordlists.py) and the validator passes them in.
 * Without the file the vocabulary check is skipped.
 *
 * The lists are written for children (YLE) or for exam candidates; an adult A1 learner in Uzbekistan also needs the
 * words below. They are our own, kept short, and every one is a word the A1 coursebooks teach (jobs, places in town,
 * food, time, family).
 */
export interface WordLists {
  starters: string[];
  movers: string[];
  flyers: string[];
  a2: string[];
  b1: string[];
}

/** Adult A1 words that the children's lists leave out (CEFR A1 topics: personal data, work, town, food, time). */
const ADULT_A1 =
  "job work worker office manager boss company shop shopping market supermarket bank hotel restaurant cafe hospital doctor nurse " +
  "dentist teacher student pupil driver taxi police engineer cook waiter chef farmer lawyer artist singer university college lesson " +
  "course exam test homework email message phone mobile laptop internet website photo video film cinema theatre museum park street " +
  "road city town village country capital centre center flat apartment house home room kitchen bathroom bedroom garden yard floor " +
  "lift elevator stairs door window key bag money price cheap expensive pay buy sell ticket bus train metro station airport plane " +
  "car bike bicycle walk travel trip holiday visit weekend week month year today tomorrow yesterday tonight morning afternoon " +
  "evening night o'clock half quarter past minute hour time early late busy free tired hungry thirsty ill sick well fine cold hot " +
  "warm cool weather rain snow sun sunny windy cloudy spring summer autumn winter breakfast lunch dinner tea coffee juice milk water " +
  "bread meat chicken fish rice soup salad egg cheese fruit vegetable apple potato tomato onion sugar salt plate cup glass husband " +
  "wife son daughter parent parents child baby family friend neighbour neighbor guest name surname address age married single " +
  "favourite favorite language english uzbek russian speak understand learn study read write listen call send help open close " +
  "start finish begin wait meet live stay leave arrive cook clean wash drive ride swim run sleep wake get want need like love hate " +
  "know think go come see look watch hear feel give take bring put make do have be use try ask answer tell say show sing dance draw " +
  "play win lose hurt pain headache toothache medicine kilo kilometre metre litre thousand hundred million first second third last next monday tuesday wednesday thursday friday saturday sunday january february march april may june july " +
  "august september october november december everybody everyone anybody anyone nobody somebody someone something nothing everything " +
  "anything other same together way welcome cost few plan concert match passport post fridge maths math history subject science art geography team notebook fresh";

/** Names of places, food and holidays of Uzbekistan and everyday loan words an Uzbek learner knows from home. */
const LOCAL =
  "plov osh manti somsa samsa lagman non navruz ramadan eid sum soum mahalla chaikhana tashkent samarkand bukhara khiva fergana " +
  "andijan namangan nukus termez karshi jizzakh navoi urgench gulistan kokand chorsu amir timur uzbekistan karakalpakstan " +
  "kazan tandoor suzani tapchan apricot cherry walnut bazaar kazy naan yurt qaytarish dutar dacha sumalak navvot halva lyceum mosque madrasa melon wedding kazakhstan russia turkey korea china england america london moscow seoul istanbul dubai";

/** Words of grammar that every level knows (pronouns, auxiliaries, short function words, numbers). */
const CORE =
  "a an the i me my mine you your yours he him his she her hers it its we us our ours they them their theirs this that these those " +
  "be am is are was were been being have has had having do does did done not no yes and or but so because if when where what who " +
  "whom whose which why how there here to of in on at by for with from up down out off about into than as too very also only just " +
  "all some any every each many much more most lot lots one two three four five six seven eight nine ten eleven twelve thirteen " +
  "fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety can could will would " +
  "shall should must may might let ok okay oh hello hi bye goodbye please thanks thank sorry mr mrs ms " +
  "fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth " +
  "nineteenth twentieth thirtieth fortieth fiftieth sixtieth seventieth eightieth ninetieth hundredth";

const IRREGULAR_FORMS: Record<string, string> = {
  better: "good", best: "good", worse: "bad", worst: "bad", further: "far", farther: "far", furthest: "far", children: "child",
  men: "man", women: "woman", people: "person", feet: "foot", teeth: "tooth", mice: "mouse", wives: "wife", knives: "knife",
  lives: "life", leaves: "leaf", shelves: "shelf", halves: "half", thieves: "thief", ca: "can", wo: "will", sha: "shall",
};

/** Base forms a word may come from: walks → walk, studied → study, bigger → big, quickly → quick… */
export function baseForms(w: string, irregularVerbs: Record<string, string>): string[] {
  const once = oneStep(w, irregularVerbs);
  return [...new Set([...once, ...once.flatMap((x) => oneStep(x, irregularVerbs))])];
}

function oneStep(w: string, irregularVerbs: Record<string, string>): string[] {
  const out = new Set<string>([w]);
  const add = (x: string) => x.length > 1 && out.add(x);
  if (IRREGULAR_FORMS[w]) add(IRREGULAR_FORMS[w]);
  if (irregularVerbs[w]) add(irregularVerbs[w]);
  const undouble = (x: string) => (/([bdgklmnprtz])\1$/.test(x) ? x.slice(0, -1) : x);
  for (const [end, repl] of [
    ["ies", "y"], ["es", ""], ["s", ""], ["ied", "y"], ["ed", ""], ["ed", "e"], ["d", ""], ["ing", ""], ["ing", "e"],
    ["ier", "y"], ["iest", "y"], ["er", ""], ["er", "e"], ["est", ""], ["est", "e"], ["ily", "y"], ["ly", ""], ["ly", "le"],
    ["ally", "al"], ["y", ""], ["ness", ""], ["iness", "y"], ["ful", ""], ["er", "e"], ["r", ""], ["st", ""],
  ] as const) {
    if (w.length >= end.length + 2 && w.endsWith(end)) {
      const stem = w.slice(0, -end.length) + repl;
      add(stem);
      add(undouble(stem));
      if (irregularVerbs[stem]) add(irregularVerbs[stem]);
    }
  }
  return [...out];
}

export type LevelWords = Record<"A1" | "A2" | "B1", Set<string>>;

/**
 * The words a learner of each level knows: the Cambridge lists + our adult and local words + every word the station
 * lessons of that level (and earlier levels) already use.
 */
export function levelWords(lists: WordLists, lessonText: Record<"A1" | "A2" | "B1", string[]>): LevelWords {
  const split = (s: string) => s.split(/\s+/).filter(Boolean);
  const fromText = (texts: string[]) => texts.flatMap((t) => tokens(t).filter((x) => !x.proper).map((x) => x.word));
  const a1 = new Set([...lists.starters, ...lists.movers, ...split(ADULT_A1), ...split(LOCAL), ...split(CORE), ...fromText(lessonText.A1)]);
  const a2 = new Set([...a1, ...lists.flyers, ...lists.a2, ...fromText(lessonText.A2)]);
  const b1 = new Set([...a2, ...lists.b1, ...fromText(lessonText.B1)]);
  return { A1: a1, A2: a2, B1: b1 };
}

interface Token {
  word: string;
  /** a capitalised word inside the sentence: a name (Dilnoza, Chorsu) */
  proper: boolean;
  /** the first word of a sentence */
  start: boolean;
  capital: boolean;
}

/** Words of an English sentence, lower case; contractions are cut off (don't → do, I'm → i). */
export function tokens(s: string): Token[] {
  const out: Token[] = [];
  const re = /[A-Za-z]+(?:['’][A-Za-z]+)?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    const raw = m[0].replace(/’/g, "'");
    const word = raw.toLowerCase().replace(/n't$/, "").replace(/'(s|re|m|ve|ll|d)$/, "");
    const before = s.slice(0, m.index).trimEnd();
    const start = before === "" || /[.!?:—–"“(]$/.test(before);
    const capital = /^[A-Z]/.test(raw);
    out.push({ word, proper: capital && !start && raw !== "I", start, capital });
  }
  return out;
}

/**
 * Words of a sentence above the level: not in the level's list in any base form. Names (capitalised inside the
 * sentence), and a capitalised first word that no list knows, are taken as names.
 */
export function wordsAbove(s: string, level: PracticeLevel, known: LevelWords, irregularVerbs: Record<string, string>): string[] {
  if (level === "B2") return [];
  const set = known[level];
  const all = known.B1;
  const isKnown = (w: string, inSet: Set<string>) => baseForms(w, irregularVerbs).some((b) => inSet.has(b));
  const above: string[] = [];
  tokens(s).forEach((t) => {
    if (t.proper || t.word.length < 2) return;
    if (isKnown(t.word, set)) return;
    // a capitalised first word that is no English word of any list is a name (Dilnoza, Chorsu)
    if (t.start && t.capital && !isKnown(t.word, all)) return;
    above.push(t.word);
  });
  return [...new Set(above)];
}
