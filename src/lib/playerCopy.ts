import { hashPlayerCopyKey, PLAYER_COPY_OVERRIDES } from "../data/playerCopyOverrides.ts";

const REGISTERED_PUBLISHERS = [
  // Full domains & Japanese/Chinese titles FIRST (longest-match prevents ".com" fragments)
  "PlayStationTrophies\\.org",
  "TrueSteamAchievements(?:\\.com)?",
  "TrueAchievements(?:\\.com)?",
  "TrueTrophies(?:\\.com)?",
  "XboxAchievements(?:\\.com)?",
  "Final-Fantasy\\.ch",
  "FF9Guide\\.info",
  "Kouryaku\\.red",
  "Papastew\\.co\\.uk",
  "Jegged\\.com",
  "FFDQ\\.com",
  "cour89\\.com",
  "icksmehl\\.de",
  "speedrun\\.com",
  "FF9攻略情報サイト！?",
  "FF9まとめ\\s*@\\s*Wiki",
  "FF用語辞典\\s*Wiki\\*?",
  "攻略空間(?:\\.Puki)?",
  "極限攻略",
  "彩りの大地(?:\\s*\\(Rapla\\))?",
  "眼鏡カンガルー(?:の趣味)?",
  "天幻网",
  "喵喵的家",
  // Multi-word publisher & site names
  "Final\\s+Fantasy\\s+Wiki",
  "Final\\s+Fantasy\\s+Exodus",
  "Final\\s+Fantasy\\s+Extreme",
  "Final\\s+Fantasy\\s+Online",
  "Caves\\s+of\\s+Narshe",
  "Gamer\\s+Guides",
  "Gamers\\s+Wiki",
  "Gorilla\\s*Wiki",
  "Hima\\s+Trophy(?:\\s+Collector)?",
  "Quest\\s+Compendium",
  "Land\\s+Island",
  "Balamb\\s+Garden",
  "Seven\\s+Heavens",
  "The\\s+Colorful\\s+Earth",
  "The\\s+Wargod",
  "Trophies\\s+Hunter",
  "Steam\\s+Community",
  "Almar(?:'s)?\\s+Guides?",
  "Deis'?\\s+Discs",
  "Megane\\s+Kangaroo",
  "Game\\s+Dog",
  "Noisy\\s+Pixel",
  "RPG\\s*Site",
  "X\\s+Buster",
  "Red[_\\s]Scarlet",
  "Split\\s+Infinity",
  "Mr\\.\\s+Bít\\s+Tuốt",
  "Memorias\\s*FF",
  "PlayOnline(?:-guide)?",
  // Single-word publishers, sites & author handles
  "GameFAQs",
  "Jegged",
  "FFWiki",
  "CavesOfNarshe",
  "Cour89",
  "FFSKY",
  "RPGClassics",
  "FFDic",
  "Flactem",
  "GamerGuides",
  "Game8(?:\\s+Japan)?",
  "Opa-?Til",
  "FFOnline",
  "FFExtreme",
  "FFDQ",
  "Piggyback",
  "PSNProfiles",
  "Exophase",
  "Atomos199",
  "FFUniverse",
  "EliteGrindLab",
  "DrSlice",
  "Icksmehl",
  "FFMASTER",
  "BradyGames",
  "Masvega",
  "Xenomic",
  "Kyokugen",
  "Neoseeker",
  "StrategyWiki",
  "Kamigame",
  "TozAnarkand",
  "Rapla",
  "Xiamut",
  "Jinsoku",
  "Syumimania",
  "NYUSUKE",
  "Papastew",
  "VGKAMI",
  "Kinkoma",
  "Puki",
  "Gbness",
  "Blackestmage",
  "Andrew_Testa",
  "ATadeo_",
  "Revival_Flame",
  "VGR",
  "Skasch",
  "MIZUKEN",
  "mikotomoki",
  "Meristation",
  "GameClue",
  "GamerSky",
  "GameRevolution",
  "ArrPeeGeeZ",
  "CouchPotato",
  "LMagnuz",
  "Magicxgame",
  "Scizoreon",
  "Sybillium",
  "Ultima13",
  "Vriske",
  "YSF",
  "bover_87",
  "Nibelung",
  "SaladFrog",
  "TheSlacker",
  "Lesieur",
  "dammit9x",
  "atwiki",
  "@wiki",
  "wikiwiki",
  "PlayStationTrophies",
  "Shotgunnova",
  "Bkstunt",
  "Ultimania",
  "Fandom",
  "Wikia",
  "IGN",
].join("|");

