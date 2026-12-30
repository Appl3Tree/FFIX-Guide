import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  COMPANION_STORAGE_KEY,
  createCompanionStore,
  DEFAULT_COMPANION_STATE,
  parseCompanionState,
} from "../src/lib/companionStore.ts";
import {
  applyStepMarksToProfile,
  computeChapterCutoffGate,
  computePlaystyleProgress,
  findNextMissableCutoff,
  getCanonicalTrue100Keys,
  isObjectiveOrExclusiveAteSatisfied,
  isProtectedCutoffRecord,
  objectiveAppliesToPlaystyle,
} from "../src/domain/companion.ts";
import { cutoffWarningsForAdvance } from "../src/domain/missableGate.ts";
import { validateProgressLibrary } from "../src/domain/cloudLibrary.ts";
import { createDefaultLibrary, setMark, STORAGE_KEY } from "../src/domain/progress.ts";
import { reconcileLibraries } from "../src/domain/sync.ts";
import { missables, objectives } from "../src/data/guide.ts";
import { guideChapterSequence } from "../src/data/progression.ts";
import { chapterInlineDisc1 } from "../src/data/chapterInlineDisc1.ts";
import { chapterInlineDisc2 } from "../src/data/chapterInlineDisc2.ts";
import { chapterInlineDisc3 } from "../src/data/chapterInlineDisc3.ts";
import { chapterInlineDisc4 } from "../src/data/chapterInlineDisc4.ts";

function createMemoryStorage() {
  const data = new Map();
  return {
    data,
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
  };
}

test("companionStore persists strictly to ff-guides:companion:ff9, sanitizes payloads, and syncs across tabs", () => {
  const storage = createMemoryStorage();
  const events = new EventTarget();
  const store = createCompanionStore(() => ({ storage, events }));

  assert.deepEqual(store.getSnapshot(), DEFAULT_COMPANION_STATE);

  store.update({
    playstyle: "story",
    focusMode: true,
    currentLabel: "Disc I · Alexandria\u0007 — Opening",
    nextCutoff: "  Alexandria — 100/100 Sword Fight  ",
  });

  const saved = JSON.parse(storage.getItem(COMPANION_STORAGE_KEY));
  assert.deepEqual(Object.keys(saved).sort(), [
    "currentLabel",
    "focusMode",
    "nextCutoff",
    "playstyle",
    "updatedAt",
  ]);
  assert.equal(saved.playstyle, "story");
  assert.equal(saved.focusMode, true);
  assert.equal(saved.currentLabel, "Disc I · Alexandria — Opening");
  assert.equal(saved.nextCutoff, "Alexandria — 100/100 Sword Fight");
  assert.ok(typeof saved.updatedAt === "number" && saved.updatedAt > 0);
  assert.equal(storage.getItem(STORAGE_KEY), null);

  let notified = 0;
  const unsub = store.subscribe(() => {
    notified += 1;
  });

  // Unrelated storage key must be ignored
  const unrelatedEvent = new Event("storage");
  Object.defineProperty(unrelatedEvent, "key", { value: STORAGE_KEY });
  events.dispatchEvent(unrelatedEvent);
  assert.equal(notified, 0);

  // Cross-tab update to ff-guides:companion:ff9 must refresh snapshot and notify listeners
  storage.setItem(
    COMPANION_STORAGE_KEY,
    JSON.stringify({
      playstyle: "platinum",
      focusMode: false,
      currentLabel: "Disc III · Daguerreo",
      nextCutoff: "Octagon Rod",
      updatedAt: 999,
    }),
  );
  const matchingEvent = new Event("storage");
  Object.defineProperty(matchingEvent, "key", { value: COMPANION_STORAGE_KEY });
  events.dispatchEvent(matchingEvent);

  assert.equal(notified, 1);
  assert.equal(store.getSnapshot().playstyle, "platinum");
  assert.equal(store.getSnapshot().focusMode, false);
  assert.equal(store.getSnapshot().currentLabel, "Disc III · Daguerreo");
  unsub();

  // Malformed JSON and throwing storage never crash
  assert.deepEqual(parseCompanionState("{not-json"), DEFAULT_COMPANION_STATE);
  assert.deepEqual(parseCompanionState('{"playstyle":"bogus","focusMode":"yes"}'), DEFAULT_COMPANION_STATE);
  const throwingStore = createCompanionStore(() => ({
    storage: {
      getItem() {
        throw new Error("SecurityError");
      },
      setItem() {
        throw new Error("QuotaExceededError");
      },
    },
    events: null,
  }));
  throwingStore.update({ playstyle: "platinum", focusMode: true });
  assert.equal(throwingStore.getSnapshot().playstyle, "platinum");
  assert.equal(throwingStore.getSnapshot().focusMode, true);
});

