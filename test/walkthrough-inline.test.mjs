import test from "node:test";
import assert from "node:assert/strict";
import { objectives } from "../src/data/guide.ts";
import { walkthroughChapters } from "../src/data/walkthrough.ts";
import { enemyEncounters } from "../src/data/enemies.ts";
import { gameItems, itemAcquisitionPaths } from "../src/data/items.ts";
import { walkthroughFieldPickups } from "../src/data/walkthroughFieldPickups.ts";
import { activeTimeEvents } from "../src/data/ates.ts";
import { synthesisReferenceRecords } from "../src/data/synthesisReferenceIndex.ts";
import { shopReferenceGroupsPart1 } from "../src/data/shopReferencePart1.ts";
import { shopReferenceGroupsPart2 } from "../src/data/shopReferencePart2.ts";
import {
  ateSectionMap,
  encounterSectionMap,
  normalizeWalkthroughShopName,
  shopSectionMap,
  synthesisSectionMap,
  treasureSectionMap,
} from "../src/data/walkthroughSectionMap.ts";
import { chapterInlineDisc1 } from "../src/data/chapterInlineDisc1.ts";
import { chapterInlineDisc2 } from "../src/data/chapterInlineDisc2.ts";
import { chapterInlineDisc3 } from "../src/data/chapterInlineDisc3.ts";
import { chapterInlineDisc4 } from "../src/data/chapterInlineDisc4.ts";

const allInlineBundles = {
  ...chapterInlineDisc1,
  ...chapterInlineDisc2,
  ...chapterInlineDisc3,
  ...chapterInlineDisc4,
};

test("every walkthrough treasure, encounter, shop, synthesis hub, and ATE maps exactly once to a real section in its chapter", () => {
  assert.equal(Object.keys(allInlineBundles).length, 44);
  const chapterMap = new Map(walkthroughChapters.map((chapter) => [chapter.areaId, chapter]));
  const treasureMethods = new Set(["chest", "fixed-pickup", "hidden-pickup"]);

  const treasures = itemAcquisitionPaths.filter((path) => !path.auditOnly && treasureMethods.has(path.method));
  assert.equal(Object.keys(treasureSectionMap).length, treasures.length);
  for (const path of treasures) {
    const placement = treasureSectionMap[path.id];
    assert.ok(placement, `Missing treasure section placement for ${path.id}`);
    const chapter = chapterMap.get(path.chapterId);
    assert.ok(chapter?.sections.some((section) => section.id === placement.sectionId), `Invalid section ${placement.sectionId} for ${path.id}`);
  }

  const inlineExcludedEncounterIds = new Set(["encounter.ragtime-mouse.world-map-forest-quiz"]);
  const inlineEncounters = enemyEncounters.filter((encounter) => !inlineExcludedEncounterIds.has(encounter.id));
  assert.equal(Object.keys(encounterSectionMap).length, inlineEncounters.length);
  for (const encounter of inlineEncounters) {
    const placement = encounterSectionMap[encounter.id];
    assert.ok(placement, `Missing encounter section placement for ${encounter.id}`);
    const targetChapterId = placement.chapterId ?? encounter.chapterId;
    const chapter = chapterMap.get(targetChapterId);
    assert.ok(chapter?.sections.some((section) => section.id === placement.sectionId), `Invalid section ${placement.sectionId} in ${targetChapterId} for ${encounter.id}`);
  }

  const shopKeys = new Set(
    [...shopReferenceGroupsPart1, ...shopReferenceGroupsPart2].map(
      (group) => `${group.chapterId}::${normalizeWalkthroughShopName(group.shopName, group.kind, group.chapterId)}`,
    ),
  );
  assert.equal(Object.keys(shopSectionMap).length, shopKeys.size);
  for (const key of shopKeys) {
    const placement = shopSectionMap[key];
    assert.ok(placement, `Missing shop section placement for ${key}`);
    const chapter = chapterMap.get(key.split("::")[0]);
    assert.ok(chapter?.sections.some((section) => section.id === placement.sectionId), `Invalid section ${placement.sectionId} for ${key}`);
  }

  const synthKeys = new Set(
    synthesisReferenceRecords.flatMap((recipe) =>
      recipe.windows.map((window) => `${window.chapterId}::${normalizeWalkthroughShopName(window.shopName, "shop", window.chapterId)}`),
    ),
  );
  assert.equal(Object.keys(synthesisSectionMap).length, synthKeys.size);
  for (const key of synthKeys) {
    const placement = synthesisSectionMap[key];
    assert.ok(placement, `Missing synthesis section placement for ${key}`);
    const chapter = chapterMap.get(key.split("::")[0]);
    assert.ok(chapter?.sections.some((section) => section.id === placement.sectionId), `Invalid section ${placement.sectionId} for ${key}`);
  }

  assert.equal(Object.keys(ateSectionMap).length, activeTimeEvents.length);
  for (const ate of activeTimeEvents) {
    const placement = ateSectionMap[ate.id];
    assert.ok(placement, `Missing ATE section placement for ${ate.id}`);
    const chapter = chapterMap.get(ate.chapterId);
    assert.ok(chapter?.sections.some((section) => section.id === placement.sectionId), `Invalid section ${placement.sectionId} for ${ate.id}`);
  }
});