const PUBLISHER_SUBJECT = `(?:(?:The\\s+)?(?:${REGISTERED_PUBLISHERS})(?:'s|’s)?)`;

const PUBLISHER_NAME_RE = new RegExp(
  `(?:^|[^a-zA-Z0-9_])(${REGISTERED_PUBLISHERS}|PlayStation\\s+FAQ|PS1\\s+FAQ|Hot\\s*&\\s*Cold\\s+FAQ|Moogle\\s+FAQ|Mognet\\s+FAQ|Shops\\s+FAQ|Ability\\s+FAQ|Chocobo\\s+FAQ|Excalibur\\s+II\\s+FAQ|Equipment\\s+Challenge\\s+FAQ|Boss\\s+Guide|Item\\s+Location\\s+Guide|PAL\\s+Monster\\s+List|Monster\\s+List|Equipment\\s+List|Enemy\\s+List|Missable\\s+Item\\s+Alert|Steam\\s+comment(?:er)?s?|Steam\\s+guide(?:'s)?|Xbox\\s+achievement\\s+guide(?:'s)?|trophy\\s+guide|achievement\\s+guide|perfect-save\\s+guide|no-equipment\\s+challenge\\s+guide|original\\s+PlayStation\\s+guide|PlayStation-guide|guide\\s+author|guide\\s+variant|French\\s+PlayOnline|Japanese\\s+and\\s+English\\s+guides?|English\\s+guides?|Japanese\\s+guides?|Traditional\\s+Chinese\\s+route|Japanese\\s+route|Swedish\\s+Disc|source\\s+guide|older\\s+guide|other\\s+guides?|reviewed\\s+routes?|reviewed\\s+guides?|reviewed\\s+catalogs?|reviewed\\s+tables?|reviewed\\s+PlayStation|reviewed\\s+Disc|published\\s+guides?|published\\s+tables?|published\\s+routes?|cited\\s+guides?|route\\s+sources?|route\\s+walkthroughs?|other\\s+walkthroughs?)(?:$|[^a-zA-Z0-9_])`,
  "i",
);

const PROVENANCE_NOTE_RE = new RegExp(
  `\\b(corroborat(?:e|es|ed|ing)|modeled\\s+(?:core\\s+stats?|synthesis-shop\\s+windows?|acquisition|routes?|entries?|records?|encounters?)|single-source|multi-source|source[- ]?(?:conflict(?:ed|s)?|disagreement|dispute|difference|scope|scoped|table|tables|list|lists|walkthrough|guide|guides|route|routes|entry|entries|spelling|spellings|targets?|guidance|advice|provenance|checked|linked|backed|reported|ordered|specific|listed|supported|modelled|count)|published\\s+(?:guides?|sources?|tables?|catalogs?|bestiaries?|walkthroughs?|routes?|steal|weakness|success)|reviewed\\s+(?:guides?|sources?|routes?|tables?|catalogs?|PlayStation|Disc)|cited\\s+(?:sources?|guides?|tables?|references?)|cross-checked|crosswalk|provenance|audit(?:ed|ing|s)?|research\\s+(?:status|notes?|coverage|limits?)|owner-gated|gameplay-tested|direct\\s+(?:live-)?gameplay|current-build\\s+(?:unlock|verification|access|availability|behavior)|current-release|newer-release|cross-release|release-by-release\\s+parity|not\\s+directly\\s+tested|remains?\\s+(?:unverified|untested|open|manual|partial|unresolved|unreconciled)|Event\\s+table\\s+lists|ordinary\\s+Enemy\\s+table|monster\\s+encyclopedia|returned\\s+HTTP|last\\s+updated\\s+20\\d\\d|indexed\\s+(?:text|Missable|Steam|route)|search-indexed|counterevidence|indirect\\s+evidence|anecdotal|first-hand\\s+route|recovery\\s+playthrough)\\b|(?:^|[^a-zA-Z0-9_])(?:${REGISTERED_PUBLISHERS})(?:$|[^a-zA-Z0-9_])`,
  "i",
);