test("cloud sync adoption and reconciliation never overwrite local playstyle or focusMode", () => {
  const storage = createMemoryStorage();
  const events = new EventTarget();
  const store = createCompanionStore(() => ({ storage, events }));

  // Player configures local companion preferences
  store.update({
    playstyle: "story",
    focusMode: true,
    currentLabel: "Disc II · Cleyra",
    nextCutoff: "Cleyra evacuation",
  });

  // Cloud sync reconciles and adopts a remote ProgressLibrary into FFIX-Guide.progress
  const base = createDefaultLibrary(100);
  const local = {
    ...base,
    profiles: [setMark(base.profiles[0], "disc-1.alexandria.jump-rope-mognet-letter", true, "device-local", 200)],
  };
  const remote = {
    ...createDefaultLibrary(100),
    deviceId: "device-cloud",
    profiles: [
      {
        ...setMark(base.profiles[0], "disc-2.cleyra.stiltzkin-2", true, "device-cloud", 300),
        currentAreaId: "disc-2.cleyra",
      },
    ],
  };

  assert.ok(validateProgressLibrary(remote), "remote cloud library must validate under strict v1 schema");
  assert.throws(
    () => validateProgressLibrary({ ...remote, playstyle: "story" }),
    { name: "CloudProgressError", code: "invalid-data" },
    "strict cloud schema must reject any top-level companion fields",
  );
  const reconciled = reconcileLibraries(base, local, remote);
  assert.equal(reconciled.conflicts.length, 0);
  assert.ok(validateProgressLibrary(reconciled.library));
  assert.equal("playstyle" in reconciled.library, false);
  assert.equal("focusMode" in reconciled.library, false);

  // Adopt remote library into primary save key
  storage.setItem(STORAGE_KEY, JSON.stringify(reconciled.library));

  // Verify companion state is 100% preserved and untouched
  const reloadedStore = createCompanionStore(() => ({ storage, events }));
  assert.equal(reloadedStore.getSnapshot().playstyle, "story");
  assert.equal(reloadedStore.getSnapshot().focusMode, true);
  assert.equal(reloadedStore.getSnapshot().currentLabel, "Disc II · Cleyra");
  assert.equal(reloadedStore.getSnapshot().nextCutoff, "Cleyra evacuation");
});