test("section-indexed inline bundles preserve exact room-by-room and encounter-order chronology on key chapters", () => {
  // Alexandria: Masked Man in opening, town pickups in walking order, Steeple pickups in alley/steeple, King Leo in performance, Steiner in escape
  const alex = allInlineBundles["disc-1.alexandria"];
  assert.equal(alex.sections["tantalus-opening"].bossEncounters[0]?.encounterId, "encounter.alexandria.masked-man-opening");
  assert.deepEqual(
    alex.sections["tantalus-opening"].treasures.filter((entry) => entry.stepId === "name-zidane").map((entry) => entry.itemName),
    ["47 Gil", "Potion"],
  );
  assert.equal(alex.sections["alexandria-town"].treasures.some((entry) => entry.pathId === "item-path.disc-1.alexandria.main-street-start-potion"), true);
  assert.equal(alex.sections["alexandria-town"].treasures.some((entry) => entry.pathId === "item-path.disc-1.alexandria.memorial-square-potion"), true);
  assert.equal(alex.sections["alley-steeple-rooftops"].treasures.some((entry) => entry.pathId === "item-path.disc-1.alexandria.steeple-potion"), true);
  assert.equal(alex.sections["performance"].bossEncounters[0]?.encounterId, "encounter.alexandria.king-leo-stage");
  assert.equal(alex.sections["prima-vista-escape"].bossEncounters.length, 3);

  // Evil Forest: Crash Site Phoenix Down + Prison Cages in S0, Baku + wreckage chests + 3 ATEs in S1, Cinna in S2, Plant Brain in S4
  const ef = allInlineBundles["disc-1.evil-forest"];
  assert.equal(ef.sections["crash-site-and-prison-cages"].treasures[0]?.itemName, "Phoenix Down");
  assert.equal(ef.sections["crash-site-and-prison-cages"].bossEncounters.length, 2);
  assert.equal(ef.sections["prima-vista-wreckage"].bossEncounters[0]?.encounterId, "encounter.evil-forest.baku-crash-site");
  assert.equal(ef.sections["prima-vista-wreckage"].ates.length, 3);
  assert.equal(ef.sections["wreckage-supplies-and-exit"].shops[0]?.shopName, "Cinna's Item Shop");
  assert.equal(ef.sections["plant-brain"].bossEncounters[0]?.encounterId, "encounter.evil-forest.plant-brain");

  // Lindblum: Guest room in S0, single unified Dragoo's Weapon Shop + Torres Synthesis in S1, Industrial pickups in S2, Zaghnol in S4, Dragon's Gate in S5
  const lindblum = allInlineBundles["disc-1.lindblum"];
  assert.equal(lindblum.sections["lindblum-castle-arrival"].treasures.length, 2);
  assert.deepEqual(lindblum.sections["lindblum-business-district"].shops.map((shop) => shop.shopName), ["Dragoo's Weapon Shop"]);
  assert.equal(lindblum.sections["lindblum-business-district"].synthesis[0]?.shopName, "Torres' Synthesis Shop");
  assert.equal(lindblum.sections["lindblum-industrial-district"].treasures.length, 4);
  assert.equal(lindblum.sections["lindblum-telescope-festival"].bossEncounters[0]?.encounterId, "encounter.lindblum.festival-zaghnol");
  assert.equal(lindblum.sections["lindblum-after-festival-shops"].shops[0]?.shopName, "Dragon's Gate Merchant");

  // Memoria: Maliris -> Tiamat -> Hades + Master Synthesist -> Kraken -> Lich -> Deathguise
  const memoria = allInlineBundles["disc-4.memoria"];
  assert.ok(
    memoria.sections["memoria-entrance-and-weapons"].areaPools.some((pool) => pool.encounterId === "encounter.memoria.main-and-late-enemy-pool"),
    "Memoria main enemy pool must appear on Part 1 Entrance",
  );
  assert.equal(memoria.sections["memoria-maliris"].bossEncounters[0]?.encounterId, "encounter.memoria.maliris");
  assert.equal(memoria.sections["memoria-entrance-and-weapons"].treasures.some((entry) => entry.itemName === "The Tower"), true);
  assert.equal(memoria.sections["memoria-past-and-recollection"].treasures.some((entry) => entry.itemName === "Rune Claws"), true);
  assert.equal(memoria.sections["memoria-time-interval-and-tiamat"].bossEncounters[0]?.encounterId, "encounter.memoria.tiamat");
  assert.equal(memoria.sections["memoria-ruins-and-hades"].bossEncounters[0]?.encounterId, "encounter.memoria.hades");
  assert.equal(memoria.sections["memoria-ruins-and-hades"].synthesis[0]?.shopName, "Hades's Master Synthesist Shop");
  assert.equal(memoria.sections["memoria-kraken"].bossEncounters[0]?.encounterId, "encounter.memoria.kraken");
  assert.equal(memoria.sections["memoria-gate-to-space-and-lich"].bossEncounters[0]?.encounterId, "encounter.memoria.lich");
  assert.equal(memoria.sections["memoria-crystal-world-and-deathguise"].bossEncounters[0]?.encounterId, "encounter.memoria.deathguise");
});

