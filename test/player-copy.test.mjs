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
import { filterPlayerNotes, formatPlayerLabel, formatPlayerText, isInternalProvenanceNote } from "../src/lib/playerCopy.ts";

const META_LEAK_RE = /GameFAQs|Jegged|Final Fantasy Wiki|FFWiki|Caves of Narshe|Cour89|FFSKY|RPGClassics|FFDic|Flactem|Gamer Guides|Game8|Opa-?Til|FFOnline|PSNProfiles|TrueAchievements|Exophase|Piggyback|Atomos199|FFUniverse|EliteGrindLab|DrSlice|Icksmehl|FFMASTER|BradyGames|Masvega|Xenomic|source[- ]?(?:checked|linked|ordered|specific|backed|conflict(?:ed|s)?|scope|scoped|guide|reported|listed|target|status|provenance)|\b(?:research|researched|coverage|verified|unverified|untested|provenance|modeled|canonical|gameplay[- ]?tested|published guide|reviewed guide|cited table|cited guide|audit|audited|owner[- ]?gated|single[- ]?source|multi[- ]?source|disputed|evidence status)\b/i;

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
  for (const map of chocographMaps) check(`choco.${map.number}`, map.treasureLocation);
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