test("Playstyle Mode dynamically recalculates visible completion % and NEVER hides permanent missables in Story mode", () => {
  const lib = createDefaultLibrary(100);
  let profile = { ...lib.profiles[0], platform: "steam" };

  const storyBefore = computePlaystyleProgress(profile, "story");
  const platBefore = computePlaystyleProgress(profile, "platinum");
  const fullBefore = computePlaystyleProgress(profile, "100%");

  assert.ok(storyBefore.total > 0 && storyBefore.total < platBefore.total, `Expected story (${storyBefore.total}) < platinum (${platBefore.total})`);
  assert.ok(platBefore.total < fullBefore.total, `Expected platinum (${platBefore.total}) < 100% (${fullBefore.total})`);
  assert.equal(storyBefore.percent, 0);

  // Every standard-route permanent/critical/high missable objective MUST remain visible in Story mode
  const objectiveById = new Map(objectives.map((objective) => [objective.id, objective]));
  for (const record of missables) {
    if (!isProtectedCutoffRecord(record)) continue;
    if (record.routeChoices && !record.routeChoices.includes(profile.route)) continue;
    const objective = objectiveById.get(record.objectiveId);
    if (!objective || objective.mandatoryStory || objective.proseOnly) continue;
    assert.equal(
      objectiveAppliesToPlaystyle(objective, "story", profile),
      true,
      `Story mode must NEVER hide protected missable objective ${record.objectiveId} (${record.id})`,
    );
  }

  // Completing a Story-eligible missable advances completion % faster in Story than in True 100%
  const storyObjectives = objectives.filter((objective) => objectiveAppliesToPlaystyle(objective, "story", profile));
  for (const objective of storyObjectives.slice(0, 20)) {
    profile = setMark(profile, objective.id, true, lib.deviceId, 200);
  }
  const storyAfter = computePlaystyleProgress(profile, "story");
  const fullAfter = computePlaystyleProgress(profile, "100%");
  assert.ok(storyAfter.percent > fullAfter.percent, `Expected Story % (${storyAfter.percent}) > True 100% (${fullAfter.percent})`);
});

test("Pre-Cutoff Gate enforces True 100% Gate Release Invariant: skipping ANY field pickup keeps the gate open", () => {
  const lib = createDefaultLibrary(100);
  let profile = { ...lib.profiles[0], currentAreaId: "disc-1.alexandria" };
  const alexInline = chapterInlineDisc1["disc-1.alexandria"];
  assert.ok(alexInline, "disc-1.alexandria inline bundle must exist");

  const initialGate = computeChapterCutoffGate({
    chapterId: "disc-1.alexandria",
    profile,
    playstyle: "100%",
    inlineBundle: alexInline,
  });
  assert.equal(initialGate.safeToAdvance, false);
  assert.equal(initialGate.hasHardCutoff, true);

  const pickupItems = initialGate.remainingItems.filter((item) => item.kind === "treasure");
  assert.ok(pickupItems.length >= 5, "Alexandria must include field pickups/treasures in its True 100% gate");

  // Skip exactly ONE field pickup and check off everything else in Alexandria
  const skippedPickup = pickupItems[0];
  for (const item of initialGate.remainingItems) {
    if (item.id === skippedPickup.id) continue;
    profile = setMark(profile, item.id, true, lib.deviceId, 200);
  }

  const gateWithOneSkipped = computeChapterCutoffGate({
    chapterId: "disc-1.alexandria",
    profile,
    playstyle: "100%",
    inlineBundle: alexInline,
  });
  assert.equal(
    gateWithOneSkipped.safeToAdvance,
    false,
    "GATE RELEASE INVARIANT: skipping even one field pickup in True 100% mode must keep the gate open",
  );
  assert.equal(gateWithOneSkipped.remainingItems.length, 1);
  assert.equal(gateWithOneSkipped.remainingItems[0].id, skippedPickup.id);
  assert.equal(gateWithOneSkipped.completedItems.length, initialGate.totalCount - 1);

  // Now check off that last skipped pickup → gate turns Safe to Advance (0 Remaining)
  profile = setMark(profile, skippedPickup.id, true, lib.deviceId, 300);
  const clearedGate = computeChapterCutoffGate({
    chapterId: "disc-1.alexandria",
    profile,
    playstyle: "100%",
    inlineBundle: alexInline,
  });
  assert.equal(clearedGate.safeToAdvance, true);
  assert.equal(clearedGate.remainingItems.length, 0);
  assert.equal(clearedGate.completedItems.length, initialGate.totalCount);
});

