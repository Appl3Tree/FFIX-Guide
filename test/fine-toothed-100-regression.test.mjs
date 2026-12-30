import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { blueMagicMastery } from "../src/data/blueMagicMastery.ts";
import { chapterInlineDisc1 } from "../src/data/chapterInlineDisc1.ts";
import { chapterInlineDisc2 } from "../src/data/chapterInlineDisc2.ts";
import { chapterInlineDisc3 } from "../src/data/chapterInlineDisc3.ts";
import { chapterInlineDisc4 } from "../src/data/chapterInlineDisc4.ts";
import { objectives } from "../src/data/guide.ts";
import {
  RAGTIME_STEP_IDS,
  RAGTIME_STEP_WINDOW_BY_STEP_ID,
  ragtimeMouseFinalRewardObjectiveId,
  ragtimeMouseQuestions,
} from "../src/data/ragtimeMouse.ts";
import {
  applyStepMarksToProfile,
  computePlaystyleProgress,
  getCanonicalTrue100Keys,
  hasUnresolvedExclusiveAte,
} from "../src/domain/companion.ts";
import {
  createDefaultLibrary,
  isSafeRecordKey,
  normalizeLibrary,
  parseProgressBackup,
  setMark,
} from "../src/domain/progress.ts";
import { progressConflictKey, reconcileLibraries, resolveProgressConflicts } from "../src/domain/sync.ts";
import {
  applyLinkedMarkToggle,
  objectiveToChildObjectives,
} from "../src/lib/walkthroughChecklistSync.ts";

const allInlineBundles = {
  ...chapterInlineDisc1,
  ...chapterInlineDisc2,
  ...chapterInlineDisc3,
  ...chapterInlineDisc4,
};

test("inline Blue Magic covers all 24 spells on Quina-accessible chapters and omits absent-Quina chapters", () => {
  const absentQuinaChapters = [
    "disc-1.evil-forest",
    "disc-1.ice-cavern",
    "disc-2.treno",
    "disc-2.iifa-tree",
    "disc-2.battle-of-iifa-tree",
    "disc-3.the-home-front",
  ];
  for (const chapterId of absentQuinaChapters) {
    const bundle = allInlineBundles[chapterId];
    for (const section of Object.values(bundle.sections)) {
      for (const pool of section.areaPools) {
        for (const enemy of pool.enemies) {
          assert.equal(enemy.blueMagic.length, 0, `${chapterId} (${enemy.name}) must not render Blue Magic without Quina`);
        }
      }
      for (const boss of section.bossEncounters) {
        for (const enemy of boss.enemies) {
          assert.equal(enemy.blueMagic.length, 0, `${chapterId} boss (${enemy.name}) must not render Blue Magic without Quina`);
        }
      }
    }
  }

  const seenSpells = new Set();
  let inlineTeacherCount = 0;
  for (const bundle of Object.values(allInlineBundles)) {
    for (const section of Object.values(bundle.sections)) {
      for (const pool of section.areaPools) {
        for (const enemy of pool.enemies) {
          if (enemy.blueMagic.length > 0) inlineTeacherCount += 1;
          for (const bm of enemy.blueMagic) {
            assert.match(bm.markId, /^blue-magic-mastery\.quina\./);
            seenSpells.add(bm.abilityName);
          }
        }
      }
      for (const boss of section.bossEncounters) {
        for (const enemy of boss.enemies) {
          if (enemy.blueMagic.length > 0) inlineTeacherCount += 1;
          for (const bm of enemy.blueMagic) {
            assert.match(bm.markId, /^blue-magic-mastery\.quina\./);
            seenSpells.add(bm.abilityName);
          }
        }
      }
    }
  }
  assert.ok(inlineTeacherCount >= 500, `Expected >=500 inline Blue Magic placements, got ${inlineTeacherCount}`);
  assert.equal(seenSpells.size, blueMagicMastery.length);
  assert.ok(
    allInlineBundles["disc-3.on-the-high-seas"].sections["high-seas-blue-magic-world"].areaPools.length >= 6,
    "On the High Seas Blue Magic section must carry populated enemy pools",
  );
});

