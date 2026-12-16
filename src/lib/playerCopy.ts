const PROVENANCE_NOTE_RE = /\b(corroborat(?:e|es|ed|ing)|modeled\s+(?:core\s+stats?|synthesis-shop\s+windows?|acquisition|routes?|entries?|records?|encounters?)|single-source|multi-source|source[- ]?(?:conflict(?:ed|s)?|disagreement|difference|scope|scoped|table|tables|list|lists|walkthrough|guide|guides|route|routes|entry|entries|spelling|spellings|targets?|guidance|advice|provenance|status)|published\s+(?:guides?|sources?|tables?|catalogs?|bestiaries?|walkthroughs?|reports?|steal\s+probabilities)|reviewed\s+(?:guides?|sources?|routes?|tables?|standard-route|normal\s+routes?)|cited\s+(?:sources?|guides?|tables?|references?)|cross-checked|cross-source|provenance|audit(?:ed|ing|s)?|research\s+(?:status|notes?|coverage|limits?)|owner-gated|gameplay-tested|direct\s+(?:live-)?gameplay|current-build\s+(?:unlock|verification|access|availability|behavior)|release-by-release\s+parity|not\s+(?:directly\s+)?(?:tested|verified|inferred)|remains?\s+(?:unverified|untested|open|manual|partial|disputed)|(?:is|are)\s+(?:unverified|untested|disputed|source-reported|source-backed|source-specific|secondary\s+evidence)|Event\s+table\s+lists|ordinary\s+Enemy\s+table|monster\s+encyclopedia|FFSKY|Opa-?Til|FFOnline|Cour89|Flactem|FFDic|Caves\s+of\s+Narshe|RPGClassics|Gamer\s+Guides|Game8|Piggyback|PSNProfiles|TrueAchievements|Exophase|Atomos199|FFUniverse|EliteGrindLab|DrSlice|Icksmehl|FFMASTER|BradyGames|Masvega|Xenomic)\b/i;

const DROP_SENTENCE_RE = /\b(remain(?:s)?\s+(?:unverified|untested|open|manual|partial|disputed|source-reported|to\s+be\s+researched)|not\s+(?:directly\s+)?(?:gameplay-)?(?:tested|verified|inferred)|has\s+not\s+been\s+(?:checked|tested|verified)|have\s+not\s+been\s+(?:checked|tested|verified)|verification\s+remains?\s+open|owner-gated|corroborat(?:e|es|ed|ing)|cross-checked|cross-source|source[- ]?(?:provenance|conflict(?:ed|s)?|scope|scoped)|evidence\s+status|guide\s+coverage|reference\s+coverage|coverage\s+(?:note|warning|status|limit|remains?|is)|modeled\s+synthesis-shop\s+windows?|single-source|multi-source|secondary\s+evidence|subjective[,\s]+(?:single-source\s+)?(?:wording|rating|label|route\s+assessment)|availability\s+is\s+unverified|windows?\s+are\s+not\s+verified|not\s+verified\s+rescue|is\s+source-reported|are\s+source-backed|optional\s+and\s+source-specific|effect\s+is\s+disputed|is\s+disputed|are\s+disputed|differs?\s+by\s+source|audit(?:ed|ing)?\s+(?:by|as|in|against|outside|separately)|not\s+(?:fully\s+)?audited|Japanese\s+[^\s]+\s+row\s+maps|separate\s+[^\s]+\s+item-shop\s+paths|bestiary\s+keeps|item\s+catalog\s+records|location-sweep\s+objective|Opa-?Til|FFUniverse|EliteGrindLab|Atomos199|Flactem|FFDic|Cour89|FFSKY|FFOnline|Caves\s+of\s+Narshe|RPGClassics|Gamer\s+Guides|Game8|Piggyback|PSNProfiles|TrueAchievements|Exophase|DrSlice|Icksmehl|FFMASTER|BradyGames|Masvega|Xenomic|player-authored\s+Steam\s+guide|PS1\s+boss\s+FAQ)\b/i;

const LEFTOVER_META_RE = /\b(GameFAQs|Jegged|Final\s+Fantasy\s+Wiki|FFWiki|Caves\s+of\s+Narshe|Cour89|FFSKY|RPGClassics|FFDic|Flactem|Gamer\s+Guides|Game8|Opa-?Til|FFOnline|Piggyback|PSNProfiles|TrueAchievements|Exophase|Atomos199|FFUniverse|EliteGrindLab|DrSlice|Icksmehl|FFMASTER|BradyGames|Masvega|Xenomic|PlayStation\s+FAQ|original\s+PlayStation\s+guide|source\s+guide|older\s+guide|reviewed\s+(?:routes?|guides?|sources?|normal\s+routes?|standard-route)|published\s+(?:guides?|reports?|sources?)|cited\s+(?:guides?|tables?|sources?|references?)|source[- ]?(?:checked|linked|ordered|specific|backed|conflict(?:ed|s)?|scope|scoped|reported|listed|target|status|provenance)|unverified|untested|verified|disputed|provenance|modeled|canonical|audit(?:ed)?|research(?:ed)?|coverage|owner-gated|gameplay-tested|evidence\s+status)\b/i;

