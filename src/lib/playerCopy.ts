const PROVENANCE_NOTE_RE = /\b(corroborat(?:e|es|ed|ing)|modeled\s+(?:core\s+stats?|synthesis-shop\s+windows?|acquisition|routes?|entries?|records?|encounters?)|single-source|multi-source|source[- ]?(?:conflict(?:ed|s)?|disagreement|difference|scope|scoped|table|tables|list|lists|walkthrough|guide|guides|route|routes|entry|entries|spelling|spellings|targets?|guidance|advice|provenance|checked|linked|backed|reported|ordered|specific|listed)|published\s+(?:guides?|sources?|tables?|catalogs?|bestiaries?|walkthroughs?)|reviewed\s+(?:guides?|sources?|routes?|tables?)|cited\s+(?:sources?|guides?|tables?|references?)|cross-checked|provenance|audit(?:ed|ing|s)?|research\s+(?:status|notes?|coverage|limits?)|owner-gated|gameplay-tested|direct\s+(?:live-)?gameplay|current-build\s+(?:unlock|verification|access|availability|behavior)|release-by-release\s+parity|not\s+directly\s+tested|remains?\s+(?:unverified|untested|open|manual|partial)|Event\s+table\s+lists|ordinary\s+Enemy\s+table|monster\s+encyclopedia|FFSKY|Opa-?Til|FFOnline|Cour89|Flactem|FFDic|Caves\s+of\s+Narshe|RPGClassics|Gamer\s+Guides|Game8|Piggyback|PSNProfiles|TrueAchievements|Exophase|Atomos199|FFUniverse|EliteGrindLab|DrSlice|Icksmehl|FFMASTER|BradyGames|Masvega|Xenomic)\b/i;

const PUBLISHER_NAME_RE = /\b(GameFAQs|Jegged|Final\s+Fantasy\s+Wiki|FFWiki|Caves\s+of\s+Narshe|Cour89|FFSKY|RPGClassics|FFDic|Flactem|Gamer\s+Guides|Game8|Opa-?Til|FFOnline|Piggyback|PSNProfiles|TrueAchievements|Exophase|Atomos199|FFUniverse|EliteGrindLab|DrSlice|Icksmehl|FFMASTER|BradyGames|Masvega|Xenomic|Kyokugen|PlayStation\s+FAQ|original\s+PlayStation\s+guide|Japanese\s+and\s+English\s+guides?|source\s+guide|older\s+guide|reviewed\s+routes?|reviewed\s+guides?|published\s+guides?|cited\s+guides?)\b/i;

const DROP_CLAUSE_RE = /\b(remain(?:s)?\s+(?:unverified|untested|open|manual|partial|to\s+be\s+researched)|not\s+(?:directly\s+)?(?:gameplay-)?(?:tested|verified|confirmed|established)|(?:has|have|is|are)\s+not\s+(?:been\s+)?(?:checked|tested|verified|confirmed|established|inferred)|(?:does|do)\s+not\s+(?:verify|confirm|establish|prove|settle|resolve)|verification\s+remains?\s+open|owner-gated|corroborat(?:e|es|ed|ing)|cross-checked|source[- ]?(?:provenance|conflict(?:ed|s)?|scoped|disputed|table|tables)|evidence\s+status|guide\s+coverage|reference\s+coverage|modeled\s+(?:synthesis-shop\s+windows?|route|routes|entry|entries)|single-source|multi-source|published[- ]table\s+evidence|live[- ]menu\s+(?:confirmation|verification)|release(?:\/build)?\s+parity|direct\s+menu\s+verification|without\s+a\s+direct\s+game\s+check|the\s+sources\s+give\s+no\s+party-level\s+target)\b/i;
const FINAL_LEAK_GUARD_RE = /\b(verified|unverified|untested|disputed|modeled|canonical|provenance|research|researched|audit|audited|coverage|owner-gated|single-source|multi-source|gameplay-tested)\b|source[- ]?(?:checked|linked|ordered|specific|backed|conflict|scope|scoped|guide|reported|listed|target|status|provenance)/i;

const ACTIONABLE_CLAUSE_RE = /\b(safe\s+checkpoint|check\s+(?:the\s+)?displayed|before\s+(?:the|entering|leaving|boarding|operating|ascending|descending|talking|finishing)|save\s+before|reload\s+if|retain\s+the|keep\s+the|buy\s+by|finish\s+any|do\s+not\s+(?:sell|skip|leave|assume)|use\s+(?:the\s+)?(?:first-visit|pre-|this|it))\b/i;

const PUBLISHER_SUBJECT = "(?:GameFAQs(?:'s)?|Jegged(?:'s)?|Final\\s+Fantasy\\s+Wiki(?:'s)?|FFWiki(?:'s)?|Caves\\s+of\\s+Narshe(?:'s)?|Cour89(?:'s)?|FFSKY(?:'s)?|RPGClassics(?:'s)?|FFDic(?:'s)?|Flactem(?:'s)?|Gamer\\s+Guides(?:'s)?|Game8(?:'s)?|Opa-?Til(?:'s)?|FFOnline(?:'s)?|Piggyback(?:'s)?|Atomos199(?:'s)?|FFUniverse(?:'s)?|EliteGrindLab(?:'s)?|DrSlice(?:'s)?|Icksmehl(?:'s)?|FFMASTER(?:'s)?|BradyGames(?:'s)?|Masvega(?:'s)?|Xenomic(?:'s)?)";

