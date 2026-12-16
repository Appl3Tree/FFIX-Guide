import test from "node:test";
import assert from "node:assert/strict";
import { walkthroughChapters } from "../src/data/walkthrough.ts";
import { activeTimeEvents } from "../src/data/ates.ts";
import { missables } from "../src/data/missables.ts";
import { steamAchievements, ps4Trophies, xboxAchievements, iosAchievements, androidAchievements } from "../src/data/achievements.ts";
import { enemyRecords } from "../src/data/enemies.ts";
import { itemAcquisitionPaths, sourceInventoryTargets, itemCategoryGuidance } from "../src/data/items.ts";
import { synthesisRecipes } from "../src/data/synthesis.ts";
import { chocographMaps } from "../src/data/chocobo.ts";
import { tetraMasterCards } from "../src/data/tetraMasterCards.ts";
import { sideContentRecords } from "../src/data/sideContent.ts";
import { excalibur2TimerEvidence, excalibur2CollectionCompatibility } from "../src/data/excalibur2.ts";
import { gameRouteEdges, gameRouteCutoffs, storyPartySequences } from "../src/data/progression.ts";
import { chapterInlineDisc1 } from "../src/data/chapterInlineDisc1.ts";
import { chapterInlineDisc2 } from "../src/data/chapterInlineDisc2.ts";
import { chapterInlineDisc3 } from "../src/data/chapterInlineDisc3.ts";
import { chapterInlineDisc4 } from "../src/data/chapterInlineDisc4.ts";
import { globalSearchPart1 } from "../src/data/globalSearchPart1.ts";
import { globalSearchPart2 } from "../src/data/globalSearchPart2.ts";
import { globalSearchPart3 } from "../src/data/globalSearchPart3.ts";
import { globalSearchPart4 } from "../src/data/globalSearchPart4.ts";
import { shopReferenceGroupsPart1 } from "../src/data/shopReferencePart1.ts";
import { shopReferenceGroupsPart2 } from "../src/data/shopReferencePart2.ts";
import { treasureReferenceGroups } from "../src/data/treasureReferenceIndex.ts";
import { synthesisReferenceRecords } from "../src/data/synthesisReferenceIndex.ts";
import { filterPlayerNotes, formatPlayerLabel, formatPlayerText, isInternalProvenanceNote } from "../src/lib/playerCopy.ts";
import { getEnemyPreparationCopy, getSectionPreparationCopy, PLAYER_PREPARATION_BY_ENEMY, PLAYER_PREPARATION_BY_SECTION } from "../src/data/playerPreparationCopy.ts";
import { PLAYER_COPY_OVERRIDES } from "../src/data/playerCopyOverrides.ts";