test("Octagon Rod & Hamelin are critical cutoffs guarded at Shimmering Island and in Next Missable Cutoff", () => {
  const octagon = missables.find((record) => record.id === "missable.disc-3.lost-continent.octagon-rod");
  const hamelin = missables.find((record) => record.id === "missable.disc-3.lost-continent.hamelin-jewel");
  assert.equal(octagon?.severity, "critical");
  assert.equal(hamelin?.severity, "critical");

  const warnings = cutoffWarningsForAdvance(
    missables,
    "disc-3.preparing-to-leave",
    "disc-3.portal-to-another-world",
    guideChapterSequence,
    () => false,
    () => false,
  );
  const warningIds = new Set(warnings.map((record) => record.id));
  assert.equal(warningIds.has("missable.disc-3.lost-continent.octagon-rod"), true);
  assert.equal(warningIds.has("missable.disc-3.lost-continent.hamelin-jewel"), true);

  const lib = createDefaultLibrary(100);
  const profile = { ...lib.profiles[0], currentAreaId: "disc-3.preparing-to-leave" };
  const shimmeringGate = computeChapterCutoffGate({
    chapterId: "disc-3.preparing-to-leave",
    profile,
    playstyle: "story",
    inlineBundle: chapterInlineDisc3["disc-3.preparing-to-leave"],
  });
  const gateIds = new Set(shimmeringGate.remainingItems.map((item) => item.id));
  assert.equal(gateIds.has("disc-3.lost-continent.octagon-rod"), true);
  assert.equal(gateIds.has("disc-3.lost-continent.hamelin-jewel"), true);

  const nextCutoff = findNextMissableCutoff(profile, "disc-3.preparing-to-leave");
  assert.ok(nextCutoff !== null && nextCutoff.isCurrentChapter);
});

