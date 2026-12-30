import test from "node:test";
import assert from "node:assert/strict";

import { objectives } from "../src/data/guide.ts";
import { chapterInlineDisc1 } from "../src/data/chapterInlineDisc1.ts";
import { chapterInlineDisc2 } from "../src/data/chapterInlineDisc2.ts";
import { chapterInlineDisc4 } from "../src/data/chapterInlineDisc4.ts";
import {
  objectiveToAchievementObjectiveIds,
  objectiveToAchievementParityId,
  objectiveToInlineMarks,
} from "../src/data/walkthroughObjectiveLinks.ts";
import { createDefaultLibrary } from "../src/domain/progress.ts";
import {
  applyLinkedMarkToggle,
  consolidateStepBossEncounters,
  isBossTacticRedundantWithStep,
  isObjectiveCoveredOnWalkthroughStep,
} from "../src/lib/walkthroughChecklistSync.ts";
import { formatPlayerText } from "../src/lib/playerCopy.ts";

test("every linked walkthrough objective exists in canonical guide objectives", () => {
  const validObjectiveIds = new Set(objectives.map((o) => o.id));
  for (const id of Object.keys(objectiveToInlineMarks)) {
    assert.ok(validObjectiveIds.has(id), `Unknown objectiveId in objectiveToInlineMarks: ${id}`);
    assert.ok(objectiveToInlineMarks[id].length > 0, `Empty inline marks for ${id}`);
  }
  for (const id of Object.keys(objectiveToAchievementParityId)) {
    assert.ok(validObjectiveIds.has(id), `Unknown objectiveId in objectiveToAchievementParityId: ${id}`);
    assert.ok(
      (objectiveToAchievementObjectiveIds[id]?.length ?? 0) > 0,
      `No platform achievement objectiveIds resolved for ${id}`,
    );
  }
});

test("every boss-steal objective is exhaustively mapped to inline kit.steal marks (39/39)", () => {
  const mappedStealObjectiveIds = Object.entries(objectiveToInlineMarks)
    .filter(([, marks]) => marks.some((mark) => mark.startsWith("kit.steal:")))
    .map(([id]) => id)
    .sort();
  const canonicalStealNamedIds = objectives
    .filter((o) => o.id.includes("steal") || /\bsteal\b/i.test(o.title))
    .map((o) => o.id);
  const mappedSet = new Set(mappedStealObjectiveIds);
  const unmappedStealObjectives = canonicalStealNamedIds.filter((id) => !mappedSet.has(id));
  assert.deepEqual(unmappedStealObjectives, [], "All steal objectives must map to inline kit.steal marks");
  assert.equal(mappedStealObjectiveIds.length, 39);
});

test("checking all individual boss steals two-way syncs the boss steal objective", () => {
  let profile = { ...createDefaultLibrary(1).profiles[0], name: "Sync Test", platform: "steam" };
  const stealMarks = objectiveToInlineMarks["disc-1.alexandria.masked-man-steals"];
  assert.equal(stealMarks.length, 3);

  // Checking 2 of 3 steals does not prematurely complete the steal objective
  profile = applyLinkedMarkToggle(profile, stealMarks[0], "dev-1", 100);
  profile = applyLinkedMarkToggle(profile, stealMarks[1], "dev-1", 101);
  assert.notEqual(profile.marks["disc-1.alexandria.masked-man-steals"]?.complete, true);

  // Checking the 3rd steal automatically completes the linked objective
  profile = applyLinkedMarkToggle(profile, stealMarks[2], "dev-1", 102);
  assert.equal(profile.marks["disc-1.alexandria.masked-man-steals"]?.complete, true);

  // Unchecking 1 steal automatically unmarks the linked objective
  profile = applyLinkedMarkToggle(profile, stealMarks[0], "dev-1", 103);
  assert.equal(profile.marks["disc-1.alexandria.masked-man-steals"]?.complete, false);

  // Checking the objective directly (e.g. from Missables tab) checks all 3 steals
  profile = applyLinkedMarkToggle(profile, "disc-1.alexandria.masked-man-steals", "dev-1", 104);
  assert.equal(profile.marks["disc-1.alexandria.masked-man-steals"]?.complete, true);
  for (const markId of stealMarks) {
    assert.equal(profile.marks[markId]?.complete, true, `Expected steal ${markId} synced complete`);
  }
});