test("key Disc I–IV combat maps surface their area enemy pools on their entry sections", () => {
  const sectionEnemyIds = (chapterId, sectionId) => {
    const bundle = allInlineBundles[chapterId]?.sections?.[sectionId];
    assert.ok(bundle, `Missing section bundle ${chapterId}::${sectionId}`);
    return new Set(bundle.areaPools.flatMap((pool) => pool.enemies.map((enemy) => enemy.enemyId)));
  };

  // Disc I
  assert.ok(sectionEnemyIds("disc-1.evil-forest", "forest-path-monty").has("enemy.goblin"));
  const gunitas = sectionEnemyIds("disc-1.ice-cavern", "gunitas-north-gate-detour");
  assert.ok(gunitas.has("enemy.goblin") && gunitas.has("enemy.mu") && gunitas.has("enemy.python"));
  assert.ok(sectionEnemyIds("disc-1.ice-cavern", "ice-cavern-lower-path").has("enemy.cave-imp"));
  const daliUnderground = sectionEnemyIds("disc-1.village-of-dali", "dali-underground-factory");
  assert.ok(daliUnderground.has("enemy.ghost") && daliUnderground.has("enemy.vice") && !daliUnderground.has("enemy.skeleton") && !daliUnderground.has("enemy.mu"));
  assert.ok(sectionEnemyIds("disc-1.journey-to-burmecia", "journey-grotto-bells").has("enemy.lamia"));
  assert.ok(sectionEnemyIds("disc-1.journey-to-burmecia", "journey-daines-horse-basin-detours").has("enemy.ironite"));
  assert.ok(sectionEnemyIds("disc-1.burmecia", "burmecia-lower-streets").has("enemy.basilisk"));

  // Disc II
  const cleyraTrunk = sectionEnemyIds("disc-2.cleyra", "cleyra-trunk");
  assert.ok(cleyraTrunk.has("enemy.dragonfly") && cleyraTrunk.has("enemy.crawler") && !cleyraTrunk.has("enemy.sand-golem-core"));
  const alexRescue = sectionEnemyIds("disc-2.return-to-alexandria", "return-alexandria-cage-and-timer");
  assert.ok(alexRescue.has("enemy.type-c") && alexRescue.has("enemy.bandersnatch") && alexRescue.has("enemy.soldier-b"));
  assert.ok(sectionEnemyIds("disc-2.pinnacle-rocks", "pinnacle-rocks-arrival-and-monty").has("enemy.sand-scorpion"));
  assert.ok(sectionEnemyIds("disc-2.journey-to-outer-continent", "fossil-roo-entrance-and-lani").has("enemy.abomination"));
  assert.ok(sectionEnemyIds("disc-2.conde-petie-mountain-path", "conde-petie-mountain-path-first-climb").has("enemy.gnoll"));
  const outerContinentWorldMap = allInlineBundles["disc-2.outer-continent"].sections["outer-continent-world-map"];
  assert.ok(outerContinentWorldMap.areaPools.some((pool) => pool.encounterId === "encounter.outer-continent.friendly-ladybird"));
  for (const poolId of ["encounter.outer-continent.grass-pool", "encounter.outer-continent.forest-pool"]) {
    const pool = outerContinentWorldMap.areaPools.find((entry) => entry.encounterId === poolId);
    assert.ok(pool && !pool.enemies.some((enemy) => enemy.enemyId === "enemy.friendly-ladybird"), `${poolId} should not contain enemy.friendly-ladybird`);
  }
  const deadForestPool = allInlineBundles["disc-2.magdalene-forest"].sections["magdalene-forest-and-dead-forest"].areaPools.find(
    (entry) => entry.encounterId === "encounter.magdalene-forest.dead-forest-pool",
  );
  assert.ok(deadForestPool);
  assert.ok(deadForestPool.enemies.some((enemy) => enemy.enemyId === "enemy.myconid"));
  assert.ok(deadForestPool.enemies.some((enemy) => enemy.enemyId === "enemy.zemzelett"));
  assert.ok(!deadForestPool.enemies.some((enemy) => enemy.enemyId === "enemy.griffin"));
  const lucidPlains = sectionEnemyIds("disc-2.madain-sari", "madain-sari-arrival");
  assert.ok(lucidPlains.has("enemy.blazer-beetle") && lucidPlains.has("enemy.goblin-mage") && lucidPlains.has("enemy.troll") && lucidPlains.has("enemy.friendly-yeti"));
  assert.ok(sectionEnemyIds("disc-2.iifa-tree", "iifa-tree-outer-seal").has("enemy.zombie"));

  // Disc III
  assert.ok(sectionEnemyIds("disc-3.picking-up-the-trail", "trail-sinkhole-and-party-split").has("enemy.land-worm"));
  assert.ok(sectionEnemyIds("disc-3.forgotten-continent", "oeilvert-first-room-and-moogle-room").has("enemy.epitaph"));
  assert.ok(sectionEnemyIds("disc-3.desert-palace", "desert-palace-cid-and-mogshop").has("enemy.torama"));
  const lostContinent = sectionEnemyIds("disc-3.lost-continent", "lost-continent-party-and-field");
  assert.ok(lostContinent.has("enemy.feather-circle") && lostContinent.has("enemy.blazer-beetle") && lostContinent.has("enemy.vepal-green") && lostContinent.has("enemy.garuda"));
  assert.ok(sectionEnemyIds("disc-3.lost-continent", "lost-continent-gulug-upper-level").has("enemy.grenade"));
  assert.ok(sectionEnemyIds("disc-3.ipsens-castle", "ipsens-entrance-and-kumool").has("enemy.agares"));
  assert.ok(sectionEnemyIds("disc-3.ipsens-castle", "ipsens-stairwell-and-fresco").has("enemy.tonberry"));
  const aerialRagtime = allInlineBundles["disc-3.aerial-exploration"].sections["aerial-ragtime-mouse"];
  assert.deepEqual(aerialRagtime.areaPools, []);
  assert.equal(allInlineBundles["disc-1.ice-cavern"].sections["ice-ragtime-mouse-early-window"].bossEncounters.length, 0);
  const aerialGrotto = allInlineBundles["disc-3.aerial-exploration"].sections["aerial-grotto-and-ponds"];
  assert.ok(aerialGrotto.areaPools.length >= 20);
  const terra = sectionEnemyIds("disc-3.portal-to-another-world", "portal-terra-route");
  assert.ok(
    terra.has("enemy.ring-leader")
    && terra.has("enemy.hecteyes")
    && terra.has("enemy.mover-left")
    && terra.has("enemy.mover-middle")
    && terra.has("enemy.mover-right"),
  );
  const pandemoniumMindControl = allInlineBundles["disc-3.portal-to-another-world"].sections["portal-pandemonium-mind-control"];
  assert.ok(!pandemoniumMindControl.areaPools.some((pool) => pool.encounterId === "encounter.pandemonium.mover-trio"));
  const pandemoniumOrbs = allInlineBundles["disc-3.portal-to-another-world"].sections["portal-pandemonium-orbs-elevator"];
  assert.ok(pandemoniumOrbs.areaPools.some((pool) => pool.encounterId === "encounter.pandemonium.random-pool"));
  assert.ok(pandemoniumOrbs.areaPools.some((pool) => pool.encounterId === "encounter.pandemonium.mover-trio"));
  assert.ok(sectionEnemyIds("disc-3.portal-to-another-world", "portal-pandemonium-orbs-elevator").has("enemy.malboro-pandemonium"));

  // Disc IV
  const memoriaEntrance = sectionEnemyIds("disc-4.memoria", "memoria-entrance-and-weapons");
  assert.ok(memoriaEntrance.has("enemy.memoria-ash") && memoriaEntrance.has("enemy.memoria-chimera") && memoriaEntrance.has("enemy.memoria-stilva"));
  assert.ok(sectionEnemyIds("disc-4.memoria", "memoria-crystal-world-and-deathguise").has("enemy.tiamat-crystal-world"));

  // Scripted fixed-battle supplements (Disc III Alexandria Attack Mistodons, Disc II Iifa descent Mistodons, Disc II castle descent Bandersnatch)
  const troubleDefense = allInlineBundles["disc-3.trouble-on-the-home-front"].sections["trouble-mistodon-defense"].bossEncounters;
  assert.ok(troubleDefense.some((entry) => entry.stepId === "trouble-first-three-mistodon-fights" && entry.enemies.some((e) => e.enemyId === "enemy.mistodon-a")));
  assert.ok(troubleDefense.some((entry) => entry.stepId === "trouble-final-mistodon-fights" && entry.enemies.some((e) => e.enemyId === "enemy.mistodon-a")));
  assert.ok(allInlineBundles["disc-2.battle-of-iifa-tree"].sections["battle-iifa-descent-and-aquamarine"].bossEncounters.some((entry) => entry.enemies.some((e) => e.enemyId === "enemy.mistodon-a")));
  assert.ok(allInlineBundles["disc-2.return-to-alexandria"].sections["return-alexandria-gargan-roo"].bossEncounters.some((entry) => entry.stepId === "return-alexandria-castle-descent" && entry.enemies.some((e) => e.enemyId === "enemy.bandersnatch")));
});