const DESCRIBES_AS_RE = new RegExp(`\\b${PUBLISHER_SUBJECT}\\s+describes\\s+([^.,;]+?)\\s+as\\s+([^.,;]+?)(?=\\s+and\\s+says\\b|\\s*[.,;]|$)`, "gi");
const LEADING_ATTRIBUTION_RE = new RegExp(`\\b(?:According\\s+to\\s+)?${PUBLISHER_SUBJECT}\\s+(?:and\\s+${PUBLISHER_SUBJECT}\\s+)?(?:also\\s+)?(?:says?|notes?|recommends?|reports?|lists?|warns?|describes?|identifies?|suggests?|states?|places?|gives?|calls?|marks?|confirms?|documents?|tracks?|targets?)\\s+(?:that\\s+)?`, "gi");
const SEMICOLON_PUBLISHER_RE = new RegExp(`;\\s*(?:an?\\s+older\\s+)?${PUBLISHER_SUBJECT}\\b[^.;]*`, "gi");
const WHILE_PUBLISHER_RE = new RegExp(`,\\s*(?:while|whereas)\\s+(?:an?\\s+older\\s+)?${PUBLISHER_SUBJECT}\\b[^.;]*`, "gi");

export function isInternalProvenanceNote(text: string | undefined | null): boolean {
  if (!text) return false;
  if (!PROVENANCE_NOTE_RE.test(text)) return false;
  // Preserve notes that embed an actionable player instruction (e.g., safe checkpoint or displayed-stock check).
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
    .replace(/\s*;\s*source\s+conflict/gi, "")
    .replace(/\s+per\s+(?:GameFAQs|Jegged|Final Fantasy Wiki|FFWiki|Caves of Narshe|Cour89|FFSKY|RPGClassics|FFDic|Flactem|Gamer Guides|Game8|Opa-?Til|FFOnline|Piggyback|Atomos199|FFUniverse|EliteGrindLab|DrSlice|Icksmehl|FFMASTER|BradyGames|Masvega|Xenomic)\b/gi, "")
    .replace(/\s*\((?:(?:GameFAQs|Jegged|Final Fantasy Wiki|FFWiki|Caves of Narshe|Cour89|FFSKY|RPGClassics|FFDic|Flactem|Gamer Guides|Game8|Opa-?Til|FFOnline|Piggyback|Atomos199|FFUniverse|EliteGrindLab|DrSlice|Icksmehl|FFMASTER|BradyGames|Masvega|Xenomic|source|unverified|disputed)[^)]*)\)/gi, "")
    .replace(/\s*—\s*(?:source[- ]?specific|unverified|disputed)\b.*$/i, "")
    .replace(/\b(?:source-linked|source-checked|source-backed|source-reported|source-specific|source-ordered|source-listed|source-scoped|unverified|disputed)\s+/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function cleanClause(raw: string): string {
  let clause = raw
    .trim()
    .replace(DESCRIBES_AS_RE, (_, subject: string, quality: string) => `${subject.trim()} is ${quality.trim()}`)
    .replace(/\band\s+says\s+/gi, "and ")
    .replace(LEADING_ATTRIBUTION_RE, "")
    .replace(SEMICOLON_PUBLISHER_RE, "")
    .replace(WHILE_PUBLISHER_RE, "")
    .replace(/\band\s+and\b/gi, "and")
    .replace(/\band\s*([.,;:])/g, "$1")
    .replace(/\band\s+$/i, "")
    .replace(/\b(?:The\s+)?(?:original\s+PlayStation\s+(?:NTSC\s+)?)?(?:(?:Perfect\s+Game|Excalibur\s+II)\s+)?source\s+targets\b/gi, "Excalibur II speedrun pace targets")
    .replace(/\bdiffers?\s+by\s+source\b/gi, "varies slightly")
    .replace(/\b(?:The\s+)?(?:original\s+)?PlayStation\s+(?:FAQ|guide|route\s+guide)\s+(?:says|warns|notes|lists|marks|recommends)\s+(?:that\s+)?/gi, "")
    .replace(/\bThe\s+reviewed\s+(?:routes?|guides?|sources?)\s+(?:make|give|list|note|recommend)\b/gi, "No")
    .replace(/\bNo\s+no\b/gi, "No")
    .replace(/\bthe\s+guides\s+give\s+no\s+reason\b/gi, "there is no reason")
    .replace(/\b(?:source-linked|source-checked|source-backed|source-reported|source-specific|source-ordered|source-listed|source-scoped|source-conflict(?:ed)?|source-disputed)\s+/gi, "")
    .replace(/\b(?:modeled|canonical)\s+/gi, "")
    .replace(/\b(?:is|are|remains?)\s+(?:disputed|unverified|untested)\b/gi, "")
    .replace(/\b(?:disputed|unverified|untested|verified|researched|audited)\b/gi, "")
    .replace(/\b(?:newer-release|current-release|current-build)\s+[^.;,]*\b(?:behavior|parity|availability|stock)\s*$/gi, "")
    .replace(/\b(?:published|reviewed|cited)\s+(?:guides?|sources?|tables?|references?)\b/gi, "this guide")
    .replace(/\bFAQ-listed\s+/gi, "")
    .replace(/\bcross-checked\s+/gi, "")
    .replace(/\b(?:research|provenance|audit|coverage)\b/gi, "guide")
    .replace(/\bsource\s+(?:targets?|status|scope|guide|conflict|provenance)\b/gi, "guide note")
    .replace(/\s+([.,;:])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();

  if (!clause || DROP_CLAUSE_RE.test(raw) || DROP_CLAUSE_RE.test(clause) || PUBLISHER_NAME_RE.test(clause) || FINAL_LEAK_GUARD_RE.test(clause)) return "";
  if (/^[a-z]/.test(clause)) clause = clause[0].toUpperCase() + clause.slice(1);
  if (!/[.!?]$/.test(clause)) clause = `${clause}.`;
  return clause;
}

export function formatPlayerText(text: string | undefined | null): string {
  if (!text) return "";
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

    // If the whole sentence failed because one clause contains provenance/audit jargon,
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