const META_LEAK_RE = /(?:^|[^a-zA-Z0-9_])(GameFAQs|Jegged|Final Fantasy Wiki|FFWiki|Caves of Narshe|CavesOfNarshe|Cour89|FFSKY|RPGClassics|FFDic|Flactem|Gamer Guides|GamerGuides|Game8|Opa-?Til|FFOnline|PSNProfiles|TrueAchievements|TrueSteamAchievements|Exophase|Piggyback|Atomos199|FFUniverse|EliteGrindLab|DrSlice|Icksmehl|FFMASTER|BradyGames|Masvega|Xenomic|Kyokugen|Neoseeker|StrategyWiki|Kamigame|TozAnarkand|Rapla|Xiamut|Jinsoku|Syumimania|NYUSUKE|Papastew|VGKAMI|Kinkoma|Puki|Gbness|Blackestmage|Andrew_Testa|ATadeo_|Revival_Flame|VGR|Skasch|MIZUKEN|mikotomoki|Meristation|GameClue|GamerSky|GameRevolution|ArrPeeGeeZ|CouchPotato|LMagnuz|Magicxgame|Scizoreon|Sybillium|Ultima13|Vriske|YSF|bover_87|Nibelung|SaladFrog|TheSlacker|Lesieur|dammit9x|atwiki|wikiwiki|PlayStationTrophies|XboxAchievements|Hima Trophy|Gamers Wiki|Gorilla ?Wiki|Quest Compendium|Land Island|Balamb Garden|Seven Heavens|Trophies Hunter|Steam Community|Almar|Deis'? Discs|Megane Kangaroo|Game Dog|Noisy Pixel|RPG ?Site|X Buster|Red[_ ]Scarlet|PlayOnline|Kouryaku\.red|FF9Guide\.info|Final-Fantasy\.ch|FFDQ|FF9攻略情報サイト|FF9まとめ|FF用語辞典|攻略空間|極限攻略|彩りの大地|眼鏡カンガルー|天幻网|喵喵的家|Final Fantasy Exodus|Final Fantasy Extreme|Final Fantasy Online|Steam comment(?:er)?|Steam guide|Xbox achievement guide|trophy guide|perfect-save guide|guide author|route sources?|other guides?|older guide|published guides?|published tables?|published routes?|reviewed guides?|reviewed routes?|reviewed catalogs?|source[- ]?(?:checked|linked|ordered|specific|backed|conflict(?:ed|s)?|dispute|scope|scoped|guide|reported|listed|target|status|provenance)|research|researched|coverage|verified|unverified|untested|provenance|modeled|modelled|canonical|gameplay[- ]?tested|crosswalk|cross-checked|audit|audited|owner[- ]?gated|single[- ]?source|multi[- ]?source|disputed|evidence status|\.(?:com|net|org|jp|de|it|info|red|ch)\b)(?:$|[^a-zA-Z0-9_])/i;

test("playerCopy strips all internal source/audit/publisher jargon without emptying walkthrough steps or core missable fields", () => {
  const leaks = [];
  const check = (label, raw, formatter = formatPlayerText) => {
    if (!raw) return;
    const output = formatter(raw);
    if (META_LEAK_RE.test(output)) leaks.push(`${label}: ${output.slice(0, 120)}`);
  };

  for (const chapter of walkthroughChapters) {
    check(`wt.${chapter.areaId}.overview`, chapter.overview);
    check(`wt.${chapter.areaId}.timed`, chapter.timedRouteNote);
    for (const section of chapter.sections) {
      check(`wt.${section.id}.summary`, section.summary);
      if (section.preparationGuidance) {
        check(`wt.${section.id}.prep.lvl`, section.preparationGuidance.levelRationale);
        check(`wt.${section.id}.prep.diff`, section.preparationGuidance.difficultyAssessment);
        check(`wt.${section.id}.prep.grind`, section.preparationGuidance.optionalGrinding);
        check(`wt.${section.id}.prep.setup`, section.preparationGuidance.setupAdvice);
      }
      for (const step of section.steps) {
        const rendered = formatPlayerText(step.text);
        assert.ok(rendered.length > 0, `Walkthrough step ${step.id} must remain non-empty after player formatting.`);
        check(`wt.${step.id}.text`, step.text);
        check(`wt.${step.id}.detail`, step.detail);
        check(`wt.${step.id}.detailSummary`, step.detailSummary);
      }
    }
  }

  for (const event of activeTimeEvents) {
    assert.ok(formatPlayerText(event.trigger).length > 0, `ATE ${event.id} trigger must remain non-empty.`);
    check(`ate.${event.id}.trigger`, event.trigger);
    if (event.note && !isInternalProvenanceNote(event.note)) check(`ate.${event.id}.note`, event.note);
  }

  for (const record of missables) {
    for (const key of ["title", "consequence", "deadline", "action"]) {
      assert.ok(formatPlayerText(record[key]).length > 0, `Missable ${record.id}.${key} must remain non-empty.`);
      check(`miss.${record.id}.${key}`, record[key]);
    }
    check(`miss.${record.id}.next`, record.nextAvailability);
    check(`miss.${record.id}.recovery`, record.recovery);
    if (record.note && !isInternalProvenanceNote(record.note)) check(`miss.${record.id}.note`, record.note);
  }

  for (const achievement of [...steamAchievements, ...ps4Trophies, ...xboxAchievements, ...iosAchievements, ...androidAchievements]) {
    check(`ach.${achievement.id}`, achievement.guideNote);
    for (const item of achievement.guideChecklist ?? []) {
      check(`ach.${achievement.id}.method`, item.method);
      check(`ach.${achievement.id}.note`, item.note);
    }
  }

  for (const enemy of enemyRecords) {
    for (const fact of enemy.facts) {
      check(`enemy.${enemy.id}.fact.label`, fact.label);
      check(`enemy.${enemy.id}.fact.detail`, fact.detail);
    }
    for (const strategy of enemy.strategies) {
      assert.ok(formatPlayerText(strategy.detail).length > 0, `Enemy strategy ${enemy.id}/${strategy.title} must remain non-empty.`);
      check(`enemy.${enemy.id}.strategy`, strategy.detail);
    }
    for (const slot of [...enemy.steals, ...enemy.drops]) check(`enemy.${enemy.id}.loot`, slot.note);
    for (const note of filterPlayerNotes(enemy.notes)) check(`enemy.${enemy.id}.note`, note, (value) => value);
    if (enemy.preparationGuidance) {
      check(`enemy.${enemy.id}.prep.lvl`, enemy.preparationGuidance.levelRationale);
      check(`enemy.${enemy.id}.prep.diff`, enemy.preparationGuidance.difficultyAssessment);
      check(`enemy.${enemy.id}.prep.grind`, enemy.preparationGuidance.optionalGrinding);
      check(`enemy.${enemy.id}.prep.setup`, enemy.preparationGuidance.setupAdvice);
    }
  }

  for (const path of itemAcquisitionPaths) {
    check(`path.${path.id}.shop`, path.shopName, formatPlayerLabel);
    check(`path.${path.id}.conditions`, path.conditions);
    if (path.notes && !isInternalProvenanceNote(path.notes)) check(`path.${path.id}.notes`, path.notes);
  }
  for (const target of sourceInventoryTargets) check(`target.${target.id}`, target.interpretation);
  for (const guidance of itemCategoryGuidance) check(`guidance.${guidance.id}`, guidance.interpretation);
  for (const recipe of synthesisRecipes) {
    if (recipe.notes && !isInternalProvenanceNote(recipe.notes)) check(`recipe.${recipe.id}`, recipe.notes);
  }
  for (const map of chocographMaps) {
    check(`choco.${map.number}.loc`, map.treasureLocation);
    check(`choco.${map.number}.ability`, map.treasureAbility, formatPlayerText);
  }
  for (const card of tetraMasterCards) {
    check(`card.${card.number}.1`, card.firstListedOpportunity.summary);
    for (const opp of card.additionalOpportunities ?? []) check(`card.${card.number}.add`, opp.summary);
  }
  for (const record of sideContentRecords) check(`side.${record.id}`, record.summary);
  for (const note of [...excalibur2TimerEvidence, ...excalibur2CollectionCompatibility]) check(`ex2.${note.id}`, note.detail);
  for (const edge of gameRouteEdges) check(`edge.${edge.id}`, edge.summary);
  for (const cutoff of gameRouteCutoffs) check(`cutoff.${cutoff.id}`, cutoff.trigger);
  for (const sequence of storyPartySequences) {
    for (const phase of sequence.phases) check(`seq.${sequence.id}`, phase.summary);
  }

  assert.deepEqual(leaks, []);
});

test("generated UI shards (chapterInline, globalSearch, shops, treasures, synthesis) have zero publisher/author leaks or [object Object]", () => {
  const shardLeaks = [];
  const walk = (label, value) => {
    if (!value) return;
    if (typeof value === "string") {
      if (value.includes("[object Object]")) shardLeaks.push(`${label}: [object Object] in "${value.slice(0, 120)}"`);
      const match = value.match(META_LEAK_RE);
      if (match) shardLeaks.push(`${label}: matched "${match[1]}" in "${value.slice(0, 140)}"`);
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item, idx) => walk(`${label}[${idx}]`, item));
      return;
    }
    if (typeof value === "object") {
      for (const [key, nested] of Object.entries(value)) {
        if (/^(id|pathId|itemId|enemyId|chapterId|sectionId|stepId|markId|recipeId|encounterId|parityId|objectiveId|sourceIds|keywords|category|method|availability|kind|slot|triggerMode)$/.test(key)) continue;
        walk(`${label}.${key}`, nested);
      }
    }
  };
  walk("inline1", chapterInlineDisc1);
  walk("inline2", chapterInlineDisc2);
  walk("inline3", chapterInlineDisc3);
  walk("inline4", chapterInlineDisc4);
  walk("search1", globalSearchPart1);
  walk("search2", globalSearchPart2);
  walk("search3", globalSearchPart3);
  walk("search4", globalSearchPart4);
  walk("shops1", shopReferenceGroupsPart1);
  walk("shops2", shopReferenceGroupsPart2);
  walk("treasures", treasureReferenceGroups);
  walk("synthesis", synthesisReferenceRecords);
  assert.deepEqual(shardLeaks, []);
});