test("every walkthrough section with a combat step provides inline enemy context (boss/fixed card or area pool, except prep-only or follow-up dungeon sections)", () => {
  const prepOrFollowUpAllowed = new Set([
    "disc-2.battle-of-iifa-tree::battle-iifa-return-route", // prep step immediately before Mistodon section
    "disc-3.forgotten-continent::oeilvert-planetarium-and-light-route", // interior Epitaph pool shown on preceding Oeilvert entrance section
  ]);
  for (const chapter of walkthroughChapters) {
    const bundle = allInlineBundles[chapter.areaId];
    for (const section of chapter.sections) {
      const hasCombatStep = section.steps.some((step) => step.kind === "combat");
      if (!hasCombatStep) continue;
      if (prepOrFollowUpAllowed.has(`${chapter.areaId}::${section.id}`)) continue;
      const inline = bundle.sections[section.id];
      const hasEnemies = inline.bossEncounters.length > 0 || inline.areaPools.length > 0;
      assert.ok(hasEnemies, `Combat section ${chapter.areaId}::${section.id} has no inline boss/fixed encounter card or area enemy pool`);
    }
  }
});

test("every treasure, boss/fixed encounter, shop, synthesis hub, and ATE binds to a real stepId inside its section", () => {
  const chapterMap = new Map(walkthroughChapters.map((chapter) => [chapter.areaId, chapter]));
  let treasureCount = 0;
  let bossCount = 0;
  let shopCount = 0;
  let synthCount = 0;
  let ateCount = 0;
  for (const [chapterId, bundle] of Object.entries(allInlineBundles)) {
    const chapter = chapterMap.get(chapterId);
    assert.ok(chapter, `Missing chapter ${chapterId}`);
    for (const section of chapter.sections) {
      const validSteps = new Set(section.steps.map((step) => step.id));
      const inline = bundle.sections[section.id];
      for (const entry of inline.treasures) {
        assert.ok(entry.stepId && validSteps.has(entry.stepId), `Treasure ${entry.pathId} missing valid stepId in ${chapterId}::${section.id}`);
        treasureCount += 1;
      }
      for (const entry of inline.bossEncounters) {
        assert.ok(entry.stepId && validSteps.has(entry.stepId), `Boss ${entry.encounterId} missing valid stepId in ${chapterId}::${section.id}`);
        bossCount += 1;
      }
      for (const entry of inline.shops) {
        assert.ok(entry.stepId && validSteps.has(entry.stepId), `Shop ${entry.id} missing valid stepId in ${chapterId}::${section.id}`);
        shopCount += 1;
      }
      for (const entry of inline.synthesis) {
        assert.ok(entry.stepId && validSteps.has(entry.stepId), `Synth ${entry.id} missing valid stepId in ${chapterId}::${section.id}`);
        synthCount += 1;
      }
      for (const entry of inline.ates) {
        assert.ok(entry.stepId && validSteps.has(entry.stepId), `ATE ${entry.id} missing valid stepId in ${chapterId}::${section.id}`);
        ateCount += 1;
      }
    }
  }
  const mandatoryStoryInlineTreasurePathIds = new Set([
    "item-path.burmecia.protection-bell",
    "item-path.disc-3.the-aftermath.strange-potion-michaels-studio",
    "item-path.disc-3.forgotten-continent.gulug-stone-oeilvert",
    "item-path.disc-3.ipsens-castle.fire-mirror",
    "item-path.disc-3.ipsens-castle.wind-mirror",
    "item-path.disc-3.ipsens-castle.earth-mirror",
    "item-path.disc-3.ipsens-castle.water-mirror",
  ]);
  for (const pathId of mandatoryStoryInlineTreasurePathIds) {
    assert.ok(pathId in treasureSectionMap, `Expected mandatory story path ${pathId} in treasureSectionMap`);
  }
  assert.equal(
    treasureCount,
    Object.keys(treasureSectionMap).length - mandatoryStoryInlineTreasurePathIds.size + walkthroughFieldPickups.length,
  );

  // Elemental weaknesses, absorbs, and immunities must derive from elemental-weakness / elemental-resistance (never status-vulnerability)
  const bw3Rematch = chapterInlineDisc2["disc-2.journey-to-treno"].sections["journey-treno-black-waltz-3"].bossEncounters
    .flatMap((enc) => enc.enemies)
    .find((enemy) => enemy.enemyId === "enemy.black-waltz-3-rematch");
  assert.deepEqual(bw3Rematch?.weaknesses, []);

  const ralvurahva = chapterInlineDisc2["disc-2.journey-to-cleyra"].sections["ralvurahva-and-alexandria"].bossEncounters
    .flatMap((enc) => enc.enemies)
    .find((enemy) => enemy.enemyId === "enemy.ralvurahva");
  assert.deepEqual(ralvurahva?.weaknesses, ["Ice"]);

  const maliris = chapterInlineDisc4["disc-4.memoria"].sections["memoria-maliris"].bossEncounters
    .flatMap((enc) => enc.enemies)
    .find((enemy) => enemy.enemyId === "enemy.maliris");
  assert.deepEqual(maliris?.weaknesses, ["Ice"]);
  assert.deepEqual(maliris?.absorbs, ["Fire"]);

  const necron = chapterInlineDisc4["disc-4.the-final-battle"].sections["final-battle-necron"].bossEncounters
    .flatMap((enc) => enc.enemies)
    .find((enemy) => enemy.enemyId === "enemy.necron");
  assert.deepEqual(necron?.weaknesses, ["Wind and Holy"]);
  assert.deepEqual(necron?.immunities, ["Earth"]);
  assert.equal(bossCount, 89);
  const optionalBossEncounters = Object.values(allInlineBundles)
    .flatMap((bundle) => Object.values(bundle.sections).flatMap((section) => section.bossEncounters))
    .filter((encounter) => encounter.optional === true);
  assert.equal(optionalBossEncounters.length, 17);
  const maskedManInline = allInlineBundles["disc-1.alexandria"].sections["tantalus-opening"].bossEncounters
    .find((encounter) => encounter.encounterId === "encounter.alexandria.masked-man-opening");
  assert.equal(maskedManInline?.optional, undefined);
  const ozmaInline = allInlineBundles["disc-4.final-preparations"].sections["final-preparations-ozma"].bossEncounters
    .find((encounter) => encounter.encounterId === "encounter.final-preparations.ozma");
  assert.equal(ozmaInline?.optional, true);
  assert.equal(shopCount, 65);
  assert.equal(synthCount, 18);
  assert.equal(ateCount, 83);

  // Key step-level anti-backtracking checks
  const alexTown = allInlineBundles["disc-1.alexandria"].sections["alexandria-town"].treasures;
  assert.equal(alexTown.find((t) => t.pathId === "item-path.disc-1.alexandria.memorial-square-potion")?.stepId, "memorial-square");
  assert.deepEqual(
    alexTown.filter((t) => (t.stepId === "starting-street-potion" || t.stepId === "north-walkway") && t.itemId === "game-item.potion")
      .map(({ stepId, pathId, quantity }) => [stepId, pathId, quantity]),
    [
      ["starting-street-potion", "item-path.disc-1.alexandria.main-street-start-potion", 1],
      ["north-walkway", "item-path.disc-1.alexandria.north-street-barrel-potion", 1],
    ],
  );
  assert.equal(alexTown.find((t) => t.pathId === "item-path.disc-1.alexandria.sewing-residence-potion")?.stepId, "sewing-residence");
  assert.equal(alexTown.find((t) => t.pathId === "item-path.disc-1.alexandria.morning-star-bar-potion")?.stepId, "tavern-street");
  assert.equal(alexTown.find((t) => t.pathId === "item-path.disc-1.alexandria.synthesis-shop-ether")?.stepId, "town-square-items");

  const efS1 = allInlineBundles["disc-1.evil-forest"].sections["crash-site-and-prison-cages"];
  assert.equal(efS1.ates[0]?.stepId, "forest-keeper-ate");
  assert.equal(efS1.treasures[0]?.stepId, "crash-site-phoenix-down");
  assert.equal(efS1.bossEncounters.find((b) => b.encounterId === "encounter.evil-forest.prison-cage-garnet")?.stepId, "prison-cage-garnet");
  assert.equal(efS1.bossEncounters.find((b) => b.encounterId === "encounter.evil-forest.prison-cage-vivi")?.stepId, "prison-cage-vivi");

  // Verify previously misplaced chests now sit on their exact walking steps
  assert.equal(
    allInlineBundles["disc-1.ice-cavern"].sections["gunitas-north-gate-detour"].treasures.find((t) => t.pathId === "item-path.disc-1.ice-cavern.north-gate-potion-chest")?.stepId,
    "north-gate-potion-chest",
  );
  assert.equal(
    allInlineBundles["disc-1.ice-cavern"].sections["icicle-field-and-upper-path"].treasures.find((t) => t.pathId === "item-path.disc-1.ice-cavern.icicle-field-potion-chest")?.stepId,
    "ice-icicle-field-potion",
  );
  assert.equal(
    allInlineBundles["disc-1.journey-to-burmecia"].sections["journey-south-gate-steiner-dagger"].treasures.find((t) => t.pathId === "item-path.disc-1.journey-to-burmecia.bohden-gate-multina-racket")?.stepId,
    "journey-south-gate-multina-racket",
  );
  assert.equal(
    allInlineBundles["disc-3.forgotten-continent"].sections["oeilvert-first-room-and-moogle-room"].treasures.find((t) => t.pathId === "item-path.disc-3.forgotten-continent.oeilvert-elixir-chest")?.stepId,
    "oeilvert-west-orb-elixir",
  );
  assert.equal(
    allInlineBundles["disc-3.ipsens-castle"].sections["ipsens-post-boss-treasures"].treasures.find((t) => t.pathId === "item-path.disc-3.ipsens-castle.fork-chest")?.stepId,
    "ipsens-chandelier-weapons",
  );
  assert.equal(
    allInlineBundles["disc-4.return-to-gaia"].sections["gaia-return-invincible-and-stellazzio"].treasures.find((t) => t.pathId === "item-path.disc-4.return-to-gaia.black-mage-village-virgo-stellazzio")?.stepId,
    "gaia-return-stellazzio-recovery-sweep",
  );
});