export function isInternalProvenanceNote(text: string | undefined | null): boolean {
  if (!text) return false;
  return PROVENANCE_NOTE_RE.test(text);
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

export function formatPlayerLabel(label: string | undefined | null): string {
  if (!label) return "";
  return label
    .replace(/\s*\([^)]*\b(?:GameFAQs|Jegged|FFWiki|Wiki|FFSKY|Caves of Narshe|Cour89|Flactem|FFDic|RPGClassics|Gamer Guides|Game8|Opa-?Til|FFOnline|FFUniverse|EliteGrindLab|Icksmehl|source[- ]?conflict|source[- ]?reported|source[- ]?checked|unverified|disputed|counter unresolved|per\s+\w+)[^)]*\)/gi, "")
    .replace(/\b(?:source-reported|source-checked|source-linked|source-backed|source-specific|source-listed|source-scoped|disputed|unverified|modeled|researched)\s+/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function formatPlayerText(text: string | undefined | null): string {
  if (!text) return "";
  const sentences = text.split(/(?<=[.!?])\s+/);
  const cleanedSentences: string[] = [];

  for (let sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed) continue;

    // Rewrite speedrun target phrasing and direct publisher attributions cleanly before drop checks.
    sentence = trimmed
      .replace(/\b(?:The\s+)?(?:original\s+PlayStation\s+)?(?:NTSC\s+)?(?:Perfect\s+Game\s+|Excalibur\s+II\s+)?source(?:'s\s+[A-Z0-9-]+\s+route)?\s+targets\b/gi, "Excalibur II pace targets")
      .replace(/\bthe\s+(?:original\s+PlayStation\s+)?(?:NTSC\s+)?source\s+targets\b/gi, "the Excalibur II pace targets")
      .replace(/\bthe\s+source\s+targets\b/gi, "the Excalibur II pace targets")
      .replace(/\b(?:GameFAQs|Jegged|Final\s+Fantasy\s+Wiki|FFWiki|RPGClassics)\s+describes\s+([^.,;]+?)\s+as\s+/gi, "$1 is ")
      .replace(/\b(?:According\s+to\s+)?(?:GameFAQs(?:'s)?|Jegged(?:'s)?|Final\s+Fantasy\s+Wiki(?:'s)?|FFWiki(?:'s)?|RPGClassics(?:'s)?)\s+(?:and\s+(?:GameFAQs|Jegged|Final\s+Fantasy\s+Wiki|FFWiki|RPGClassics)\s+)?(?:also\s+)?(?:says?|notes?|recommends?|reports?|lists?|warns?|describes?|identifies?|suggests?|states?|places?|gives?|calls?|marks?|confirms?|documents?|tracks?|targets?)\s+(?:that\s+)?/gi, "")
      .replace(/\band\s+says\s+/gi, "and ")
      .replace(/\bthe\s+guides\s+give\s+no\s+reason\s+to\s+delay\b/gi, "there is no reason to delay")
      .replace(/^HP\s+is\s+disputed:[^;]*;\s*/i, "")
      .replace(/;\s*(?:an?\s+older\s+)?(?:GameFAQs|Jegged|Final\s+Fantasy\s+Wiki|FFWiki|RPGClassics)\b[^.]*/gi, "")
      .replace(/,\s*(?:while|whereas)\s+(?:an?\s+older\s+)?(?:GameFAQs|Jegged|Final\s+Fantasy\s+Wiki|FFWiki|RPGClassics)\b[^.]*/gi, "")
      .replace(/\b(?:The\s+)?(?:original\s+)?PlayStation\s+(?:FAQ|guide|route\s+guide)\s+(?:says|warns|notes|lists|marks|recommends)\s+(?:that\s+)?/gi, "Note: ")
      .replace(/\bresearched\s+screen\s+order\b/gi, "recommended screen order")
      .replace(/\b(?:source-linked|source-checked|source-backed|source-reported|source-specific|source-ordered|source-listed|source-scoped)\s+/gi, "")
      .replace(/\b(?:modeled|canonical|researched)\s+/gi, "")
      .replace(/\bdisputed\s+/gi, "")
      .replace(/\bunverified\s+/gi, "")
      .replace(/\buntested\s+/gi, "")
      .replace(/\bverified\s+/gi, "")
      .replace(/\s+([.,;:])/g, "$1")
      .replace(/\s{2,}/g, " ")
      .trim();

    if (!sentence || DROP_SENTENCE_RE.test(sentence) || LEFTOVER_META_RE.test(sentence)) continue;

    if (/^[a-z]/.test(sentence)) {
      sentence = sentence[0].toUpperCase() + sentence.slice(1);
    }
    cleanedSentences.push(sentence);
  }

  return cleanedSentences.join(" ");
}