test("Beatrix #3 (5,709 HP) / Ralvuimago (3,352 HP), Boss Quick-Cards, Final Shop & Synth-Locked badges are accurate", () => {
  const returnToAlex = chapterInlineDisc2["disc-2.return-to-alexandria"];
  const bossEnemies = Object.values(returnToAlex.sections)
    .flatMap((section) => section.bossEncounters)
    .flatMap((encounter) => encounter.enemies);
  const beatrix3 = bossEnemies.find((enemy) => enemy.enemyId === "enemy.beatrix-alexandria");
  const ralvuimago = bossEnemies.find((enemy) => enemy.enemyId === "enemy.ralvuimago");

  assert.equal(beatrix3?.hp, "5709");
  assert.equal(ralvuimago?.hp, "3352");
  assert.ok(ralvuimago?.statusVulnerabilities?.includes("Slow"));
  assert.ok((ralvuimago?.killMoves?.length ?? 0) > 0);

  // Check Hades & Ozma Boss Quick-Card enrichment on Disc IV
  const memoriaBosses = Object.values(chapterInlineDisc4["disc-4.memoria"].sections)
    .flatMap((section) => section.bossEncounters)
    .flatMap((encounter) => encounter.enemies);
  const hades = memoriaBosses.find((enemy) => enemy.enemyId === "enemy.hades");
  assert.ok(hades?.statusVulnerabilities?.includes("Slow"));
  assert.ok((hades?.killMoves?.length ?? 0) >= 2);

  // Check Final Shop / Cutoff & Unique Ability badges on Esto Gaza (Mythril Sword, Octagon Rod, Hamelin) and Daguerreo (Rune Blade, Diamond Armor)
  const highSeasShops = Object.values(chapterInlineDisc3["disc-3.on-the-high-seas"].sections).flatMap((s) => s.shops);
  const mythrilSword = highSeasShops.flatMap((s) => s.items).find((item) => item.itemId === "game-item.mythril-sword");
  assert.equal(mythrilSword?.isFinalShop, true);
  assert.equal(mythrilSword?.cutoffLabel, "Pre-Desert Palace");
  assert.deepEqual(mythrilSword?.teachesUnique, ["Armor Break"]);

  const lostContinentShops = Object.values(chapterInlineDisc3["disc-3.lost-continent"].sections).flatMap((s) => s.shops);
  const octagonEsto = lostContinentShops.flatMap((s) => s.items).find((item) => item.itemId === "game-item.octagon-rod");
  const hamelinEsto = lostContinentShops.flatMap((s) => s.items).find((item) => item.itemId === "game-item.hamelin");
  assert.equal(octagonEsto?.isFinalShop, true);
  assert.equal(octagonEsto?.recoveryStatus, "permanent");
  assert.deepEqual(octagonEsto?.teachesUnique, ["Firaga", "Blizzaga", "Thundaga"]);
  assert.equal(hamelinEsto?.isFinalShop, true);
  assert.equal(hamelinEsto?.recoveryStatus, "permanent");
  assert.deepEqual(hamelinEsto?.teachesUnique, ["Jewel"]);

  const daguerreoShops = Object.values(chapterInlineDisc3["disc-3.aerial-exploration"].sections).flatMap((s) => s.shops);
  const runeBlade = daguerreoShops.flatMap((s) => s.items).find((item) => item.itemId === "game-item.rune-blade");
  const diamondArmor = daguerreoShops.flatMap((s) => s.items).find((item) => item.itemId === "game-item.diamond-armor");
  assert.equal(runeBlade?.isFinalShop, true);
  assert.equal(diamondArmor?.isFinalShop, true);

  // Check Synth-Locked badges at Hades's Master Synthesist (Tin Armor & Save the Queen)
  const hadesSynth = Object.values(chapterInlineDisc4["disc-4.memoria"].sections).flatMap((s) => s.synthesis);
  const tinArmor = hadesSynth.flatMap((hub) => hub.recipes).find((r) => r.resultName === "Tin Armor");
  const saveTheQueen = hadesSynth.flatMap((hub) => hub.recipes).find((r) => r.resultName === "Save the Queen");
  assert.equal(tinArmor?.isSynthLocked, true);
  assert.match(tinArmor?.synthLockNote ?? "", /Hammer/);
  assert.equal(tinArmor?.recoveryStatus, "permanent");
  assert.equal(saveTheQueen?.isSynthLocked, true);
  assert.equal(saveTheQueen?.recoveryStatus, "permanent");

  // Gil & non-Namingway card field pickups must be recoverable; Namingway Card stays permanent
  const alexPickups = Object.values(chapterInlineDisc1["disc-1.alexandria"].sections).flatMap((s) => s.treasures);
  const gil47 = alexPickups.find((entry) => entry.itemName === "47 Gil");
  const zombieCard = alexPickups.find((entry) => entry.itemName === "Zombie Card");
  assert.equal(gil47?.recoveryStatus, "recoverable", "Gil pickups are infinitely farmable and must not show Permanent");
  assert.equal(zombieCard?.recoveryStatus, "recoverable", "Non-Namingway cards remain winnable on Disc IV");

  const desertPickups = Object.values(chapterInlineDisc3["disc-3.desert-palace"].sections).flatMap((s) => s.treasures);
  const namingwayCard = desertPickups.find((entry) => entry.itemName === "Namingway Card");
  assert.equal(namingwayCard?.recoveryStatus, "permanent", "Namingway Card must remain Permanent — Gone Forever");

  // Permanently missable synth-base items & recipes requiring them must stay permanent
  const lindblumShops = Object.values(chapterInlineDisc1["disc-1.lindblum"].sections).flatMap((s) => s.shops);
  const javelinShop = lindblumShops.flatMap((s) => s.items).find((item) => item.itemId === "game-item.javelin");
  assert.equal(javelinShop?.recoveryStatus, "permanent");
  const trenoShops = Object.values(chapterInlineDisc2["disc-2.treno"].sections).flatMap((s) => s.shops);
  const airRacketShop = trenoShops.flatMap((s) => s.items).find((item) => item.itemId === "game-item.air-racket");
  assert.equal(airRacketShop?.recoveryStatus, "permanent");
  const returnLindblumShops = Object.values(chapterInlineDisc2["disc-2.return-to-lindblum"].sections).flatMap((s) => s.shops);
  const chainMailShop = returnLindblumShops.flatMap((s) => s.items).find((item) => item.itemId === "game-item.chain-mail");
  assert.equal(chainMailShop?.recoveryStatus, "permanent");

  // Black Mage Village Disc III final stock in disc-3.picking-up-the-trail must label Pre-Shimmering Island
  const bmvDisc3Shops = Object.values(chapterInlineDisc3["disc-3.picking-up-the-trail"].sections).flatMap((s) => s.shops);
  const bmvItems = bmvDisc3Shops.flatMap((s) => s.items);
  for (const itemId of ["game-item.bandana", "game-item.chain-plate", "game-item.leather-plate"]) {
    const entry = bmvItems.find((item) => item.itemId === itemId);
    assert.equal(entry?.isFinalShop, true, `${itemId} must be flagged isFinalShop in disc-3.picking-up-the-trail`);
    assert.equal(entry?.cutoffLabel, "Pre-Shimmering Island");
    assert.equal(entry?.recoveryStatus, "permanent");
  }
});