test("every walkthrough section and enemy preparationGuidance has clean hand-authored playerPreparationCopy with zero unnamed meta-references", () => {
  const UNNAMED_META_RE = /\b(the\s+notes\b|no\s+notes\b|enemy\s+stat,\s+not\s+a\s+party|boss(?:'s)?\s+stat,\s+not\s+a\s+party|D[1-4]-\d\d|table\s+evidence|published-table|no\s+(?:source|rate|odds|frequency)\s+(?:is|are)\s+(?:inferred|asserted|verified|confirmed|established)|Goldnadel|みこしかつぎ|Südentor|Baumwollkleid|reviewed\s+(?:guides?|routes?|tables?|sources?|standard)|reports?\s+(?:differ|conflict)|preserve\s+both)\b/i;

  for (const chapter of walkthroughChapters) {
    for (const section of chapter.sections) {
      if (!section.preparationGuidance) continue;
      const copy = getSectionPreparationCopy(section.id);
      assert.ok(copy && copy.setup.trim().length > 20, `Missing clean playerPreparationCopy for walkthrough section ${section.id}`);
      for (const value of [copy.suggestedLevel, copy.profile, copy.grinding, copy.setup]) {
        if (!value) continue;
        assert.doesNotMatch(value, META_LEAK_RE, `Meta leak in section prep ${section.id}: ${value}`);
        assert.doesNotMatch(value, UNNAMED_META_RE, `Unnamed meta leak in section prep ${section.id}: ${value}`);
      }
    }
  }

  for (const enemy of enemyRecords) {
    if (!enemy.preparationGuidance) continue;
    const copy = getEnemyPreparationCopy(enemy.id);
    assert.ok(copy && copy.setup.trim().length > 20, `Missing clean playerPreparationCopy for enemy ${enemy.id}`);
    for (const value of [copy.suggestedLevel, copy.profile, copy.grinding, copy.setup]) {
      if (!value) continue;
      assert.doesNotMatch(value, META_LEAK_RE, `Meta leak in enemy prep ${enemy.id}: ${value}`);
      assert.doesNotMatch(value, UNNAMED_META_RE, `Unnamed meta leak in enemy prep ${enemy.id}: ${value}`);
    }
  }

  assert.ok(Object.keys(PLAYER_PREPARATION_BY_SECTION).length >= 45);
  assert.ok(Object.keys(PLAYER_PREPARATION_BY_ENEMY).length >= 23);

  for (const [key, value] of Object.entries(PLAYER_COPY_OVERRIDES)) {
    if (!value) continue;
    assert.doesNotMatch(value, META_LEAK_RE, `Meta leak in playerCopyOverrides[${key}]: ${value.slice(0, 140)}`);
    assert.doesNotMatch(value, UNNAMED_META_RE, `Unnamed meta leak in playerCopyOverrides[${key}]: ${value.slice(0, 140)}`);
  }
});

test("playerCopy preserves actionable player clauses when paired with provenance jargon in the same sentence", () => {
  const safeCheckpointNote = "Newer-release behavior remains unverified, so the final ride is the safe checkpoint.";
  assert.equal(isInternalProvenanceNote(safeCheckpointNote), false);
  const formattedCheckpoint = formatPlayerText(safeCheckpointNote);
  assert.match(formattedCheckpoint, /final ride is the safe checkpoint/i);
  assert.equal(META_LEAK_RE.test(formattedCheckpoint), false);

  const dragonsGateNote = "Use the first-visit Dragon's Gate stop before entering the Grotto as the safe checkpoint; the exact last physically reachable transaction and current-release menu behavior remain unverified.";
  assert.equal(isInternalProvenanceNote(dragonsGateNote), false);
  const formattedGate = formatPlayerText(dragonsGateNote);
  assert.match(formattedGate, /first-visit Dragon's Gate stop before entering the Grotto as the safe checkpoint/i);
  assert.equal(META_LEAK_RE.test(formattedGate), false);

  const stockCheckNote = "This is a source-table cross-check, not direct menu verification; check displayed stock and price.";
  assert.equal(isInternalProvenanceNote(stockCheckNote), false);
  const formattedStock = formatPlayerText(stockCheckNote);
  assert.match(formattedStock, /Check displayed stock and price/i);
  assert.equal(META_LEAK_RE.test(formattedStock), false);
});