test("multi-boss steal rollup requires all nine Pandemonium boss steals", () => {
  let profile = { ...createDefaultLibrary(1).profiles[0], name: "Pandemonium", platform: "steam" };
  const marks = objectiveToInlineMarks["disc-3.portal-to-another-world.pandemonium-boss-steals"];
  assert.equal(marks.length, 9);

  for (let i = 0; i < 8; i++) {
    profile = applyLinkedMarkToggle(profile, marks[i], "dev-1", 200 + i);
  }
  assert.notEqual(profile.marks["disc-3.portal-to-another-world.pandemonium-boss-steals"]?.complete, true);

  profile = applyLinkedMarkToggle(profile, marks[8], "dev-1", 210);
  assert.equal(profile.marks["disc-3.portal-to-another-world.pandemonium-boss-steals"]?.complete, true);
});

test("boss defeat syncs with both walkthrough objective and active platform achievement", () => {
  let steamProfile = { ...createDefaultLibrary(1).profiles[0], name: "Steam Run", platform: "steam" };
  steamProfile = applyLinkedMarkToggle(steamProfile, "kit.enemy:enemy.behemoth-treno-arena", "dev-1", 300);
  assert.equal(steamProfile.marks["disc-4.return-to-gaia.behemoth"]?.complete, true);
  assert.equal(steamProfile.marks["achievement.steam.dragon-lady"]?.complete, true);

  // Reverse direction on PS4: checking the PS4 trophy marks both objective and enemy defeated
  let ps4Profile = { ...createDefaultLibrary(1).profiles[0], name: "PS4 Run", platform: "ps4" };
  ps4Profile = applyLinkedMarkToggle(ps4Profile, "achievement.ps4.to-ozma-and-back", "dev-1", 301);
  assert.equal(ps4Profile.marks["disc-4.final-preparations.ozma-achievement"]?.complete, true);
  assert.equal(ps4Profile.marks["kit.enemy:enemy.ozma"]?.complete, true);
});

test("overlapping partial and full treasure objectives sync independently without false positives", () => {
  let profile = { ...createDefaultLibrary(1).profiles[0], name: "Quan Test", platform: "steam" };
  const scorpioMarks = objectiveToInlineMarks["disc-2.journey-to-treno.scorpio-stellazzio"];
  const allQuanMarks = objectiveToInlineMarks["disc-2.journey-to-treno.quans-dwelling"];
  assert.equal(scorpioMarks.length, 1);
  assert.equal(allQuanMarks.length, 4);

  profile = applyLinkedMarkToggle(profile, scorpioMarks[0], "dev-1", 400);
  assert.equal(profile.marks["disc-2.journey-to-treno.scorpio-stellazzio"]?.complete, true);
  assert.notEqual(profile.marks["disc-2.journey-to-treno.quans-dwelling"]?.complete, true);

  for (const markId of allQuanMarks) {
    if (!profile.marks[markId]?.complete) {
      profile = applyLinkedMarkToggle(profile, markId, "dev-1", 401);
    }
  }
  assert.equal(profile.marks["disc-2.journey-to-treno.quans-dwelling"]?.complete, true);

  // Multi-step rollup: Alexandria optional-town-cards syncs from Tom's Bomb Card + Hippaul's 3 Steeple cards (4 exact marks)
  const townCardMarks = objectiveToInlineMarks["disc-1.alexandria.optional-town-cards"];
  assert.equal(townCardMarks.length, 4);
  for (const markId of townCardMarks) {
    profile = applyLinkedMarkToggle(profile, markId, "test", 300);
  }
  assert.equal(profile.marks["disc-1.alexandria.optional-town-cards"]?.complete, true);

  // Mutually exclusive ATE branch: Card Tournament ATE rollup completes with the 8 shared ATEs + either Vivi branch
  const cardTournamentAteMarks = objectiveToInlineMarks["disc-3.card-tournament.ates"];
  assert.equal(cardTournamentAteMarks.length, 10);
  for (const markId of cardTournamentAteMarks) {
    if (markId === "ate.treno-home-sweet-home") continue;
    profile = applyLinkedMarkToggle(profile, markId, "test", 400);
  }
  assert.equal(profile.marks["disc-3.card-tournament.ates"]?.complete, true);

  // Parent -> child objective rollup: Chocograph #1 & #2 auto-complete first-chocographs
  profile = applyLinkedMarkToggle(profile, "disc-3.aerial-exploration.chocograph-map-1", "test", 500);
  assert.equal(profile.marks["disc-1.exploring-lindblum-kingdom.first-chocographs"]?.complete, false);
  profile = applyLinkedMarkToggle(profile, "disc-3.aerial-exploration.chocograph-map-2", "test", 501);
  assert.equal(profile.marks["disc-1.exploring-lindblum-kingdom.first-chocographs"]?.complete, true);
});