test("single-use treasures emit recoveryStatus and Disc IV Stellazzio recovery shares Disc I-III markIds", () => {
  let withRecovery = 0;
  for (const bundle of Object.values(allInlineBundles)) {
    for (const section of Object.values(bundle.sections)) {
      for (const treasure of section.treasures) {
        if (treasure.availability === "single-use" || treasure.availability === "one-time" || treasure.availability === "limited-window") {
          assert.ok(
            treasure.recoveryStatus === "permanent" || treasure.recoveryStatus === "recoverable",
            `${treasure.pathId} (${treasure.availability}) missing recoveryStatus`,
          );
          withRecovery += 1;
        }
      }
    }
  }
  assert.ok(withRecovery >= 300);

  const disc4Aries = allInlineBundles["disc-4.return-to-gaia"].sections["gaia-return-dali-aries"].treasures
    .find((entry) => entry.pathId === "item-path.disc-4.return-to-gaia.dali-aries-stellazzio");
  assert.equal(disc4Aries?.markId, "kit.treasure:item-path.disc-1.village-of-dali.aries-stellazzio");
});

test("objectiveToChildObjectives contains zero phantom IDs and Chocograph #5 completes Diggin' It!", () => {
  const validObjectiveIds = new Set(objectives.map((objective) => objective.id));
  for (const [parentId, children] of Object.entries(objectiveToChildObjectives)) {
    assert.ok(validObjectiveIds.has(parentId), `Phantom parent objective ${parentId}`);
    for (const childId of children) {
      assert.ok(validObjectiveIds.has(childId), `Phantom child objective ${childId} under ${parentId}`);
    }
  }

  let profile = { ...createDefaultLibrary(1).profiles[0], platform: "steam" };
  const chocographChildren = objectiveToChildObjectives["disc-3.aerial-exploration.all-chocograph-treasures"];
  assert.equal(chocographChildren.length, 24);
  assert.ok(chocographChildren.includes("disc-2.journey-to-outer-continent.chocograph-five"));
  for (let i = 0; i < chocographChildren.length; i += 1) {
    profile = applyLinkedMarkToggle(profile, chocographChildren[i], "dev-1", 100 + i);
  }
  assert.equal(profile.marks["disc-3.aerial-exploration.all-chocograph-treasures"]?.complete, true);
  assert.equal(profile.marks["achievement.steam.diggin-it"]?.complete, true);
});

test("Ragtime Mouse uses inline tracker across all 4 windows and keeps final 17th-encounter payout independent", () => {
  assert.equal(RAGTIME_STEP_IDS.size, 4);
  for (const stepId of ["ice-ragtime-mouse-safety", "outer-continent-ragtime-window", "aerial-ragtime-count", "final-preparations-ragtime-mouse"]) {
    assert.ok(RAGTIME_STEP_WINDOW_BY_STEP_ID[stepId], `Missing Ragtime window metadata for ${stepId}`);
  }
  assert.equal(
    allInlineBundles["disc-1.ice-cavern"].sections["ice-ragtime-mouse-early-window"].bossEncounters.length,
    0,
    "Ragtime Mouse must not render as a 3-enemy combat boss card",
  );

  let profile = { ...createDefaultLibrary(1).profiles[0], platform: "steam" };
  for (let i = 0; i < ragtimeMouseQuestions.length; i += 1) {
    profile = applyLinkedMarkToggle(profile, ragtimeMouseQuestions[i].objectiveId, "dev-1", 200 + i);
  }
  assert.notEqual(
    profile.marks[ragtimeMouseFinalRewardObjectiveId]?.complete,
    true,
    "16 answered statements must not auto-mark the 17th final payout encounter",
  );
  assert.notEqual(
    profile.marks["achievement.steam.beating-the-ragtime-blues"]?.complete,
    true,
    "Achievement unlocks only after claiming the final payout encounter",
  );

  profile = applyLinkedMarkToggle(profile, ragtimeMouseFinalRewardObjectiveId, "dev-1", 300);
  assert.equal(profile.marks["achievement.steam.beating-the-ragtime-blues"]?.complete, true);
});