test("every walkthroughFieldPickups entry is valid and every pickup step across all 44 chapters has a visible checkable control", () => {
  const chapterMap = new Map(walkthroughChapters.map((chapter) => [chapter.areaId, chapter]));
  const itemIds = new Set(gameItems.map((item) => item.id));
  const seenPickupIds = new Set();

  for (const pickup of walkthroughFieldPickups) {
    assert.equal(seenPickupIds.has(pickup.id), false, `Duplicate field pickup id: ${pickup.id}`);
    seenPickupIds.add(pickup.id);
    const chapter = chapterMap.get(pickup.chapterId);
    assert.ok(chapter, `Unknown chapter ${pickup.chapterId} on field pickup ${pickup.id}`);
    const section = chapter.sections.find((candidate) => candidate.id === pickup.sectionId);
    assert.ok(section, `Unknown section ${pickup.sectionId} on field pickup ${pickup.id}`);
    assert.ok(section.steps.some((step) => step.id === pickup.stepId), `Unknown step ${pickup.stepId} on field pickup ${pickup.id}`);
    if (pickup.itemId) {
      assert.ok(itemIds.has(pickup.itemId), `Unknown itemId ${pickup.itemId} on field pickup ${pickup.id}`);
    }
    assert.ok(pickup.location.trim().length > 0, `Empty location on field pickup ${pickup.id}`);
  }

  const ROLLUP_OBJECTIVE_RE = /\.(?:treasure-sweep|pickups|first-visit-pickups|town-collectibles|ates|movie-critic-ates|blue-magic|quina-blue-magic|four-shrines|shop-stock|updated-shops|chocographs|level-ap-gil|party-and-gate|pandemonium-climax|north-gate-detour|south-gate-pickups|alexandria-ruins|daguerreo-stock|daguerreo-sweep|potions|moogle-letters|mognet-letters|mognet-mail|dragon-gate-shop-stock|moorock-shop-review|auction-house|mount-gulug-sweep|pandemonium-treasures|bran-bal-treasures|terra-treasures|airship-pickups|grotto-hidden-equipment|gizamaluke-bell-route|bloodstones|dali-detour|stellazzio-rewards)$/;
  const objectiveById = new Map(objectives.map((objective) => [objective.id, objective]));
  const deadPickupSteps = [];
  for (const chapter of walkthroughChapters) {
    const bundle = allInlineBundles[chapter.areaId];
    const targetStepByObj = new Map();
    for (const section of chapter.sections) {
      for (const step of section.steps) {
        for (const id of step.objectiveIds ?? []) {
          if (objectiveById.get(id)?.mandatoryStory) continue;
          if (ROLLUP_OBJECTIVE_RE.test(id)) targetStepByObj.set(id, step.id);
          else if (!targetStepByObj.has(id)) targetStepByObj.set(id, step.id);
        }
      }
    }
    for (const section of chapter.sections) {
      const inline = bundle.sections[section.id];
      for (const step of section.steps) {
        if (step.kind !== "pickup") continue;
        const visibleObjectives = (step.objectiveIds ?? []).filter((id) => !objectiveById.get(id)?.mandatoryStory && targetStepByObj.get(id) === step.id);
        const stepTreasures = inline.treasures.filter((entry) => entry.stepId === step.id);
        if (visibleObjectives.length === 0 && stepTreasures.length === 0) {
          deadPickupSteps.push(`${chapter.areaId}::${section.id}::${step.id}`);
        }
      }
    }
  }
  assert.deepEqual(deadPickupSteps, []);
});