test("walkthrough step deduplication hides 1:1 inline duplicates and out-of-chapter leaks without hiding real actions", () => {
  const maskedManMarks = new Set([
    "kit.enemy:enemy.masked-man-opening",
    ...objectiveToInlineMarks["disc-1.alexandria.masked-man-steals"],
  ]);
  assert.equal(
    isObjectiveCoveredOnWalkthroughStep("disc-1.alexandria.masked-man-steals", {
      stepId: "masked-man-steals",
      sectionBossMarkIds: maskedManMarks,
      stepTreasureMarkIds: new Set(),
      stepAteMarkIds: new Set(),
      stepActiveAchievementParityIds: new Set(),
    }),
    true,
  );

  // Achievement objective covered when platform achievement renders, visible on PS1/Switch
  assert.equal(
    isObjectiveCoveredOnWalkthroughStep("disc-1.alexandria.jump-rope-king", {
      stepId: "jump-rope",
      sectionBossMarkIds: new Set(),
      stepTreasureMarkIds: new Set(),
      stepAteMarkIds: new Set(),
      stepActiveAchievementParityIds: new Set(["hail-to-the-king"]),
    }),
    true,
  );
  assert.equal(
    isObjectiveCoveredOnWalkthroughStep("disc-1.alexandria.jump-rope-king", {
      stepId: "jump-rope",
      sectionBossMarkIds: new Set(),
      stepTreasureMarkIds: new Set(),
      stepAteMarkIds: new Set(),
      stepActiveAchievementParityIds: new Set(),
    }),
    false,
  );

  // Out-of-chapter leaks suppressed
  assert.equal(
    isObjectiveCoveredOnWalkthroughStep("disc-3.aerial-exploration.ragtime-mouse", {
      stepId: "ice-ragtime-mouse-safety",
      sectionBossMarkIds: new Set(),
      stepTreasureMarkIds: new Set(),
      stepAteMarkIds: new Set(),
      stepActiveAchievementParityIds: new Set(),
    }),
    true,
  );
  assert.equal(
    isObjectiveCoveredOnWalkthroughStep("disc-3.card-tournament.rebirth-ring", {
      stepId: "final-battle-kuja-steals",
      sectionBossMarkIds: new Set(),
      stepTreasureMarkIds: new Set(),
      stepAteMarkIds: new Set(),
      stepActiveAchievementParityIds: new Set(),
    }),
    true,
  );

  // Distinct non-duplicate actions stay visible
  assert.equal(
    isObjectiveCoveredOnWalkthroughStep("disc-1.burmecia.stiltzkin-1", {
      stepId: "burmecia-atla-vault-mognet",
      sectionBossMarkIds: new Set(),
      stepTreasureMarkIds: new Set(["kit.treasure:item-path.disc-1.burmecia.vault-lightning-staff-chest"]),
      stepAteMarkIds: new Set(),
      stepActiveAchievementParityIds: new Set(),
    }),
    false,
  );
  assert.equal(
    isObjectiveCoveredOnWalkthroughStep("disc-4.final-preparations.hammer-ending", {
      stepId: "final-battle-ending",
      sectionBossMarkIds: new Set(["kit.enemy:enemy.necron"]),
      stepTreasureMarkIds: new Set(),
      stepAteMarkIds: new Set(),
      stepActiveAchievementParityIds: new Set(["alls-well-that-ends-well"]),
    }),
    false,
  );
});