test("mutually exclusive Vivi Treno ATEs fold into a single slot for gate release, Focus Mode, and 100% completion", () => {
  const lib = createDefaultLibrary(100);
  let profile = { ...lib.profiles[0], platform: "steam", currentAreaId: "disc-3.card-tournament" };
  const tournamentInline = chapterInlineDisc3["disc-3.card-tournament"];

  const initialGate = computeChapterCutoffGate({
    chapterId: "disc-3.card-tournament",
    profile,
    playstyle: "100%",
    inlineBundle: tournamentInline,
  });

  // Both exclusive siblings must fold into exactly ONE ATE Branch slot in the gate
  const viviBranchItems = initialGate.remainingItems.filter(
    (item) => item.id === "ate.treno-hippos-prize" || item.id === "ate.treno-home-sweet-home",
  );
  assert.equal(viviBranchItems.length, 1, "mutually exclusive Vivi ATEs must fold into one gate slot");

  // Record explicit Vivi Treno ATE choice (applyStepMarksToProfile refuses to guess exclusive ATE branches)
  profile = setMark(profile, "ate.treno-hippos-prize", true, lib.deviceId, 195);
  // Complete remaining chapter gate items using ONLY ate.treno-hippos-prize (never ate.treno-home-sweet-home)
  for (const item of initialGate.remainingItems) {
    if (item.id === "ate.treno-home-sweet-home" || item.id === "ate.treno-hippos-prize") continue;
    profile = applyStepMarksToProfile(profile, [item.id], lib.deviceId, 200);
  }
  assert.equal(profile.marks["ate.treno-hippos-prize"]?.complete, true);
  assert.notEqual(profile.marks["ate.treno-home-sweet-home"]?.complete, true);

  // Unchosen sibling step must register as satisfied and never overwrite the chosen branch
  assert.equal(
    isObjectiveOrExclusiveAteSatisfied("ate.treno-home-sweet-home", (id) => profile.marks[id]?.complete === true),
    true,
  );
  const afterUnchosenAttempt = applyStepMarksToProfile(profile, ["ate.treno-home-sweet-home"], lib.deviceId, 250);
  assert.notEqual(afterUnchosenAttempt.marks["ate.treno-home-sweet-home"]?.complete, true);

  // Card Tournament Pre-Cutoff Gate MUST reach Safe to Advance (0 Remaining) on a single save!
  const clearedTournamentGate = computeChapterCutoffGate({
    chapterId: "disc-3.card-tournament",
    profile,
    playstyle: "100%",
    inlineBundle: tournamentInline,
  });
  assert.equal(clearedTournamentGate.safeToAdvance, true);
  assert.equal(clearedTournamentGate.remainingItems.length, 0);

  // Single-save completion across story, platinum, and 100% must reach 100% with only one Vivi branch marked
  let fullProfile = { ...lib.profiles[0], platform: "steam" };
  for (const objective of objectives) {
    if (objective.mandatoryStory || objective.proseOnly) continue;
    if (objective.id === "ate.treno-home-sweet-home") continue;
    fullProfile = setMark(fullProfile, objective.id, true, lib.deviceId, 300);
  }
  const canonicalKeys = getCanonicalTrue100Keys(fullProfile).keys;
  for (const key of [
    ...canonicalKeys.blueMagic,
    ...canonicalKeys.synthesis,
    ...canonicalKeys.supportMastery,
    ...canonicalKeys.actionMastery,
  ]) {
    fullProfile = setMark(fullProfile, key, true, lib.deviceId, 300);
  }
  for (const mode of ["story", "platinum", "100%"]) {
    const summary = computePlaystyleProgress(fullProfile, mode);
    assert.equal(summary.completed, summary.total, `Expected single-save ${mode} completion to reach total (${summary.completed}/${summary.total})`);
    assert.equal(summary.percent, 100, `Expected single-save ${mode} completion to reach 100%`);
  }
});