test("Lindblum shop/synthesis step bindings and all 86 platform-aware walkthrough achievements bind cleanly", () => {
  const lindblumBiz = allInlineBundles["disc-1.lindblum"].sections["lindblum-business-district"];
  assert.equal(lindblumBiz.shops[0]?.stepId, "lindblum-shop-square");
  assert.equal(lindblumBiz.shops[0]?.items.length, 14);
  assert.equal(lindblumBiz.synthesis[0]?.stepId, "lindblum-shop-square");

  // Platform-aware Walkthrough achievements: all 85 parity achievements mapped with valid stepIds
  const seenAchievementParityIds = new Set();
  for (const [chapterId, bundle] of Object.entries(allInlineBundles)) {
    for (const ach of bundle.chapterAchievements ?? []) {
      seenAchievementParityIds.add(ach.parityId);
      assert.ok(Object.keys(ach.byPlatform).length > 0, `Chapter achievement ${ach.parityId} missing platform entries`);
    }
    const chapter = walkthroughChapters.find((entry) => entry.areaId === chapterId);
    for (const [sectionId, inline] of Object.entries(bundle.sections)) {
      const section = chapter?.sections.find((entry) => entry.id === sectionId);
      const validSteps = new Set(section?.steps.map((step) => step.id) ?? []);
      for (const ach of inline.achievements ?? []) {
        seenAchievementParityIds.add(ach.parityId);
        assert.ok(ach.stepId && validSteps.has(ach.stepId), `Achievement ${ach.parityId} missing valid stepId in ${chapterId}::${sectionId}`);
        assert.ok(Object.keys(ach.byPlatform).length > 0, `Step achievement ${ach.parityId} missing platform entries`);
      }
    }
  }
  assert.equal(seenAchievementParityIds.size, 86);
});