const DROP_CLAUSE_RE = /\b(remain(?:s)?\s+(?:unverified|untested|open|manual|partial|unresolved|unreconciled|to\s+be\s+researched)|not\s+(?:directly\s+)?(?:gameplay-)?(?:tested|verified|confirmed|established|checked)|(?:has|have|is|are|was|were)\s+not\s+(?:been\s+)?(?:checked|tested|verified|confirmed|established|inferred|published|contradict)|(?:does|do)\s+not\s+(?:verify|confirm|establish|prove|settle|resolve|contradict|identify|document|name\s+a\s+seller|claim\s+to\s+be\s+complete|give\s+a\s+condition|give\s+exact)|verification\s+remains?\s+open|owner-gated|corroborat(?:e|es|ed|ing)|cross-checked|crosswalk|source[- ]?(?:provenance|conflict(?:ed|s)?|dispute|scoped|disputed|table|tables|count|modelled)|evidence\s+status|guide\s+coverage|reference\s+coverage|modeled\s+(?:synthesis-shop\s+windows?|route|routes|entry|entries|separately)|single-source|multi-source|published[- ]table\s+evidence|live[- ]menu\s+(?:confirmation|verification)|release(?:\/build)?\s+parity|cross-release|current-release|newer-release|direct\s+menu\s+verification|without\s+a\s+direct\s+game\s+check|the\s+sources?\s+(?:give|agree|disagree|differ|report|use|list|emphasize|conflict)|the\s+guides?\s+(?:give|agree|disagree|differ|say)|guides?\s+disagree|walkthroughs?\s+disagree|sources?\s+disagree|returned\s+HTTP|indirect\s+evidence|counterevidence|subjective\s+.*?(?:ratings?|assessments?|impressions?)|last\s+updated\s+20\d\d|omission\s+does\s+not|records?\s+(?:that\s+)?conflict|no\s+fixed\s+(?:percentage|level|attempt)|avoid(?:s)?\s+quoting\s+a\s+probability|without\s+publishing\s+steal\s+odds|not\s+a\s+probability\s+claim|not\s+evidence\s+for|generic\s+late-game\s+purchase\s+context|gives?\s+no\s+disc\s+or\s+platform|still\s+being\s+item\s+by\s+item|does\s+not\s+independently\s+confirm|remain\s+unresolved|treat\s+this\s+as\s+anecdotal|not\s+a\s+tested\s+(?:minimum|level|or\s+objective)|neither\s+is\s+a\s+competing\s+recipe\s+fee|distinguishes\s+Sell\s+Value|neither\s+source\s+gives|separate\s+missables\s+index|no\s+drop\s+rates?\s+are|publishes?\s+no\s+drop\s+rate|reports?\s+no\s+arena-specific\s+rate|random-pool\s+model\s+leaves|records?\s+the\s+area\s+roster\s+without\s+inventing|these\s+are\s+(?:route|subjective)|no\s+steal,\s+drop,\s+or\s+AP\s+claim\s+is\s+inferred|from\s+blank\s+table\s+fields|confirmed\s+item-specific\s+recovery\s+window|strengthening\s+the\s+evidence|disc\s+notation\s+refers\s+to|these\s+sources\s+support|that\s+omission|two\s+reviewed\s+PlayStation|reviewed\s+Disc\s+IV\s+stock|scoped\s+(?:enemy\s+)?opportunity|not\s+a\s+claim\s+that\s+Anemone|variant\s+labels?\s+remain|do\s+not\s+reconcile\s+their|platform\s+mapping\s+is\s+complete|mobile\s+service\s+parity|neither\s+establishes)\b/i;