test("applying final-step marks synchronously clears cutoffWarningsForAdvance on chapter transition", () => {
  const lib = createDefaultLibrary(100);
  let profile = { ...lib.profiles[0], currentAreaId: "disc-3.preparing-to-leave" };
  // Complete every Shimmering Island cutoff EXCEPT Octagon Rod & Hamelin (simulated as remaining on the final step)
  const initialWarnings = cutoffWarningsForAdvance(
    missables,
    "disc-3.preparing-to-leave",
    "disc-3.portal-to-another-world",
    guideChapterSequence,
    (id) => profile.marks[id]?.complete === true,
    () => false,
  );
  for (const record of initialWarnings) {
    if (
      record.objectiveId === "disc-3.lost-continent.octagon-rod" ||
      record.objectiveId === "disc-3.lost-continent.hamelin-jewel"
    ) {
      continue;
    }
    profile = setMark(profile, record.objectiveId, true, lib.deviceId, 200);
  }

  // Before applying final step marks, both warnings are still open
  const beforeFinalStep = cutoffWarningsForAdvance(
    missables,
    "disc-3.preparing-to-leave",
    "disc-3.portal-to-another-world",
    guideChapterSequence,
    (id) => profile.marks[id]?.complete === true,
    () => false,
  );
  assert.equal(beforeFinalStep.length, 2);

  // Applying final-step marks synchronously produces a postProfile with 0 gate warnings
  const postProfile = applyStepMarksToProfile(
    profile,
    ["disc-3.lost-continent.octagon-rod", "disc-3.lost-continent.hamelin-jewel"],
    lib.deviceId,
    400,
  );
  const afterFinalStep = cutoffWarningsForAdvance(
    missables,
    "disc-3.preparing-to-leave",
    "disc-3.portal-to-another-world",
    guideChapterSequence,
    (id) => postProfile.marks[id]?.complete === true,
    () => false,
  );
  assert.equal(afterFinalStep.length, 0);
});

test("index.html and public/theme-init.js enforce strict CSP with zero inline scripts or style mutations", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const themeInit = readFileSync(new URL("../public/theme-init.js", import.meta.url), "utf8");

  assert.match(html, /http-equiv="Content-Security-Policy"/);
  assert.match(html, /style-src 'self'/);
  assert.match(html, /font-src 'self'/);
  assert.doesNotMatch(html, /style-src[^;]*'unsafe-inline'/);
  assert.match(html, /<script src="%BASE_URL%theme-init\.js"><\/script>/);
  assert.doesNotMatch(html, /<script>(?!\s*<\/script>)/i);
  assert.doesNotMatch(themeInit, /\.style\./);
});