test("boss card tactic filter drops redundant echoes and preserves distinct combat mechanics", () => {
  // Masked Man verbatim steal echo -> dropped
  assert.equal(
    isBossTacticRedundantWithStep(
      "Steal the three useful items before finishing the fight",
      "All four starting characters can use Steal; take Potion, Wrist, and Mage Masher before attacking, prioritizing Mage Masher as Zidane's early weapon upgrade. Baku's weak physical attacks and occasional trip make the opening tutorial low pressure.",
      "All four starting characters can use Steal in the opening fight against the Masked Man—prioritize the Mage Masher as an early weapon upgrade for Zidane before ending the battle. None of these steals are permanently missable: another Wrist sits in the Prima Vista wreckage, and Mage Masher is sold in later shops. Baku's weak attacks and occasional trips make this a low-pressure steal window.",
      ["Potion", "Wrist", "Mage Masher"],
    ),
    true,
  );

  // Necron bare steal filler -> dropped
  assert.equal(
    isBossTacticRedundantWithStep(
      "Check the four Elixir steal tiers",
      "You can steal an Elixir from this enemy.",
      "Use Wind or Holy attacks and Slow when useful.",
      ["Elixir", "Elixir", "Elixir", "Elixir"],
    ),
    true,
  );

  // Plant Brain Tent trick -> preserved!
  assert.equal(
    isBossTacticRedundantWithStep(
      "Tent can disable its magic",
      "Throwing a Tent has a 50% chance to inflict Darkness and Silence on Plant Brain, though it also restores the boss to full HP. This tactic is optional.",
      "Before defeating Plant Brain, steal both Eye Drops and Iron Helm.",
      ["Eye Drops", "Iron Helm"],
    ),
    false,
  );

  // Zaghnol dangling fragment cleaned in formatPlayerText
  assert.equal(
    formatPlayerText("The one-time battle is the early source for Mythril Gloves and Needle Fork. Caves of Narshe's Hunt table says no stolen items."),
    "The one-time battle is the early source for Mythril Gloves and Needle Fork.",
  );
});

test("stacked multi-wave fixed enemy encounters on one step consolidate into a single clean card", () => {
  const cleyraAssault = chapterInlineDisc2["disc-2.cleyra"].sections["cleyra-antlion-evacuation"].bossEncounters
    .filter((e) => e.stepId === "cleyra-assault-enemy-loot");
  assert.equal(cleyraAssault.length, 4);
  const cleyraConsolidated = consolidateStepBossEncounters(cleyraAssault);
  assert.equal(cleyraConsolidated.length, 1);
  assert.equal(cleyraConsolidated[0].waveCount, 4);
  assert.equal(cleyraConsolidated[0].waveUnit, "battles");
  assert.equal(cleyraConsolidated[0].enemies.length, 2);

  const disc4Mimics = chapterInlineDisc4["disc-4.return-to-gaia"].sections["gaia-return-mognet-central"].bossEncounters
    .filter((e) => e.stepId === "gaia-return-burmecia-old-pickups");
  assert.equal(disc4Mimics.length, 3);
  const mimicConsolidated = consolidateStepBossEncounters(disc4Mimics);
  assert.equal(mimicConsolidated.length, 1);
  assert.equal(mimicConsolidated[0].waveCount, 3);
  assert.equal(mimicConsolidated[0].waveUnit, "chests");
  assert.equal(mimicConsolidated[0].enemies.length, 1);

  // Misaligned bosses now sit on their actual battle/steal steps
  const plantBrain = chapterInlineDisc1["disc-1.evil-forest"].sections["plant-brain"].bossEncounters[0];
  assert.equal(plantBrain.stepId, "plant-brain-steal-window");
  const ozma = chapterInlineDisc4["disc-4.final-preparations"].sections["final-preparations-ozma"].bossEncounters[0];
  assert.equal(ozma.stepId, "final-preparations-ozma-battle");
});