const FINAL_LEAK_GUARD_RE = /\b(verified|unverified|untested|disputed|disputes|dispute|conflicting|conflicts|conflict|modeled|modelled|canonical|provenance|research|researched|audit|audited|coverage|owner-gated|single-source|multi-source|gameplay-tested|crosswalk|cross-check|cross-checked|component\s+dossiers|under\s+review|walkthroughs?|route\s+sources?|the\s+sources?|the\s+source|this\s+guide|the\s+guide|other\s+guides?|older\s+guide|guide\s+author|guide\s+says|guides?\s+say|item\s+lists?|enemy\s+reference|item\s+reference|published\s+(?:guides?|tables?|routes?|steal|weakness|success|bestiar(?:y|ies))|reviewed\s+(?:guides?|routes?|tables?|catalogs?|PlayStation|Disc)|according\s+to\s+the|current-release|newer-release|cross-release|indexed\s+text|recovery\s+playthrough|first-hand\s+route|Steam\s+comment(?:er)?|Steam\s+guide|Steam\s+community|Xbox\s+achievement\s+guide|trophy\s+guide|perfect-save\s+guide|PlayOnline|Missable\s+Item\s+Alert|the\s+FAQ|that\s+FAQ|Hot\s*&?\s*Cold\s+FAQ|Moogle\s+FAQ|Mognet\s+FAQ|Shops\s+FAQ|Ability\s+FAQ|Chocobo\s+FAQ|Boss\s+Guide|Item\s+Location\s+Guide|Monster\s+List|Equipment\s+List|Enemy\s+List|The\s+Wiki|Wiki)\b|source[- ]?(?:checked|linked|ordered|specific|backed|conflict|dispute|scope|scoped|guide|reported|listed|target|status|provenance|count|supported|route|table|reports?)|\.(?:com|net|org|jp|de|it|info|red|ch)\b/i;

const ACTIONABLE_CLAUSE_RE = /\b(safe\s+checkpoint|check\s+(?:the\s+)?displayed|before\s+(?:the|entering|leaving|boarding|operating|ascending|descending|talking|finishing)|save\s+before|reload\s+if|retain\s+the|keep\s+the|buy\s+by|finish\s+any|do\s+not\s+(?:sell|skip|leave|assume)|use\s+(?:the\s+)?(?:first-visit|pre-|this|it)|sweep\s+both|search\s+around|visit\s+both|prioritize\s+|heal\s+|equip\s+|steal\s+)\b/i;

const DESCRIBES_AS_RE = new RegExp(`\\b${PUBLISHER_SUBJECT}\\s+describes\\s+([^.,;]+?)\\s+as\\s+([^.,;]+?)(?=\\s+and\\s+says\\b|\\s*[.,;]|$)`, "gi");
const LEADING_ATTRIBUTION_RE = new RegExp(`(?:^|(?<=[\\s,;]))(?:According\\s+to\\s+)?${PUBLISHER_SUBJECT}(?:\\s*(?:,|and|&|/)\\s*${PUBLISHER_SUBJECT})*(?:'s|’s)?\\s+(?:(?:Japanese|English|French|Swedish|PlayStation|PS1|PS4|Disc\\s+[IV1-4–-]+|original|older|directly\\s+(?:accessible|readable)|indexed|search-indexed|first-hand|79-ATE|story|shop|item|enemy|equipment|armor|weapon|bestiary|ATE|route|hunt|event|synthesis)\\s+)*(?:guide|route|table|tables|list|lists|page|map|maps|FAQ|walkthrough|entry|entries|reference|references|analysis|index|comment|transcription)?\\s*(?:also\\s+|independently\\s+|separately\\s+|explicitly\\s+|likewise\\s+)?(?:says?|notes?|recommends?|reports?|lists?|warns?|describes?|identifies?|suggests?|states?|places?|gives?|calls?|marks?|confirms?|documents?|tracks?|targets?|advises?|adds?|puts?|dates?|explains?|mirrors?)\\s+(?:that\\s+)?`, "gi");
const SEMICOLON_PUBLISHER_RE = new RegExp(`;\\s*(?:an?\\s+(?:older|separate|second|another)\\s+)?${PUBLISHER_SUBJECT}\\b[^.;]*`, "gi");
const WHILE_PUBLISHER_RE = new RegExp(`,\\s*(?:while|whereas)\\s+(?:an?\\s+(?:older|separate|second|another)\\s+)?${PUBLISHER_SUBJECT}\\b[^.;]*`, "gi");
const DANGLING_WHILE_RE = /,\s*(?:while|whereas)\s+(?:instead\s+)?(?:invalidates|repeats|says|lists|places|reports|omits|notes|warns|gives|uses)\b[^.;]*/gi;
const PER_PUBLISHER_RE = new RegExp(`\\s+(?:per|according\\s+to)\\s+${PUBLISHER_SUBJECT}`, "gi");
const PAREN_PUBLISHER_RE = new RegExp(`\\s*\\((?:(?:${REGISTERED_PUBLISHERS}|source|unverified|disputed|Japanese\\s+[^)]*)[^)]*)\\)`, "gi");