test("True 100% denominator is honest, route-aware, and clamps 99.9% strictly below 100%", () => {
  const base = createDefaultLibrary(1).profiles[0];
  const standardInfo = getCanonicalTrue100Keys({ ...base, route: "standard" });
  const ex2Info = getCanonicalTrue100Keys({ ...base, route: "excalibur-ii" });
  assert.equal(standardInfo.counts.blueMagic, 24);
  assert.equal(standardInfo.counts.synthesis, 62);
  assert.equal(standardInfo.counts.supportMastery, 252);
  assert.equal(standardInfo.counts.actionMastery, 108);
  assert.equal(ex2Info.counts.total, standardInfo.counts.total + 1);
  assert.ok(!standardInfo.keys.objectives.some((id) => id.startsWith("achievement.")));
  assert.ok(!standardInfo.keys.objectives.some((id) => id.startsWith("blue-magic-mastery.")));

  // Mark all but 1 canonical item -> must display 99%, never 100%
  let almostDone = { ...base, route: "standard" };
  const allKeys = [
    ...standardInfo.keys.objectives,
    ...standardInfo.keys.blueMagic,
    ...standardInfo.keys.synthesis,
    ...standardInfo.keys.supportMastery,
    ...standardInfo.keys.actionMastery,
  ];
  for (let i = 0; i < allKeys.length - 1; i += 1) {
    almostDone = setMark(almostDone, allKeys[i], true, "dev-1", 400);
  }
  const summary = computePlaystyleProgress(almostDone, "100%");
  assert.equal(summary.completed, summary.total - 1);
  assert.equal(summary.percent, 99);

  // Hammer single-save 3-way choice: keeping Hammer, crafting Tin Armor, or crafting Pumice Piece each completes the slot
  for (const choiceKey of [
    "disc-4.final-preparations.hammer-ending",
    "kit.synth:synthesis-recipe.tin-armor",
    "kit.synth:synthesis-recipe.pumice-piece",
  ]) {
    let hammerDone = setMark(almostDone, allKeys[allKeys.length - 1], true, "dev-1", 401);
    hammerDone = setMark(hammerDone, "disc-4.final-preparations.hammer-choice", false, "dev-1", 402);
    hammerDone = setMark(hammerDone, choiceKey, true, "dev-1", 403);
    const fullSummary = computePlaystyleProgress(hammerDone, "100%");
    assert.equal(fullSummary.percent, 100, `Expected ${choiceKey} to satisfy the Hammer single-save choice`);
  }
});

test("schema validation rejects reserved object keys across backup parsing and conflict paths", () => {
  for (const reserved of ["__proto__", "constructor", "prototype", "__internal__"]) {
    assert.equal(isSafeRecordKey(reserved), false);
  }
  assert.equal(isSafeRecordKey("disc-1.alexandria.town-collectibles"), true);

  const invalidProfile = { ...createDefaultLibrary(10).profiles[0], id: "constructor" };
  assert.equal(
    parseProgressBackup({ ...createDefaultLibrary(10), selectedProfileId: "constructor", profiles: [invalidProfile] }),
    null,
  );
  const normalized = normalizeLibrary({ ...createDefaultLibrary(10), selectedProfileId: "constructor", profiles: [invalidProfile] }, 10);
  assert.ok(normalized.profiles.every((profile) => isSafeRecordKey(profile.id)));

  const rec = reconcileLibraries(createDefaultLibrary(10), createDefaultLibrary(20), createDefaultLibrary(30));
  const invalidPath = ["profiles", "constructor", "name"];
  assert.throws(
    () =>
      resolveProgressConflicts(
        rec.library,
        [{ path: invalidPath, local: { present: true, value: "A" }, cloud: { present: true, value: "B" } }],
        { [progressConflictKey(invalidPath)]: "local" },
      ),
    /safe field path/,
  );
});

test("Focus Mode refuses to guess unresolved mutually exclusive ATE branches", () => {
  const lib = createDefaultLibrary(10);
  const profile = lib.profiles[0];
  assert.equal(hasUnresolvedExclusiveAte(profile, ["disc-3.card-tournament.ates"]), true);
  const next = applyStepMarksToProfile(profile, ["disc-3.card-tournament.ates"], lib.deviceId, 20);
  assert.notEqual(next.marks["ate.treno-hippos-prize"]?.complete, true);
  assert.notEqual(next.marks["ate.treno-home-sweet-home"]?.complete, true);
});

test("rendered React components contain zero developer or research provenance jargon", () => {
  const bannedPatterns = [
    /This is a source index, not direct gameplay/i,
    /check the source notes/i,
    /return link not mapped/i,
    /Guide position not mapped/i,
    /Acquisition details not indexed/i,
    /Linked in modeled route/i,
    /shares? (?:its|the same) progress IDs?/i,
    /Firebase config incomplete/i,
    /Shop candidate/,
    /when Firebase is configured/i,
  ];
  const srcRoot = path.resolve(process.cwd(), "src");
  const files = [
    path.join(srcRoot, "App.tsx"),
    ...readdirSync(path.join(srcRoot, "components"))
      .filter((name) => name.endsWith(".tsx"))
      .map((name) => path.join(srcRoot, "components", name)),
  ];
  for (const file of files) {
    const content = readFileSync(file, "utf8");
    for (const pattern of bannedPatterns) {
      assert.doesNotMatch(content, pattern, `Leaked internal/developer copy in ${path.basename(file)}: ${pattern}`);
    }
  }
});