export function isInternalProvenanceNote(text: string | undefined | null): boolean {
  if (!text) return false;
  if (!PROVENANCE_NOTE_RE.test(text)) return false;
  return !ACTIONABLE_CLAUSE_RE.test(text);
}

export function filterPlayerNotes(notes: readonly (string | undefined | null)[]): string[] {
  const result: string[] = [];
  for (const raw of notes) {
    if (!raw || isInternalProvenanceNote(raw)) continue;
    const cleaned = formatPlayerText(raw);
    if (cleaned) result.push(cleaned);
  }
  return result;
}

export function formatPlayerLabel(text: string | undefined | null): string {
  if (!text) return "";
  return text
    .replace(/\s*;\s*source\s+(?:conflict|dispute)/gi, "")
    .replace(PER_PUBLISHER_RE, "")
    .replace(PAREN_PUBLISHER_RE, "")
    .replace(/\s*—\s*(?:source[- ]?specific|unverified|disputed)\b.*$/i, "")
    .replace(/\b(?:source-linked|source-checked|source-backed|source-reported|source-specific|source-ordered|source-listed|source-scoped|source-supported|source-modelled|unverified|disputed)\s+/gi, "")
    .replace(/\bSource\s+dispute:\s*/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function cleanClause(raw: string): string {
  // Fast reject if the raw clause itself is purely meta-research/audit commentary
  if (DROP_CLAUSE_RE.test(raw)) return "";

  let clause = raw
    .trim()
    .replace(DESCRIBES_AS_RE, (_, subject: string, quality: string) => `${subject.trim()} is ${quality.trim()}`)
    .replace(/\band\s+says\s+/gi, "and ")
    .replace(LEADING_ATTRIBUTION_RE, "")
    .replace(SEMICOLON_PUBLISHER_RE, "")
    .replace(WHILE_PUBLISHER_RE, "")
    .replace(DANGLING_WHILE_RE, "")
    .replace(PER_PUBLISHER_RE, "")
    .replace(PAREN_PUBLISHER_RE, "")
    .replace(/\b(?:The\s+)?(?:original\s+PlayStation\s+(?:NTSC\s+)?)?(?:(?:Perfect\s+Game|Excalibur\s+II)\s+)?(?:source|route)\s+targets\b/gi, "Excalibur II speedrun pace targets")
    .replace(/\bThe\s+source\s+maps\b/gi, "The Excalibur II speedrun route paces")
    .replace(/\bThe\s+source\s+route\s+follows\b/gi, "The speedrun route follows")
    .replace(/\bThe\s+source\s+(?:budgets?|splits?|sets?|places?|uses?|lists?|notes?|targets?)\b/gi, "The speedrun plan $1")
    .replace(/\b(?:Most|Some|Other)?\s*route\s+sources?\s+(?:put|place|list|say|recommend|suggest|note)\s+(?:that\s+)?/gi, "")
    .replace(/\b(?:The\s+)?walkthroughs?\s+(?:report|say|list|place|suggest|recommend|note|describe|also\s+recommends?)\s+(?:that\s+)?/gi, "")
    .replace(/\b(?:The\s+)?bestiary\s+(?:records?|keeps?|separates?|cross-checks?)\s+/gi, "")
    .replace(/\bListed\s+by\s+the\s+FAQ\s+at\b/gi, "Available at")
    .replace(/\s*\(tagged\s+'\[no cards\]'\)/gi, " (only if you hold no cards)")
    .replace(/\s*\[Garde\s+3\]/gi, " (after Hilda Garde 3)")
    .replace(/\bCard\s+Sellar\b/g, "Card Seller")
    .replace(/\s*—\s*threshold\s+discrepancy\b/gi, " (51+ jumps)")
    .replace(/\bsource\s+reports\b/gi, "threshold rules")
    .replace(/\b(?:The\s+)?(?:original\s+)?PlayStation\s+(?:FAQ|guide|route\s+guide)\s+(?:says|warns|notes|lists|marks|recommends)\s+(?:that\s+)?/gi, "")
    .replace(/\b(?:Japanese|English)\s+guides?\s+(?:suggest|recommend|list|say|note)\s+(?:that\s+)?/gi, "Recommended: ")
    .replace(/\b(?:according\s+to\s+the\s+(?:inspected\s+route\s+sources|PlayStation\s+guide|route\s+sources))\b/gi, "")
    .replace(/\bthe\s+guides\s+give\s+no\s+reason\b/gi, "there is no reason")
    .replace(/\bthis\s+guide\s+does\s+not\b/gi, "do not")
    .replace(/\b(?:this|the)\s+walkthrough\b/gi, "this section")
    .replace(/\b(?:this|the)\s+guide\b/gi, "this page")
    .replace(/\b(?:in\s+)?the\s+linked\s+bestiary\s+and\s+item\s+routes\b/gi, "in the Bestiary and Item Glossary")
    .replace(/\b(?:in\s+)?the\s+walkthrough\b/gi, "in the Walkthrough")
    .replace(/\bto\s+follow\s+the\s+published\s+route\b/gi, "to complete the rescue route")
    .replace(/\bdiffers?\s+by\s+source\b/gi, "varies slightly")
    .replace(/\b(?:source-linked|source-checked|source-backed|source-reported|source-specific|source-ordered|source-listed|source-scoped|source-supported|source-modelled|source-conflict(?:ed)?|source-disputed)\s+/gi, "")
    .replace(/\b(?:modeled|modelled|canonical|documented)\s+/gi, "")
    .replace(/\b(?:is|are|remains?)\s+(?:disputed|unverified|untested)\b/gi, "")
    .replace(/\b(?:disputed|unverified|untested|verified|researched|audited)\b/gi, "")
    .replace(/\b(?:published|reviewed|cited)\s+(?:guides?|sources?|tables?|references?|routes?)\b/gi, "notes")
    .replace(/\bFAQ-listed\s+/gi, "")
    .replace(/\bcross-checked\s+/gi, "")
    .replace(/\bthe\s+enemy\s+table\s+lists\b/gi, "Enemy loot includes")
    .replace(/\bthe\s+steal\s+table\s+lists\b/gi, "Steals include")
    .replace(/\bthe\s+item\s+table\s+identifies\b/gi, "Notable starting gear:")
    .replace(/\bpractical\s+cross-check\b/gi, "practical check")
    .replace(/\band\s+and\b/gi, "and")
    .replace(/\band\s*([.,;:])/g, "$1")
    .replace(/\band\s+$/i, "")
    .replace(/\s+([.,;:])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();

  if (
    !clause
    || clause.length < 4
    || /^[.,;:!?-]+$/.test(clause)
    || /^no\s+stolen\s+items\.?$/i.test(clause)
    || DROP_CLAUSE_RE.test(clause)
    || PUBLISHER_NAME_RE.test(clause)
    || FINAL_LEAK_GUARD_RE.test(clause)
  ) {
    return "";
  }
  if (/^[a-z]/.test(clause)) clause = clause[0].toUpperCase() + clause.slice(1);
  if (!/[.!?]$/.test(clause)) clause = `${clause}.`;
  return clause;
}

export function formatPlayerText(text: string | undefined | null): string {
  if (!text) return "";
  const overrideKey = hashPlayerCopyKey(text);
  if (Object.prototype.hasOwnProperty.call(PLAYER_COPY_OVERRIDES, overrideKey)) {
    return PLAYER_COPY_OVERRIDES[overrideKey];
  }

  const sentences = text.split(/(?<=[.!?])\s+/);
  const cleanedSentences: string[] = [];

  for (const rawSentence of sentences) {
    const trimmed = rawSentence.trim();
    if (!trimmed) continue;

    // First try cleaning the sentence as a whole.
    const whole = cleanClause(trimmed);
    if (whole) {
      cleanedSentences.push(whole);
      continue;
    }

    // If the whole sentence failed because one clause contains provenance/audit/author jargon,
    // split on semicolons or ", so " and preserve every clean player-facing clause.
    const subClauses = trimmed.split(/;\s*|\s*,\s*so\s+/i);
    if (subClauses.length > 1) {
      for (const sub of subClauses) {
        const subTrimmed = sub.trim();
        if (!subTrimmed) continue;
        const cleanedSub = cleanClause(subTrimmed);
        if (cleanedSub) cleanedSentences.push(cleanedSub);
      }
    }
  }

  return cleanedSentences.join(" ");
}
