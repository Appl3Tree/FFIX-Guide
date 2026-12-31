import assert from "node:assert/strict";
import test from "node:test";
import { enemyCatalogCoverage as enemyCatalogCoverageData, enemyEncounters as enemyEncountersData, enemyRecords as enemyRecordsData } from "../src/data/enemies.ts";
import { objectives } from "../src/data/guide.ts";
import { itemAcquisitionPaths as itemAcquisitionPathsData } from "../src/data/items.ts";
import { blueMagicMastery } from "../src/data/blueMagicMastery.ts";
import { sources } from "../src/data/sources.ts";
import { walkthroughChapters as walkthroughChaptersData } from "../src/data/walkthrough.ts";
import { withVerificationEvidence } from "../scripts/verification-evidence.mjs";

const enemyCatalogCoverage = withVerificationEvidence("enemyCatalogCoverage", enemyCatalogCoverageData);
const enemyEncounters = withVerificationEvidence("enemyEncounters", enemyEncountersData);
const enemyRecords = withVerificationEvidence("enemyRecords", enemyRecordsData);
const itemAcquisitionPaths = withVerificationEvidence("itemAcquisitionPaths", itemAcquisitionPathsData);
const walkthroughChapters = withVerificationEvidence("walkthroughChapters", walkthroughChaptersData);

const objectiveId = "disc-4.return-to-gaia.island-blue-magic";
const sourceId = "gamefaqs-enemy-list-71891";
const rosters = {
  "encounter.return-to-gaia.mist-continent-world-map": ["enemy.adamantoise", "enemy.axe-beak", "enemy.bandersnatch", "enemy.bomb", "enemy.carve-spider", "enemy.clipper", "enemy.dracozombie", "enemy.ghost", "enemy.garuda", "enemy.gigan-octopus", "enemy.goblin", "enemy.grand-dragon", "enemy.hedgehog-pie", "enemy.ironite", "enemy.ladybird", "enemy.lizard-man", "enemy.malboro-pandemonium", "enemy.mandragora", "enemy.mistodon-b", "enemy.mu", "enemy.python", "enemy.sand-scorpion", "enemy.serpion", "enemy.skeleton", "enemy.trick-sparrow", "enemy.worm-hydra", "enemy.vice", "enemy.whale-zombie", "enemy.yeti"],
  "encounter.return-to-gaia.outer-continent-world-map": ["enemy.blazer-beetle", "enemy.cactuar", "enemy.dracozombie", "enemy.gigan-octopus", "enemy.goblin-mage", "enemy.grand-dragon", "enemy.griffin", "enemy.hecteyes", "enemy.land-worm", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.ogre", "enemy.troll", "enemy.whale-zombie"],
  "encounter.return-to-gaia.lost-continent-world-map": ["enemy.dracozombie", "enemy.feather-circle", "enemy.gigan-octopus", "enemy.hecteyes", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.vepal-green", "enemy.whale-zombie"],
  "encounter.return-to-gaia.forgotten-continent-world-map": ["enemy.adamantoise", "enemy.armstrong", "enemy.cactuar", "enemy.dracozombie", "enemy.gigan-octopus", "enemy.gimme-cat", "enemy.grand-dragon", "enemy.hecteyes", "enemy.jabberwock", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.worm-hydra"],
};
test("enemy encounters own unique source lists and list each source once", () => {
  assert.equal(new Set(enemyEncounters.map((encounter) => encounter.sourceIds)).size, enemyEncounters.length);
  for (const encounter of enemyEncounters) assert.equal(new Set(encounter.sourceIds).size, encounter.sourceIds.length, encounter.id);
});


test("enemy records list each source once", () => {
  for (const enemy of enemyRecords) {
    assert.equal(new Set(enemy.sourceIds).size, enemy.sourceIds.length, `${enemy.id} repeats a source link`);
  }
});
test("nested enemy claims own unique source lists and list each source once", () => {
  const sourceLists = enemyRecords.flatMap((enemy) => [
    ...enemy.stats.map((entry) => entry.sourceIds),
    ...enemy.steals.map((entry) => entry.sourceIds),
    ...enemy.drops.map((entry) => entry.sourceIds),
    ...enemy.facts.map((entry) => entry.sourceIds),
    ...enemy.blueMagic.map((entry) => entry.sourceIds),
    ...enemy.strategies.map((entry) => entry.sourceIds),
  ]);
  assert.equal(new Set(sourceLists).size, sourceLists.length);
  for (const sourceIds of sourceLists) assert.equal(new Set(sourceIds).size, sourceIds.length);
});


test("every boss has source-linked preparation guidance", () => {
  const bosses = enemyRecords.filter((enemy) => enemy.kind === "boss");
  assert.ok(bosses.length > 0);

  for (const boss of bosses) {
    const guidance = boss.preparationGuidance;
    assert.ok(guidance, `${boss.id} is missing preparation guidance`);
    assert.ok(guidance.levelRationale.trim(), `${boss.id} is missing party-level context`);
    assert.ok(guidance.optionalGrinding.trim(), `${boss.id} is missing grinding guidance`);
    assert.ok(guidance.setupAdvice.trim(), `${boss.id} is missing setup advice`);
    assert.ok(guidance.sourceIds.length > 0, `${boss.id} preparation guidance has no sources`);
    for (const sourceId of guidance.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${boss.id} references missing source ${sourceId}`);
    }
  }
});

test("Evil Forest tactical notes preserve the GameFAQs Enemy List guidance", () => {
  const expectations = [
    ["enemy.dendrobium", /Wind is stronger than the magic you have likely faced this early/],
    ["enemy.goblin", /usually deal about 10 damage or less/],
    ["enemy.plant-spider", /one attack from any party member should defeat a Plant Spider/],
  ];

  for (const [enemyId, detailPattern] of expectations) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy, `missing ${enemyId}`);
    assert.equal(enemy.strategies.length, 1);
    assert.match(enemy.strategies[0].detail, detailPattern);
    assert.deepEqual(enemy.strategies[0].sourceIds, [sourceId]);
    assert.ok(enemy.sourceIds.includes(sourceId));
  }
  assert.match(enemyRecords.find((entry) => entry.id === "enemy.plant-spider").strategies[0].detail, /much weaker than Plant Brain's/);
});
test("King Leo stage record preserves the forced formation, empty loot, and HP conflict", () => {
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.alexandria.king-leo-stage");
  const kingLeo = enemyRecords.find((entry) => entry.id === "enemy.king-leo-stage");
  assert.deepEqual(encounter?.formation, [{ enemyId: "enemy.king-leo-stage", quantity: 1 }, { enemyId: "enemy.zenero-stage", quantity: 1 }, { enemyId: "enemy.benero-stage", quantity: 1 }]);
  assert.match(encounter?.notes.join(" ") ?? "", /All three now have separately inspected combat tables/);
  assert.equal(kingLeo?.kind, "boss");
  assert.deepEqual(kingLeo?.steals, []);
  assert.deepEqual(kingLeo?.drops, []);
  assert.ok(kingLeo?.stats.some((claim) => claim.field === "HP" && claim.value === 186 && claim.verification === "disputed" && claim.sourceIds.includes("ffwiki-king-leo") && claim.sourceIds.includes("cour89-king-leo")));
  assert.ok(kingLeo?.stats.some((claim) => claim.field === "HP" && claim.value === 188 && claim.verification === "disputed" && claim.sourceIds.includes("video-games-museum-king-leo-26767")));
  assert.equal(kingLeo?.stats.some((claim) => claim.field === "AP"), false);
  assert.match(kingLeo?.strategies[0]?.detail ?? "", /SFX.*do not damage/i);
  for (const [id, hp, sourceId] of [["enemy.zenero-stage", 32, "ffwiki-zenero-stage"], ["enemy.benero-stage", 28, "ffwiki-benero-stage"]]) {
    const component = enemyRecords.find((entry) => entry.id === id);
    assert.equal(component?.kind, "boss");
    assert.equal(component?.stats.find((claim) => claim.field === "HP" && claim.value === hp)?.sourceIds.includes(sourceId), true);
    assert.deepEqual(component?.steals, []);
    assert.deepEqual(component?.drops, []);
    assert.equal(component?.stats.some((claim) => claim.field === "AP"), false);
  }
  assert.equal(enemyRecords.find((entry) => entry.id === "enemy.zenero-stage")?.stats.every((claim) => claim.verification === "cross-checked"), true);
  assert.equal(enemyRecords.find((entry) => entry.id === "enemy.benero-stage")?.stats.every((claim) => claim.verification === "cross-checked"), true);
});
test("Steiner's stage rematch models the fixed Knight components without inventing AP or loot", () => {
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.alexandria.steiner-stage-rematch");
  assert.deepEqual(encounter?.formation, [{ enemyId: "enemy.steiner-stage-rematch", quantity: 1 }, { enemyId: "enemy.haagen-stage", quantity: 1 }, { enemyId: "enemy.weimar-stage", quantity: 1 }]);
  for (const [id, hpPair, gilPair] of [["enemy.steiner-stage-rematch", [167, 168], [355, 0]], ["enemy.haagen-stage", [33, 34], [72, 0]], ["enemy.weimar-stage", [38, 39], [73, 0]]]) {
    const component = enemyRecords.find((entry) => entry.id === id);
    assert.equal(component?.kind, "boss");
    assert.deepEqual(component?.stats.filter((claim) => claim.field === "HP").map((claim) => [claim.value, claim.verification]), hpPair.map((v) => [v, "disputed"]));
    assert.deepEqual(component?.stats.filter((claim) => claim.field === "Gil").map((claim) => [claim.value, claim.verification]), gilPair.map((v) => [v, "disputed"]));
    assert.equal(component?.stats.some((claim) => claim.field === "AP"), false);
    assert.deepEqual(component?.steals, []);
    assert.deepEqual(component?.drops, []);
  }
  assert.match(enemyRecords.find((entry) => entry.id === "enemy.haagen-stage")?.strategies[0]?.detail ?? "", /flee/);
});
test("remaining Steiner forms and stage Bomb keep form-specific loot and scripted boundaries", () => {
  const poleRoom = enemyRecords.find((entry) => entry.id === "enemy.steiner-pole-room");
  const finalSteiner = enemyRecords.find((entry) => entry.id === "enemy.steiner-final-stage");
  const stageBomb = enemyRecords.find((entry) => entry.id === "enemy.bomb-prima-vista-stage");
  assert.deepEqual(poleRoom?.steals.map((slot) => [slot.slot, slot.itemId]), [["common", "game-item.leather-hat"], ["uncommon", "game-item.silk-shirt"], ["semi-rare", null], ["rare", null]]);
  assert.ok(poleRoom?.steals.every((slot) => slot.sourceIds.includes("cour89-steiner-pole-room")));
  assert.equal(poleRoom?.stats.every((claim) => claim.verification === "cross-checked"), true);
  assert.equal(finalSteiner?.stats.every((claim) => claim.verification === "cross-checked"), true);
  assert.equal(finalSteiner?.stats.find((claim) => claim.field === "HP")?.value, 162);
  assert.ok(!finalSteiner?.stats.find((claim) => claim.field === "HP")?.sourceIds.includes("cour89-steiner-final-stage"));
  assert.deepEqual(finalSteiner?.steals, []);
  assert.equal(stageBomb?.stats.find((claim) => claim.field === "HP")?.value, 38);
  assert.equal(stageBomb?.stats.some((claim) => claim.field === "AP"), false);
  assert.match(stageBomb?.strategies[0]?.detail ?? "", /not the ordinary world-map Bomb/);
  assert.ok(stageBomb?.facts.find((fact) => fact.category === "attack" && fact.label === "Grow")?.sourceIds.includes("cour89-prima-vista"));
  assert.ok(stageBomb?.strategies[0]?.sourceIds.includes("cour89-steiner-final-stage"));
  assert.ok(stageBomb?.strategies[0]?.sourceIds.includes("cour89-prima-vista"));
  assert.ok(stageBomb?.stats.every((claim) => claim.verification === "cross-checked" && claim.sourceIds.includes("ffwiki-bomb-ix") && claim.sourceIds.includes("opatil-bosses-list-1")));
  assert.ok(stageBomb?.sourceIds.includes("opatil-bosses-list-1"));
  for (const pathId of ["item-path.disc-1.alexandria.steiner-pole-room-leather-hat-steal", "item-path.disc-1.alexandria.steiner-pole-room-silk-shirt-steal"]) assert.ok(itemAcquisitionPaths.some((path) => path.id === pathId));
});
test("Prison Cage captive components remain non-loot Game Over targets", () => {
  const garnetEncounter = enemyEncounters.find((entry) => entry.id === "encounter.evil-forest.prison-cage-garnet");
  const viviEncounter = enemyEncounters.find((entry) => entry.id === "encounter.evil-forest.prison-cage-vivi");
  assert.deepEqual(garnetEncounter?.formation, [{ enemyId: "enemy.prison-cage-garnet", quantity: 1 }, { enemyId: "enemy.garnet-prison-cage-captive", quantity: 1 }]);
  assert.deepEqual(viviEncounter?.formation, [{ enemyId: "enemy.prison-cage-vivi", quantity: 1 }, { enemyId: "enemy.vivi-prison-cage-captive", quantity: 1 }]);
  for (const [id, hp, mp] of [["enemy.garnet-prison-cage-captive", 68, 1135], ["enemy.vivi-prison-cage-captive", 67, 1651]]) {
    const captive = enemyRecords.find((entry) => entry.id === id);
    assert.equal(captive?.kind, "component");
    assert.equal(captive?.stats.every((claim) => claim.verification === "cross-checked"), true);
    assert.equal(captive?.stats.find((claim) => claim.field === "HP")?.value, hp);
    assert.equal(captive?.stats.find((claim) => claim.field === "MP")?.value, mp);
    assert.deepEqual(captive?.steals, []);
    assert.deepEqual(captive?.drops, []);
    assert.equal(captive?.stats.some((claim) => claim.field === "AP"), false);
    assert.match(captive?.strategies[0]?.detail ?? "", /Game Over/);
  }
});


test("Cleyra Antlion preparation is shared by the bestiary and pre-fight chapter section", () => {
  const antlion = enemyRecords.find((entry) => entry.id === "enemy.antlion-cleyra");
  const preparationSection = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.cleyra")
    ?.sections.find((section) => section.id === "cleyra-settlement-before-antlion");

  assert.ok(antlion?.preparationGuidance);
  assert.ok(preparationSection?.preparationGuidance);
  assert.strictEqual(preparationSection.preparationGuidance, antlion.preparationGuidance);
  assert.ok(antlion.preparationGuidance.sourceIds.includes("gamefaqs-perfect-game-41181"));
  assert.match(antlion.preparationGuidance.optionalGrinding, /no numeric grind target/);
  assert.match(antlion.preparationGuidance.setupAdvice, /Dagger is absent/);
});

test("Black Waltz 2 preparation is shared by the bestiary and Dali checkpoint", () => {
  const blackWaltz2 = enemyRecords.find((entry) => entry.id === "enemy.black-waltz-2");
  const preparationSection = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.village-of-dali")
    ?.sections.find((section) => section.id === "observatory-and-black-waltz-2");

  assert.ok(blackWaltz2?.preparationGuidance);
  assert.ok(preparationSection?.preparationGuidance);
  assert.strictEqual(preparationSection.preparationGuidance, blackWaltz2.preparationGuidance);
  assert.deepEqual(blackWaltz2.preparationGuidance.suggestedLevelRange, { min: 5, max: 6 });
  assert.ok(blackWaltz2.preparationGuidance.sourceIds.includes("gamefaqs-optional-route-47344"));
  assert.match(blackWaltz2.preparationGuidance.levelRationale, /not a minimum or cap/);
});

test("Ralvuimago preparation is shared by the bestiary and return-ride checkpoint", () => {
  const ralvuimago = enemyRecords.find((entry) => entry.id === "enemy.ralvuimago");
  const preparationSection = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.return-to-alexandria")
    ?.sections.find((section) => section.id === "return-alexandria-gargan-roo");

  assert.ok(ralvuimago?.preparationGuidance);
  assert.ok(preparationSection?.preparationGuidance);
  assert.strictEqual(preparationSection.preparationGuidance, ralvuimago.preparationGuidance);
  assert.equal(ralvuimago.preparationGuidance.suggestedLevelRange, undefined);
  assert.match(ralvuimago.preparationGuidance.levelRationale, /Ralvuimago's Level 18 is the enemy stat/);
  assert.match(ralvuimago.preparationGuidance.optionalGrinding, /return ride moves directly into this boss/);
  assert.match(ralvuimago.preparationGuidance.setupAdvice, /whether all damage or only physical hits trigger Earth Power/);
  assert.ok(ralvuimago.preparationGuidance.sourceIds.every((sourceId) => preparationSection.sourceIds.includes(sourceId)));
});

test("Meltigemini preparation is shared by the bestiary and Mount Gulug boss checkpoint", () => {
  const meltigemini = enemyRecords.find((entry) => entry.id === "enemy.meltigemini");
  const preparationSection = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.lost-continent")
    ?.sections.find((section) => section.id === "lost-continent-gulug-boss");

  assert.ok(meltigemini?.preparationGuidance);
  assert.ok(preparationSection?.preparationGuidance);
  assert.strictEqual(preparationSection.preparationGuidance, meltigemini.preparationGuidance);
  assert.equal(meltigemini.preparationGuidance.suggestedLevelRange, undefined);
  assert.match(meltigemini.preparationGuidance.levelRationale, /around party Level 35 as a safe mark/);
  assert.match(meltigemini.preparationGuidance.levelRationale, /one Japanese guide/);
  assert.match(meltigemini.preparationGuidance.optionalGrinding, /single-source comfort suggestion, not a requirement/);
  assert.match(meltigemini.preparationGuidance.setupAdvice, /Virus, which the PS1 guides say blocks AP/);
  assert.ok(meltigemini.preparationGuidance.sourceIds.every((sourceId) => preparationSection.sourceIds.includes(sourceId)));
});

test("Valia Pira preparation is shared by the bestiary and Desert Palace boss checkpoint", () => {
  const valiaPira = enemyRecords.find((entry) => entry.id === "enemy.valia-pira");
  const preparationSection = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.desert-palace")
    ?.sections.find((section) => section.id === "desert-palace-valia-pira-and-exit");

  assert.ok(valiaPira?.preparationGuidance);
  assert.ok(preparationSection?.preparationGuidance);
  assert.strictEqual(preparationSection.preparationGuidance, valiaPira.preparationGuidance);
  assert.equal(valiaPira.preparationGuidance.suggestedLevelRange, undefined);
  assert.match(valiaPira.preparationGuidance.levelRationale, /Level 36 is the boss's stat/);
  assert.match(valiaPira.preparationGuidance.levelRationale, /12,120.*12,119/);
  const valiaLevel = valiaPira.stats.find((entry) => entry.field === "level");
  assert.equal(valiaLevel?.value, 36);
  assert.equal(valiaLevel?.verification, "cross-checked");
  assert.ok(valiaLevel?.sourceIds.includes("jegged-returning-desert-palace"));
  const valiaHp12120 = valiaPira.stats.find((entry) => entry.field === "HP" && entry.value === 12120);
  const valiaHp12119 = valiaPira.stats.find((entry) => entry.field === "HP" && entry.value === 12119);
  assert.equal(valiaHp12120?.verification, "disputed");
  assert.equal(valiaHp12120?.sourceIds.includes("jegged-returning-desert-palace"), false);
  assert.equal(valiaHp12119?.verification, "disputed");
  assert.deepEqual(valiaHp12119?.sourceIds, ["jegged-returning-desert-palace", "drslice-valia-pira"]);
  assert.match(valiaPira.preparationGuidance.optionalGrinding, /No reviewed route gives a party-level target/);
  assert.match(valiaPira.preparationGuidance.setupAdvice, /collect all six bloodstones/);
  assert.match(valiaPira.preparationGuidance.setupAdvice, /Reflect or Eiko's Carbuncle/);
  assert.match(valiaPira.preparationGuidance.setupAdvice, /Water weakness is disputed/);
  assert.ok(valiaPira.preparationGuidance.sourceIds.every((sourceId) => preparationSection.sourceIds.includes(sourceId)));
});

test("Kraken tentacle profiles preserve the PlayStation monster table's empty drop slots", () => {
  const slots = ["always", "common", "uncommon", "rare"];

  for (const id of ["enemy.kraken-left-tentacle", "enemy.kraken-right-tentacle"]) {
    const enemy = enemyRecords.find((entry) => entry.id === id);
    assert.ok(enemy, `missing ${id}`);
    assert.deepEqual(enemy.drops.map((drop) => drop.slot), slots);
    assert.ok(enemy.drops.every((drop) => drop.itemId === null && drop.itemName === "Nothing"));
    assert.ok(enemy.drops.every((drop) => drop.sourceIds.includes("gamefaqs-monster-list-20490")));
  }
});

test("FFSKY H/IJ/K/N/O/T/W enemy fact corroboration preserves non-matching publisher boundaries", () => {
  const ozma = enemyRecords.find((entry) => entry.id === "enemy.ozma");
  assert.ok(ozma?.facts.find((fact) => fact.label === "Wind and Holy; Shadow after Friendly Creatures")?.sourceIds.includes("ffsky-monster-encyclopedia-o"));
  assert.equal(ozma?.facts.find((fact) => fact.label === "Flare Star")?.sourceIds.includes("ffsky-monster-encyclopedia-o"), false);

  const tranceKuja = enemyRecords.find((entry) => entry.id === "enemy.trance-kuja");
  assert.ok(tranceKuja?.facts.find((fact) => fact.category === "status-vulnerability")?.sourceIds.includes("ffsky-monster-encyclopedia-t"));
  assert.equal(tranceKuja?.facts.find((fact) => fact.category === "elemental-weakness")?.sourceIds.includes("ffsky-monster-encyclopedia-t"), false);
  assert.equal(tranceKuja?.facts.find((fact) => fact.category === "elemental-resistance")?.sourceIds.includes("ffsky-monster-encyclopedia-t"), false);

  const tonberry = enemyRecords.find((entry) => entry.id === "enemy.tonberry");
  assert.ok(tonberry?.facts.find((fact) => fact.label === "None (GameFAQs and FFSKY listings)")?.sourceIds.includes("ffsky-monster-encyclopedia-t"));
  assert.equal(tonberry?.facts.find((fact) => fact.label === "Ice (RPGClassics listing)")?.sourceIds.includes("ffsky-monster-encyclopedia-t"), false);

  const hades = enemyRecords.find((entry) => entry.id === "enemy.hades");
  assert.ok(hades?.facts.find((fact) => fact.label === "Powering Sword")?.sourceIds.includes("ffsky-monster-encyclopedia-h"));
  assert.equal(hades?.facts.find((fact) => fact.label === "Doomsday")?.sourceIds.includes("ffsky-monster-encyclopedia-h"), false);

  const ironite = enemyRecords.find((entry) => entry.id === "enemy.ironite");
  assert.ok(ironite?.facts.every((fact) => fact.sourceIds.includes("ffsky-monster-encyclopedia-ij")));

  const krakenB = enemyRecords.find((entry) => entry.id === "enemy.memoria-kraken-b");
  assert.ok(krakenB?.facts.find((fact) => fact.category === "status-vulnerability")?.sourceIds.includes("ffsky-monster-encyclopedia-k"));
  assert.equal(krakenB?.facts.find((fact) => fact.label.startsWith("Leg,"))?.sourceIds.includes("ffsky-monster-encyclopedia-k"), false);
});

test("FFSKY A–Z enemy fact corroboration preserves exact matches and publisher conflict boundaries", () => {
  const mustInclude = [
    ["enemy.armstrong", "attack", "Matra Magic", "ffsky-monster-encyclopedia-a"],
    ["enemy.black-waltz-3-cargo-ship", "status-vulnerability", "Darkness, Mini, and Slow", "ffsky-monster-encyclopedia-b"],
    ["enemy.cerberus", "attack", "Flame", "ffsky-monster-encyclopedia-c"],
    ["enemy.drakan", "attack", "Mind Blast", "ffsky-monster-encyclopedia-d"],
    ["enemy.earth-guardian", "attack", "Double Slash and Earthquake", "ffsky-monster-encyclopedia-e"],
    ["enemy.eiko-mirror", "elemental-resistance", "Shadow (half damage)", "ffsky-monster-encyclopedia-e"],
    ["enemy.ragtime-false", "elemental-weakness", "Wind", "ffsky-monster-encyclopedia-f"],
    ["enemy.gizamaluke", "attack", "Crash", "ffsky-monster-encyclopedia-g"],
    ["enemy.land-worm", "attack", "Maelstrom", "ffsky-monster-encyclopedia-l"],
    ["enemy.mover-left", "elemental-resistance", "Earth nullified", "ffsky-monster-encyclopedia-m"],
    ["enemy.plant-brain", "status-vulnerability", "Berserk, Darkness, Silence, Sleep, and Slow", "ffsky-monster-encyclopedia-p"],
    ["enemy.quale", "attack", "Water and Aqua Breath", "ffsky-monster-encyclopedia-q"],
    ["enemy.ring-leader", "attack", "Bio, Blind, Silence, Virus Powder, Osmose, and Reflect", "ffsky-monster-encyclopedia-r"],
    ["enemy.sand-golem-core", "attack", "No independent attacks", "ffsky-monster-encyclopedia-s"],
    ["enemy.valia-pira", "elemental-resistance", "All elements (nullifies while the Resist Elements bloodstone effect is active)", "ffsky-monster-encyclopedia-v"],
    ["enemy.friendly-yan", "attack", "Give me an item, Escape, and BAAAHHH!!!", "ffsky-monster-encyclopedia-y"],
    ["enemy.zuu", "attack", "Aera and Swallow", "ffsky-monster-encyclopedia-z"],
  ];
  for (const [enemyId, category, label, sourceId] of mustInclude) {
    const fact = enemyRecords.find((entry) => entry.id === enemyId)?.facts.find((entry) => entry.category === category && entry.label === label);
    assert.ok(fact?.sourceIds.includes(sourceId), `${enemyId} ${category} "${label}" should include ${sourceId}`);
    assert.ok((fact?.sourceIds.length ?? 0) >= 2, `${enemyId} ${category} "${label}" should be multi-source`);
  }

  const mustExclude = [
    ["enemy.agares", "type", "Demon", "ffsky-monster-encyclopedia-a"],
    ["enemy.armstrong", "attack", "Cannon", "ffsky-monster-encyclopedia-a"],
    ["enemy.black-waltz-3-cargo-ship", "attack", "Hit, Fira, Blizzard, and Thundara", "ffsky-monster-encyclopedia-b"],
    ["enemy.dendrobium", "elemental-weakness", "Wind", "ffsky-monster-encyclopedia-d"],
    ["enemy.gargoyle", "status-vulnerability", "Darkness, KO, Silence, Sleep, and Slow", "ffsky-monster-encyclopedia-g"],
    ["enemy.gimme-cat", "attack", "Meow! I'm Mad!", "ffsky-monster-encyclopedia-g"],
    ["enemy.grenade", "attack", "Firaga, Flame, and Canon", "ffsky-monster-encyclopedia-g"],
    ["enemy.meltigemini", "attack", "Venom Breath", "ffsky-monster-encyclopedia-m"],
    ["enemy.mimic", "attack", "Eat and Poison", "ffsky-monster-encyclopedia-m"],
    ["enemy.mover-middle", "elemental-resistance", "Earth nullified", "ffsky-monster-encyclopedia-m"],
    ["enemy.plant-brain", "attack", "Pollen", "ffsky-monster-encyclopedia-p"],
    ["enemy.sealion", "type", "Aerial", "ffsky-monster-encyclopedia-s"],
    ["enemy.veteran", "elemental-resistance", "Earth (nullifies); Lightning and Shadow damage halved", "ffsky-monster-encyclopedia-v"],
    ["enemy.yeti", "status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", "ffsky-monster-encyclopedia-y"],
    ["enemy.zemzelett", "attack", "Rainbow Wind", "ffsky-monster-encyclopedia-z"],
    ["enemy.zombie", "attack", "Melt", "ffsky-monster-encyclopedia-z"],
  ];
  for (const [enemyId, category, label, sourceId] of mustExclude) {
    const fact = enemyRecords.find((entry) => entry.id === enemyId)?.facts.find((entry) => entry.category === category && entry.label === label);
    assert.ok(fact, `${enemyId} ${category} "${label}" should remain modeled`);
    assert.equal(fact.sourceIds.includes(sourceId), false, `${enemyId} ${category} "${label}" must not include ${sourceId}`);
  }
});

test("FFOnline, Caves of Narshe, Jegged, and OpaTil corroborate enemy strategies, disputed facts, and Ragtime 60,000 HP", () => {
  const hades = enemyRecords.find((entry) => entry.id === "enemy.hades");
  assert.ok(hades?.strategies.find((entry) => entry.title === "Nullify or absorb Shadow")?.sourceIds.includes("cavesofnarshe-hades-guide"));
  assert.equal(hades?.stats.find((entry) => entry.field === "HP" && entry.value === 65535)?.sourceIds.includes("cavesofnarshe-hades-guide"), false);

  const tranceKuja = enemyRecords.find((entry) => entry.id === "enemy.trance-kuja");
  assert.ok(tranceKuja?.strategies.find((entry) => entry.title === "Keep the party healed near the end")?.sourceIds.includes("ffonline-final-battle"));

  const ozma = enemyRecords.find((entry) => entry.id === "enemy.ozma");
  assert.ok(ozma?.strategies.find((entry) => entry.title === "Finish the selected steals before attacking")?.sourceIds.includes("cavesofnarshe-ozma"));
  assert.ok(ozma?.strategies.find((entry) => entry.title === "Do not rely on Slow for extra turns")?.sourceIds.includes("ffwiki-ozma"));
  assert.ok(ozma?.strategies.find((entry) => entry.title === "Do not rely on Slow for extra turns")?.sourceIds.includes("cour89-ozma"));

  const ragtime = enemyRecords.find((entry) => entry.id === "enemy.ragtime-mouse");
  const hp60k = ragtime?.stats.find((entry) => entry.field === "HP" && entry.value === 60000);
  assert.equal(hp60k?.verification, "disputed");
  assert.ok(hp60k?.sourceIds.includes("opatil-friendly-creature-stats"));
  assert.ok(hp60k?.sourceIds.includes("ffonline-enemies-p-s"));

  const muB = enemyRecords.find((entry) => entry.id === "enemy.mu-b");
  assert.ok(muB?.facts.find((entry) => entry.label === "Shadow")?.sourceIds.includes("opatil-enemies-list-2"));

  const prisonCageGarnet = enemyRecords.find((entry) => entry.id === "enemy.prison-cage-garnet");
  assert.ok(prisonCageGarnet?.facts.find((entry) => entry.label === "Tidal Flame")?.sourceIds.includes("jegged-evil-forest"));

  const gargoyle = enemyRecords.find((entry) => entry.id === "enemy.gargoyle");
  assert.ok(gargoyle?.facts.find((entry) => entry.category === "status-vulnerability")?.sourceIds.includes("ffonline-enemies-g-j"));
});

test("Disc IV continent rosters match the source-listed member sets", () => {
  for (const encounterId of [
    "encounter.return-to-gaia.outer-continent-world-map",
    "encounter.return-to-gaia.lost-continent-world-map",
    "encounter.return-to-gaia.forgotten-continent-world-map",
  ]) {
    const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
    assert.ok(encounter?.sourceIds.includes("gamefaqs-enemy-list-71891"), encounterId);
    assert.ok(encounter?.sourceIds.includes("ffsky-world-map-monsters"), encounterId);
  }
  assert.equal(enemyCatalogCoverage.status, "partial");

  for (const [encounterId, expectedEnemyIds] of Object.entries(rosters)) {
    const encounter = enemyEncounters.find((entry) => entry.id === encounterId);
    assert.ok(encounter, `missing ${encounterId}`);
    assert.equal(encounter.kind, "random-pool");
    assert.equal(encounter.chapterId, "disc-4.return-to-gaia");
    assert.deepEqual(encounter.formation.map((entry) => entry.enemyId).sort(), [...expectedEnemyIds].sort());
    assert.ok(encounter.formation.every((entry) => entry.quantity === null));
    assert.ok(encounter.sourceIds.includes(sourceId));
    assert.ok(encounter.objectiveIds.includes(objectiveId));
    assert.ok(encounter.notes.some((note) => note.includes("continent-level roster") && note.includes("exact tiles") && note.includes("rates")));

    for (const enemyId of expectedEnemyIds) {
      assert.ok(enemyRecords.find((enemy) => enemy.id === enemyId)?.encounterIds.includes(encounterId), `${enemyId} lacks reciprocal link to ${encounterId}`);
    }
  }
});

test("Disc I/II Mist Continent records all 18 Mst1 areas, formations, and Friendly Creature entries", () => {
  const areaNames = [
    "Gunitas Basin", "Melda Plains", "Nolrich Heights", "Lindblum Plateau", "Eunorus Plains", "Tuhandra Shores", "Lachenta Wetlands", "Nomarania Beach", "King Ed Plains", "Metalark Shores", "Makiki Beach", "Derek Beach", "Lanshake Island", "Popos Heights", "Daines-horse Basin", "Vube Desert", "Eesistern Coast", "Bentini Heights",
  ];
  const pools = areaNames.map((area) => enemyEncounters.find((encounter) => encounter.id === `encounter.mist-continent-disc-1-2.${area.toLowerCase().replaceAll(" ", "-")}`));
  const rosterFor = (area) => pools.find((pool) => pool?.id.endsWith(`.${area.toLowerCase().replaceAll(" ", "-")}`))?.formation.map((entry) => entry.enemyId).sort();
  const hasSourceFormation = (pool, terrain, members) => pool?.sourceFormations?.some((entry) => entry.terrain === terrain && entry.members.map((member) => `${member.enemyId}:${member.quantity}`).sort().join(",") === [...members].sort().join(","));
  const burmeciaRoute = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.journey-to-burmecia");
  const regionalLootStep = burmeciaRoute?.sections.find((section) => section.id === "journey-daines-horse-basin-detours")?.steps.find((step) => step.id === "journey-burmecia-region-enemy-loot");

  assert.equal(pools.length, 18);
  for (const pool of pools) {
    assert.ok(pool, "each PAL [Mst1] area should have a Disc I/II encounter record");
    assert.equal(pool.kind, "random-pool");
    assert.ok(pool.sourceIds.includes("gamefaqs-monster-list-20490"));
    assert.ok(pool.notes.some((note) => note.includes("[Mst1]") && note.includes("quantities are recorded") && note.includes("rates are not provided")));
    assert.ok(pool.formation.every((entry) => entry.quantity === null));
    assert.ok(pool.sourceFormations?.length > 0);
    assert.ok(pool.sourceFormations.flatMap((entry) => entry.members).every((member) => member.quantity > 0 && !member.enemyId.startsWith("enemy.friendly-") && pool.formation.some((entry) => entry.enemyId === member.enemyId)));
    for (const member of pool.formation) {
      assert.ok(enemyRecords.find((enemy) => enemy.id === member.enemyId)?.encounterIds.includes(pool.id), `${member.enemyId} lacks reciprocal link to ${pool.id}`);
    }
  }

  assert.deepEqual(rosterFor("Gunitas Basin"), ["enemy.goblin", "enemy.mu", "enemy.python"]);
  assert.deepEqual(rosterFor("Nolrich Heights"), ["enemy.carve-spider", "enemy.python"]);
  assert.deepEqual(rosterFor("Eunorus Plains"), ["enemy.hedgehog-pie", "enemy.ladybird", "enemy.serpion", "enemy.vice"]);
  assert.equal(rosterFor("Togull Beach"), undefined, "Togull Beach first appears in the source's [Mst2] Disc III table");
  assert.deepEqual(rosterFor("Popos Heights"), ["enemy.friendly-garuda", "enemy.garuda", "enemy.grand-dragon"]);
  assert.equal(pools.find((pool) => pool.location.startsWith("Popos Heights"))?.chapterId, "disc-1.journey-to-burmecia");
  assert.deepEqual(rosterFor("Daines-horse Basin"), ["enemy.lizard-man", "enemy.skeleton", "enemy.yeti"]);
  assert.deepEqual(rosterFor("Vube Desert"), ["enemy.lizard-man", "enemy.nymph", "enemy.sand-scorpion", "enemy.skeleton"]);
  assert.deepEqual(rosterFor("Eesistern Coast"), ["enemy.lizard-man", "enemy.nymph", "enemy.sand-scorpion", "enemy.skeleton"]);
  assert.deepEqual(rosterFor("Bentini Heights"), ["enemy.carve-spider", "enemy.ghost", "enemy.mandragora", "enemy.trick-sparrow"]);
  assert.ok(pools.every((pool) => !pool.formation.some((entry) => entry.enemyId === "enemy.friendly-ladybird")));
  for (const enemyId of ["enemy.friendly-mu", "enemy.friendly-garuda", "enemy.friendly-ghost"]) {
    assert.equal(enemyRecords.find((enemy) => enemy.id === enemyId)?.kind, "friendly");
  }
  assert.ok(hasSourceFormation(pools.find((pool) => pool?.id.endsWith(".gunitas-basin")), "Grass", ["enemy.goblin:1", "enemy.python:1"]));
  assert.ok(hasSourceFormation(pools.find((pool) => pool?.id.endsWith(".gunitas-basin")), "Forest", ["enemy.python:3"]));
  assert.ok(regionalLootStep?.detail.includes("[Mst1]") && regionalLootStep.detail.includes("18 named Disc I/II"));
  assert.ok(burmeciaRoute?.sections.find((section) => section.id === "journey-daines-horse-basin-detours")?.sourceIds.includes("gamefaqs-monster-list-20490"));
  assert.ok(sources.find((entry) => entry.id === "gamefaqs-monster-list-20490")?.notes.includes("[Mst1]"));
});

test("Disc III Mist Continent records all 27 Mst2 areas and separates ordinary Garuda from the friendly quest form", () => {
  const areaNames = [
    "Gunitas Basin", "Melda Plains", "Nolrich Heights", "Byan Heights", "Lindblum Plateau", "Eunorus Plains", "Tuhandra Shores", "Lachenta Wetlands", "Nomarania Beach", "King Ed Plains", "Metalark Shores", "Makiki Beach", "Derek Beach", "Lanshake Island", "Suma Archipelago", "Deadly Cape", "Edgecry Coast", "Togull Beach", "Eleanor Coast", "Popos Heights", "Daines-horse Basin", "Vube Desert", "Eesistern Coast", "Bentini Heights", "Bohden Heights", "Zamo Basin", "Alexandria Plateau",
  ];
  const pools = areaNames.map((area) => enemyEncounters.find((encounter) => encounter.id === `encounter.mist-continent-disc-3.${area.toLowerCase().replaceAll(" ", "-")}`));
  const popos = pools.find((encounter) => encounter?.id.endsWith(".popos-heights"));
  const gunitas = pools.find((encounter) => encounter?.id.endsWith(".gunitas-basin"));
  const ordinary = enemyRecords.find((enemy) => enemy.id === "enemy.garuda");
  const friendly = enemyRecords.find((enemy) => enemy.id === "enemy.friendly-garuda");
  const aerial = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.aerial-exploration");
  const recheckStep = aerial?.sections.find((section) => section.id === "aerial-grotto-and-ponds")?.steps.find((step) => step.id === "aerial-friendly-creature-recheck");
  const returnToGaia = walkthroughChapters.find((chapter) => chapter.areaId === "disc-4.return-to-gaia");
  const disc4Friendly = enemyEncounters.find((encounter) => encounter.id === "encounter.return-to-gaia.mist-continent-friendly-creatures");
  const disc4Step = returnToGaia?.sections.find((section) => section.id === "gaia-return-world-map-sidequests")?.steps.find((step) => step.id === "gaia-return-friendly-creature-recheck");
  const friendlyObjectives = [
    "disc-1.ice-cavern.mu-friendly-monster",
    "disc-2.journey-to-treno.friendly-ghost",
    "disc-2.outer-continent.friendly-ladybug",
    "disc-2.conde-petie-mountain-path.friendly-yeti",
    "disc-2.journey-to-iifa-tree.nymph",
    "disc-3.aerial-exploration.garuda",
  ];

  assert.equal(pools.length, 27);
  for (const pool of pools) {
    assert.ok(pool, "each PAL [Mst2] area should have a Disc III encounter record");
    assert.equal(pool.kind, "random-pool");
    assert.equal(pool.chapterId, "disc-3.aerial-exploration");
    assert.ok(pool.sourceIds.includes("gamefaqs-monster-list-20490"));
    assert.ok(pool.notes.some((note) => note.includes("[Mst2]") && note.includes("quantities are recorded") && note.includes("rates are not provided")));
    assert.ok(pool.formation.every((entry) => entry.quantity === null));
    assert.ok(pool.sourceFormations?.length > 0);
    assert.ok(pool.sourceFormations.flatMap((entry) => entry.members).every((member) => member.quantity > 0 && !member.enemyId.startsWith("enemy.friendly-") && pool.formation.some((entry) => entry.enemyId === member.enemyId)));
    for (const member of pool.formation) {
      assert.ok(enemyRecords.find((enemy) => enemy.id === member.enemyId)?.encounterIds.includes(pool.id), `${member.enemyId} lacks reciprocal link to ${pool.id}`);
    }
  }

  assert.deepEqual(gunitas?.formation.map((entry) => entry.enemyId).sort(), ["enemy.friendly-mu", "enemy.goblin", "enemy.python"].sort());
  assert.equal(gunitas?.sourceFormations.filter((entry) => entry.terrain === "Grass").length, 3);
  assert.ok(gunitas?.sourceFormations.filter((entry) => entry.terrain === "Grass").every((entry) => !entry.members.some((member) => member.enemyId === "enemy.friendly-mu")));
  assert.ok(gunitas?.sourceFormations.some((entry) => entry.terrain === "Grass" && entry.members.length === 1 && entry.members[0].enemyId === "enemy.goblin" && entry.members[0].quantity === 2));
  assert.ok(gunitas?.sourceFormations.some((entry) => entry.terrain === "Grass" && entry.members.length === 1 && entry.members[0].enemyId === "enemy.python" && entry.members[0].quantity === 3));
  assert.deepEqual(popos?.formation.map((entry) => entry.enemyId).sort(), ["enemy.friendly-garuda", "enemy.garuda", "enemy.grand-dragon"].sort());
  assert.equal(ordinary?.kind, "ordinary");
  assert.equal(ordinary?.stats.find((entry) => entry.field === "HP")?.value, 3521);
  assert.ok(ordinary?.blueMagic.some((entry) => entry.name === "White Wind" && entry.command === "Eat"));
  assert.ok(ordinary?.encounterIds.includes(popos?.id ?? ""));
  assert.equal(friendly?.kind, "friendly");
  assert.equal(friendly?.stats.find((entry) => entry.field === "HP")?.value, 6583);
  assert.equal(friendly?.stats.find((entry) => entry.field === "HP")?.verification, "disputed");
  assert.ok(friendly?.routeObjectiveIds.includes("disc-3.aerial-exploration.garuda"));
  assert.ok(recheckStep?.text.includes("Mu") && recheckStep.text.includes("Eunorus"));
  assert.ok(friendlyObjectives.slice(0, 5).every((id) => recheckStep?.objectiveIds.includes(id)));
  assert.deepEqual(disc4Friendly?.formation.map((entry) => entry.enemyId).sort(), [
    "enemy.friendly-garuda", "enemy.friendly-ghost", "enemy.friendly-ladybird", "enemy.friendly-mu", "enemy.friendly-nymph", "enemy.friendly-yeti",
  ].sort());
  assert.ok(disc4Friendly?.sourceIds.includes("gamefaqs-monster-list-20490"));
  assert.ok(friendlyObjectives.every((id) => disc4Step?.objectiveIds.includes(id)));
  for (const id of friendlyObjectives) {
    const objective = objectives.find((entry) => entry.id === id);
    assert.ok(objective?.chapterIds.includes("disc-3.aerial-exploration"), `${id} should remain available in the Disc III review checkpoint`);
    assert.ok(objective?.chapterIds.includes("disc-4.return-to-gaia"), `${id} should remain available in the Disc IV review checkpoint`);
  }
  assert.ok(sources.find((entry) => entry.id === "gamefaqs-monster-list-20490")?.notes.includes("[Mst2]"));
  assert.ok(sources.find((entry) => entry.id === "rpgclassics-bestiary-c-g")?.notes.includes("6,583 HP"));
});

test("Disc IV Mist Continent records all 27 Mst3 areas and keeps hostile and Friendly Creature forms distinct", () => {
  const areaNames = [
    "Gunitas Basin", "Melda Plains", "Nolrich Heights", "Byan Heights", "Lindblum Plateau", "Eunorus Plains", "Tuhandra Shores", "Lachenta Wetlands", "Nomarania Beach", "King Ed Plains", "Metalark Shores", "Makiki Beach", "Derek Beach", "Lanshake Island", "Suma Archipelago", "Deadly Cape", "Edgecry Coast", "Togull Beach", "Eleanor Coast", "Popos Heights", "Daines-horse Basin", "Vube Desert", "Eesistern Coast", "Bentini Heights", "Bohden Heights", "Zamo Basin", "Alexandria Plateau",
  ];
  const pools = areaNames.map((area) => enemyEncounters.find((encounter) => encounter.id === `encounter.mist-continent-disc-4.${area.toLowerCase().replaceAll(" ", "-")}`));
  const rosterFor = (area) => pools.find((pool) => pool?.id.endsWith(`.${area.toLowerCase().replaceAll(" ", "-")}`))?.formation.map((entry) => entry.enemyId).sort();
  const broadMistPool = enemyEncounters.find((entry) => entry.id === "encounter.return-to-gaia.mist-continent-world-map");
  const areaHostileIds = [...new Set(pools.flatMap((pool) => pool?.formation.filter((entry) => !entry.enemyId.startsWith("enemy.friendly-")).map((entry) => entry.enemyId) ?? []))].sort();
  const broadMistIds = broadMistPool?.formation.map((entry) => entry.enemyId).sort() ?? [];
  const friendlyStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-4.return-to-gaia")?.sections.find((section) => section.id === "gaia-return-world-map-sidequests")?.steps.find((step) => step.id === "gaia-return-friendly-creature-recheck");
  const friendlyObjectiveByEnemy = {
    "enemy.friendly-mu": "disc-1.ice-cavern.mu-friendly-monster",
    "enemy.friendly-ghost": "disc-2.journey-to-treno.friendly-ghost",
    "enemy.friendly-ladybird": "disc-2.outer-continent.friendly-ladybug",
    "enemy.friendly-yeti": "disc-2.conde-petie-mountain-path.friendly-yeti",
    "enemy.friendly-nymph": "disc-2.journey-to-iifa-tree.nymph",
    "enemy.friendly-garuda": "disc-3.aerial-exploration.garuda",
  };

  assert.equal(pools.length, 27);
  for (const pool of pools) {
    assert.ok(pool, "each PAL [Mst3] area should have a Disc IV encounter record");
    assert.equal(pool.kind, "random-pool");
    assert.equal(pool.chapterId, "disc-4.return-to-gaia");
    assert.ok(pool.sourceIds.includes("gamefaqs-monster-list-20490"));
    assert.ok(pool.notes.some((note) => note.includes("[Mst3]") && note.includes("quantities are recorded") && note.includes("rates are not provided")));
    assert.ok(pool.formation.every((entry) => entry.quantity === null));
    assert.ok(pool.sourceFormations?.length > 0);
    assert.ok(pool.sourceFormations.flatMap((entry) => entry.members).every((member) => member.quantity > 0 && !member.enemyId.startsWith("enemy.friendly-") && pool.formation.some((entry) => entry.enemyId === member.enemyId)));
    for (const member of pool.formation) {
      assert.ok(enemyRecords.find((enemy) => enemy.id === member.enemyId)?.encounterIds.includes(pool.id), `${member.enemyId} lacks reciprocal link to ${pool.id}`);
      if (friendlyObjectiveByEnemy[member.enemyId]) {
        assert.ok(pool.objectiveIds.includes(friendlyObjectiveByEnemy[member.enemyId]), `${member.enemyId} lacks its recovery objective in ${pool.id}`);
      }
    }
  }

  assert.deepEqual(rosterFor("Gunitas Basin"), ["enemy.dracozombie", "enemy.friendly-mu", "enemy.goblin", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mu", "enemy.python", "enemy.worm-hydra", "enemy.zombie"]);
  assert.deepEqual(rosterFor("Tuhandra Shores"), ["enemy.friendly-ladybird", "enemy.gigan-octopus", "enemy.hedgehog-pie", "enemy.ladybird", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.serpion", "enemy.vice", "enemy.whale-zombie"]);
  assert.deepEqual(rosterFor("Popos Heights"), ["enemy.friendly-garuda", "enemy.garuda", "enemy.grand-dragon"]);
  assert.deepEqual(rosterFor("Vube Desert"), ["enemy.friendly-nymph", "enemy.lizard-man", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.nymph", "enemy.sand-scorpion", "enemy.skeleton"]);
  assert.deepEqual(rosterFor("Bentini Heights"), ["enemy.carve-spider", "enemy.dracozombie", "enemy.friendly-ghost", "enemy.ghost", "enemy.mandragora", "enemy.trick-sparrow"]);
  assert.deepEqual(rosterFor("Zamo Basin"), ["enemy.abomination", "enemy.adamantoise", "enemy.clipper", "enemy.dracozombie", "enemy.hedgehog-pie", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.serpion", "enemy.worm-hydra", "enemy.zombie"]);
  const gunitas = pools.find((pool) => pool?.id.endsWith(".gunitas-basin"));
  assert.ok(gunitas?.sourceFormations.some((entry) => entry.terrain === "Grass" && entry.members.map((member) => `${member.enemyId}:${member.quantity}`).sort().join(",") === "enemy.goblin:1,enemy.python:1"));
  assert.ok(gunitas?.sourceFormations.some((entry) => entry.terrain === "Grass" && entry.members.length === 1 && entry.members[0].enemyId === "enemy.mistodon-b" && entry.members[0].quantity === 2));
  assert.ok(pools.find((pool) => pool?.id.endsWith(".alexandria-plateau"))?.notes.some((note) => note.includes("repeats the 1x Skeleton mountain row")));
  assert.equal(areaHostileIds.length, 32);
  assert.deepEqual(areaHostileIds.filter((enemyId) => !broadMistIds.includes(enemyId)), ["enemy.abomination", "enemy.nymph", "enemy.zombie"]);
  assert.ok(broadMistIds.every((enemyId) => areaHostileIds.includes(enemyId)));
  assert.equal(broadMistIds.length, 29);
  assert.ok(broadMistPool?.sourceIds.includes("gamefaqs-enemy-list-71891") && broadMistPool.sourceIds.includes("gamefaqs-monster-list-20490"));
  assert.ok(broadMistPool?.notes.some((note) => note.includes("28 hostile Mist Continent identities") && note.includes("Garuda") && note.includes("29 unique identities")));
  assert.ok(broadMistPool?.notes.some((note) => note.includes("Abomination") && note.includes("Nymph") && note.includes("Zombie") && note.includes("32 hostile identities")));
  assert.ok(pools.find((pool) => pool?.id.endsWith(".zamo-basin"))?.notes.some((note) => note.includes("Dracozomibe") && note.includes("established profile name")));
  assert.ok(["King Ed Plains", "Derek Beach", "Deadly Cape"].every((area) => pools.find((pool) => pool?.id.endsWith(`.${area.toLowerCase().replaceAll(" ", "-")}`))?.notes.some((note) => note.includes("sunset grass"))));
  assert.ok(friendlyStep?.detail.includes("[Mst3]") && friendlyStep.detail.includes("27 named Mist Continent areas"));
  assert.ok(Object.values(friendlyObjectiveByEnemy).every((id) => friendlyStep?.objectiveIds.includes(id)));
  assert.ok(sources.find((entry) => entry.id === "gamefaqs-monster-list-20490")?.notes.includes("[Mst3]"));
  assert.ok(enemyCatalogCoverage.note.includes("27 named area pools each for Disc III [Mst2] and Disc IV [Mst3]"));
});

test("Disc IV's new enemy profiles keep source-backed stats and the distinct Mistodon version", () => {
  const expected = [
    ["enemy.bandersnatch", 14, 899, 464, 2, "rpgclassics-bestiary-a-c"],
    ["enemy.gigan-octopus", 31, 3584, 1044, 3, "rpgclassics-bestiary-c-g"],
    ["enemy.grand-dragon", 60, 13206, 2550, 3, "rpgclassics-bestiary-c-g"],
    ["enemy.whale-zombie", 32, 3730, 1066, 3, "rpgclassics-bestiary-t-z"],
    ["enemy.hecteyes", 51, 9567, 2033, 3, "rpgclassics-kraken-bestiary"],
    ["enemy.land-worm", 29, 5296, 997, 3, "rpgclassics-kraken-bestiary"],
    ["enemy.vepal-green", 34, 4363, 1188, 2, "rpgclassics-bestiary-t-z"],
    ["enemy.mistodon-b", 56, 11434, 2301, 2, "rpgclassics-kraken-bestiary"],
  ];

  for (const [enemyId, level, hp, mp, ap, bestiarySourceId] of expected) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy, `missing ${enemyId}`);
    assert.equal(enemy.chapterId, "disc-4.return-to-gaia");
    assert.equal(enemy.coverage, "partial");
    assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, level);
    assert.equal(enemy.stats.find((entry) => entry.field === "HP")?.value, hp);
    assert.equal(enemy.stats.find((entry) => entry.field === "MP")?.value, mp);
    assert.equal(enemy.stats.find((entry) => entry.field === "AP")?.value, ap);
    assert.ok(enemy.sourceIds.includes(sourceId));
    assert.ok(enemy.sourceIds.includes(bestiarySourceId));
    assert.ok(sources.some((source) => source.id === bestiarySourceId));
  }

  const mistodonA = enemyRecords.find((enemy) => enemy.id === "enemy.mistodon-a");
  const mistodonB = enemyRecords.find((enemy) => enemy.id === "enemy.mistodon-b");
  assert.notEqual(mistodonA?.id, mistodonB?.id);
  assert.match(mistodonA?.name ?? "", /^Mistodon \[A\]/);
  assert.equal(mistodonB?.name, "Mistodon [B]");
  assert.ok(mistodonB?.notes.some((note) => note.includes("Do not copy the older version's attack profile")));
});

test("Disc IV bestiary and Quina lessons share the Return to Gaia checklist", () => {
  const expectedSkills = new Map([
    ["enemy.bandersnatch", "Pumpkin Head"],
    ["enemy.gigan-octopus", "Mighty Guard"],
    ["enemy.grand-dragon", "LV3 Def-less"],
    ["enemy.whale-zombie", "LV5 Death"],
    ["enemy.hecteyes", "Roulette"],
    ["enemy.land-worm", "Matra Magic"],
    ["enemy.vepal-green", "Aqua Breath"],
    ["enemy.mistodon-b", "Angel's Snack"],
  ]);

  assert.ok(objectives.some((objective) => objective.id === objectiveId));
  assert.match(sources.find((source) => source.id === "rpgclassics-bestiary-a-c")?.title ?? "", /A–C/);
  for (const [enemyId, skillName] of expectedSkills) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const skill = enemy?.blueMagic.find((entry) => entry.name === skillName);
    assert.ok(skill, `${enemyId} should teach ${skillName}`);
    assert.ok(skill.objectiveIds.includes(objectiveId));
    assert.ok(enemy?.routeObjectiveIds.includes(objectiveId));
  }
});

test("Kiera Desert separates the Disc III sand pool from the wrong-sinkhole Antlion battle", () => {
  const antlion = enemyRecords.find((entry) => entry.id === "enemy.antlion-kiera-desert");
  const landWorm = enemyRecords.find((entry) => entry.id === "enemy.land-worm");
  const landWormMatra = landWorm?.blueMagic.find((entry) => entry.name === "Matra Magic");
  const kieraMatraTeacher = blueMagicMastery.find((entry) => entry.abilityName === "Matra Magic")?.teachers.find((teacher) => teacher.enemyName === "Land Worm" && teacher.chapterId === "disc-3.picking-up-the-trail");
  const sandPool = enemyEncounters.find((entry) => entry.id === "encounter.picking-up-trail.kiera-desert-sand-pool");
  const wrongPit = enemyEncounters.find((entry) => entry.id === "encounter.picking-up-trail.antlion-wrong-sandpit");
  const objective = objectives.find((entry) => entry.id === "disc-3.desert-palace.blue-magic");
  const trailSection = walkthroughChapters.find((entry) => entry.areaId === "disc-3.picking-up-the-trail")
    ?.sections.find((section) => section.id === "trail-black-mage-village");
  const trailStep = trailSection?.steps
    .find((step) => step.id === "trail-kiera-desert-blue-magic");

  assert.ok(antlion);
  assert.equal(antlion.name, "Antlion [B]");
  assert.equal(antlion.kind, "ordinary");
  assert.equal(antlion.chapterId, "disc-3.picking-up-the-trail");
  assert.deepEqual(antlion.stats.map(({ field, value }) => [field, value]), [
    ["level", 35], ["HP", 4522], ["MP", 1216], ["EXP", 332], ["Gil", 54], ["AP", 1],
  ]);
  assert.equal(antlion.stats.find((entry) => entry.field === "AP")?.verification, "cross-checked");
  assert.deepEqual(antlion.steals.map(({ slot, itemId }) => [slot, itemId]), [
    ["common", "game-item.annoyntment"], ["uncommon", "game-item.hi-potion"], ["semi-rare", null], ["rare", "game-item.ether"],
  ]);
  assert.deepEqual(antlion.drops.map(({ slot, itemId }) => [slot, itemId]), [
    ["always", null], ["common", "game-item.sapphire"], ["uncommon", "game-item.phoenix-down"], ["rare", null],
  ]);
  assert.ok(antlion.notes.some((note) => note.includes("256/256, 64/256, 16/256, and 1/256 steal slots") && note.includes("96/256 Sapphire") && note.includes("32/256 Phoenix Down") && note.includes("not live battle measurements")));
  assert.ok(antlion.facts.some((fact) => fact.category === "elemental-weakness" && fact.label === "Ice"));
  assert.ok(antlion.facts.some((fact) => fact.category === "elemental-resistance" && fact.label === "Water (absorbs)"));
  assert.ok(antlion.blueMagic.some((entry) => entry.name === "Mighty Guard" && entry.command === "Eat" && entry.objectiveIds.includes("disc-3.desert-palace.blue-magic")));

  assert.equal(sandPool?.chapterId, "disc-3.picking-up-the-trail");
  assert.equal(sandPool?.kind, "random-pool");
  assert.deepEqual(sandPool?.formation.map((entry) => entry.enemyId).sort(), ["enemy.antlion-kiera-desert", "enemy.land-worm"]);
  assert.ok(sandPool?.sourceFormations?.some((entry) => entry.terrain === "Sand" && entry.members.length === 1 && entry.members[0].enemyId === "enemy.antlion-kiera-desert" && entry.members[0].quantity === 1));
  assert.ok(sandPool?.sourceFormations?.some((entry) => entry.terrain === "Sand" && entry.members.length === 1 && entry.members[0].enemyId === "enemy.land-worm" && entry.members[0].quantity === 1));
  assert.ok(sandPool?.sourceIds.includes("gamefaqs-monster-list-20490"));
  assert.ok(sandPool?.notes.some((note) => note.includes("Ogre") && note.includes("separate Desert Palace")));
  assert.ok(landWorm?.encounterIds.includes("encounter.picking-up-trail.kiera-desert-sand-pool"));
  assert.ok(landWorm?.encounterIds.includes("encounter.return-to-gaia.outer-continent-world-map"));
  assert.ok(landWormMatra?.additionalTeacherLocations?.some((location) => location.chapterId === "disc-3.picking-up-the-trail" && location.objectiveIds.includes("disc-3.desert-palace.blue-magic") && location.sourceIds.includes("gamefaqs-monster-list-20490")));
  assert.ok(kieraMatraTeacher?.objectiveIds.includes("disc-3.desert-palace.blue-magic"));
  assert.ok(kieraMatraTeacher?.sourceIds.includes("gamefaqs-monster-list-20490"));

  assert.equal(wrongPit?.kind, "fixed");
  assert.deepEqual(wrongPit?.formation, [{ enemyId: "enemy.antlion-kiera-desert", quantity: 1 }]);
  assert.ok(wrongPit?.notes.some((note) => note.includes("Sources do not establish how many wrong pits")));
  assert.ok(enemyCatalogCoverage.chapterIds.includes("disc-3.picking-up-the-trail"));
  assert.ok(enemyCatalogCoverage.enemyIds.includes("enemy.antlion-kiera-desert"));
  assert.ok(objective?.chapterIds.includes("disc-3.picking-up-the-trail"));
  assert.ok(objective?.chapterIds.includes("disc-3.desert-palace"));
  assert.ok(trailStep?.objectiveIds?.includes("disc-3.desert-palace.blue-magic"));
  assert.match(trailStep?.text ?? "", /Mighty Guard or Matra Magic/);
  assert.ok(["gamefaqs-picking-up-trail-71891", "gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "gamefaqs-abilities-71891", "rpgclassics-bestiary-a-c"]
    .every((sourceId) => trailSection?.sourceIds.includes(sourceId)));
  for (const sourceId of ["gamefaqs-picking-up-trail-71891", "gamefaqs-enemy-list-71891", "gamefaqs-monster-list-20490", "rpgclassics-bestiary-a-c"]) {
    assert.ok(antlion.sourceIds.includes(sourceId));
    assert.ok(sources.some((source) => source.id === sourceId));
  }
});

test("Earth Guardian preparation equips Zidane and Quina without inferring a party level", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.earth-guardian");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-breaking-the-seal-71891");
  const jegged = sources.find((entry) => entry.id === "jegged-four-shrines-terra");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.breaking-the-seal");
  const recovery = chapter?.sections.find((entry) => entry.id === "breaking-seal-recovery");
  const restorationStep = recovery?.steps.find((entry) => entry.id === "breaking-seal-restore-weapons");
  const shrine = chapter?.sections.find((entry) => entry.id === "breaking-seal-earth-shrine");
  const landingStep = shrine?.steps.find((entry) => entry.id === "breaking-seal-earth-shrine-landing");
  const mirrorStep = shrine?.steps.find((entry) => entry.id === "breaking-seal-earth-mirror");
  const fight = chapter?.sections.find((entry) => entry.id === "breaking-seal-earth-guardian");
  const stealsStep = fight?.steps.find((entry) => entry.id === "breaking-seal-earth-guardian-steals");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.strictEqual(shrine?.preparationGuidance, guidance);
  assert.ok(guidance.sourceIds.every((sourceId) => shrine?.sourceIds.includes(sourceId)));
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 54);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 54 is the boss's stat/);
  assert.match(guidance.levelRationale, /no normal-party level target/);
  assert.match(guidance.optionalGrinding, /No reviewed route prescribes extra battles or a grind target/);
  assert.match(guidance.optionalGrinding, /awards 0 EXP/);
  assert.match(guidance.setupAdvice, /restore normal weapons/);
  assert.match(guidance.setupAdvice, /Gaia Gear, Circlet, Feather Boots, or Auto-Float/);
  assert.match(guidance.setupAdvice, /Auto-Reflect/);
  assert.match(guidance.setupAdvice, /Insomniac if using Quina's Night/);
  assert.match(guidance.setupAdvice, /Devil Killer/);
  assert.match(guidance.setupAdvice, /White Wind, Mighty Guard, and Bad Breath/);
  assert.match(guidance.setupAdvice, /Magic Hammer/);
  assert.match(guidance.setupAdvice, /Avenger and Rubber Suit steals/);
  assert.match(guidance.setupAdvice, /avoid Earth \(absorbed\)/);
  assert.match(guidance.setupAdvice, /Earth Shake/);
  assert.ok(["gamefaqs-breaking-the-seal-71891", "jegged-four-shrines-terra"]
    .every((id) => guidance.sourceIds.includes(id) && enemy.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(gamefaqs?.notes ?? "", /Magic Hammer as a way to stop the -ga spells/);
  assert.match(jegged?.notes ?? "", /Mighty Guard, White Wind, and Bad Breath/);
  assert.match(restorationStep?.detail ?? "", /do not set a party-level target/);
  assert.match(landingStep?.text ?? "", /Gaia Gear, Circlet, Feather Boots, or Auto-Float/);
  assert.match(landingStep?.detail ?? "", /Magic Hammer can disrupt/);
  assert.match(mirrorStep?.detail ?? "", /both item types have later recovery routes/);
  assert.match(stealsStep?.detail ?? "", /Auto-Reflect blunts them/);
});

test("additional route boss checkpoints share their bestiary preparation records and citations", () => {
  const checkpoints = [
    { enemyId: "enemy.zaghnol-hunt", chapterId: "disc-1.lindblum", sectionId: "lindblum-telescope-festival" },
    { enemyId: "enemy.black-waltz-3-rematch", chapterId: "disc-2.journey-to-treno", sectionId: "journey-treno-black-waltz-3" },
    { enemyId: "enemy.lani", chapterId: "disc-2.journey-to-outer-continent", sectionId: "fossil-roo-entrance-and-lani" },
    { enemyId: "enemy.hilgigars", chapterId: "disc-2.conde-petie-mountain-path", sectionId: "mountain-path-hilgigars-and-stones" },
    { enemyId: "enemy.nova-dragon", chapterId: "disc-4.second-battle-of-iifa-tree", sectionId: "second-iifa-nova-dragon" },
    { enemyId: "enemy.ozma", chapterId: "disc-4.final-preparations", sectionId: "final-preparations-ozma" },
  ];

  for (const { enemyId, chapterId, sectionId } of checkpoints) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const chapter = walkthroughChapters.find((entry) => entry.areaId === chapterId);
    const section = chapter?.sections.find((entry) => entry.id === sectionId);

    assert.ok(enemy?.preparationGuidance, `${enemyId} should keep its source-backed bestiary guidance`);
    assert.strictEqual(section?.preparationGuidance, enemy.preparationGuidance);
    assert.ok(enemy.preparationGuidance.sourceIds.every((sourceId) => section?.sourceIds.includes(sourceId)));
    assert.ok(enemy.preparationGuidance.sourceIds.every((sourceId) => sources.some((source) => source.id === sourceId)));
  }
});

test("Taharka preparation preserves Ipsen's inverted weapon rule and source-specific Orichalcon labels", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.taharka");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-ipsens-castle-71891");
  const jegged = sources.find((entry) => entry.id === "jegged-ipsens-castle");
  const eliteGrindLab = sources.find((entry) => entry.id === "elitegrindlab-ipsens-castle");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.ipsens-castle");
  const mural = chapter?.sections.find((entry) => entry.id === "ipsens-mirrors-and-taharka");
  const prepStep = mural?.steps.find((entry) => entry.id === "ipsens-four-mirrors");
  const fightStep = mural?.steps.find((entry) => entry.id === "ipsens-taharka");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 46);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 46 is Taharka's enemy stat/);
  assert.match(guidance.levelRationale, /do not establish a normal-party level target/);
  assert.match(guidance.difficultyAssessment ?? "", /reasonably difficult without status control/);
  assert.match(guidance.difficultyAssessment ?? "", /Jegged calls it an easy fight/);
  assert.match(guidance.optionalGrinding, /No reviewed source recommends a party-level target/);
  assert.match(guidance.optionalGrinding, /Everyone's Grudge scales with total Tonberries killed/);
  assert.match(guidance.optionalGrinding, /Taharka itself awards 0 EXP/);
  assert.match(guidance.setupAdvice, /normal Attack-command damage improves with weaker weapons/);
  assert.match(guidance.setupAdvice, /magic and abilities ignore that inversion/);
  assert.match(guidance.setupAdvice, /Freya's Jump/);
  assert.match(guidance.setupAdvice, /attempt Elixir, Mythril Claws, and Orichalcon/);
  assert.match(guidance.setupAdvice, /Master Thief can help if learned/);
  assert.match(guidance.setupAdvice, /GameFAQs and RPGClassics label Orichalcon Semi-Rare/);
  assert.match(guidance.setupAdvice, /Jegged calls it Rare/);
  assert.match(guidance.setupAdvice, /Mustard Bomb or Add Status/);
  assert.match(guidance.setupAdvice, /use it only after the selected steals/);
  assert.match(guidance.setupAdvice, /exploit Fire or Wind and avoid Earth, which is nullified/);
  assert.match(enemy.notes.join(" "), /no rate is normalized/);
  assert.ok(["gamefaqs-ipsens-castle-71891", "jegged-ipsens-castle", "elitegrindlab-ipsens-castle", "rpgclassics-bestiary-t-z"]
    .every((id) => guidance.sourceIds.includes(id) && enemy.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(gamefaqs?.notes ?? "", /abilities and magic keep normal damage/);
  assert.match(jegged?.notes ?? "", /calls Orichalcon Rare and reports 6% per connected attempt/);
  assert.match(eliteGrindLab?.notes ?? "", /warns not to farm Tonberries/);
  assert.match(prepStep?.detail ?? "", /No reviewed source gives a party-level target/);
  assert.match(fightStep?.text ?? "", /Common Elixir, Uncommon Mythril Claws, and Semi-Rare Orichalcon/);
  assert.match(fightStep?.detail ?? "", /wait until after selected steals/);
  assert.match(fightStep?.detail ?? "", /all three item types have later sources/);
});

test("Amdusias preparation preserves Pandemonium's forced solo opening and source-specific records", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.amdusias-fixed");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-portal-to-another-world-71891");
  const jegged = sources.find((entry) => entry.id === "jegged-pandemonium");
  const eliteGrindLab = sources.find((entry) => entry.id === "elitegrindlab-pandemonium");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.portal-to-another-world");
  const branBal = chapter?.sections.find((entry) => entry.id === "portal-bran-bal-ates-gate");
  const prepStep = branBal?.steps.find((entry) => entry.id === "portal-bran-bal-final-sweep");
  const pandemonium = chapter?.sections.find((entry) => entry.id === "portal-pandemonium-mind-control");
  const fightStep = pandemonium?.steps.find((entry) => entry.id === "portal-pandemonium-amdusias");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.stats.find((entry) => entry.field === "level" && entry.value === 54)?.verification, "disputed");
  assert.equal(enemy.stats.find((entry) => entry.field === "level" && entry.value === 42)?.verification, "disputed");
  assert.equal(enemy.stats.find((entry) => entry.field === "HP" && entry.value === 10926)?.verification, "disputed");
  assert.equal(enemy.stats.find((entry) => entry.field === "HP" && entry.value === 20926)?.verification, "disputed");
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /GameFAQs lists Level 54 and 10,926 HP/);
  assert.match(guidance.levelRationale, /Jegged lists Level 42 and 20,926 HP/);
  assert.match(guidance.levelRationale, /not party-level targets/);
  assert.match(guidance.difficultyAssessment ?? "", /Zidane begins alone/);
  assert.match(guidance.optionalGrinding, /No reviewed source gives an Amdusias-specific party-level or grind target/);
  assert.match(guidance.optionalGrinding, /prepare in Bran Bal/);
  assert.match(guidance.setupAdvice, /Lightning reduction against Thundara and Antibody against Bio/);
  assert.match(guidance.setupAdvice, /defend or heal as needed until Freya and Amarant join/);
  assert.match(guidance.setupAdvice, /Freya can Jump, Zidane can attack, and Amarant can use support or attack/);
  assert.match(guidance.setupAdvice, /weak to Wind and nullifies Earth/);
  assert.match(guidance.setupAdvice, /GameFAQs assigns Common Tent\/Uncommon Ether/);
  assert.match(guidance.setupAdvice, /Jegged reverses those items/);
  assert.match(enemy.notes.join(" "), /Level 54 and 10,926 HP/);
  assert.match(enemy.notes.join(" "), /Level 42 and 20,926 HP/);
  assert.ok(["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium"]
    .every((id) => guidance.sourceIds.includes(id) && enemy.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(gamefaqs?.notes ?? "", /Common Tent and Uncommon Ether/);
  assert.match(jegged?.notes ?? "", /Level 42 and 20,926 HP/);
  assert.match(jegged?.notes ?? "", /reverses GameFAQs' Tent\/Ether steal slots/);
  assert.match(eliteGrindLab?.notes ?? "", /no shop or equipment change between them/);
  assert.match(prepStep?.detail ?? "", /fixed fights run consecutively without an equipment-change break/);
  assert.match(fightStep?.text ?? "", /with Zidane alone/);
  assert.match(fightStep?.detail ?? "", /no party-level target is inferred/);
});

test("Abadon preparation preserves the scripted party opening and random-form record boundary", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.abadon-fixed");
  const guidance = enemy?.preparationGuidance;
  const gamefaqsStory = sources.find((entry) => entry.id === "gamefaqs-portal-to-another-world-71891");
  const gamefaqsBattleGuide = sources.find((entry) => entry.id === "gamefaqs-pandemonium-79143");
  const jegged = sources.find((entry) => entry.id === "jegged-pandemonium");
  const eliteGrindLab = sources.find((entry) => entry.id === "elitegrindlab-pandemonium");
  const flactem = sources.find((entry) => entry.id === "flactem-pandemonium");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.portal-to-another-world");
  const branBal = chapter?.sections.find((entry) => entry.id === "portal-bran-bal-ates-gate");
  const prepStep = branBal?.steps.find((entry) => entry.id === "portal-bran-bal-final-sweep");
  const pandemonium = chapter?.sections.find((entry) => entry.id === "portal-pandemonium-mind-control");
  const fightStep = pandemonium?.steps.find((entry) => entry.id === "portal-pandemonium-abadon");

  assert.ok(enemy);
  assert.ok(guidance);
  for (const [field, value] of [["level", 54], ["level", 58], ["HP", 10926], ["HP", 12658]]) {
    assert.equal(enemy.stats.find((entry) => entry.field === field && entry.value === value)?.verification, "disputed");
  }
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /GameFAQs' story walkthrough lists Level 54 and 10,926 HP/);
  assert.match(guidance.levelRationale, /matching the separate random Abadon \[B\] record/);
  assert.match(guidance.levelRationale, /None of these figures is a party-level target/);
  assert.match(guidance.difficultyAssessment ?? "", /High Wind damages the whole party heavily/);
  assert.match(guidance.optionalGrinding, /No reviewed route sets an Abadon-specific party-level target/);
  assert.match(guidance.setupAdvice, /Coral Rings on Steiner and Quina to absorb Thundaga/);
  assert.match(guidance.setupAdvice, /Defend for the first two enemy turns/);
  assert.match(guidance.setupAdvice, /High Wind hits the entire party hard/);
  assert.match(guidance.setupAdvice, /White Wind or Mighty Guard if learned/);
  assert.match(guidance.setupAdvice, /keep everyone alive without taking dangerous extra turns/);
  assert.match(guidance.setupAdvice, /Quina cannot Eat this scripted form for Twister/);
  assert.match(guidance.setupAdvice, /GameFAQs lists Vaccine and Ether steals/);
  assert.match(enemy.notes.join(" "), /Preserve both records/);
  assert.ok(["gamefaqs-portal-to-another-world-71891", "gamefaqs-pandemonium-79143", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"]
    .every((id) => guidance.sourceIds.includes(id) && enemy.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(gamefaqsStory?.notes ?? "", /For fixed Abadon it reports Level 54, 10,926 HP/);
  assert.match(gamefaqsBattleGuide?.notes ?? "", /defending with Steiner and Quina for two turns/);
  assert.match(jegged?.notes ?? "", /Level 58\/12,658 HP/);
  assert.match(eliteGrindLab?.notes ?? "", /does not claim that this resolves the scripted encounter's identity/);
  assert.match(flactem?.notes ?? "", /scripted Abadon during You're Not Alone cannot be eaten/);
  assert.match(prepStep?.detail ?? "", /Coral Rings on Steiner and Quina can absorb Abadon's Thundaga/);
  assert.match(fightStep?.text ?? "", /Zidane joins after Abadon's second turn/);
  assert.match(fightStep?.detail ?? "", /No party-level target is inferred/);
});

test("fixed Shell Dragon does not claim Quina's Earth Shake Eat opportunity", () => {
  const fixed = enemyRecords.find((entry) => entry.id === "enemy.shell-dragon-fixed");
  const random = enemyRecords.find((entry) => entry.id === "enemy.shell-dragon-b");
  const fixedEncounter = enemyEncounters.find((entry) => entry.id === "encounter.pandemonium.fixed-shell-dragon");
  const randomPool = enemyEncounters.find((entry) => entry.id === "encounter.pandemonium.random-pool");
  const oldGameFaqs = sources.find((entry) => entry.id === "gamefaqs-pandemonium-29957");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.portal-to-another-world");
  const mindControl = chapter?.sections.find((entry) => entry.id === "portal-pandemonium-mind-control");
  const fightStep = mindControl?.steps.find((entry) => entry.id === "portal-pandemonium-shell-dragon");
  const maze = chapter?.sections.find((entry) => entry.id === "portal-pandemonium-maze-treasures");
  const blueMagicStep = maze?.steps.find((entry) => entry.id === "portal-pandemonium-blue-magic");
  const objectiveId = "disc-3.portal-to-another-world.pandemonium-blue-magic";

  assert.ok(fixed);
  assert.ok(random);
  assert.ok(fixedEncounter);
  assert.ok(randomPool);
  assert.ok(oldGameFaqs);
  assert.deepEqual(fixed.blueMagic, []);
  assert.ok(!fixed.routeObjectiveIds.includes(objectiveId));
  assert.ok(!fixedEncounter.objectiveIds.includes(objectiveId));
  assert.ok(fixedEncounter.objectiveIds.includes("disc-3.portal-to-another-world.pandemonium-climax"));
  assert.ok(random.blueMagic.some((skill) => skill.name === "Earth Shake" && skill.objectiveIds.includes(objectiveId)));
  assert.ok(random.routeObjectiveIds.includes(objectiveId));
  assert.ok(randomPool.formation.some((member) => member.enemyId === "enemy.shell-dragon-b"));
  assert.ok(randomPool.objectiveIds.includes(objectiveId));
  for (const [field, value] of [["HP", 10921], ["HP", 12500], ["HP", 20921]]) {
    assert.equal(fixed.stats.find((entry) => entry.field === field && entry.value === value)?.verification, "disputed");
  }
  assert.equal(fixed.preparationGuidance?.suggestedLevelRange, undefined);
  assert.match(fixed.preparationGuidance?.levelRationale ?? "", /optional, source-specific benchmark/);
  assert.match(fixed.preparationGuidance?.setupAdvice ?? "", /Feather Boots absorb Earth Shake/);
  assert.match(fixed.preparationGuidance?.setupAdvice ?? "", /do not enable Auto-Float/);
  assert.ok(fixed.sourceIds.includes("gamefaqs-pandemonium-29957"));
  assert.match(fixed.notes.join(" "), /Quina is absent and cannot Eat this version/);
  assert.match(oldGameFaqs.notes, /12,500 HP/);
  assert.match(oldGameFaqs.notes, /Phoenix Pinion, Tent, Hi-Potion, and Vaccine/);
  assert.match(fightStep?.detail ?? "", /cannot Eat this Shell Dragon/);
  assert.ok(!fightStep?.objectiveIds.includes(objectiveId));
  assert.match(blueMagicStep?.text ?? "", /random Shell Dragon \[B\]/);
  assert.match(blueMagicStep?.detail ?? "", /fixed Shell Dragon story fights are not/);
});

test("Silver Dragon preparation separates its Level 58 stat from party level and covers the whole sequence", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.silver-dragon");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.pandemonium.silver-dragon");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.portal-to-another-world");
  const prepSection = chapter?.sections.find((entry) => entry.id === "portal-pandemonium-maze-treasures");
  const bossSection = chapter?.sections.find((entry) => entry.id === "portal-pandemonium-final-bosses");
  const prepStep = prepSection?.steps.find((entry) => entry.id === "portal-pandemonium-boss-prep");
  const fightStep = bossSection?.steps.find((entry) => entry.id === "portal-pandemonium-silver-dragon");
  const guidance = enemy?.preparationGuidance;
  const sourceIds = ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"];

  assert.ok(enemy);
  assert.ok(encounter);
  assert.ok(guidance);
  const silverDragonLevel = enemy.stats.find((entry) => entry.field === "level");
  assert.equal(silverDragonLevel?.value, 58);
  assert.equal(silverDragonLevel?.verification, "cross-checked");
  assert.ok(["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium"].every((id) => silverDragonLevel?.sourceIds.includes(id)));
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 58 as Silver Dragon's enemy stat/);
  assert.match(guidance.levelRationale, /neither sets a party-level target/);
  assert.match(guidance.optionalGrinding, /No reviewed route sets a Silver Dragon party-level or grinding target/);
  assert.match(guidance.setupAdvice, /At Mozme, save, use a Tent, select the party/);
  assert.match(guidance.setupAdvice, /Wind resistance reduces Twister and Aerial Slash/);
  assert.match(guidance.setupAdvice, /Locomotion protects against Garland's Stop/);
  assert.match(guidance.setupAdvice, /Give Zidane Bandit and Master Thief/);
  assert.match(guidance.setupAdvice, /Freya's Dragon Killer and Reis's Wind/);
  assert.match(guidance.setupAdvice, /Do not equip Auto-Reflect/);
  assert.match(guidance.setupAdvice, /Flactem lists Auto-Reflect among its general setup suggestions/);
  assert.match(guidance.setupAdvice, /Silence, Darkness\/Blind, Sleep, and Slow/);
  assert.match(guidance.setupAdvice, /weak to Ice and Wind and nullifies Earth/);
  for (const [value, sourceId] of [[24056, sourceIds[0]], [24055, sourceIds[1]], [34055, sourceIds[2]]]) {
    assert.equal(enemy.stats.find((entry) => entry.field === "HP" && entry.value === value)?.verification, "disputed");
    assert.ok(enemy.stats.find((entry) => entry.field === "HP" && entry.value === value)?.sourceIds.includes(sourceId));
  }
  assert.ok(encounter.sourceIds.includes("flactem-pandemonium"));
  assert.match(prepStep?.detail ?? "", /leave Auto-Reflect off for the whole sequence/);
  assert.match(fightStep?.detail ?? "", /Level 58 is the enemy stat, not a party-level target/);
  for (const sourceId of sourceIds) {
    assert.ok(guidance.sourceIds.includes(sourceId));
    assert.ok(enemy.sourceIds.includes(sourceId));
    assert.ok(sources.some((source) => source.id === sourceId));
  }
});

test("Garland preparation separates its Level 62 stat from party level and prioritizes Silence", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.garland");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.pandemonium.garland");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.portal-to-another-world");
  const prepStep = chapter?.sections.find((entry) => entry.id === "portal-pandemonium-maze-treasures")
    ?.steps.find((entry) => entry.id === "portal-pandemonium-boss-prep");
  const fightStep = chapter?.sections.find((entry) => entry.id === "portal-pandemonium-final-bosses")
    ?.steps.find((entry) => entry.id === "portal-pandemonium-garland");
  const guidance = enemy?.preparationGuidance;
  const sourceIds = ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"];

  assert.ok(enemy);
  assert.ok(encounter);
  assert.ok(guidance);
  const garlandLevel = enemy.stats.find((entry) => entry.field === "level");
  assert.equal(garlandLevel?.value, 62);
  assert.equal(garlandLevel?.verification, "cross-checked");
  assert.ok(["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium"].every((id) => garlandLevel?.sourceIds.includes(id)));
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 62 as Garland's enemy stat/);
  assert.match(guidance.levelRationale, /neither sets a party-level target/);
  assert.match(guidance.optionalGrinding, /good optional grinding location/);
  assert.match(guidance.optionalGrinding, /no reviewed source sets a Garland party-level target/);
  assert.match(guidance.setupAdvice, /prioritize Silence to suppress Flare and Stop/);
  assert.match(guidance.setupAdvice, /Locomotion to block Garland's Stop/);
  assert.match(guidance.setupAdvice, /Darkness can make Wave miss more often/);
  assert.match(guidance.setupAdvice, /no listed elemental weakness/);
  assert.match(guidance.setupAdvice, /Bandit and Master Thief/);
  assert.match(guidance.setupAdvice, /leave Auto-Reflect off for Kuja/);
  for (const [value, sourceId] of [[40729, sourceIds[0]], [40728, sourceIds[1]], [50728, sourceIds[2]]]) {
    assert.equal(enemy.stats.find((entry) => entry.field === "HP" && entry.value === value)?.verification, "disputed");
    assert.ok(enemy.stats.find((entry) => entry.field === "HP" && entry.value === value)?.sourceIds.includes(sourceId));
  }
  assert.ok(encounter.sourceIds.includes("flactem-pandemonium"));
  assert.match(prepStep?.detail ?? "", /leave Auto-Reflect off for the whole sequence/);
  assert.match(fightStep?.text ?? "", /prioritize Silence to suppress Flare and Stop/);
  assert.match(fightStep?.detail ?? "", /Level 62 is an enemy stat, not a party-level target/);
  for (const sourceId of sourceIds) {
    assert.ok(guidance.sourceIds.includes(sourceId));
    assert.ok(enemy.sourceIds.includes(sourceId));
    assert.ok(sources.some((source) => source.id === sourceId));
  }
});

test("Kuja preparation blocks Reflect and zero-MP Flare Star triggers without inventing a party level", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.kuja");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.pandemonium.kuja");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.portal-to-another-world");
  const prepStep = chapter?.sections.find((entry) => entry.id === "portal-pandemonium-maze-treasures")
    ?.steps.find((entry) => entry.id === "portal-pandemonium-boss-prep");
  const fightStep = chapter?.sections.find((entry) => entry.id === "portal-pandemonium-final-bosses")
    ?.steps.find((entry) => entry.id === "portal-pandemonium-kuja");
  const guidance = enemy?.preparationGuidance;
  const sourceIds = ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"];

  assert.ok(enemy);
  assert.ok(encounter);
  assert.ok(guidance);
  assert.ok(enemy?.steals.some((slot) => slot.slot === "rare" && slot.itemId === "game-item.light-robe"));
  const kujaLevel = enemy.stats.find((entry) => entry.field === "level");
  assert.equal(kujaLevel?.value, 64);
  assert.equal(kujaLevel?.verification, "cross-checked");
  assert.ok(["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium"].every((id) => kujaLevel?.sourceIds.includes(id)));
  assert.equal(enemy.notes.some((note) => note.includes("not normalized")), false);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 64 as Kuja's enemy stat/);
  assert.match(guidance.levelRationale, /neither sets a party-level target/);
  assert.match(guidance.optionalGrinding, /no reviewed source sets a Kuja party-level target/);
  assert.match(guidance.setupAdvice, /use Shell to reduce his magic damage/);
  assert.match(guidance.setupAdvice, /do not cast Reflect, use Carbuncle's Reflect effect, or reduce his MP to zero/);
  assert.match(guidance.setupAdvice, /repeated Flare Star/);
  assert.match(guidance.setupAdvice, /Ether, Carabini Mail, and the rare Light Robe/);
  assert.match(guidance.setupAdvice, /scripted Ultima reduces the party to 1 HP/);
  for (const [value, sourceId] of [[42383, sourceIds[0]], [42382, sourceIds[1]], [52382, sourceIds[2]]]) {
    assert.equal(enemy.stats.find((entry) => entry.field === "HP" && entry.value === value)?.verification, "disputed");
    assert.ok(enemy.stats.find((entry) => entry.field === "HP" && entry.value === value)?.sourceIds.includes(sourceId));
  }
  assert.ok(encounter.sourceIds.includes("flactem-pandemonium"));
  assert.match(prepStep?.detail ?? "", /leave Auto-Reflect off for the whole sequence/);
  assert.match(fightStep?.text ?? "", /do not use Reflect\/Carbuncle or reduce his MP to zero/i);
  assert.match(fightStep?.detail ?? "", /Level 64 is an enemy stat, not a party-level target/);
  for (const sourceId of sourceIds) {
    assert.ok(guidance.sourceIds.includes(sourceId));
    assert.ok(enemy.sourceIds.includes(sourceId));
    assert.ok(sources.some((source) => source.id === sourceId));
  }
});

test("registered source cross-checks upgrade Masked Man, Soldier [A], Blazer Beetle, Abadon [B], and Malboro stats", () => {
  const maskedMan = enemyRecords.find((entry) => entry.id === "enemy.masked-man-opening");
  assert.equal(maskedMan?.stats.find((entry) => entry.field === "level")?.verification, "cross-checked");
  assert.ok(maskedMan?.stats.find((entry) => entry.field === "level")?.sourceIds.includes("jegged-prima-vista"));
  assert.ok(maskedMan?.stats.find((entry) => entry.field === "HP" && entry.value === 188)?.sourceIds.includes("jegged-prima-vista"));
  assert.equal(maskedMan?.stats.find((entry) => entry.field === "HP" && entry.value === 160)?.verification, "disputed");

  const soldierA = enemyRecords.find((entry) => entry.id === "enemy.soldier-a");
  for (const [field, value] of [["level", 10], ["HP", 523]]) {
    const claim = soldierA?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked");
    assert.ok(claim?.sourceIds.includes("cavesofnarshe-enemies"));
  }

  const blazerBeetle = enemyRecords.find((entry) => entry.id === "enemy.blazer-beetle");
  for (const field of ["level", "HP", "MP", "EXP", "AP", "Gil"]) {
    const claim = blazerBeetle?.stats.find((entry) => entry.field === field);
    assert.equal(claim?.verification, "cross-checked");
    assert.ok(claim?.sourceIds.includes("rpgclassics-bestiary-a-c"));
  }

  const abadonB = enemyRecords.find((entry) => entry.id === "enemy.abadon-b");
  assert.equal(abadonB?.stats.find((entry) => entry.field === "level" && entry.value === 58)?.verification, "cross-checked");
  assert.ok(abadonB?.stats.find((entry) => entry.field === "level")?.sourceIds.includes("rpgclassics-bestiary-a-c"));
  assert.ok(abadonB?.stats.find((entry) => entry.field === "level")?.sourceIds.includes("elitegrindlab-pandemonium"));
  assert.equal(abadonB?.stats.find((entry) => entry.field === "HP" && entry.value === 12658)?.verification, "cross-checked");
  assert.ok(abadonB?.stats.find((entry) => entry.field === "HP")?.sourceIds.includes("elitegrindlab-pandemonium"));

  const malboro = enemyRecords.find((entry) => entry.id === "enemy.malboro-pandemonium");
  assert.equal(malboro?.stats.find((entry) => entry.field === "level" && entry.value === 57)?.verification, "cross-checked");
  assert.ok(malboro?.stats.find((entry) => entry.field === "level")?.sourceIds.includes("rpgclassics-kraken-bestiary"));
});

test("registered source loot provenance and disputed boss stats remain visible in the bestiary", () => {
  const lootChecks = [
    ["enemy.blazer-beetle", "steal", "common", "game-item.hi-potion", "rpgclassics-bestiary-a-c"],
    ["enemy.blazer-beetle", "drop", "rare", "game-item.ether", "rpgclassics-bestiary-a-c"],
    ["enemy.malboro-pandemonium", "steal", "uncommon", "game-item.vaccine", "rpgclassics-kraken-bestiary"],
    ["enemy.malboro-pandemonium", "drop", "always", "game-item.ore", "rpgclassics-kraken-bestiary"],
    ["enemy.agares", "steal", "semi-rare", "game-item.ore", "rpgclassics-bestiary-a-c"],
    ["enemy.agares", "drop", "rare", "game-item.ether", "rpgclassics-bestiary-a-c"],
    ["enemy.gargoyle", "steal", "rare", "game-item.ether", "rpgclassics-bestiary-c-g"],
    ["enemy.gargoyle", "drop", "uncommon", "game-item.phoenix-down", "rpgclassics-bestiary-c-g"],
  ];
  for (const [enemyId, method, slotName, itemId, sourceId] of lootChecks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    assert.ok(slot?.sourceIds.includes(sourceId), `${enemyId} ${method} ${slotName} omits ${sourceId}`);
  }

  const disputedPreparationChecks = [
    ["enemy.beatrix-burmecia", ["3,630 HP", "3,360 HP", "3,467 MP", "3,367 MP"]],
    ["enemy.beatrix-cleyra", ["3,964", "3,694"]],
    ["enemy.ralvurahva", ["2,296", "2,200", "2,500"]],
    ["enemy.zorn", ["4,897", "4,896"]],
    ["enemy.thorn", ["2,985", "2,984"]],
    ["enemy.ralvuimago", ["3,352", "5,709"]],
    ["enemy.behemoth-treno-arena", ["53,168 EXP", "0 EXP"]],
    ["enemy.lani", ["5,709", "5,708"]],
    ["enemy.scarlet-hair", ["8,985", "8,986", "18,985", "6,800", "5,865", "5,685"]],
    ["enemy.amdusias-fixed", ["10,926 HP", "20,926 HP"]],
  ];
  for (const [enemyId, fragments] of disputedPreparationChecks) {
    const rationale = enemyRecords.find((entry) => entry.id === enemyId)?.preparationGuidance?.levelRationale ?? "";
    for (const fragment of fragments) assert.match(rationale, new RegExp(fragment.replace(",", ",")), `${enemyId} omits ${fragment}`);
  }
});
test("RPGClassics item identities cross-check every item-bearing Maliris and Tiamat slot without supplying tiers", () => {
  const checks = [
    ["enemy.maliris", "steal", "common", "game-item.genji-armor"],
    ["enemy.maliris", "steal", "uncommon", "game-item.ultima-sword"],
    ["enemy.maliris", "steal", "semi-rare", "game-item.masamune"],
    ["enemy.maliris", "drop", "always", "game-item.phoenix-pinion"],
    ["enemy.maliris", "drop", "common", "game-item.phoenix-down"],
    ["enemy.maliris", "drop", "uncommon", "game-item.ether"],
    ["enemy.maliris", "drop", "rare", "game-item.elixir"],
    ["enemy.tiamat-memoria", "steal", "common", "game-item.blood-sword"],
    ["enemy.tiamat-memoria", "steal", "uncommon", "game-item.feather-boots"],
    ["enemy.tiamat-memoria", "steal", "rare", "game-item.grand-helm"],
    ["enemy.tiamat-memoria", "drop", "always", "game-item.wing-edge"],
    ["enemy.tiamat-memoria", "drop", "common", "game-item.phoenix-down"],
    ["enemy.tiamat-memoria", "drop", "uncommon", "game-item.ether"],
    ["enemy.tiamat-memoria", "drop", "rare", "game-item.elixir"],
  ];
  for (const [enemyId, method, slotName, itemId] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    assert.ok(slot?.sourceIds.includes("rpgclassics-bestiary-t-z"), `${enemyId} ${method} ${slotName} lacks RPGClassics provenance`);
    assert.ok(slot?.sourceIds.includes("gamefaqs-memoria-71891"), `${enemyId} ${method} ${slotName} lacks GameFAQs tier provenance`);
  }
});


test("RPGClassics item identities cross-check ordinary Feather Circle and Whale Zombie loot without supplying tiers", () => {
  const checks = [
    ["enemy.feather-circle", "steal", "common", "game-item.ore", "rpgclassics-bestiary-c-g"],
    ["enemy.feather-circle", "steal", "uncommon", "game-item.annoyntment", "rpgclassics-bestiary-c-g"],
    ["enemy.feather-circle", "steal", "semi-rare", "game-item.hi-potion", "rpgclassics-bestiary-c-g"],
    ["enemy.feather-circle", "steal", "rare", "game-item.ether", "rpgclassics-bestiary-c-g"],
    ["enemy.feather-circle", "drop", "uncommon", "game-item.phoenix-down", "rpgclassics-bestiary-c-g"],
    ["enemy.whale-zombie", "steal", "common", "game-item.antidote", "rpgclassics-bestiary-t-z"],
    ["enemy.whale-zombie", "steal", "uncommon", "game-item.magic-tag", "rpgclassics-bestiary-t-z"],
    ["enemy.whale-zombie", "drop", "common", "game-item.hi-potion", "rpgclassics-bestiary-t-z"],
    ["enemy.whale-zombie", "drop", "rare", "game-item.ether", "rpgclassics-bestiary-t-z"],
  ];
  for (const [enemyId, method, slotName, itemId, sourceId] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const slots = method === "steal" ? enemy?.steals : enemy?.drops;
    const slot = slots?.find((entry) => entry.slot === slotName && entry.itemId === itemId);
    assert.ok(slot?.sourceIds.includes(sourceId), `${enemyId} ${method} ${slotName} lacks ${sourceId}`);
    assert.ok(slot?.sourceIds.includes("gamefaqs-enemy-list-71891"), `${enemyId} ${method} ${slotName} lacks GameFAQs tier provenance`);
  }
});
test("RPGClassics cross-checks Red Dragon's guaranteed Ether identity without supplying the Always slot", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.red-dragon");
  const slot = enemy?.drops.find((entry) => entry.slot === "always" && entry.itemId === "game-item.ether");
  assert.ok(slot?.sourceIds.includes("rpgclassics-bestiary-n-s"));
  assert.ok(slot?.sourceIds.includes("gamefaqs-lost-continent-71891"));
});
test("RPGClassics cross-checks only matching Gigan Octopus loot identities and preserves its drop conflict", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.gigan-octopus");
  const matchingSlots = [
    enemy?.steals.find((entry) => entry.slot === "common" && entry.itemId === "game-item.eye-drops"),
    enemy?.steals.find((entry) => entry.slot === "uncommon" && entry.itemId === "game-item.phoenix-down"),
    enemy?.steals.find((entry) => entry.slot === "rare" && entry.itemId === "game-item.ether"),
    enemy?.drops.find((entry) => entry.slot === "common" && entry.itemId === "game-item.phoenix-down"),
  ];
  for (const slot of matchingSlots) {
    assert.ok(slot?.sourceIds.includes("rpgclassics-bestiary-c-g"));
    assert.ok(slot?.sourceIds.includes("gamefaqs-enemy-list-71891"));
  }
  const conflictingSlot = enemy?.drops.find((entry) => entry.slot === "uncommon" && entry.itemId === "game-item.hi-potion");
  assert.ok(conflictingSlot?.sourceIds.includes("gamefaqs-enemy-list-71891"));
  assert.ok(!conflictingSlot?.sourceIds.includes("rpgclassics-bestiary-c-g"));
});

test("RPGClassics cross-checks all Vepal Green loot identities without supplying tiers", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.vepal-green");
  const itemSlots = [...(enemy?.steals ?? []), ...(enemy?.drops ?? [])].filter((entry) => entry.itemId);
  assert.equal(itemSlots.length, 5);
  for (const slot of itemSlots) {
    assert.ok(slot.sourceIds.includes("rpgclassics-bestiary-t-z"));
    assert.ok(slot.sourceIds.includes("gamefaqs-enemy-list-71891"));
  }
});
test("RPGClassics cross-checks all Grand Dragon loot identities without supplying tiers", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.grand-dragon");
  const itemSlots = [...(enemy?.steals ?? []), ...(enemy?.drops ?? [])].filter((entry) => entry.itemId);
  assert.equal(itemSlots.length, 6);
  for (const slot of itemSlots) {
    assert.ok(slot.sourceIds.includes("rpgclassics-bestiary-c-g"));
    assert.ok(slot.sourceIds.includes("gamefaqs-enemy-list-71891"));
  }
});
test("registered RPGClassics item identities stay on the correct enemy pages without supplying tiers", () => {
  const checks = [
    ["enemy.bandersnatch", "rpgclassics-bestiary-a-c", 4],
    ["enemy.cerberus", "rpgclassics-bestiary-c-g", 6],
    ["enemy.hecteyes", "rpgclassics-kraken-bestiary", 6],
    ["enemy.land-worm", "rpgclassics-kraken-bestiary", 7],
    ["enemy.mistodon-b", "rpgclassics-kraken-bestiary", 4],
    ["enemy.abadon-b", "rpgclassics-bestiary-a-c", 6],
  ];
  for (const [enemyId, sourceId, expected] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const slots = [...(enemy?.steals ?? []), ...(enemy?.drops ?? [])].filter((entry) => entry.itemId);
    assert.equal(slots.length, expected, enemyId);
    for (const slot of slots) {
      assert.ok(slot.sourceIds.includes(sourceId), `${enemyId} ${slot.slot} lacks ${sourceId}`);
      assert.ok(slot.sourceIds.includes("gamefaqs-enemy-list-71891"), `${enemyId} ${slot.slot} lacks GameFAQs tier provenance`);
    }
  }

  const ipsensScopes = [
    ["enemy.agares", "rpgclassics-bestiary-a-c"],
    ["enemy.cerberus", "rpgclassics-bestiary-c-g"],
    ["enemy.gargoyle", "rpgclassics-bestiary-c-g"],
    ["enemy.tonberry", "rpgclassics-bestiary-t-z"],
    ["enemy.veteran", "rpgclassics-bestiary-t-z"],
  ];
  for (const [enemyId, sourceId] of ipsensScopes) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.deepEqual(enemy?.sourceIds.filter((id) => id.startsWith("rpgclassics-bestiary-")).sort(), [sourceId]);
  }
});

test("Kraken Left Tentacle retains RPGClassics Elixir identity without borrowing its slot label", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.kraken-left-tentacle");
  const slot = enemy?.steals.find((entry) => entry.slot === "common" && entry.itemId === "game-item.elixir");
  assert.ok(slot?.sourceIds.includes("rpgclassics-kraken-bestiary"));
  assert.ok(slot?.sourceIds.includes("gamefaqs-monster-list-20490"));
  assert.match(slot?.note ?? "", /Very Common/);
  assert.match(slot?.note ?? "", /normalizes/);
});
test("RPGClassics cross-checks all Kraken body loot identities without supplying tiers", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.kraken-memoria");
  const slots = [...(enemy?.steals ?? []), ...(enemy?.drops ?? [])].filter((entry) => entry.itemId);
  assert.equal(slots.length, 7);
  for (const slot of slots) {
    assert.ok(slot.sourceIds.includes("rpgclassics-kraken-bestiary"));
    assert.ok(slot.sourceIds.includes("gamefaqs-memoria-71891"));
  }
});
test("Opa-Til rate-table provenance stays separated across Pandemonium, Memoria, final-battle, and Mimic slots", () => {
  const expectedStealSlots = [
    ["enemy.kuja", ["rare"]],
    ["enemy.hades", ["common", "uncommon", "semi-rare", "rare"]],
    ["enemy.maliris", ["common", "uncommon", "semi-rare"]],
    ["enemy.tiamat-memoria", ["common", "uncommon", "rare"]],
    ["enemy.kraken-memoria", ["common", "uncommon", "rare"]],
    ["enemy.lich-memoria", ["common", "uncommon", "semi-rare"]],
    ["enemy.deathguise", ["common", "uncommon", "rare"]],
    ["enemy.trance-kuja", ["common", "uncommon", "rare"]],
    ["enemy.necron", ["common", "uncommon", "semi-rare", "rare"]],
  ];
  for (const [enemyId, slots] of expectedStealSlots) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes("opatil-steal-list"), `${enemyId} lacks opatil-steal-list`);
    assert.deepEqual(
      enemy.steals.filter((entry) => entry.sourceIds.includes("opatil-steal-list")).map((entry) => entry.slot),
      slots,
      `${enemyId} steal slots`,
    );
    assert.ok(enemy.steals.every((entry) => !entry.sourceIds.includes("opatil-drop-list")), `${enemyId} steals leaked opatil-drop-list`);
  }
  const expectedDropSlots = [
    ["enemy.maliris", ["always", "common", "uncommon", "rare"]],
    ["enemy.tiamat-memoria", ["always", "common", "uncommon", "rare"]],
    ["enemy.kraken-memoria", ["always", "common", "uncommon", "rare"]],
    ["enemy.lich-memoria", ["always", "common", "uncommon", "rare"]],
    ["enemy.deathguise", ["always", "common", "uncommon", "rare"]],
    ["enemy.mimic", ["always", "common", "uncommon", "rare"]],
  ];
  for (const [enemyId, slots] of expectedDropSlots) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes("opatil-drop-list"), `${enemyId} lacks opatil-drop-list`);
    assert.deepEqual(
      enemy.drops.filter((entry) => entry.sourceIds.includes("opatil-drop-list")).map((entry) => entry.slot),
      slots,
      `${enemyId} drop slots`,
    );
    assert.ok(enemy.drops.every((entry) => !entry.sourceIds.includes("opatil-steal-list")), `${enemyId} drops leaked opatil-steal-list`);
  }
  const mimic = enemyRecords.find((entry) => entry.id === "enemy.mimic");
  assert.ok(!mimic?.sourceIds.includes("opatil-steal-list"));
  const hades = enemyRecords.find((entry) => entry.id === "enemy.hades");
  assert.ok(!hades?.sourceIds.includes("opatil-drop-list"));
});
test("RPGClassics item identities cross-check Zemzelett and fixed Shell Dragon documented slots without supplying tiers", () => {
  const zemzelett = enemyRecords.find((entry) => entry.id === "enemy.zemzelett");
  assert.ok(zemzelett?.sourceIds.includes("rpgclassics-bestiary-t-z"));
  const zemSlots = [...(zemzelett?.steals ?? []), ...(zemzelett?.drops ?? [])].filter((entry) => entry.itemId);
  assert.equal(zemSlots.length, 5);
  for (const slot of zemSlots) {
    assert.ok(slot.sourceIds.includes("rpgclassics-bestiary-t-z"), `zemzelett ${slot.slot} lacks rpgclassics-bestiary-t-z`);
    assert.ok(slot.sourceIds.includes("gamefaqs-enemy-list-71891"), `zemzelett ${slot.slot} lacks GameFAQs tier provenance`);
  }
  const shellDragon = enemyRecords.find((entry) => entry.id === "enemy.shell-dragon-fixed");
  assert.ok(shellDragon?.sourceIds.includes("rpgclassics-bestiary-n-s"));
  assert.deepEqual(
    shellDragon?.steals.filter((entry) => entry.sourceIds.includes("rpgclassics-bestiary-n-s")).map((entry) => entry.slot),
    ["common", "uncommon"],
  );
  assert.deepEqual(
    shellDragon?.drops.filter((entry) => entry.sourceIds.includes("rpgclassics-bestiary-n-s")).map((entry) => entry.slot),
    ["uncommon"],
  );
});
test("Final Fantasy Wiki cross-checks Ozma's six core stats and Hades's stats/loot while preserving Hades's HP conflict", () => {
  const ozma = enemyRecords.find((entry) => entry.id === "enemy.ozma");
  assert.ok(ozma?.sourceIds.includes("ffwiki-ozma"));
  for (const [field, value] of [["level", 99], ["HP", 55535], ["MP", 9999], ["EXP", 65535], ["AP", 100], ["Gil", 18312]]) {
    const claim = ozma?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `Ozma ${field} should be cross-checked`);
    assert.ok(["gamefaqs-ultimate-monster-71891", "ffwiki-ozma"].every((id) => claim?.sourceIds.includes(id)));
  }
  for (const slot of [...(ozma?.steals ?? []), ...(ozma?.drops ?? [])]) {
    assert.ok(slot.sourceIds.includes("ffwiki-ozma"), `Ozma ${slot.slot} lacks ffwiki-ozma`);
  }
  const hades = enemyRecords.find((entry) => entry.id === "enemy.hades");
  assert.ok(hades?.sourceIds.includes("ffwiki-hades"));
  assert.ok(hades?.stats.some((entry) => entry.field === "HP" && entry.value === 55535 && entry.verification === "disputed" && entry.sourceIds.includes("ffwiki-hades")));
  assert.ok(hades?.stats.some((entry) => entry.field === "HP" && entry.value === 65535 && entry.verification === "disputed" && entry.sourceIds.includes("cavesofnarshe-hades")));
  for (const slot of [...(hades?.steals ?? []), ...(hades?.drops ?? [])]) {
    assert.ok(slot.sourceIds.includes("ffwiki-hades"), `Hades ${slot.slot} lacks ffwiki-hades`);
  }
});
test("Final Fantasy Wiki cross-checks all four Treno arena monsters and Pandemonium Amdusias/Abadon while preserving stat disputes", () => {
  const arenaChecks = [
    ["enemy.griffin-treno-arena", "ffwiki-griffin", "cour89-griffin", 16, 1470, 602, true, false],
    ["enemy.catoblepas-treno-arena", "ffwiki-catoblepas", "cour89-catoblepas", 32, 3727, 1069, true, false],
    ["enemy.amdusias-treno-arena", "ffwiki-amdusias", "cour89-amdusias-treno-arena", 42, 6578, 1568, true, true],
    ["enemy.behemoth-treno-arena", "ffwiki-behemoth", "cour89-behemoth-treno-arena", 71, 24123, 3338, false, true],
  ];
  for (const [enemyId, sourceId, cour89Id, level, hp, mp, expCrossChecked, cour89ZeroRewards] of arenaChecks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    assert.ok(enemy?.sourceIds.includes(cour89Id), `${enemyId} omits ${cour89Id}`);
    assert.equal(enemy?.stats.find((entry) => entry.field === "level" && entry.value === level)?.verification, "cross-checked", `${enemyId} level`);
    assert.equal(enemy?.stats.find((entry) => entry.field === "HP" && entry.value === hp)?.verification, "cross-checked", `${enemyId} HP`);
    const mpClaim = enemy?.stats.find((entry) => entry.field === "MP" && entry.value === mp);
    assert.equal(mpClaim?.verification, "cross-checked", `${enemyId} MP`);
    assert.ok(mpClaim?.sourceIds.includes(cour89Id), `${enemyId} MP omits ${cour89Id}`);
    const apClaim = enemy?.stats.find((entry) => entry.field === "AP" && entry.value === 0);
    const gilClaim = enemy?.stats.find((entry) => entry.field === "Gil" && entry.value === 0);
    assert.equal(apClaim?.verification, "cross-checked", `${enemyId} AP`);
    assert.equal(gilClaim?.verification, "cross-checked", `${enemyId} Gil`);
    assert.equal(apClaim?.sourceIds.includes(cour89Id), cour89ZeroRewards, `${enemyId} AP Cour89 scope`);
    assert.equal(gilClaim?.sourceIds.includes(cour89Id), cour89ZeroRewards, `${enemyId} Gil Cour89 scope`);
    if (expCrossChecked) {
      const expClaim = enemy?.stats.find((entry) => entry.field === "EXP" && entry.value === 0);
      assert.equal(expClaim?.verification, "cross-checked", `${enemyId} EXP`);
      assert.equal(expClaim?.sourceIds.includes(cour89Id), cour89ZeroRewards, `${enemyId} EXP Cour89 scope`);
    }
  }
  const amdusias = enemyRecords.find((entry) => entry.id === "enemy.amdusias-fixed");
  for (const [field, value] of [["MP", 9282], ["EXP", 26376], ["AP", 3], ["Gil", 2316]]) {
    const claim = amdusias?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `amdusias-fixed ${field}`);
    assert.ok(claim?.sourceIds.includes("ffwiki-amdusias"));
  }
  const abadon = enemyRecords.find((entry) => entry.id === "enemy.abadon-fixed");
  for (const [field, value] of [["MP", 9383], ["EXP", 26376], ["AP", 4], ["Gil", 2348]]) {
    const claim = abadon?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `abadon-fixed ${field}`);
    assert.ok(claim?.sourceIds.includes("ffwiki-abadon"));
  }
});
test("Final Fantasy Wiki cross-checks Pandemonium's Shell Dragon/Silver Dragon/Garland/Kuja stats and loot without erasing HP disputes", () => {
  const checks = [
    ["enemy.shell-dragon-fixed", "ffwiki-shell-dragon", [["level", 54], ["MP", 9335], ["EXP", 26376], ["AP", 4], ["Gil", 2332]], 10921],
    ["enemy.silver-dragon", "ffwiki-silver-dragon", [["level", 58], ["MP", 9999], ["EXP", 0], ["AP", 13], ["Gil", 5240]], 24055],
    ["enemy.garland", "ffwiki-garland-boss", [["level", 62], ["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]], 40728],
    ["enemy.kuja", "ffwiki-kuja-boss", [["level", 64], ["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]], 42382],
  ];
  for (const [enemyId, sourceId, stats, corroboratedHp] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} omits ${sourceId}`);
    }
    const hpClaim = enemy?.stats.find((entry) => entry.field === "HP" && entry.value === corroboratedHp);
    assert.equal(hpClaim?.verification, "disputed", `${enemyId} HP must remain disputed`);
    assert.ok(hpClaim?.sourceIds.includes(sourceId), `${enemyId} HP omits ${sourceId}`);
    for (const slot of [...(enemy?.steals ?? []), ...(enemy?.drops ?? [])]) {
      assert.ok(slot.sourceIds.includes(sourceId), `${enemyId} ${slot.slot} omits ${sourceId}`);
    }
  }
  for (const [enemyId, value] of [["enemy.silver-dragon", 24056], ["enemy.garland", 40729], ["enemy.kuja", 42383]]) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === "HP" && entry.value === value);
    assert.equal(claim?.verification, "disputed", `${enemyId} higher HP remains disputed`);
    assert.ok(claim?.sourceIds.includes("gamefaqs-portal-to-another-world-71891"));
    assert.ok(claim?.sourceIds.includes("cour89-monster-index"));
  }
  for (const enemyId of ["enemy.silver-dragon", "enemy.garland", "enemy.kuja"]) {
    assert.ok(!enemyRecords.find((entry) => entry.id === enemyId)?.sourceIds.includes("cour89-monster-index"), `${enemyId} does not present stat-only Cour89 evidence as loot provenance`);
  }
});
test("Cour89 corroborates GameFAQs' higher Zorn and Thorn HP alternatives without resolving the conflict", () => {
  for (const [enemyId, value] of [["enemy.zorn", 4897], ["enemy.thorn", 2985]]) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const claim = enemy?.stats.find((entry) => entry.field === "HP" && entry.value === value);
    assert.equal(claim?.verification, "disputed", `${enemyId} higher HP remains disputed`);
    assert.ok(claim?.sourceIds.includes("gamefaqs-return-to-alexandria-71891"));
    assert.ok(claim?.sourceIds.includes("cour89-monster-index"));
    assert.ok(!enemy?.sourceIds.includes("cour89-monster-index"), `${enemyId} keeps stat-only Cour89 evidence out of loot provenance`);
  }
});

test("Cour89 corroborates GameFAQs' higher Lani, Nova Dragon, and Trance Kuja HP alternatives", () => {
  const expectations = [
    ["enemy.lani", 5709, "gamefaqs-journey-to-outer-continent-71891"],
    ["enemy.nova-dragon", 54941, "gamefaqs-second-battle-iifa-tree-71891"],
    ["enemy.trance-kuja", 55536, "gamefaqs-the-final-battle-71891"],
  ];
  for (const [enemyId, value, gamefaqsSourceId] of expectations) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const claim = enemy?.stats.find((entry) => entry.field === "HP" && entry.value === value);
    assert.equal(claim?.verification, "disputed", `${enemyId} higher HP remains disputed`);
    assert.ok(claim?.sourceIds.includes(gamefaqsSourceId));
    assert.ok(claim?.sourceIds.includes("cour89-monster-index"));
    assert.ok(!enemy?.sourceIds.includes("cour89-monster-index"), `${enemyId} keeps stat-only Cour89 evidence out of loot provenance`);
  }
});

test("Cour89 Ice Cavern boss tables corroborate exact disputed scalar values without replacing loot-tier provenance", () => {
  const expectations = [
    ["enemy.black-waltz-1", "Gil", 339, "cour89-black-waltz-1"],
    ["enemy.sealion", "AP", 0, "cour89-sealion"],
    ["enemy.sealion", "Gil", 0, "cour89-sealion"],
  ];
  for (const [enemyId, field, value, sourceId] of expectations) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "disputed", `${enemyId} ${field} remains disputed`);
    assert.ok(claim?.sourceIds.includes("gamefaqs-ice-cavern-71891"));
    assert.ok(claim?.sourceIds.includes(sourceId));
    assert.ok(!enemy?.sourceIds.includes(sourceId), `${enemyId} retains Cour89 as stat-only evidence`);
    assert.match(sources.find((entry) => entry.id === sourceId)?.notes ?? "", /not used to replace GameFAQs' named loot-tier labels/);
  }
  for (const [enemyId, field, value] of [
    ["enemy.black-waltz-1", "Gil", 134],
    ["enemy.sealion", "AP", 5],
    ["enemy.sealion", "Gil", 205],
  ]) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "disputed");
    assert.ok(claim?.sourceIds.includes("opatil-bosses-list-1"));
  }

});

test("OpaTil Bosses List 2 corroborates Silver Dragon and Kraken alternatives without importing the Valia Pira outlier", () => {
  for (const [enemyId, field, value, existingSourceId] of [
    ["enemy.silver-dragon", "HP", 34055, "elitegrindlab-pandemonium"],
    ["enemy.kraken-memoria", "HP", 59496, "jegged-memoria-nova-dragon"],
    ["enemy.kraken-memoria", "Gil", 8628, "ffwiki-kraken"],
  ]) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "disputed");
    assert.ok(claim?.sourceIds.includes(existingSourceId));
    assert.ok(claim?.sourceIds.includes("opatil-bosses-list-2"));
  }
  assert.ok(!enemyRecords.find((entry) => entry.id === "enemy.valia-pira")?.stats.some((entry) => entry.field === "HP" && entry.value === 22119));
});

test("OpaTil Enemies Lists 1, 3, and 5 corroborate 11 previously single-source disputed enemy stat claims without widening component or AP/EXP boundaries", () => {
  for (const [enemyId, field, value, existingSourceId, opatilSourceId] of [
    ["enemy.steiner-stage-rematch", "HP", 167, "ffwiki-steiner-stage-rematch", "opatil-enemies-list-1"],
    ["enemy.steiner-stage-rematch", "Gil", 355, "ffwiki-steiner-stage-rematch", "opatil-enemies-list-1"],
    ["enemy.haagen-stage", "HP", 33, "ffwiki-haagen-stage", "opatil-enemies-list-1"],
    ["enemy.haagen-stage", "Gil", 72, "ffwiki-haagen-stage", "opatil-enemies-list-1"],
    ["enemy.weimar-stage", "HP", 38, "ffwiki-weimar-stage", "opatil-enemies-list-1"],
    ["enemy.weimar-stage", "Gil", 73, "ffwiki-weimar-stage", "opatil-enemies-list-1"],
    ["enemy.prison-cage-vivi", "HP", 513, "jegged-evil-forest", "opatil-enemies-list-1"],
    ["enemy.sand-golem", "HP", 342, "ffwiki-sand-golem", "opatil-enemies-list-3"],
    ["enemy.armodullahan", "HP", 818, "ffwiki-armodullahan", "opatil-enemies-list-3"],
    ["enemy.armodullahan", "EXP", 809, "ffwiki-armodullahan", "opatil-enemies-list-3"],
    ["enemy.tonberry", "HP", 7886, "rpgclassics-bestiary-t-z", "opatil-enemies-list-5"],
    ["enemy.mover-middle", "HP", 7352, "ffwiki-mover-ix", "opatil-enemies-list-5"],
  ]) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "disputed");
    assert.ok(claim?.sourceIds.includes(existingSourceId));
    assert.ok(claim?.sourceIds.includes(opatilSourceId));
  }
  for (const moverId of ["enemy.mover-left", "enemy.mover-right"]) {
    assert.ok(!enemyRecords.find((entry) => entry.id === moverId)?.stats.some((entry) => entry.sourceIds.includes("opatil-enemies-list-5")));
  }
  const prisonCageVivi = enemyRecords.find((entry) => entry.id === "enemy.prison-cage-vivi");
  assert.ok(!prisonCageVivi?.stats.some((entry) => (entry.field === "AP" || entry.field === "EXP") && entry.sourceIds.includes("opatil-enemies-list-1")));
});

test("Drslice individual enemy pages corroborate five previously single-source disputed boss/component claims", () => {
  for (const [enemyId, field, value, existingSourceId, drsliceSourceId] of [
    ["enemy.masked-man-opening", "Gil", 805, "ffwiki-masked-man", "drslice-masked-man"],
    ["enemy.steiner-stage-rematch", "HP", 167, "ffwiki-steiner-stage-rematch", "drslice-steiner-stage-rematch"],
    ["enemy.steiner-stage-rematch", "Gil", 0, "cour89-steiner-stage-rematch", "drslice-steiner-stage-rematch"],
    ["enemy.valia-pira", "HP", 12119, "jegged-returning-desert-palace", "drslice-valia-pira"],
    ["enemy.kraken-left-tentacle", "HP", 18169, "rpgclassics-kraken-bestiary", "drslice-kraken-left-tentacle"],
    ["enemy.kraken-left-tentacle", "Gil", 0, "gamefaqs-monster-list-20490", "drslice-kraken-left-tentacle"],
    ["enemy.kraken-right-tentacle", "HP", 18168, "rpgclassics-kraken-bestiary", "drslice-kraken-right-tentacle"],
    ["enemy.kraken-right-tentacle", "Gil", 0, "gamefaqs-monster-list-20490", "drslice-kraken-right-tentacle"],
  ]) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "disputed");
    assert.ok(claim?.sourceIds.includes(existingSourceId));
    assert.ok(claim?.sourceIds.includes(drsliceSourceId));
  }
});

test("Caves of Narshe Friendly Monsters and FFSKY encyclopedia pages corroborate 16 disputed claims without widening conflicting fields", () => {
  for (const [enemyId, field, value, existingSourceId, corroboratingSourceId] of [
    ["enemy.friendly-yan", "HP", 13486, "drslice-friendly-yan", "cavesofnarshe-friendly-enemies"],
    ["enemy.anemone", "AP", 2, "gamefaqs-enemy-list-71891", "ffsky-monster-encyclopedia-a"],
    ["enemy.drakan", "AP", 2, "ffwiki-drakan", "ffsky-monster-encyclopedia-d"],
    ["enemy.kraken-left-tentacle", "Gil", 4386, "ffwiki-kraken-left-tentacle", "ffsky-monster-encyclopedia-k"],
    ["enemy.kraken-right-tentacle", "Gil", 4362, "ffwiki-kraken-right-tentacle", "ffsky-monster-encyclopedia-k"],
    ["enemy.magic-vice", "EXP", 212, "gamefaqs-enemy-list-71891", "ffsky-monster-encyclopedia-m"],
    ["enemy.mover-left", "EXP", 23801, "gamefaqs-enemy-list-71891", "ffsky-monster-encyclopedia-m"],
    ["enemy.mover-left", "Gil", 2300, "gamefaqs-enemy-list-71891", "ffsky-monster-encyclopedia-m"],
    ["enemy.mover-right", "HP", 3268, "ffwiki-mover-ix", "ffsky-monster-encyclopedia-m"],
    ["enemy.mover-right", "EXP", 23801, "gamefaqs-enemy-list-71891", "ffsky-monster-encyclopedia-m"],
    ["enemy.mover-right", "Gil", 2300, "gamefaqs-enemy-list-71891", "ffsky-monster-encyclopedia-m"],
    ["enemy.trick-sparrow-hunt", "EXP", 0, "gamefaqs-hunt-minigame-71891", "ffsky-monster-encyclopedia-t"],
    ["enemy.trick-sparrow-hunt", "AP", 0, "gamefaqs-hunt-minigame-71891", "ffsky-monster-encyclopedia-t"],
    ["enemy.trick-sparrow-hunt", "Gil", 0, "gamefaqs-hunt-minigame-71891", "ffsky-monster-encyclopedia-t"],
    ["enemy.zaghnol-b", "AP", 3, "jegged-world-map-zaghnol", "ffsky-monster-encyclopedia-z"],
    ["enemy.zombie", "AP", 1, "ffwiki-zombie-ix", "ffsky-monster-encyclopedia-z"],
  ]) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "disputed");
    assert.ok(claim?.sourceIds.includes(existingSourceId));
    assert.ok(claim?.sourceIds.includes(corroboratingSourceId));
  }
  assert.ok(!enemyRecords.find((entry) => entry.id === "enemy.drakan")?.stats.some((entry) => entry.sourceIds.includes("ffsky-monster-encyclopedia-d") && !(entry.field === "AP" && entry.value === 2)));
  for (const enemyId of ["enemy.kraken-left-tentacle", "enemy.kraken-right-tentacle"]) {
    assert.ok(!enemyRecords.find((entry) => entry.id === enemyId)?.stats.some((entry) => entry.field === "AP" && entry.sourceIds.includes("ffsky-monster-encyclopedia-k")));
  }
});

test("FFSKY monster encyclopedia pages cross-check 23 exact baseline AP claims and 6 disputed scalar alternatives without collapsing ranges", () => {
  for (const [enemyId, value, ffskySourceId] of [
    ["enemy.axe-beak", 1, "ffsky-monster-encyclopedia-a"],
    ["enemy.axolotl", 1, "ffsky-monster-encyclopedia-a"],
    ["enemy.carve-spider", 1, "ffsky-monster-encyclopedia-c"],
    ["enemy.cave-imp", 1, "ffsky-monster-encyclopedia-c"],
    ["enemy.clipper", 1, "ffsky-monster-encyclopedia-c"],
    ["enemy.crawler", 2, "ffsky-monster-encyclopedia-c"],
    ["enemy.dragonfly", 1, "ffsky-monster-encyclopedia-d"],
    ["enemy.gnoll", 1, "ffsky-monster-encyclopedia-g"],
    ["enemy.hedgehog-pie", 1, "ffsky-monster-encyclopedia-h"],
    ["enemy.hornet", 1, "ffsky-monster-encyclopedia-h"],
    ["enemy.ladybird", 1, "ffsky-monster-encyclopedia-l"],
    ["enemy.lizard-man", 1, "ffsky-monster-encyclopedia-l"],
    ["enemy.mistodon-b", 2, "ffsky-monster-encyclopedia-m"],
    ["enemy.mu", 1, "ffsky-monster-encyclopedia-m"],
    ["enemy.myconid", 1, "ffsky-monster-encyclopedia-m"],
    ["enemy.nymph", 1, "ffsky-monster-encyclopedia-n"],
    ["enemy.ogre", 2, "ffsky-monster-encyclopedia-o"],
    ["enemy.python", 1, "ffsky-monster-encyclopedia-p"],
    ["enemy.troll", 1, "ffsky-monster-encyclopedia-t"],
    ["enemy.type-b", 1, "ffsky-monster-encyclopedia-t"],
    ["enemy.veteran", 3, "ffsky-monster-encyclopedia-v"],
    ["enemy.vice", 1, "ffsky-monster-encyclopedia-v"],
    ["enemy.yeti", 1, "ffsky-monster-encyclopedia-y"],
  ]) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === "AP" && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", enemyId);
    assert.ok(claim?.sourceIds.includes("gamefaqs-enemy-list-71891"), enemyId);
    assert.ok(claim?.sourceIds.includes(ffskySourceId), enemyId);
  }
  for (const [enemyId, field, value, existingSourceId, ffskySourceId] of [
    ["enemy.haagen-stage", "HP", 34, "cour89-haagen-stage", "ffsky-monster-encyclopedia-h"],
    ["enemy.haagen-stage", "Gil", 0, "cour89-haagen-stage", "ffsky-monster-encyclopedia-h"],
    ["enemy.sand-golem", "HP", 343, "cour89-sand-golem", "ffsky-monster-encyclopedia-s"],
    ["enemy.steiner-stage-rematch", "HP", 168, "cour89-steiner-stage-rematch", "ffsky-monster-encyclopedia-s"],
    ["enemy.steiner-stage-rematch", "Gil", 0, "cour89-steiner-stage-rematch", "ffsky-monster-encyclopedia-s"],
    ["enemy.veteran", "MP", 1672, "gamefaqs-enemy-list-71891", "ffsky-monster-encyclopedia-v"],
    ["enemy.weimar-stage", "HP", 38, "ffwiki-weimar-stage", "ffsky-monster-encyclopedia-w"],
    ["enemy.weimar-stage", "Gil", 0, "cour89-weimar-stage", "ffsky-monster-encyclopedia-w"],
  ]) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "disputed", `${enemyId} ${field}=${value}`);
    assert.ok(claim?.sourceIds.includes(existingSourceId));
    assert.ok(claim?.sourceIds.includes(ffskySourceId));
  }
});

test("Cour89 direct ordinary-enemy tables corroborate six disputed stat records without collapsing AP ranges or source-specific forms", () => {
  const expectations = [
    ["enemy.carve-spider", "HP", 123, "ffwiki-carve-spider", "cour89-carve-spider"],
    ["enemy.gigan-toad-b", "EXP", 178, "ffwiki-gigan-toad", "cour89-gigan-toad-a"],
    ["enemy.gigan-toad-b", "Gil", 288, "ffwiki-gigan-toad", "cour89-gigan-toad-a"],
    ["enemy.magic-vice", "EXP", 213, "ffwiki-magic-vice", "cour89-magic-vice"],
    ["enemy.jabberwock", "EXP", 4675, "gamefaqs-enemy-list-71891", "cour89-jabberwock"],
    ["enemy.drakan", "EXP", 5675, "ffwiki-drakan", "cour89-drakan"],
    ["enemy.drakan", "Gil", 1118, "ffwiki-drakan", "cour89-drakan"],
    ["enemy.memoria-stilva", "Gil", 2780, "ffwiki-stilva", "cour89-stilva"],
  ];
  for (const [enemyId, field, value, existingSourceId, sourceId] of expectations) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "disputed", `${enemyId} ${field}=${value}`);
    assert.ok(claim?.sourceIds.includes(existingSourceId));
    assert.ok(claim?.sourceIds.includes(sourceId));
    assert.ok(!enemy?.sourceIds.includes(sourceId), `${enemyId} retains Cour89 as stat-only evidence`);
  }
  assert.equal(enemyRecords.find((entry) => entry.id === "enemy.gigan-toad-b")?.stats.find((entry) => entry.field === "AP" && entry.value === 0)?.sourceIds.includes("cour89-gigan-toad-a"), false);
  assert.equal(enemyRecords.find((entry) => entry.id === "enemy.drakan")?.stats.some((entry) => entry.field === "AP" && entry.sourceIds.includes("cour89-drakan")), false);
});

test("Cour89 cross-checks Mandragora, Cactuar, Ogre, Cerberus, Veteran, and component-specific Mover alternatives", () => {
  const expectations = [
    ["enemy.mandragora", "MP", 344, "cour89-mandragora"],
    ["enemy.cactuar", "level", 30, "cour89-cactuar"],
    ["enemy.ogre", "MP", 996, "cour89-ogre-desert-palace"],
    ["enemy.cerberus", "MP", 1625, "cour89-cerberus"],
    ["enemy.veteran", "MP", 1627, "cour89-ahriman-veteran"],
    ["enemy.mover-left", "EXP", 0, "cour89-mover-components"],
    ["enemy.mover-left", "Gil", 0, "cour89-mover-components"],
    ["enemy.mover-middle", "HP", 7353, "cour89-mover-components"],
    ["enemy.mover-right", "HP", 3677, "cour89-mover-components"],
    ["enemy.mover-right", "EXP", 0, "cour89-mover-components"],
    ["enemy.mover-right", "Gil", 0, "cour89-mover-components"],
  ];
  for (const [enemyId, field, value, sourceId] of expectations) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "disputed", `${enemyId} ${field}=${value}`);
    assert.ok(claim?.sourceIds.includes(sourceId));
    if (sourceId === "cour89-mover-components") {
      assert.ok(!enemy?.steals.some((slot) => slot.sourceIds.includes(sourceId)));
      assert.ok(!enemy?.drops.some((slot) => slot.sourceIds.includes(sourceId)));
    } else {
      assert.ok(!enemy?.sourceIds.includes(sourceId));
    }
  }
  for (const enemyId of ["enemy.mandragora", "enemy.cactuar", "enemy.ogre", "enemy.veteran"]) {
    assert.ok(!enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === "AP")?.sourceIds.some((sourceId) => sourceId.startsWith("cour89-")));
  }
});

test("Cour89 direct boss tables corroborate six disputed HP, MP, Level, and Gil alternatives without replacing loot-tier provenance", () => {
  const expectations = [
    ["enemy.masked-man-opening", "HP", 188, "gamefaqs-alexandria-71891", "cour89-masked-man"],
    ["enemy.masked-man-opening", "Gil", 0, "gamefaqs-alexandria-71891", "cour89-masked-man"],
    ["enemy.beatrix-alexandria", "HP", 5709, "ffwiki-beatrix-boss", "cour89-beatrix-alexandria"],
    ["enemy.scarlet-hair", "HP", 8986, "gamefaqs-return-to-madain-sari-71891", "cour89-scarlet-hair"],
    ["enemy.scarlet-hair", "MP", 5865, "gamefaqs-return-to-madain-sari-71891", "cour89-scarlet-hair"],
    ["enemy.amdusias-fixed", "level", 54, "gamefaqs-portal-to-another-world-71891", "cour89-amdusias-pandemonium"],
    ["enemy.amdusias-fixed", "HP", 10926, "gamefaqs-portal-to-another-world-71891", "cour89-amdusias-pandemonium"],
    ["enemy.tiamat-memoria", "HP", 59494, "ffwiki-tiamat", "cour89-tiamat"],
    ["enemy.tiamat-memoria", "Gil", 8820, "ffwiki-tiamat", "cour89-tiamat"],
    ["enemy.kraken-memoria", "HP", 55536, "gamefaqs-memoria-71891", "cour89-kraken"],
    ["enemy.kraken-memoria", "Gil", 17376, "gamefaqs-memoria-71891", "cour89-kraken"],
  ];
  for (const [enemyId, field, value, existingSourceId, sourceId] of expectations) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "disputed", `${enemyId} ${field}=${value} remains disputed`);
    assert.ok(claim?.sourceIds.includes(existingSourceId));
    assert.ok(claim?.sourceIds.includes(sourceId));
    assert.ok(!enemy?.sourceIds.includes(sourceId), `${enemyId} retains Cour89 as stat-only evidence`);
    assert.match(sources.find((entry) => entry.id === sourceId)?.notes ?? "", /not used to replace GameFAQs' named loot-tier labels/);
  }
});

test("Final Fantasy Wiki cross-checks Memoria and final-battle core stats while preserving HP/Gil disagreements and absent fields", () => {
  const crossChecks = [
    ["enemy.maliris", "ffwiki-maliris", [["level", 72], ["MP", 3381], ["EXP", 0], ["AP", 10], ["Gil", 8532]]],
    ["enemy.tiamat-memoria", "ffwiki-tiamat", [["level", 72], ["MP", 3381], ["EXP", 0], ["AP", 10]]],
    ["enemy.kraken-memoria", "ffwiki-kraken", [["level", 72], ["MP", 3380], ["EXP", 0], ["AP", 10]]],
    ["enemy.lich-memoria", "ffwiki-lich", [["level", 71], ["HP", 58554], ["MP", 9999], ["EXP", 0], ["AP", 10], ["Gil", 8436]]],
    ["enemy.deathguise", "ffwiki-deathguise", [["level", 74], ["HP", 55535], ["MP", 9999], ["EXP", 0], ["Gil", 8916]]],
    ["enemy.trance-kuja", "ffwiki-trance-kuja", [["level", 76], ["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]]],
    ["enemy.necron", "ffwiki-necron-boss", [["HP", 54100], ["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]]],
  ];
  for (const [enemyId, sourceId, stats] of crossChecks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} omits ${sourceId}`);
    }
  }
  const tiamat = enemyRecords.find((entry) => entry.id === "enemy.tiamat-memoria");
  assert.ok(tiamat?.stats.some((entry) => entry.field === "Gil" && entry.value === 8532 && entry.verification === "disputed"));
  assert.ok(tiamat?.stats.some((entry) => entry.field === "Gil" && entry.value === 8820 && entry.verification === "disputed"));
  const kraken = enemyRecords.find((entry) => entry.id === "enemy.kraken-memoria");
  assert.ok(kraken?.stats.some((entry) => entry.field === "Gil" && entry.value === 17376 && entry.verification === "disputed"));
  assert.ok(kraken?.stats.some((entry) => entry.field === "Gil" && entry.value === 8628 && entry.verification === "disputed"));
  assert.equal(enemyRecords.find((entry) => entry.id === "enemy.necron")?.stats.find((entry) => entry.field === "level")?.sourceIds.includes("ffwiki-necron-boss"), false);
});
test("Final Fantasy Wiki cross-checks remaining major boss core stats without collapsing HP conflicts", () => {
  const checks = [
    ["enemy.soulcage", "ffwiki-soulcage", [["level", 26], ["HP", 9765], ["MP", 862], ["EXP", 0], ["AP", 9], ["Gil", 3800]]],
    ["enemy.nova-dragon", "ffwiki-nova-dragon", [["level", 67], ["MP", 9999], ["EXP", 0], ["AP", 13], ["Gil", 9506]]],
    ["enemy.antlion-cleyra", "ffwiki-antlion-ix", [["level", 16], ["HP", 3938], ["MP", 3950], ["EXP", 0], ["AP", 5], ["Gil", 1616]]],
    ["enemy.hilgigars", "ffwiki-hilgigars", [["level", 28], ["HP", 8106], ["MP", 908], ["EXP", 0], ["AP", 9], ["Gil", 2136]]],
    ["enemy.meltigemini", "ffwiki-meltigemini", [["level", 42], ["HP", 24348], ["MP", 1570], ["EXP", 0], ["AP", 11], ["Gil", 6428]]],
  ];
  for (const [enemyId, sourceId, stats] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} omits ${sourceId}`);
    }
  }
  const nova = enemyRecords.find((entry) => entry.id === "enemy.nova-dragon");
  assert.ok(nova?.stats.some((entry) => entry.field === "HP" && entry.value === 54940 && entry.verification === "disputed" && entry.sourceIds.includes("ffwiki-nova-dragon")));
  assert.ok(nova?.stats.some((entry) => entry.field === "HP" && entry.value === 54941 && entry.verification === "disputed"));
});
test("Final Fantasy Wiki cross-checks early boss stats and preserves payout/HP source conflicts", () => {
  const checks = [
    ["enemy.masked-man-opening", "ffwiki-masked-man", [["level", 1], ["MP", 223], ["EXP", 0]]],
    ["enemy.prison-cage-garnet", "ffwiki-prison-cage", [["level", 2], ["MP", 1083], ["EXP", 0], ["AP", 0], ["Gil", 0]]],
    ["enemy.prison-cage-vivi", "ffwiki-prison-cage", [["level", 2], ["MP", 1186], ["EXP", 0], ["Gil", 436]]],
    ["enemy.plant-brain", "ffwiki-plant-brain", [["level", 7], ["HP", 916], ["MP", 1431], ["EXP", 0], ["Gil", 468]]],
    ["enemy.black-waltz-1", "ffwiki-black-waltz-1", [["level", 2], ["HP", 229], ["MP", 9999], ["EXP", 0], ["AP", 5]]],
    ["enemy.sealion", "ffwiki-sealion", [["level", 3], ["HP", 472], ["MP", 9999], ["EXP", 0]]],
    ["enemy.beatrix-alexandria", "ffwiki-beatrix-boss", [["level", 19], ["MP", 4203], ["EXP", 0], ["AP", 0], ["Gil", 0]]],
  ];
  for (const [enemyId, sourceId, stats] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} omits ${sourceId}`);
    }
  }
  assert.ok(enemyRecords.find((entry) => entry.id === "enemy.masked-man-opening")?.stats.some((entry) => entry.field === "Gil" && entry.value === 805 && entry.verification === "disputed"));
  assert.ok(enemyRecords.find((entry) => entry.id === "enemy.prison-cage-garnet")?.stats.some((entry) => entry.field === "HP" && entry.value === 513 && entry.sourceIds.includes("ffwiki-prison-cage") && entry.verification === "disputed"));
  assert.ok(enemyRecords.find((entry) => entry.id === "enemy.prison-cage-vivi")?.stats.some((entry) => entry.field === "HP" && entry.value === 533 && entry.sourceIds.includes("ffwiki-prison-cage") && entry.verification === "disputed"));
  assert.ok(enemyRecords.find((entry) => entry.id === "enemy.sealion")?.stats.some((entry) => entry.field === "AP" && entry.value === 5 && entry.verification === "disputed"));
  assert.ok(enemyRecords.find((entry) => entry.id === "enemy.beatrix-alexandria")?.stats.some((entry) => entry.field === "HP" && entry.value === 5709 && entry.verification === "disputed"));
});
test("Etoh-21's ordered Prison Cage figures remain form-specific HP alternatives", () => {
  for (const [enemyId, value] of [["enemy.prison-cage-garnet", 512], ["enemy.prison-cage-vivi", 532]]) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const claim = enemy?.stats.find((entry) => entry.field === "HP" && entry.value === value);
    assert.equal(claim?.verification, "disputed", `${enemyId} source figure remains disputed`);
    assert.deepEqual(claim?.sourceIds, ["ffsky-etoh-excalibur-ii"]);
    assert.ok(!enemy?.sourceIds.includes("ffsky-etoh-excalibur-ii"), `${enemyId} keeps route-stat evidence out of loot provenance`);
  }
});

test("Final Fantasy Wiki cross-checks remaining boss stats and preserves HP alternatives", () => {
  const checks = [
    ["enemy.ralvurahva", "ffwiki-ralvurahva", [["level", 13], ["MP", 3649], ["EXP", 0], ["AP", 0], ["Gil", 0]], 2296],
    ["enemy.zorn", "ffwiki-zorn-boss", [["level", 16], ["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]], 4896],
    ["enemy.thorn", "ffwiki-thorn-boss", [["level", 16], ["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]], 2984],
    ["enemy.black-waltz-3-rematch", "ffwiki-black-waltz-3", [["level", 9], ["MP", 344], ["EXP", 0], ["AP", 5], ["Gil", 864]], 1292],
    ["enemy.taharka", "ffwiki-taharka", [["level", 46], ["HP", 29186], ["MP", 1776], ["EXP", 0], ["AP", 11], ["Gil", 8092]], null],
    ["enemy.lani", "ffwiki-lani-boss", [["level", 19], ["MP", 4802], ["EXP", 0], ["AP", 0], ["Gil", 0]], 5708],
  ];
  for (const [enemyId, sourceId, stats, hp] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} omits ${sourceId}`);
    }
    if (hp !== null) {
      const claim = enemy?.stats.find((entry) => entry.field === "HP" && entry.value === hp);
      assert.equal(claim?.verification, "disputed", `${enemyId} HP should remain disputed`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} HP omits ${sourceId}`);
    }
  }
});
test("Final Fantasy Wiki cross-checks early ordinary-enemy stats without inferring omitted AP", () => {
  const checks = [
    ["enemy.dendrobium", "ffwiki-dendrobium", [["level", 2], ["HP", 174], ["MP", 186], ["EXP", 39], ["Gil", 99]], null],
    ["enemy.fang-a", "ffwiki-fang-enemy", [["level", 1], ["HP", 68], ["MP", 170], ["EXP", 23], ["Gil", 90]], null],
    ["enemy.plant-spider", "ffwiki-plant-spider", [["level", 1], ["HP", 33], ["MP", 173], ["EXP", 22], ["Gil", 91]], 1],
    ["enemy.cave-imp", "ffwiki-cave-imp", [["level", 2], ["HP", 74], ["MP", 186], ["EXP", 35], ["Gil", 118]], 1],
    ["enemy.flan-ice-cavern", "ffwiki-flan-ix", [["level", 2], ["HP", 75], ["MP", 183], ["EXP", 41], ["Gil", 110]], null],
    ["enemy.wyerd", "ffwiki-wyerd", [["level", 2], ["HP", 129], ["MP", 183], ["EXP", 45], ["AP", 1], ["Gil", 116]], null],
  ];
  for (const [enemyId, sourceId, stats, omittedAp] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} omits ${sourceId}`);
    }
    if (omittedAp !== null) {
      const claim = enemy?.stats.find((entry) => entry.field === "AP" && entry.value === omittedAp);
      assert.ok(!claim?.sourceIds.includes(sourceId), `${enemyId} AP should omit ${sourceId}`);
    }
  }
});
test("Final Fantasy Wiki cross-checks Nolrich, Dali, and Friendly Mu/Ghost stats while preserving Carve Spider HP dispute and AP boundaries", () => {
  const checks = [
    ["enemy.goblin", "ffwiki-goblin", [["level", 5], ["HP", 33], ["MP", 172], ["EXP", 23], ["Gil", 88]], null],
    ["enemy.carve-spider", "ffwiki-carve-spider", [["level", 3], ["MP", 199], ["EXP", 48], ["Gil", 124]], 1],
    ["enemy.mu", "ffwiki-mu", [["level", 2], ["HP", 77], ["MP", 183], ["EXP", 34], ["Gil", 104]], 1],
    ["enemy.python", "ffwiki-python", [["level", 2], ["HP", 75], ["MP", 184], ["EXP", 40], ["Gil", 106]], 1],
    ["enemy.ghost", "ffwiki-ghost", [["level", 4], ["HP", 118], ["MP", 9999], ["EXP", 48], ["Gil", 126]], 1],
    ["enemy.vice", "ffwiki-vice", [["level", 4], ["HP", 129], ["MP", 209], ["EXP", 48], ["Gil", 128]], 1],
    ["enemy.skeleton", "ffwiki-skeleton", [["level", 8], ["HP", 400], ["MP", 293], ["EXP", 104], ["Gil", 209]], 1],
    ["enemy.friendly-mu", "ffwiki-mu", [["level", 2], ["EXP", 0], ["Gil", 0]], null],
    ["enemy.friendly-ghost", "ffwiki-ghost", [["level", 8], ["MP", 293], ["EXP", 0], ["Gil", 0]], null],
  ];
  for (const [enemyId, sourceId, stats, singleAp] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} omits ${sourceId}`);
    }
    if (singleAp !== null) {
      const apClaim = enemy?.stats.find((entry) => entry.field === "AP" && entry.value === singleAp);
      assert.ok(!apClaim?.sourceIds.includes(sourceId), `${enemyId} AP should omit ${sourceId}`);
    }
  }
  const carveSpider = enemyRecords.find((entry) => entry.id === "enemy.carve-spider");
  assert.ok(carveSpider?.stats.some((entry) => entry.field === "HP" && entry.value === 129 && entry.verification === "disputed"));
  assert.ok(carveSpider?.stats.some((entry) => entry.field === "HP" && entry.value === 123 && entry.verification === "disputed" && entry.sourceIds.includes("ffwiki-carve-spider")));
  const friendlyMuHp = enemyRecords.find((entry) => entry.id === "enemy.friendly-mu")?.stats.find((entry) => entry.field === "HP" && entry.value === 78);
  assert.equal(friendlyMuHp?.verification, "disputed");
  assert.ok(friendlyMuHp?.sourceIds.includes("ffwiki-mu") && friendlyMuHp.sourceIds.includes("drslice-friendly-mu"));
  const friendlyMu = enemyRecords.find((entry) => entry.id === "enemy.friendly-mu");
  assert.ok(friendlyMu?.sourceIds.includes("cour89-friendly-mu"));
  assert.ok(friendlyMu?.sourceIds.includes("jinsoku-friendly-mu"));
  assert.ok(friendlyMu?.sourceIds.includes("drslice-friendly-mu"));
  assert.deepEqual(friendlyMu?.stats.filter((entry) => entry.field === "MP").map((entry) => [entry.value, entry.verification]), [[186, "disputed"], [265, "disputed"]]);
  assert.match(friendlyMu?.notes.join(" ") ?? "", /Jinsoku lists 0.*OpaTil lists 65,535/);
  const friendlyGhostHp = enemyRecords.find((entry) => entry.id === "enemy.friendly-ghost")?.stats.find((entry) => entry.field === "HP" && entry.value === 347);
  assert.equal(friendlyGhostHp?.verification, "disputed");
  assert.ok(friendlyGhostHp?.sourceIds.includes("ffwiki-ghost") && friendlyGhostHp.sourceIds.includes("drslice-friendly-ghost"));
  assert.ok(enemyRecords.find((entry) => entry.id === "enemy.friendly-ghost")?.sourceIds.includes("opatil-friendly-creature-stats"));
  assert.match(enemyRecords.find((entry) => entry.id === "enemy.friendly-ghost")?.notes.join(" ") ?? "", /65,535/);
});
test("Final Fantasy Wiki cross-checks Lindblum, Qu's Marsh, and Friendly Ladybird stats while preserving MP/payout conflicts and AP boundaries", () => {
  const checks = [
    ["enemy.axe-beak", "ffwiki-axe-beak", [["level", 6], ["HP", 241], ["MP", 267], ["EXP", 123], ["Gil", 224]], 1],
    ["enemy.bomb", "ffwiki-bomb-ix", [["level", 10], ["HP", 526], ["MP", 359], ["EXP", 178], ["AP", 1], ["Gil", 235]], null],
    ["enemy.clipper", "ffwiki-clipper", [["level", 7], ["HP", 294], ["MP", 278], ["EXP", 80], ["Gil", 190]], 1],
    ["enemy.hedgehog-pie", "ffwiki-hedgehog-pie", [["level", 7], ["HP", 295], ["MP", 281], ["EXP", 119], ["Gil", 187]], 1],
    ["enemy.ironite", "ffwiki-ironite", [["level", 11], ["HP", 889], ["MP", 374], ["EXP", 577], ["AP", 2], ["Gil", 269]], null],
    ["enemy.ladybird", "ffwiki-ladybug", [["level", 6], ["HP", 244], ["MP", 266], ["EXP", 89], ["Gil", 193]], 1],
    ["enemy.friendly-ladybird", "ffwiki-ladybug", [["level", 6], ["MP", 267], ["EXP", 0], ["Gil", 0]], null],
    ["enemy.mandragora", "ffwiki-mandragora", [["level", 9], ["HP", 662], ["EXP", 307], ["Gil", 595]], 1],
    ["enemy.serpion", "ffwiki-serpion", [["level", 8], ["HP", 397], ["MP", 295], ["EXP", 139], ["Gil", 184]], 1],
    ["enemy.axolotl", "ffwiki-axolotl", [["level", 6], ["HP", 211], ["MP", 266], ["EXP", 106], ["Gil", 236]], 1],
    ["enemy.gigan-toad-a", "ffwiki-gigan-toad", [["level", 6], ["HP", 242], ["MP", 264], ["EXP", 139], ["Gil", 292]], 1],
    ["enemy.gigan-toad-b", "ffwiki-gigan-toad", [["level", 7], ["HP", 297], ["MP", 280]], 0],
  ];
  for (const [enemyId, sourceId, stats, singleAp] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} omits ${sourceId}`);
    }
    if (singleAp !== null) {
      const apClaim = enemy?.stats.find((entry) => entry.field === "AP" && entry.value === singleAp);
      assert.ok(!apClaim?.sourceIds.includes(sourceId), `${enemyId} AP should omit ${sourceId}`);
    }
  }
  const mandragora = enemyRecords.find((entry) => entry.id === "enemy.mandragora");
  assert.ok(mandragora?.stats.some((entry) => entry.field === "MP" && entry.value === 342 && entry.verification === "disputed"));
  assert.ok(mandragora?.stats.some((entry) => entry.field === "MP" && entry.value === 344 && entry.verification === "disputed" && entry.sourceIds.includes("ffwiki-mandragora")));
  const giganToadB = enemyRecords.find((entry) => entry.id === "enemy.gigan-toad-b");
  assert.ok(giganToadB?.stats.some((entry) => entry.field === "EXP" && entry.value === 0 && entry.verification === "disputed"));
  assert.ok(giganToadB?.stats.some((entry) => entry.field === "EXP" && entry.value === 178 && entry.verification === "disputed" && entry.sourceIds.includes("ffwiki-gigan-toad")));
  assert.ok(giganToadB?.stats.some((entry) => entry.field === "Gil" && entry.value === 0 && entry.verification === "disputed"));
  assert.ok(giganToadB?.stats.some((entry) => entry.field === "Gil" && entry.value === 288 && entry.verification === "disputed" && entry.sourceIds.includes("ffwiki-gigan-toad")));
  const friendlyLadybirdHp = enemyRecords.find((entry) => entry.id === "enemy.friendly-ladybird")?.stats.find((entry) => entry.field === "HP" && entry.value === 244);
  assert.equal(friendlyLadybirdHp?.verification, "disputed");
  assert.ok(friendlyLadybirdHp?.sourceIds.includes("ffwiki-ladybug") && friendlyLadybirdHp.sourceIds.includes("drslice-friendly-ladybug"));
});
test("Final Fantasy Wiki cross-checks Grotto, Burmecia, and Friendly Yeti/Nymph stats while preserving Magic Vice EXP conflict and AP boundaries", () => {
  const checks = [
    ["enemy.hornet", "ffwiki-hornet", [["level", 7], ["HP", 293], ["MP", 281], ["EXP", 89], ["Gil", 194]], 1],
    ["enemy.lamia", "ffwiki-lamia", [["level", 10], ["HP", 994], ["MP", 358], ["EXP", 204], ["AP", 2], ["Gil", 494]], null],
    ["enemy.type-a", "ffwiki-type-a", [["level", 8], ["HP", 398], ["MP", 293], ["EXP", 115], ["AP", 2], ["Gil", 199]], null],
    ["enemy.basilisk", "ffwiki-basilisk", [["level", 6], ["HP", 346], ["MP", 267], ["EXP", 167], ["Gil", 233]], 1],
    ["enemy.magic-vice", "ffwiki-magic-vice", [["level", 7], ["HP", 297], ["MP", 278], ["Gil", 239]], 1],
    ["enemy.mimic", "ffwiki-mimic", [["level", 8], ["HP", 346], ["MP", 295], ["EXP", 320], ["AP", 2], ["Gil", 777]], null],
    ["enemy.lizard-man", "ffwiki-lizard-man", [["level", 10], ["HP", 589], ["MP", 359], ["EXP", 173], ["Gil", 218]], 1],
    ["enemy.nymph", "ffwiki-nymph", [["level", 9], ["HP", 458], ["MP", 345], ["EXP", 329], ["Gil", 303]], 1],
    ["enemy.sand-scorpion", "ffwiki-sand-scorpion", [["level", 10], ["HP", 526], ["MP", 360], ["EXP", 400], ["Gil", 315]], 1],
    ["enemy.yeti", "ffwiki-yeti", [["level", 9], ["HP", 463], ["MP", 342], ["EXP", 133], ["Gil", 221]], 1],
    ["enemy.friendly-yeti", "ffwiki-yeti", [["level", 6], ["EXP", 0], ["Gil", 0]], null],
  ];
  for (const [enemyId, sourceId, stats, singleAp] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} omits ${sourceId}`);
    }
    if (singleAp !== null) {
      const apClaim = enemy?.stats.find((entry) => entry.field === "AP" && entry.value === singleAp);
      assert.ok(!apClaim?.sourceIds.includes(sourceId), `${enemyId} AP should omit ${sourceId}`);
    }
  }
  const magicVice = enemyRecords.find((entry) => entry.id === "enemy.magic-vice");
  assert.ok(magicVice?.stats.some((entry) => entry.field === "EXP" && entry.value === 212 && entry.verification === "disputed"));
  assert.ok(magicVice?.stats.some((entry) => entry.field === "EXP" && entry.value === 213 && entry.verification === "disputed" && entry.sourceIds.includes("ffwiki-magic-vice")));
  const friendlyYetiHp = enemyRecords.find((entry) => entry.id === "enemy.friendly-yeti")?.stats.find((entry) => entry.field === "HP" && entry.value === 246);
  assert.equal(friendlyYetiHp?.verification, "disputed");
  assert.ok(friendlyYetiHp?.sourceIds.includes("ffwiki-yeti") && friendlyYetiHp.sourceIds.includes("drslice-friendly-yeti"));
  assert.deepEqual(enemyRecords.find((entry) => entry.id === "enemy.friendly-yeti")?.stats.filter((entry) => entry.field === "MP").map((entry) => [entry.value, entry.verification]), [[265, "disputed"], [65, "disputed"]]);
  const friendlyNymph = enemyRecords.find((entry) => entry.id === "enemy.friendly-nymph");
  assert.ok(friendlyNymph?.sourceIds.includes("ffwiki-nymph"));
  for (const [field, value] of [["level", 9], ["MP", 344], ["EXP", 0], ["Gil", 0]]) {
    const claim = friendlyNymph?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.friendly-nymph ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-nymph", "cour89-friendly-nymph"]);
  }
  const friendlyNymphHp = friendlyNymph?.stats.find((entry) => entry.field === "HP" && entry.value === 463);
  assert.equal(friendlyNymphHp?.verification, "disputed");
  assert.deepEqual(friendlyNymphHp?.sourceIds, ["ffwiki-nymph", "drslice-friendly-nymph"]);
  const friendlyNymphAp = friendlyNymph?.stats.find((entry) => entry.field === "AP" && entry.value === 30);
  assert.equal(friendlyNymphAp?.verification, "cross-checked");
  assert.deepEqual(friendlyNymphAp?.sourceIds, ["gamefaqs-journey-to-iifa-tree-71891", "gamefaqs-friendly-creatures-71891", "jegged-friendly-monsters"]);
});
test("Final Fantasy Wiki cross-checks Early Disc II ordinary-enemy stats while preserving Core/body and AP boundaries", () => {
  const checks = [
    ["enemy.trick-sparrow", "ffwiki-trick-sparrow", [["level", 5], ["HP", 191], ["MP", 250], ["EXP", 65], ["Gil", 198]], 1],
    ["enemy.crawler", "ffwiki-crawler-ix", [["level", 10], ["HP", 625], ["MP", 358], ["EXP", 480], ["Gil", 323]], 2],
    ["enemy.carrion-worm", "ffwiki-carrion-worm", [["level", 9], ["HP", 259], ["MP", 345], ["EXP", 329], ["AP", 2], ["Gil", 319]], null],
    ["enemy.dragonfly", "ffwiki-dragonfly", [["level", 8], ["HP", 348], ["MP", 295], ["EXP", 249], ["Gil", 307]], 1],
    ["enemy.sand-golem-core", "ffwiki-core-ix", [["level", 11], ["HP", 1091], ["MP", 377], ["EXP", 0], ["Gil", 0]], null],
    ["enemy.zuu", "ffwiki-zuu", [["level", 8], ["HP", 1149], ["MP", 293], ["EXP", 320], ["AP", 2], ["Gil", 384]], null],
    ["enemy.soldier-a", "ffwiki-soldier-ix", [["level", 10], ["HP", 523], ["MP", 358], ["EXP", 400], ["Gil", 311]], 1],
    ["enemy.type-b", "ffwiki-type-b", [["level", 10], ["HP", 526], ["MP", 361], ["EXP", 373], ["Gil", 321]], 1],
    ["enemy.abomination", "ffwiki-abomination", [["level", 15], ["HP", 879], ["MP", 482], ["EXP", 913], ["AP", 1], ["Gil", 388]], null],
    ["enemy.feather-circle", "ffwiki-feather-circle", [["level", 13], ["HP", 619], ["MP", 448], ["EXP", 629], ["Gil", 378]], 2],
  ];
  for (const [enemyId, sourceId, stats, singleAp] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} omits ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} omits ${sourceId}`);
    }
    if (singleAp !== null) {
      const apClaim = enemy?.stats.find((entry) => entry.field === "AP" && entry.value === singleAp);
      assert.ok(!apClaim?.sourceIds.includes(sourceId), `${enemyId} AP should omit ${sourceId}`);
    }
  }
  const body = enemyRecords.find((entry) => entry.id === "enemy.sand-golem");
  const core = enemyRecords.find((entry) => entry.id === "enemy.sand-golem-core");
  assert.deepEqual(body?.stats.map(({ field, value, verification }) => [field, value, verification]), [["level", 11, "cross-checked"], ["MP", 376, "cross-checked"], ["EXP", 677, "cross-checked"], ["AP", 2, "cross-checked"], ["Gil", 589, "cross-checked"], ["HP", 342, "disputed"], ["HP", 343, "disputed"]]);
  assert.ok(body?.sourceIds.includes("ffwiki-sand-golem") && body?.sourceIds.includes("cour89-sand-golem"));
  assert.ok(core?.notes.some((note) => /targetable component/.test(note) && /not an independent random encounter/.test(note)));
});
test("Final Fantasy Wiki cross-checks remaining Disc II ordinary-enemy stats and preserves Zombie AP conflict", () => {
  const full = [
    ["enemy.sahagin", "ffwiki-sahagin-ix", [["level", 18], ["HP", 1375], ["MP", 585], ["EXP", 1368], ["AP", 2], ["Gil", 684]]],
    ["enemy.zemzelett", "ffwiki-zemzelett", [["level", 20], ["HP", 1571], ["MP", 625], ["EXP", 2093], ["AP", 2], ["Gil", 889]]],
    ["enemy.ochu", "ffwiki-ochu-ix", [["level", 16], ["HP", 3568], ["MP", 622], ["EXP", 2093], ["AP", 2], ["Gil", 845]]],
    ["enemy.dracozombie", "ffwiki-dracozombie", [["level", 24], ["HP", 2179], ["MP", 760], ["EXP", 3229], ["AP", 3], ["Gil", 941]]],
    ["enemy.stroper", "ffwiki-stroper-ix", [["level", 21], ["HP", 1840], ["MP", 697], ["EXP", 2346], ["AP", 2], ["Gil", 915]]],
  ];
  const ranged = [
    ["enemy.myconid", "ffwiki-myconid", [["level", 20], ["HP", 1372], ["MP", 584], ["EXP", 1368], ["Gil", 726]], 1],
    ["enemy.gnoll", "ffwiki-gnoll", [["level", 18], ["HP", 1375], ["MP", 586], ["EXP", 1368], ["Gil", 691]], 1],
    ["enemy.troll", "ffwiki-troll-ix", [["level", 20], ["HP", 1469], ["MP", 623], ["EXP", 2093], ["Gil", 854]], 1],
  ];
  for (const [enemyId, sourceId, stats] of [...full, ...ranged]) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId));
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId));
    }
  }
  for (const [enemyId, sourceId, , ap] of ranged) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === "AP" && entry.value === ap);
    assert.ok(!claim?.sourceIds.includes(sourceId));
  }
  const zombie = enemyRecords.find((entry) => entry.id === "enemy.zombie");
  assert.ok(zombie?.stats.some((entry) => entry.field === "AP" && entry.value === 2 && entry.verification === "disputed"));
  assert.ok(zombie?.stats.some((entry) => entry.field === "AP" && entry.value === 1 && entry.verification === "disputed" && entry.sourceIds.includes("ffwiki-zombie-ix")));
});
test("Final Fantasy Wiki cross-checks Early/Mid Disc III stats while preserving payout and MP conflicts", () => {
  const complete = [
    ["enemy.gimme-cat", "ffwiki-gimme-cat", [["level", 36], ["HP", 4683], ["MP", 1240], ["EXP", 4], ["AP", 3], ["Gil", 5000]]],
    ["enemy.agares", "ffwiki-agares", [["level", 43], ["HP", 6775], ["MP", 1596], ["EXP", 14279], ["AP", 3], ["Gil", 1945]]],
    ["enemy.gargoyle", "ffwiki-gargoyle-ix", [["level", 44], ["HP", 6977], ["MP", 1628], ["EXP", 15181], ["AP", 3], ["Gil", 1958]]],
    ["enemy.grimlock", "ffwiki-grimlock", [["level", 30], ["HP", 3292], ["MP", 1018], ["EXP", 6610], ["Gil", 1363]]],
  ];
  const ranged = [
    ["enemy.torama", "ffwiki-torama-ix", [["level", 30], ["HP", 3292], ["MP", 1018], ["EXP", 5675], ["Gil", 1118]], 2],
    ["enemy.grenade", "ffwiki-grenade-ix", [["level", 36], ["HP", 4685], ["MP", 1240], ["EXP", 7459], ["Gil", 1336]], 2],
  ];
  for (const [enemyId, sourceId, stats] of [...complete, ...ranged]) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId));
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId));
    }
  }
  for (const [enemyId, sourceId, , ap] of ranged) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === "AP" && entry.value === ap);
    assert.ok(!claim?.sourceIds.includes(sourceId));
  }
  for (const [enemyId, field, values] of [
    ["enemy.drakan", "EXP", [0, 5675]], ["enemy.drakan", "AP", [0, 2]], ["enemy.drakan", "Gil", [0, 1118]],
    ["enemy.ogre", "MP", [966, 996]], ["enemy.cerberus", "MP", [1623, 1625]], ["enemy.red-dragon", "EXP", [23377, 22377]],
  ]) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    for (const value of values) assert.equal(enemy?.stats.find((entry) => entry.field === field && entry.value === value)?.verification, "disputed", `${enemyId} ${field} ${value}`);
  }
});
test("Final Fantasy Wiki cross-checks Late Disc III and Friendly Garuda stats while preserving Mover conflicts", () => {
  const checks = [
    ["enemy.vepal-red", "ffwiki-vepal", [["level", 35], ["HP", 4022], ["MP", 1214], ["EXP", 6933], ["Gil", 1326]]],
    ["enemy.worm-hydra", "ffwiki-worm-hydra", [["level", 37], ["MP", 1268], ["EXP", 8010], ["AP", 3], ["Gil", 1345]]],
    ["enemy.wraith-blue", "ffwiki-wraith-ix", [["level", 36], ["HP", 4686], ["MP", 1239], ["EXP", 8950], ["AP", 2], ["Gil", 1654]]],
    ["enemy.wraith-red", "ffwiki-wraith-ix", [["level", 37], ["HP", 4846], ["MP", 1268], ["EXP", 8010], ["AP", 2], ["Gil", 1345]]],
    ["enemy.abadon-b", "ffwiki-abadon", [["level", 58], ["HP", 12658], ["MP", 2479], ["EXP", 32073], ["AP", 4], ["Gil", 2604]]],
    ["enemy.malboro-pandemonium", "ffwiki-malboro-ix", [["level", 57], ["HP", 11687], ["MP", 2334], ["EXP", 30579], ["AP", 3], ["Gil", 2572]]],
    ["enemy.shell-dragon-b", "ffwiki-shell-dragon", [["level", 58], ["HP", 12661], ["MP", 2482], ["EXP", 32073], ["AP", 4], ["Gil", 2588]]],
    ["enemy.friendly-garuda", "ffwiki-garuda-ix", [["level", 42], ["MP", 1570], ["EXP", 0], ["Gil", 0]]],
  ];
  for (const [enemyId, sourceId, stats] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId));
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId));
    }
  }
  assert.deepEqual(enemyRecords.find((entry) => entry.id === "enemy.friendly-garuda")?.stats.filter((entry) => entry.field === "HP").map((entry) => [entry.value, entry.verification]), [[6583, "disputed"], [65535, "disputed"]]);
  assert.ok(enemyRecords.find((entry) => entry.id === "enemy.friendly-garuda")?.stats.find((entry) => entry.field === "HP" && entry.value === 6583)?.sourceIds.includes("drslice-friendly-garuda"));
  const wormHydra = enemyRecords.find((entry) => entry.id === "enemy.worm-hydra");
  assert.ok(wormHydra?.stats.some((entry) => entry.field === "HP" && entry.value === 4846 && entry.verification === "disputed" && entry.sourceIds.includes("ffwiki-worm-hydra")));
  assert.ok(wormHydra?.stats.some((entry) => entry.field === "HP" && entry.value === 4486 && entry.verification === "disputed"));
  const moverConflicts = [
    ["enemy.mover-left", "EXP", [23801, 0]], ["enemy.mover-left", "Gil", [2300, 0]],
    ["enemy.mover-middle", "HP", [7353, 7352]], ["enemy.mover-right", "HP", [3677, 3268]],
    ["enemy.mover-right", "EXP", [23801, 0]], ["enemy.mover-right", "Gil", [2300, 0]],
  ];
  for (const [enemyId, field, values] of moverConflicts) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes("ffwiki-mover-ix"));
    for (const value of values) assert.equal(enemy?.stats.find((entry) => entry.field === field && entry.value === value)?.verification, "disputed", `${enemyId} ${field} ${value}`);
  }
});
test("Final Fantasy Wiki cross-checks Disc IV Memoria, Crystal World, and Kraken Tentacle stats while preserving conflicts and omissions", () => {
  const checks = [
    ["enemy.tiamat-crystal-world", "ffwiki-tiamat", [["level", 71], ["HP", 24127], ["MP", 3338], ["EXP", 0], ["AP", 7], ["Gil", 2956]]],
    ["enemy.memoria-ash", "ffwiki-ash", [["level", 66], ["HP", 21591], ["MP", 3014], ["EXP", 40329], ["AP", 4], ["Gil", 2748]]],
    ["enemy.memoria-behemoth-b", "ffwiki-behemoth", [["level", 71], ["HP", 24123], ["MP", 3338], ["EXP", 53168], ["AP", 4], ["Gil", 2764]]],
    ["enemy.memoria-chimera", "ffwiki-chimera", [["level", 67], ["HP", 21901], ["MP", 3053], ["EXP", 42785], ["AP", 4], ["Gil", 2732]]],
    ["enemy.memoria-iron-man", "ffwiki-iron-man", [["level", 68], ["HP", 21217], ["MP", 3091], ["EXP", 42996], ["AP", 4], ["Gil", 2796]]],
    ["enemy.memoria-stilva", "ffwiki-stilva", [["level", 67], ["HP", 21906], ["MP", 3053], ["EXP", 42785], ["AP", 4]]],
    ["enemy.memoria-kraken-b", "ffwiki-kraken", [["level", 72], ["HP", 23354], ["MP", 3381], ["EXP", 0], ["AP", 7], ["Gil", 4338]]],
    ["enemy.memoria-lich-b", "ffwiki-lich", [["level", 68], ["HP", 22218], ["MP", 3091], ["EXP", 0], ["AP", 7], ["Gil", 2828]]],
    ["enemy.memoria-maliris-b", "ffwiki-maliris", [["HP", 22535], ["MP", 3127], ["EXP", 0], ["AP", 7], ["Gil", 2860]]],
    ["enemy.kraken-left-tentacle", "ffwiki-kraken-left-tentacle", [["level", 71], ["MP", 3339], ["EXP", 0]]],
    ["enemy.kraken-right-tentacle", "ffwiki-kraken-right-tentacle", [["level", 71], ["MP", 3338], ["EXP", 0]]],
  ];
  for (const [enemyId, sourceId, stats] of checks) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(enemy?.sourceIds.includes(sourceId), `${enemyId} missing ${sourceId}`);
    for (const [field, value] of stats) {
      const claim = enemy?.stats.find((entry) => entry.field === field && entry.value === value);
      assert.equal(claim?.verification, "cross-checked", `${enemyId} ${field}`);
      assert.ok(claim?.sourceIds.includes(sourceId), `${enemyId} ${field} missing ${sourceId}`);
    }
  }
  const malirisBLevel = enemyRecords.find((entry) => entry.id === "enemy.memoria-maliris-b")?.stats.find((entry) => entry.field === "level" && entry.value === 69);
  assert.equal(malirisBLevel?.verification, "cross-checked");
  assert.ok(malirisBLevel?.sourceIds.includes("cour89-maliris-crystal") && !malirisBLevel?.sourceIds.includes("ffwiki-maliris"));
  for (const [enemyId, field, values] of [
    ["enemy.memoria-stilva", "Gil", [2785, 2780]],
    ["enemy.kraken-left-tentacle", "HP", [10001, 18169]],
    ["enemy.kraken-left-tentacle", "Gil", [0, 4386]],
    ["enemy.kraken-right-tentacle", "HP", [10001, 18168]],
    ["enemy.kraken-right-tentacle", "Gil", [0, 4362]],
  ]) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    for (const value of values) assert.equal(enemy?.stats.find((entry) => entry.field === field && entry.value === value)?.verification, "disputed", `${enemyId} ${field} ${value}`);
  }
  for (const id of ["enemy.kraken-left-tentacle", "enemy.kraken-right-tentacle"]) {
    const claim = enemyRecords.find((entry) => entry.id === id)?.stats.find((entry) => entry.field === "AP" && entry.value === 0);
    assert.equal(claim?.verification, "cross-checked");
    assert.ok(claim?.sourceIds.includes("cour89-monster-index"));
  }
});
test("every item-bearing boss loot slot across the catalog has multi-source provenance", () => {
  const targeted = [
    ["enemy.masked-man-opening", "steals", "common", "game-item.potion", "ffwiki-masked-man"],
    ["enemy.masked-man-opening", "steals", "uncommon", "game-item.wrist", "ffwiki-masked-man"],
    ["enemy.masked-man-opening", "steals", "semi-rare", "game-item.mage-masher", "ffwiki-masked-man"],
    ["enemy.prison-cage-vivi", "drops", "always", "game-item.eye-drops", "ffwiki-prison-cage"],
    ["enemy.prison-cage-vivi", "drops", "common", "game-item.phoenix-down", "ffwiki-prison-cage"],
    ["enemy.ralvuimago", "steals", "semi-rare", "game-item.oak-staff", "ffwiki-ralvuimago"],
    ["enemy.hilgigars", "drops", "always", "game-item.tent", "ffwiki-hilgigars"],
    ["enemy.hilgigars", "drops", "common", "game-item.elixir", "ffwiki-hilgigars"],
    ["enemy.hilgigars", "drops", "uncommon", "game-item.elixir", "ffwiki-hilgigars"],
    ["enemy.hilgigars", "drops", "rare", "game-item.elixir", "ffwiki-hilgigars"],
  ];
  for (const [enemyId, table, slot, itemId, sourceId] of targeted) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const entry = enemy?.[table].find((row) => row.slot === slot && row.itemId === itemId);
    assert.ok(entry?.sourceIds.includes(sourceId), `${enemyId} ${table} ${slot} missing ${sourceId}`);
    assert.ok((entry?.sourceIds.length ?? 0) >= 2, `${enemyId} ${table} ${slot} should be multi-source`);
  }
  const singleSourceBossLoot = enemyRecords
    .filter((enemy) => enemy.kind === "boss")
    .flatMap((enemy) => [...enemy.steals, ...enemy.drops].filter((row) => row.itemId !== null && row.sourceIds.length < 2).map((row) => `${enemy.id}:${row.slot}:${row.itemId}`));
  assert.deepEqual(singleSourceBossLoot, []);
});
test("Disc IV ordinary-enemy loot cross-check preserves Behemoth and Iron Man conflicts", () => {
  const fullyCrossChecked = [
    ["enemy.tiamat-crystal-world", "ffwiki-tiamat"],
    ["enemy.memoria-ash", "ffwiki-ash"],
    ["enemy.memoria-chimera", "ffwiki-chimera"],
    ["enemy.memoria-stilva", "ffwiki-stilva"],
    ["enemy.memoria-kraken-b", "ffwiki-kraken"],
    ["enemy.memoria-lich-b", "ffwiki-lich"],
    ["enemy.memoria-maliris-b", "ffwiki-maliris"],
  ];
  for (const [enemyId, sourceId] of fullyCrossChecked) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const itemSlots = [...(enemy?.steals ?? []), ...(enemy?.drops ?? [])].filter((slot) => slot.itemId);
    assert.ok(itemSlots.length > 0);
    assert.ok(itemSlots.every((slot) => slot.sourceIds.includes(sourceId) && slot.sourceIds.length >= 2), enemyId);
  }
  const gigan = enemyRecords.find((entry) => entry.id === "enemy.gigan-octopus");
  assert.ok([...gigan.steals, ...gigan.drops].filter((slot) => slot.itemId).every((slot) => slot.sourceIds.includes("ffwiki-gigan-octopus")));
  assert.ok(gigan.drops.find((slot) => slot.slot === "uncommon" && slot.itemId === "game-item.hi-potion")?.sourceIds.includes("ffwiki-gigan-octopus"));
  assert.ok(!gigan.drops.find((slot) => slot.slot === "uncommon" && slot.itemId === "game-item.hi-potion")?.sourceIds.includes("rpgclassics-bestiary-c-g"));

  const behemoth = enemyRecords.find((entry) => entry.id === "enemy.memoria-behemoth-b");
  assert.ok(behemoth?.steals.find((slot) => slot.slot === "rare" && slot.itemId === "game-item.phoenix-pinion")?.sourceIds.includes("ffwiki-behemoth"));
  assert.ok(behemoth?.notes.some((note) => note.includes("first three steal slots are Nothing") && note.includes("no drops")));

  const ironManRare = enemyRecords.find((entry) => entry.id === "enemy.memoria-iron-man")?.drops.find((slot) => slot.slot === "rare");
  assert.equal(ironManRare?.itemId, null);
  assert.ok(ironManRare?.sourceIds.includes("gamefaqs-enemy-list-71891"));
  assert.ok(!ironManRare?.sourceIds.includes("ffwiki-iron-man"));
  assert.match(ironManRare?.note ?? "", /Final Fantasy Wiki lists Ether/);
});
test("Disc III ordinary loot cross-check preserves form-specific conflicts", () => {
  const fullyCrossChecked = [
    ["enemy.armstrong", "ffwiki-armstrong"], ["enemy.catoblepas", "ffwiki-catoblepas"],
    ["enemy.grenade", "ffwiki-grenade-ix"], ["enemy.vepal-red", "ffwiki-vepal"],
    ["enemy.worm-hydra", "ffwiki-worm-hydra"], ["enemy.wraith-blue", "ffwiki-wraith-ix"],
    ["enemy.wraith-red", "ffwiki-wraith-ix"], ["enemy.mover-middle", "ffwiki-mover-ix"],
  ];
  for (const [enemyId, sourceId] of fullyCrossChecked) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const itemSlots = [...enemy.steals, ...enemy.drops].filter((slot) => slot.itemId);
    assert.ok(itemSlots.every((slot) => slot.sourceIds.includes(sourceId) && slot.sourceIds.length >= 2), enemyId);
  }
  const jabberwock = enemyRecords.find((entry) => entry.id === "enemy.jabberwock");
  const jabberwockCommon = jabberwock?.steals.find((slot) => slot.slot === "common");
  assert.ok(!jabberwockCommon?.sourceIds.includes("ffwiki-jabberwock"));
  assert.match(jabberwockCommon?.note ?? "", /lists Ore/);
  assert.ok(jabberwock?.steals.find((slot) => slot.slot === "uncommon")?.sourceIds.includes("ffwiki-jabberwock"));
  assert.ok(jabberwock?.drops.filter((slot) => slot.itemId).every((slot) => slot.sourceIds.includes("ffwiki-jabberwock")));
  for (const id of ["enemy.mover-left", "enemy.mover-right"]) {
    assert.ok(enemyRecords.find((entry) => entry.id === id)?.notes.some((note) => note.includes("no loot for Left/Right")));
  }
});
test("Disc II ordinary loot tables cross-check agreeing slots and keep conflicting identities single-source", () => {
  const fullyCrossChecked = [
    ["enemy.abomination", "ffwiki-abomination"], ["enemy.dracozombie", "ffwiki-dracozombie"],
    ["enemy.carrion-worm", "ffwiki-carrion-worm"], ["enemy.dragonfly", "ffwiki-dragonfly"],
    ["enemy.sand-golem-core", "ffwiki-core-ix"], ["enemy.zuu", "ffwiki-zuu"],
    ["enemy.type-b", "ffwiki-type-b"], ["enemy.trick-sparrow", "ffwiki-trick-sparrow"],
    ["enemy.crawler", "ffwiki-crawler-ix"], ["enemy.gnoll", "ffwiki-gnoll"],
    ["enemy.ochu", "ffwiki-ochu-ix"], ["enemy.troll", "ffwiki-troll-ix"],
  ];
  for (const [enemyId, sourceId] of fullyCrossChecked) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok([...enemy.steals, ...enemy.drops].filter((slot) => slot.itemId).every((slot) => slot.sourceIds.includes(sourceId) && slot.sourceIds.length >= 2), enemyId);
  }
  assert.ok(enemyRecords.find((entry) => entry.id === "enemy.sand-golem")?.notes.some((note) => note.includes("body's own stats")));
  assert.ok(enemyRecords.find((entry) => entry.id === "enemy.sand-golem-core")?.notes.some((note) => note.includes("targetable component")));

  const soldier = enemyRecords.find((entry) => entry.id === "enemy.soldier-a");
  const soldierCommon = soldier?.steals.find((slot) => slot.slot === "common");
  assert.ok(!soldierCommon?.sourceIds.includes("ffwiki-soldier-ix"));
  assert.match(soldierCommon?.note ?? "", /Final Fantasy Wiki lists Potion/);
  assert.ok([...soldier.steals.filter((s) => s.slot !== "common"), ...soldier.drops].filter((s) => s.itemId).every((s) => s.sourceIds.includes("ffwiki-soldier-ix")));

  const stroper = enemyRecords.find((entry) => entry.id === "enemy.stroper");
  const stroperRareSteal = stroper?.steals.find((slot) => slot.slot === "rare");
  const stroperRareDrop = stroper?.drops.find((slot) => slot.slot === "rare");
  assert.ok(!stroperRareSteal?.sourceIds.includes("ffwiki-stroper-ix"));
  assert.ok(!stroperRareDrop?.sourceIds.includes("ffwiki-stroper-ix"));
  assert.match(stroperRareSteal?.note ?? "", /Phoenix Pinion/);
  assert.match(stroperRareDrop?.note ?? "", /Ether/);
  assert.ok([...stroper.steals.filter((s) => s.slot !== "rare"), ...stroper.drops.filter((s) => s.slot !== "rare")].filter((s) => s.itemId).every((s) => s.sourceIds.includes("ffwiki-stroper-ix")));
});
test("Disc I ordinary loot tables cross-check all 32 agreeing enemies and preserve Serpion Rare Ether vs Nothing conflict", () => {
  const agreeingDisc1 = [
    ["enemy.dendrobium", "ffwiki-dendrobium"],
    ["enemy.fang-a", "ffwiki-fang-enemy"],
    ["enemy.goblin", "ffwiki-goblin"],
    ["enemy.plant-spider", "ffwiki-plant-spider"],
    ["enemy.cave-imp", "ffwiki-cave-imp"],
    ["enemy.flan-ice-cavern", "ffwiki-flan-ix"],
    ["enemy.wyerd", "ffwiki-wyerd"],
    ["enemy.carve-spider", "ffwiki-carve-spider"],
    ["enemy.mu", "ffwiki-mu"],
    ["enemy.python", "ffwiki-python"],
    ["enemy.ghost", "ffwiki-ghost"],
    ["enemy.vice", "ffwiki-vice"],
    ["enemy.skeleton", "ffwiki-skeleton"],
    ["enemy.axe-beak", "ffwiki-axe-beak"],
    ["enemy.bomb", "ffwiki-bomb-ix"],
    ["enemy.clipper", "ffwiki-clipper"],
    ["enemy.hedgehog-pie", "ffwiki-hedgehog-pie"],
    ["enemy.ironite", "ffwiki-ironite"],
    ["enemy.ladybird", "ffwiki-ladybug"],
    ["enemy.mandragora", "ffwiki-mandragora"],
    ["enemy.axolotl", "ffwiki-axolotl"],
    ["enemy.gigan-toad-a", "ffwiki-gigan-toad"],
    ["enemy.hornet", "ffwiki-hornet"],
    ["enemy.lamia", "ffwiki-lamia"],
    ["enemy.type-a", "ffwiki-type-a"],
    ["enemy.basilisk", "ffwiki-basilisk"],
    ["enemy.magic-vice", "ffwiki-magic-vice"],
    ["enemy.mimic", "ffwiki-mimic"],
    ["enemy.lizard-man", "ffwiki-lizard-man"],
    ["enemy.nymph", "ffwiki-nymph"],
    ["enemy.sand-scorpion", "ffwiki-sand-scorpion"],
    ["enemy.yeti", "ffwiki-yeti"],
  ];
  for (const [enemyId, sourceId] of agreeingDisc1) {
    const record = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(record, `missing ${enemyId}`);
    assert.ok([...record.steals, ...record.drops].filter((slot) => slot.itemId).every((slot) => slot.sourceIds.includes(sourceId)), `${enemyId} missing ${sourceId}`);
  }
  const serpion = enemyRecords.find((entry) => entry.id === "enemy.serpion");
  const serpionRareSteal = serpion?.steals.find((slot) => slot.slot === "rare");
  assert.ok(!serpionRareSteal?.sourceIds.includes("ffwiki-serpion"));
  assert.match(serpionRareSteal?.note ?? "", /Final Fantasy Wiki lists Nothing/);
  assert.ok([...serpion.steals.filter((slot) => slot.slot !== "rare"), ...serpion.drops].filter((slot) => slot.itemId).every((slot) => slot.sourceIds.includes("ffwiki-serpion")));
  const serpionRarePath = itemAcquisitionPaths.find((entry) => entry.id === "item-path.disc-1.exploring-lindblum-kingdom.field-serpion-ether-rare-steal");
  assert.ok(serpionRarePath && !serpionRarePath.sourceIds.includes("ffwiki-serpion"));
  const singleSourceItemSlots = enemyRecords.flatMap((enemy) => [
    ...enemy.steals.map((slot) => ({ enemyId: enemy.id, method: "steal", slot })),
    ...enemy.drops.map((slot) => ({ enemyId: enemy.id, method: "drop", slot })),
  ]).filter(({ slot }) => slot.itemId && slot.sourceIds.length === 1);
  assert.equal(singleSourceItemSlots.length, 38);
});
test("remaining single-source boss stats stay single-source only where published tables omit the field", () => {
  const blackWaltz2 = enemyRecords.find((entry) => entry.id === "enemy.black-waltz-2");
  const ap = blackWaltz2?.stats.find((entry) => entry.field === "AP" && entry.value === 5);
  assert.equal(ap?.verification, "cross-checked");
  assert.ok(["gamefaqs-dali-71891", "ffwiki-black-waltz-2"].every((sourceId) => ap?.sourceIds.includes(sourceId)));

  const exactCour89ApClaims = [
    ["enemy.masked-man-opening", 0], ["enemy.prison-cage-vivi", 3], ["enemy.plant-brain", 5], ["enemy.deathguise", 0],
    ["enemy.goblin", 1], ["enemy.fang-a", 1], ["enemy.dendrobium", 2], ["enemy.flan-ice-cavern", 2], ["enemy.sand-golem-core", 0],
    ["enemy.bandersnatch", 2], ["enemy.whale-zombie", 3], ["enemy.grand-dragon", 3], ["enemy.land-worm", 3],
    ["enemy.antlion-kiera-desert", 1], ["enemy.grimlock", 2], ["enemy.tonberry", 4], ["enemy.hecteyes", 3],
    ["enemy.kraken-left-tentacle", 0], ["enemy.kraken-right-tentacle", 0],
  ];
  for (const [enemyId, value] of exactCour89ApClaims) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === "AP" && entry.value === value);
    assert.equal(claim?.verification, "cross-checked");
    assert.ok(claim?.sourceIds.includes("cour89-monster-index"));
  }

  for (const [arenaId, fieldId] of [
    ["enemy.griffin-treno-arena", "enemy.griffin"],
    ["enemy.catoblepas-treno-arena", "enemy.catoblepas"],
    ["enemy.behemoth-treno-arena", "enemy.memoria-behemoth-b"],
  ]) {
    const arenaMp = enemyRecords.find((entry) => entry.id === arenaId)?.stats.find((entry) => entry.field === "MP");
    const fieldMp = enemyRecords.find((entry) => entry.id === fieldId)?.stats.find((entry) => entry.field === "MP");
    assert.equal(arenaMp?.value, fieldMp?.value);
    assert.equal(arenaMp?.verification, "cross-checked");
  }
  assert.equal(enemyRecords.find((entry) => entry.id === "enemy.amdusias-treno-arena")?.stats.find((entry) => entry.field === "MP")?.verification, "cross-checked");
});
test("catalog-wide single-source stat boundaries stay limited to documented AP, friendly-form, arena-form, omitted-field, and FFWiki-only new-enemy claims", () => {
  const newlyAddedWikiOnlyEnemyIds = new Set([
    "enemy.type-c", "enemy.epitaph", "enemy.yan", "enemy.ring-leader",
    "enemy.bomb-prima-vista-stage",
  ]);
  const claims = enemyRecords.flatMap((enemy) => enemy.stats
    .filter((stat) => stat.verification === "single-source")
    .map((stat) => ({ enemy, stat })));
  const baselineClaims = claims.filter(({ enemy }) => !newlyAddedWikiOnlyEnemyIds.has(enemy.id));
  const newWikiOnlyClaims = claims.filter(({ enemy }) => newlyAddedWikiOnlyEnemyIds.has(enemy.id));
  const grouped = Object.fromEntries(Object.entries(Object.groupBy(baselineClaims, ({ enemy }) => `${enemy.kind}:${enemy.chapterId.split(".")[0]}`))
    .map(([key, entries]) => [key, entries.length]));
  assert.equal(baselineClaims.length, 17);
  assert.equal(newWikiOnlyClaims.length, 0);
  assert.ok(newWikiOnlyClaims.every(({ stat }) => stat.sourceIds.length === 1 && stat.sourceIds[0].startsWith("ffwiki-")));
  const ringLeader = enemyRecords.find((entry) => entry.id === "enemy.ring-leader");
  for (const [field, value] of [["level", 51], ["HP", 9569]]) {
    const claim = ringLeader?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.ring-leader ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-ring-leader", "jegged-bestiary-ring-leader", "cour89-ring-leader"]);
  }
  for (const [field, value] of [["MP", 2030], ["EXP", 18816], ["Gil", 1868]]) {
    const claim = ringLeader?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.ring-leader ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-ring-leader", "ign-ring-leader", "cour89-ring-leader"]);
  }
  const typeC = enemyRecords.find((entry) => entry.id === "enemy.type-c");
  for (const [field, value] of [["level", 13], ["HP", 623], ["MP", 447]]) {
    const claim = typeC?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.type-c ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-type-c", "gamefaqs-return-to-alexandria-71891", "cour89-type-c"]);
  }
  for (const [field, value] of [["EXP", 629], ["Gil", 336]]) {
    const claim = typeC?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.type-c ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-type-c", "game8-type-c", "cour89-type-c"]);
  }
  const epitaph = enemyRecords.find((entry) => entry.id === "enemy.epitaph");
  for (const [field, value] of [["level", 32], ["HP", 3732], ["MP", 300], ["EXP", 0], ["Gil", 0]]) {
    const claim = epitaph?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.epitaph ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-epitaph", "jegged-bestiary-epitaph", "cour89-epitaph"]);
  }
  assert.equal(epitaph?.stats.some((entry) => entry.field === "AP"), false);
  const normalYan = enemyRecords.find((entry) => entry.id === "enemy.yan");
  for (const [field, value] of [["level", 72], ["HP", 19465], ["MP", 3378], ["EXP", 42673], ["Gil", 2218]]) {
    const claim = normalYan?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.yan ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-yan", "jegged-bestiary-yan", "cour89-yan"]);
  }
  assert.equal(normalYan?.stats.some((entry) => entry.field === "AP"), false);
  const friendlyYan = enemyRecords.find((entry) => entry.id === "enemy.friendly-yan");
  for (const [field, value] of [["level", 61], ["MP", 2588], ["EXP", 0], ["Gil", 0]]) {
    const claim = friendlyYan?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.friendly-yan ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-yan", "cour89-friendly-yan", "jinsoku-friendly-yan"]);
  }
  const friendlyYanHp = friendlyYan?.stats.find((entry) => entry.field === "HP" && entry.value === 65535);
  assert.equal(friendlyYanHp?.verification, "disputed");
  assert.deepEqual(friendlyYanHp?.sourceIds, ["ffwiki-yan", "opatil-friendly-creature-stats"]);
  assert.ok(friendlyYan?.stats.some((entry) => entry.field === "HP" && entry.value === 13486 && entry.verification === "disputed" && entry.sourceIds.includes("drslice-friendly-yan")));
  assert.ok(friendlyYan?.stats.some((entry) => entry.field === "HP" && entry.value === 0 && entry.verification === "disputed" && entry.sourceIds.includes("jinsoku-friendly-yan")));
  assert.match(friendlyYan?.notes.join(" ") ?? "", /Jinsoku lists 0.*Cour89 leaves the field blank/s);
  const armodullahan = enemyRecords.find((entry) => entry.id === "enemy.armodullahan");
  for (const [field, value] of [["level", 13], ["MP", 4598], ["Gil", 474]]) {
    const claim = armodullahan?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.armodullahan ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-armodullahan", "ign-armodullahan", "cour89-armodullahan"]);
  }
  assert.deepEqual(armodullahan?.stats.filter((entry) => entry.field === "HP").map((entry) => [entry.value, entry.verification]), [[818, "disputed"], [819, "disputed"]]);
  assert.deepEqual(armodullahan?.stats.filter((entry) => entry.field === "EXP").map((entry) => [entry.value, entry.verification]), [[809, "disputed"], [0, "disputed"]]);
  assert.ok(armodullahan?.steals.filter((slot) => slot.itemId).every((slot) => slot.sourceIds.includes("cour89-armodullahan")));
  assert.deepEqual(grouped, {
    "ordinary:disc-1": 9,
    "ordinary:disc-2": 4,
    "ordinary:disc-3": 3,
    "ordinary:disc-4": 1,
  });
  const friendlyJabberwock = enemyRecords.find((entry) => entry.id === "enemy.friendly-jabberwock");
  for (const [field, value] of [["level", 31], ["MP", 1042], ["EXP", 0], ["Gil", 0]]) {
    const claim = friendlyJabberwock?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.friendly-jabberwock ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-jabberwock", "drslice-friendly-jabberwock", "cour89-friendly-jabberwock", "jinsoku-friendly-jabberwock", "opatil-friendly-creature-stats"]);
  }
  assert.deepEqual(friendlyJabberwock?.stats.filter((entry) => entry.field === "HP").map((entry) => [entry.value, entry.verification]), [[3582, "disputed"], [0, "disputed"], [65535, "disputed"]]);
  const friendlyJabberwockAp = friendlyJabberwock?.stats.find((entry) => entry.field === "AP" && entry.value === 40);
  assert.equal(friendlyJabberwockAp?.verification, "cross-checked");
  assert.deepEqual(friendlyJabberwockAp?.sourceIds, ["gamefaqs-friendly-creatures-71891", "jegged-friendly-monsters"]);
  const friendlyFeatherCircle = enemyRecords.find((entry) => entry.id === "enemy.friendly-feather-circle");
  for (const [field, value] of [["level", 29], ["MP", 994], ["EXP", 0], ["Gil", 0]]) {
    const claim = friendlyFeatherCircle?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `enemy.friendly-feather-circle ${field}`);
    assert.deepEqual(claim?.sourceIds, ["ffwiki-feather-circle", "drslice-friendly-feather-circle", "cour89-friendly-feather-circle", "jinsoku-friendly-feather-circle", "opatil-friendly-creature-stats"]);
  }
  assert.deepEqual(friendlyFeatherCircle?.stats.filter((entry) => entry.field === "HP").map((entry) => [entry.value, entry.verification]), [[3298, "disputed"], [0, "disputed"], [65535, "disputed"]]);
  const friendlyFeatherCircleAp = friendlyFeatherCircle?.stats.find((entry) => entry.field === "AP" && entry.value === 30);
  assert.equal(friendlyFeatherCircleAp?.verification, "cross-checked");
  assert.deepEqual(friendlyFeatherCircleAp?.sourceIds, ["gamefaqs-friendly-creatures-71891", "jegged-friendly-monsters"]);
  for (const [enemyId, value] of [["enemy.friendly-ladybird", 20], ["enemy.friendly-yeti", 20], ["enemy.friendly-mu", 10], ["enemy.friendly-ghost", 10], ["enemy.friendly-garuda", 40]]) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((entry) => entry.field === "AP" && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `${enemyId} AP`);
    assert.ok(claim?.sourceIds.includes("rpgclassics-friendly-monsters"), `${enemyId} AP omits RPGClassics`);
  }
  assert.deepEqual(baselineClaims.filter(({ stat }) => stat.field !== "AP").map(({ enemy, stat }) => `${enemy.id}:${stat.field}=${stat.value}`).sort(), []);
});







test("Nova Dragon preparation protects the one-time steal attempt without inventing a party level", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.nova-dragon");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-4.second-battle-of-iifa-tree");
  const setupStep = chapter?.sections.find((entry) => entry.id === "second-iifa-final-preparation")
    ?.steps.find((entry) => entry.id === "second-iifa-equipment-check");
  const guidance = enemy?.preparationGuidance;
  const sourceIds = ["gamefaqs-second-battle-iifa-tree-71891", "jegged-memoria-nova-dragon"];

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 67);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 67 as Nova Dragon's enemy stat, not a party-level target/);
  assert.match(guidance.levelRationale, /54,941 from GameFAQs and 54,940 from Jegged/);
  assert.match(guidance.optionalGrinding, /No reviewed route sets a Nova Dragon party-level target/);
  assert.match(guidance.setupAdvice, /Ribbons absorb both elements/);
  assert.match(guidance.setupAdvice, /Protect Rings reduce elemental damage by 50%/);
  assert.match(guidance.setupAdvice, /Grand Armor is needed and no Mythril Sword was retained/);
  assert.match(guidance.setupAdvice, /Sleep is useful during steals/);
  assert.match(guidance.setupAdvice, /Silence, Darkness, and Slow/);
  assert.match(guidance.setupAdvice, /keep Wind protection equipped/);
  assert.match(guidance.setupAdvice, /Ice attacks and Bird Killer are optional/);
  for (const value of [54941, 54940]) {
    assert.equal(enemy.stats.find((entry) => entry.field === "HP" && entry.value === value)?.verification, "disputed");
  }
  assert.match(setupStep?.detail ?? "", /Level 67 is Nova Dragon's enemy stat/);
  assert.match(setupStep?.detail ?? "", /Ribbons absorb both Wind and Water/);
  assert.match(setupStep?.detail ?? "", /no party-level target or extra-grinding requirement/);
  for (const sourceId of sourceIds) {
    assert.ok(guidance.sourceIds.includes(sourceId));
    assert.ok(enemy.sourceIds.includes(sourceId));
    assert.ok(sources.some((source) => source.id === sourceId));
  }
});

test("Memoria enemy pools link source-listed Quina Blue Magic teachers", () => {
  const mainPool = enemyEncounters.find((entry) => entry.id === "encounter.memoria.main-and-late-enemy-pool");
  const guardianPool = enemyEncounters.find((entry) => entry.id === "encounter.memoria.guardian-reanimation-pool");
  assert.deepEqual(mainPool?.formation.map((member) => member.enemyId), [
    "enemy.memoria-ash", "enemy.memoria-chimera", "enemy.memoria-iron-man", "enemy.veteran", "enemy.memoria-behemoth-b", "enemy.memoria-stilva",
  ]);
  assert.deepEqual(guardianPool?.formation.map((member) => member.enemyId), [
    "enemy.memoria-maliris-b", "enemy.tiamat-crystal-world", "enemy.memoria-kraken-b", "enemy.memoria-lich-b",
  ]);
  assert.match(mainPool?.notes.join(" ") ?? "", /not a claim that every enemy shares a formation/);
  assert.match(guardianPool?.notes.join(" ") ?? "", /table\/prose loot conflict remains unresolved/);

  const teacherExpectations = [
    ["enemy.memoria-ash", "Ash", "Doom", "disc-4.memoria"],
    ["enemy.memoria-behemoth-b", "Behemoth [B]", "Angel's Snack", "disc-4.memoria"],
    ["enemy.memoria-chimera", "Chimera", "Frost", "disc-4.memoria"],
    ["enemy.memoria-stilva", "Stilva", "Auto-Life", "disc-4.memoria"],
    ["enemy.memoria-kraken-b", "Kraken [B]", "Frost", "disc-4.memoria"],
    ["enemy.memoria-lich-b", "Lich [B]", "LV5 Death", "disc-4.memoria"],
    ["enemy.memoria-maliris-b", "Maliris [B]", "Mustard Bomb", "disc-4.memoria"],
  ];
  for (const [enemyId, enemyName, spellName, chapterId] of teacherExpectations) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    const spell = blueMagicMastery.find((entry) => entry.abilityName === spellName);
    assert.ok(enemy?.blueMagic.some((entry) => entry.name === spellName && entry.command === "Eat"), `${enemyName} should teach ${spellName}`);
    assert.ok(enemy?.routeObjectiveIds.includes("disc-4.memoria.quina-blue-magic"));
    assert.ok(spell?.teachers.some((teacher) => teacher.enemyName === enemyName && teacher.chapterId === chapterId));
  }

  const veteran = enemyRecords.find((entry) => entry.id === "enemy.veteran");
  assert.ok(veteran?.blueMagic.some((skill) => skill.name === "Doom" && skill.additionalTeacherLocations?.some((location) => location.chapterId === "disc-4.memoria")));
  const memoriaChapter = walkthroughChapters.find((entry) => entry.areaId === "disc-4.memoria");
  const routeSection = memoriaChapter?.sections.find((section) => section.id === "memoria-gate-to-space-and-lich");
  const routeStep = routeSection?.steps.find((step) => step.id === "memoria-quina-main-and-late-teachers");
  assert.match(routeStep?.text ?? "", /Behemoth \[B\].*Angel's Snack.*Stilva.*Auto-Life/);
  assert.ok(routeStep?.objectiveIds.includes("disc-4.memoria.quina-blue-magic"));
});

test("Memoria and final-boss preparation covers every remaining boss without flattening sourced level benchmarks", () => {
  const cases = [
    { enemyId: "enemy.maliris", encounterId: "encounter.memoria.maliris", chapterId: "disc-4.memoria", level: 72, stepId: "memoria-maliris-steals", sectionId: "memoria-maliris", setup: /Fire resistance or absorption and Body Temp/, sources: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon"] },
    { enemyId: "enemy.tiamat-memoria", encounterId: "encounter.memoria.tiamat", chapterId: "disc-4.memoria", level: 72, stepId: "memoria-tiamat-steals", sectionId: "memoria-time-interval-and-tiamat", setup: /do not attack a floating character/, sources: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon"] },
    { enemyId: "enemy.hades", encounterId: "encounter.memoria.hades", chapterId: "disc-4.memoria", level: 92, stepId: "memoria-hades", sectionId: "memoria-ruins-and-hades", setup: /nullifies or absorbs Shadow/, sources: ["gamefaqs-master-synthesist-71891"] },
    { enemyId: "enemy.kraken-memoria", encounterId: "encounter.memoria.kraken", chapterId: "disc-4.memoria", level: 72, stepId: "memoria-kraken-steals", sectionId: "memoria-kraken", setup: /Avoid Lightning that strikes the body and both tentacles/, sources: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon", "gamerguides-memoria-kraken"] },
    { enemyId: "enemy.lich-memoria", encounterId: "encounter.memoria.lich", chapterId: "disc-4.memoria", level: 71, stepId: "memoria-lich-steals", sectionId: "memoria-gate-to-space-and-lich", setup: /Locomotion, Antibody, Devil Killer/, sources: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon"] },
    { enemyId: "enemy.deathguise", encounterId: "encounter.memoria.deathguise", chapterId: "disc-4.memoria", level: 74, stepId: "memoria-deathguise-preparation", sectionId: "memoria-crystal-world-and-deathguise", setup: /Wind protection and keep HP high after the opening Meteor/, sources: ["gamefaqs-memoria-71891", "jegged-crystal-world"] },
    { enemyId: "enemy.trance-kuja", encounterId: "encounter.final-battle.trance-kuja", chapterId: "disc-4.the-final-battle", level: 76, stepId: "final-battle-final-save", setup: /remove Auto-Reflect to avoid provoking Flare Star/, sources: ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown", "rpgclassics-memoria"] },
    { enemyId: "enemy.necron", encounterId: "encounter.final-battle.necron", chapterId: "disc-4.the-final-battle", level: 69, stepId: "final-battle-necron-loadout", setup: /Magic Tag cures Zombie/, sources: ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown", "rpgclassics-memoria"] },
  ];

  for (const entry of cases) {
    const enemy = enemyRecords.find((candidate) => candidate.id === entry.enemyId);
    const encounter = enemyEncounters.find((candidate) => candidate.id === entry.encounterId);
    const chapter = walkthroughChapters.find((candidate) => candidate.areaId === entry.chapterId);
    const section = entry.sectionId ? chapter?.sections.find((candidate) => candidate.id === entry.sectionId) : undefined;
    const step = chapter?.sections.flatMap((section) => section.steps).find((candidate) => candidate.id === entry.stepId);
    const guidance = enemy?.preparationGuidance;

    assert.ok(enemy, `missing ${entry.enemyId}`);
    assert.ok(encounter, `missing ${entry.encounterId}`);
    assert.ok(guidance, `${entry.enemyId} needs preparation guidance`);
    assert.ok(encounter.formation.some((member) => member.enemyId === entry.enemyId && member.quantity === 1));
    assert.equal(enemy.stats.find((claim) => claim.field === "level")?.value, entry.level);
    if (entry.enemyId !== "enemy.hades" && entry.enemyId !== "enemy.necron") assert.equal(guidance.suggestedLevelRange, undefined);
    assert.match(guidance.levelRationale, new RegExp(`Level ${entry.level}.*enemy stat`));
    assert.match(guidance.optionalGrinding, /party-level target/);
    assert.match(guidance.setupAdvice, entry.setup);
    assert.ok(step, `missing walkthrough preparation step ${entry.stepId}`);
    if (entry.sectionId) assert.strictEqual(section?.preparationGuidance, guidance, `${entry.enemyId} and ${entry.sectionId} must share one preparation record`);
    assert.match(`${step.text} ${step.detail ?? ""}`, new RegExp(`Level ${entry.level}`));
    for (const sourceId of entry.sources) {
      assert.ok(guidance.sourceIds.includes(sourceId), `${entry.enemyId} guidance omits ${sourceId}`);
      assert.ok(enemy.sourceIds.includes(sourceId), `${entry.enemyId} record omits ${sourceId}`);
      assert.ok(sources.some((source) => source.id === sourceId), `missing source ${sourceId}`);
    }
  }

  const hades = enemyRecords.find((entry) => entry.id === "enemy.hades");
  const hadesSection = walkthroughChapters.find((entry) => entry.areaId === "disc-4.memoria")?.sections
    .find((section) => section.id === "memoria-ruins-and-hades");
  assert.deepEqual(hades?.preparationGuidance?.suggestedLevelRange, { min: 60, max: 70 });
  assert.equal(hades?.preparationGuidance?.suggestedLevelSubject, "the party");
  assert.match(hades?.preparationGuidance?.levelRationale ?? "", /55,535 HP/);
  assert.match(hades?.preparationGuidance?.levelRationale ?? "", /65,535 HP/);
  assert.match(hades?.preparationGuidance?.levelRationale ?? "", /optional benchmark has a cross-source lower bound/);
  assert.match(hades?.preparationGuidance?.levelRationale ?? "", /not a requirement or proven minimum/);
  assert.match(hades?.preparationGuidance?.levelRationale ?? "", /platform or build/);
  for (const sourceId of ["cavesofnarshe-hades", "ffonline-hades-optional-boss", "game8-jp-hades", "kamigame-hades", "game-dog-leveling-guide", "icksmehl-boss-guide-part-4"]) {
    assert.ok(hades?.preparationGuidance?.sourceIds.includes(sourceId), `Hades guidance omits ${sourceId}`);
    assert.ok(hadesSection?.sourceIds.includes(sourceId), `Hades walkthrough section omits ${sourceId}`);
  }
  for (const [field, value] of [["level", 92], ["MP", 9999], ["EXP", 65535], ["AP", 30], ["Gil", 9638]]) {
    const claim = hades?.stats.find((entry) => entry.field === field && entry.value === value);
    assert.equal(claim?.verification, "cross-checked", `Hades ${field} should be cross-checked`);
    assert.ok(["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades", "ffonline-hades-optional-boss"].every((id) => claim?.sourceIds.includes(id)));
  }
  assert.equal(hades?.strategies.some((strategy) => strategy.title === "Steal before finishing the fight" && strategy.sourceIds.includes("ffonline-hades-optional-boss")), false);
  assert.ok(enemyRecords.find((entry) => entry.id === "enemy.deathguise")?.preparationGuidance?.sourceIds.includes("rpgclassics-memoria"));
  assert.ok(walkthroughChapters.find((entry) => entry.areaId === "disc-4.memoria")?.sections
    .find((section) => section.id === "memoria-crystal-world-and-deathguise")?.sourceIds.includes("rpgclassics-memoria"));
  assert.match(sources.find((entry) => entry.id === "game8-jp-hades")?.notes ?? "", /optional benchmark with a cross-source lower bound/);
  assert.match(sources.find((entry) => entry.id === "kamigame-hades")?.notes ?? "", /average party level of 60 or more/);
  assert.match(sources.find((entry) => entry.id === "icksmehl-boss-guide-part-4")?.notes ?? "", /Level 60\/low-level passage is for Yadis \(Ozma\), not Hades/);
  const necron = enemyRecords.find((entry) => entry.id === "enemy.necron");
  const necronSection = walkthroughChapters.find((entry) => entry.areaId === "disc-4.the-final-battle")?.sections
    .find((section) => section.id === "final-battle-necron-preparation");
  assert.deepEqual(necron?.preparationGuidance?.suggestedLevelRange, { min: 60, max: 65 });
  assert.equal(necron?.preparationGuidance?.suggestedLevelSubject, "the party");
  assert.match(necron?.preparationGuidance?.levelRationale ?? "", /reports overlap at 60, while only Game8 gives the upper end of 65/);
  assert.match(necron?.preparationGuidance?.levelRationale ?? "", /not a tested minimum/);
  assert.ok(["game8-jp-necron", "kamigame-necron", "game-dog-leveling-guide"].every((sourceId) => necron?.preparationGuidance?.sourceIds.includes(sourceId)));
  assert.ok(necron?.preparationGuidance?.sourceIds.every((sourceId) => necronSection?.sourceIds.includes(sourceId)));
  assert.match(sources.find((entry) => entry.id === "game8-jp-necron")?.notes ?? "", /every party member be around Level 60–65/);
  assert.match(sources.find((entry) => entry.id === "kamigame-necron")?.notes ?? "", /average party level of at least 60/);
  assert.match(sources.find((entry) => entry.id === "game-dog-leveling-guide")?.notes ?? "", /Level 55–60 for the final boss \(Necron\)/);
  for (const [enemyId, values] of [
    ["enemy.hades", [55535, 65535]],
    ["enemy.maliris", [56497, 59497]],
    ["enemy.tiamat-memoria", [56497, 59494]],
    ["enemy.kraken-memoria", [55536, 59496]],
    ["enemy.trance-kuja", [55536, 55535]],
  ]) {
    const enemy = enemyRecords.find((entry) => entry.id === enemyId);
    for (const value of values) assert.equal(enemy?.stats.find((claim) => claim.field === "HP" && claim.value === value)?.verification, "disputed");
  }
});

test("Hilgigars preparation keeps Kamigame's optional level benchmark source-scoped", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.hilgigars");
  const guidance = enemy?.preparationGuidance;
  const source = sources.find((entry) => entry.id === "kamigame-hilgigars");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-2.conde-petie-mountain-path")
    ?.sections.find((entry) => entry.id === "mountain-path-hilgigars-and-stones");
  const prepStep = section?.steps.find((entry) => entry.id === "mountain-path-encounters-and-boss-prep");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Lv\. 21 or higher/);
  assert.match(guidance.levelRationale, /higher range is uncorroborated/);
  assert.match(guidance.levelRationale, /Level 28 is the enemy's stat/);
  assert.match(guidance.optionalGrinding, /Excalibur II or low-experience route/);
  assert.ok(guidance.sourceIds.includes("kamigame-hilgigars"));
  assert.ok(guidance.sourceIds.includes("gamefaqs-conde-petie-mountain-path-71891"));
  assert.ok(enemy.sourceIds.includes("kamigame-hilgigars"));
  assert.match(source?.notes ?? "", /platform or game build/);
  assert.ok(section?.sourceIds.includes("kamigame-hilgigars"));
  assert.match(prepStep?.text ?? "", /Japanese guides suggest Lv\. 21\+ or Lv\. 25–28 as optional benchmarks/);
  assert.match(prepStep?.detail ?? "", /Neither page identifies its platform\/build/);
  assert.match(prepStep?.detail ?? "", /Excalibur II or low-experience route/);
});

test("Soulcage preparation explains the opening LV5 Death without inventing a party level", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.soulcage");
  const guidance = enemy?.preparationGuidance;
  const source = sources.find((entry) => entry.id === "kamigame-soulcage");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-2.iifa-tree")
    ?.sections.find((entry) => entry.id === "iifa-tree-elevator-bottom");
  const prepStep = section?.steps.find((entry) => entry.id === "iifa-tree-boss-preparation");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 26/);
  assert.match(guidance.levelRationale, /Neither provides a general party target/);
  assert.match(guidance.levelRationale, /divisible by five/);
  assert.match(guidance.setupAdvice, /Body Temp/);
  assert.match(guidance.optionalGrinding, /Raise\/Life or Phoenix Down/);
  assert.match(guidance.optionalGrinding, /runs from other random encounters/);
  assert.ok(guidance.sourceIds.includes("kamigame-soulcage"));
  assert.ok(guidance.sourceIds.includes("gamefaqs-boss-guide-31490"));
  assert.ok(enemy.sourceIds.includes("kamigame-soulcage"));
  assert.match(source?.notes ?? "", /does not set a numeric party-level target/);
  assert.ok(section?.sourceIds.includes("kamigame-soulcage"));
  assert.match(prepStep?.detail ?? "", /LV5 Death KOs characters/);
  assert.match(guidance.levelRationale, /Level 26 is Soulcage's enemy stat/);
  assert.match(guidance.optionalGrinding, /encounter and EXP budget/);
});

test("Ralvurahva preparation scopes the party benchmark and Marcus grind to their sources", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.ralvurahva");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-treno-71891");
  const gamerGuides = sources.find((entry) => entry.id === "gamerguides-gargan-roo");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-2.journey-to-cleyra")
    ?.sections.find((entry) => entry.id === "gargan-roo-mognet-and-chests");
  const levelingStep = section?.steps.find((entry) => entry.id === "journey-cleyra-gargan-roo-optional-leveling");
  const rideStepIndex = section?.steps.findIndex((entry) => entry.id === "journey-cleyra-route-the-gargant") ?? -1;
  const levelingStepIndex = section?.steps.findIndex((entry) => entry.id === "journey-cleyra-gargan-roo-optional-leveling") ?? -1;
  const checkpointGuidance = section?.preparationGuidance;

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 13 is the enemy stat/);
  assert.match(guidance.levelRationale, /Lv\. 12–13 advice is a single-source optional stopping point for the earlier Gargan Roo segment/);
  assert.match(guidance.difficultyAssessment ?? "", /characterizes the fight as simple/);
  assert.match(guidance.difficultyAssessment ?? "", /subjective, single-source/);
  assert.match(guidance.optionalGrinding, /GameFAQs says Marcus's stat gains transfer/);
  assert.match(guidance.optionalGrinding, /his level does not/);
  assert.match(guidance.optionalGrinding, /not gameplay-tested here or confirmed across releases/);
  assert.match(guidance.optionalGrinding, /timer\/low-EXP plan/);
  assert.match(guidance.setupAdvice, /Antibody on Dagger and Steiner/);
  assert.match(guidance.setupAdvice, /Marcus remains vulnerable to Poison/);
  assert.ok(["gamefaqs-treno-71891", "gamerguides-gargan-roo"].every((id) => guidance.sourceIds.includes(id)));
  assert.ok(guidance.sourceIds.every((id) => enemy.sourceIds.includes(id)));
  assert.match(gamefaqs?.notes ?? "", /Marcus's stat growth transfers/);
  assert.match(gamerGuides?.notes ?? "", /Lv\. 12–13/);
  assert.match(gamerGuides?.notes ?? "", /stat-transfer behavior is not specified by release or build/);
  assert.ok(section?.sourceIds.includes("gamefaqs-treno-71891"));
  assert.ok(section?.sourceIds.includes("gamerguides-gargan-roo"));
  assert.ok(section?.sourceIds.includes("gamefaqs-perfect-game-41181"));
  assert.ok(levelingStepIndex >= 0 && rideStepIndex > levelingStepIndex);
  assert.deepEqual(checkpointGuidance?.suggestedLevelRange, { min: 12, max: 13 });
  assert.equal(checkpointGuidance?.suggestedLevelSubject, "Dagger, Steiner, and Marcus at this checkpoint (basis unspecified)");
  assert.match(checkpointGuidance?.levelRationale ?? "", /does not say whether the number is an average or a target for each member/);
  assert.match(checkpointGuidance?.optionalGrinding ?? "", /two-Crawler formation.*best experience encounter/);
  assert.ok(checkpointGuidance?.sourceIds.every((id) => section?.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(levelingStep?.text ?? "", /two-Crawler formation.*level range above/);
  assert.match(levelingStep?.detail ?? "", /not gameplay-tested here or confirmed across releases/);
  assert.match(levelingStep?.detail ?? "", /Excalibur II\/low-EXP route/);
});

test("Ark preparation cross-checks optional party advice and distinguishes it from enemy Level 38", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.ark");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-ark-prep-29957");
  const kamigame = sources.find((entry) => entry.id === "kamigame-ark");
  const gameDog = sources.find((entry) => entry.id === "game-dog-ark-boss");
  const gamerGuides = sources.find((entry) => entry.id === "gamerguides-oeilvert");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-3.forgotten-continent")
    ?.sections.find((entry) => entry.id === "oeilvert-ark-preparation");
  const prepStep = section?.steps.find((entry) => entry.id === "oeilvert-ark-preparation");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.strictEqual(section?.preparationGuidance, guidance);
  assert.ok(guidance.sourceIds.every((sourceId) => section?.sourceIds.includes(sourceId)));
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 38);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 38 is its enemy stat/);
  assert.match(guidance.levelRationale, /party members around Lv\. 30/);
  assert.match(guidance.levelRationale, /Lv\. 30 or higher/);
  assert.match(guidance.levelRationale, /optional around-30 benchmark/);
  assert.match(guidance.levelRationale, /uncorroborated outlier and exclude it/);
  assert.match(guidance.difficultyAssessment ?? "", /subjective and setup-dependent/);
  assert.match(guidance.optionalGrinding, /Kamigame suggests optional leveling inside Oeilvert/);
  assert.match(guidance.optionalGrinding, /Excalibur II timer/);
  assert.match(guidance.setupAdvice, /anti-magic seal/);
  assert.match(guidance.setupAdvice, /Reis's Wind or Amarant's Chakra/);
  assert.ok(["gamefaqs-ark-prep-29957", "kamigame-ark", "game-dog-ark-boss", "gamerguides-oeilvert", "gamefaqs-boss-guide-31490"]
    .every((id) => guidance.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(gamefaqs?.notes ?? "", /filed under Nintendo Switch.*PlayStation walkthrough/);
  assert.match(gamefaqs?.notes ?? "", /not a verified minimum/);
  assert.match(kamigame?.notes ?? "", /party members around Lv\. 30/);
  assert.match(gameDog?.notes ?? "", /Lv\. 35–40.*enemy Level 40.*anti-magic seal/);
  assert.match(gameDog?.notes ?? "", /exclude it from the party benchmark/);
  assert.match(gamerGuides?.notes ?? "", /no party-level target/);
  assert.ok(section?.sourceIds.includes("gamefaqs-ark-prep-29957"));
  assert.ok(section?.sourceIds.includes("kamigame-ark"));
  assert.ok(section?.sourceIds.includes("game-dog-ark-boss"));
  assert.ok(section?.sourceIds.includes("gamerguides-oeilvert"));
  assert.match(prepStep?.text ?? "", /party members around Lv\. 30.*optional Lv\. 30\+ advice; neither is a required target/);
  assert.match(prepStep?.detail ?? "", /Level 38 is an enemy stat/);
  assert.match(prepStep?.detail ?? "", /Switch title but identifies itself as a PlayStation walkthrough/);
  assert.match(prepStep?.detail ?? "", /uncorroborated outlier.*anti-magic seal/);
  assert.match(prepStep?.detail ?? "", /preserve the selected Excalibur II timer\/EXP plan/);
});

test("Lani preparation distinguishes her enemy stat from party level and preserves Dagger-focused counterplay", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.lani");
  const guidance = enemy?.preparationGuidance;
  const gamefaqsBossGuide = sources.find((entry) => entry.id === "gamefaqs-boss-guide-31490");
  const gamerGuides = sources.find((entry) => entry.id === "gamerguides-fossil-roo");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-2.journey-to-outer-continent")
    ?.sections.find((entry) => entry.id === "fossil-roo-entrance-and-lani");
  const prepStepIndex = section?.steps.findIndex((entry) => entry.id === "fossil-roo-prepare") ?? -1;
  const fightStepIndex = section?.steps.findIndex((entry) => entry.id === "fossil-roo-lani-steals") ?? -1;
  const fightStep = section?.steps.find((entry) => entry.id === "fossil-roo-lani-steals");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 19);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 19 and 4,802 MP are cross-checked Lani enemy stats/);
  assert.match(guidance.levelRationale, /no standard party-level target/);
  assert.match(guidance.difficultyAssessment ?? "", /GameFAQs boss guide calls Lani Medium/);
  assert.match(guidance.difficultyAssessment ?? "", /Gamer Guides describes her as tough/);
  assert.match(guidance.difficultyAssessment ?? "", /subjective/);
  assert.match(guidance.optionalGrinding, /gives a party-level target/);
  assert.match(guidance.optionalGrinding, /Excalibur II timer plan/);
  assert.match(guidance.setupAdvice, /Dagger's HP/);
  assert.match(guidance.setupAdvice, /Chemist and Auto-Potion/);
  assert.match(guidance.setupAdvice, /Reflect/);
  assert.match(guidance.setupAdvice, /White Wind/);
  assert.match(guidance.setupAdvice, /Magic Hammer/);
  assert.ok(guidance.sourceIds.includes("gamefaqs-boss-guide-31490"));
  assert.ok(guidance.sourceIds.includes("gamerguides-fossil-roo"));
  assert.ok(guidance.sourceIds.every((id) => sources.some((source) => source.id === id)));
  assert.ok(gamefaqsBossGuide);
  assert.match(gamerGuides?.notes ?? "", /calls the fight tough/);
  assert.match(gamerGuides?.notes ?? "", /no numeric party-level target/);
  assert.ok(section?.sourceIds.includes("gamefaqs-boss-guide-31490"));
  assert.ok(prepStepIndex >= 0 && fightStepIndex > prepStepIndex);
  assert.match(fightStep?.detail ?? "", /Medium while Gamer Guides calls it tough/);
  assert.match(fightStep?.detail ?? "", /Level 19 enemy stat is not a party target/);
});

test("Burmecia Beatrix preparation distinguishes disputed enemy stats and preserves survival and steal priorities", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.beatrix-burmecia");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-burmecia-71891");
  const jegged = sources.find((entry) => entry.id === "jegged-burmecia");
  const gamerGuides = sources.find((entry) => entry.id === "gamerguides-burmecia");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-1.burmecia")
    ?.sections.find((entry) => entry.id === "burmecia-beatrix-preparation");
  const prepStep = section?.steps.find((entry) => entry.id === "burmecia-palace-preparation");
  const fightStep = section?.steps.find((entry) => entry.id === "burmecia-beatrix-steals");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 14/);
  assert.match(guidance.levelRationale, /Level 16/);
  assert.match(guidance.levelRationale, /not party-level targets/);
  assert.match(guidance.difficultyAssessment ?? "", /Gamer Guides describes Beatrix as tough/);
  assert.match(guidance.difficultyAssessment ?? "", /subjective single-source/);
  assert.match(guidance.optionalGrinding, /do not prescribe a party-level target/);
  assert.match(guidance.setupAdvice, /Coral Ring absorbs Thunder Slash/);
  assert.match(guidance.setupAdvice, /Silk Shirt halves lightning damage/);
  assert.match(guidance.setupAdvice, /Vivi try Slow/);
  assert.match(guidance.setupAdvice, /Common Phoenix Down and Uncommon Chain Plate/);
  assert.match(guidance.setupAdvice, /Rare Mythril Sword is optional/);
  assert.match(guidance.setupAdvice, /tenth turn or at 0 HP/);
  assert.match(guidance.setupAdvice, /party at 1 HP/);
  assert.equal(section?.preparationGuidance, guidance);
  assert.ok(guidance.sourceIds.every((id) => section?.sourceIds.includes(id)));
  assert.ok(["gamefaqs-burmecia-71891", "jegged-burmecia", "gamerguides-burmecia", "cavesofnarshe-enemies"]
    .every((id) => guidance.sourceIds.includes(id) && enemy.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(gamefaqs?.notes ?? "", /tenth turn or 0 HP/);
  assert.match(jegged?.notes ?? "", /Coral Ring\/Silk Shirt lightning protection/);
  assert.match(gamerGuides?.notes ?? "", /subjective route language/);
  assert.ok(section?.sourceIds.includes("gamefaqs-burmecia-71891"));
  assert.ok(section?.sourceIds.includes("jegged-burmecia"));
  assert.match(prepStep?.text ?? "", /Coral Ring/);
  assert.match(prepStep?.detail ?? "", /enemy stats, not party targets/);
  assert.match(fightStep?.text ?? "", /Vivi try Slow/);
  assert.match(fightStep?.text ?? "", /Common Phoenix Down and Uncommon Chain Plate/);
});

test("Trance Kuja's sourced preparation is shared with the final-battle walkthrough checkpoint", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.trance-kuja");
  const guidance = enemy?.preparationGuidance;
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-4.the-final-battle")
    ?.sections.find((entry) => entry.id === "final-battle-commit");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(section?.preparationGuidance, guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 76 is Trance Kuja's enemy stat, not a party-level target/);
  assert.match(guidance.levelRationale, /55,536 from GameFAQs and 55,535 from Jegged/);
  assert.match(guidance.optionalGrinding, /No reviewed source sets a Trance Kuja party-level target/);
  assert.match(guidance.setupAdvice, /Include Zidane if you want Ether, White Robe, and Rebirth Ring/);
  assert.match(guidance.setupAdvice, /remove Auto-Reflect to avoid provoking Flare Star/);
  assert.ok(guidance.sourceIds.every((id) => section?.sourceIds.includes(id)));
  assert.ok(guidance.sourceIds.every((id) => sources.some((source) => source.id === id)));
});

test("Black Waltz 3's Summit Station guidance accounts for the rematch party and Freeze", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.black-waltz-3-rematch");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-journey-to-treno-71891");
  const jegged = sources.find((entry) => entry.id === "jegged-summit-station");
  const gamerGuides = sources.find((entry) => entry.id === "gamerguides-summit-station");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-2.journey-to-treno")
    ?.sections.find((entry) => entry.id === "journey-treno-black-waltz-3");
  const prepStep = section?.steps.find((entry) => entry.id === "journey-treno-black-waltz-3-preparation");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 9);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 9 is Black Waltz 3's enemy stat/);
  assert.match(guidance.levelRationale, /do not recommend a party level/);
  assert.match(guidance.difficultyAssessment ?? "", /subjective route assessments/);
  assert.match(guidance.optionalGrinding, /prescribes extra grinding/);
  assert.match(guidance.setupAdvice, /Dagger, Steiner, and Marcus/);
  assert.match(guidance.setupAdvice, /Black Waltz 3 does not target Dagger/);
  assert.match(guidance.setupAdvice, /Freeze prevents actions/);
  assert.match(guidance.setupAdvice, /physical hit while it remains active instantly KOs/);
  assert.match(guidance.setupAdvice, /wait for it to clear or use a Remedy/);
  assert.match(guidance.setupAdvice, /Darkness\/Blind/);
  assert.match(guidance.setupAdvice, /Marcus to try for Steepled Hat and Lightning Staff/);
  assert.match(guidance.setupAdvice, /Flame Staff if the early copy matters/);
  assert.ok(["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station", "strategywiki-summit-station"]
    .every((id) => guidance.sourceIds.includes(id) && enemy.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(gamefaqs?.notes ?? "", /Freeze's physical-hit KO risk/);
  assert.match(jegged?.notes ?? "", /without setting a party-level target/);
  assert.match(gamerGuides?.notes ?? "", /Dagger should Shell and heal Steiner\/Marcus/);
  assert.ok(section?.sourceIds.includes("gamefaqs-journey-to-treno-71891"));
  assert.ok(section?.sourceIds.includes("strategywiki-summit-station"));
  assert.match(prepStep?.text ?? "", /save and heal before boarding/);
  assert.match(prepStep?.text ?? "", /Marcus providing Steal/);
  assert.match(prepStep?.detail ?? "", /Level 9 is Black Waltz 3's enemy stat, not a party target/);
  assert.match(prepStep?.detail ?? "", /avoid physical attacks on a frozen character/);
});

test("Festival Zaghnol preparation separates enemy level from the timed winner route", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.zaghnol-hunt");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-hunt-minigame-71891");
  const jegged = sources.find((entry) => entry.id === "jegged-lindblum");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-1.lindblum")
    ?.sections.find((entry) => entry.id === "lindblum-telescope-festival");
  const prepStep = section?.steps.find((entry) => entry.id === "lindblum-festival-preparation");
  const fightStep = section?.steps.find((entry) => entry.id === "lindblum-festival-zaghnol");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 9);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 9 is Zaghnol's Hunt enemy stat/);
  assert.match(guidance.levelRationale, /not a party-level recommendation/);
  assert.match(guidance.difficultyAssessment ?? "", /subjective, single-source/);
  assert.match(guidance.optionalGrinding, /12-minute Festival/);
  assert.match(guidance.setupAdvice, /Bandit and Beast Killer/);
  assert.match(guidance.setupAdvice, /Jump or healing while Zidane steals/);
  assert.match(guidance.setupAdvice, /about 4:30 left/);
  assert.match(guidance.setupAdvice, /Mythril Gloves and Needle Fork/);
  assert.match(guidance.setupAdvice, /weak to Water and halves Lightning/);
  assert.match(guidance.setupAdvice, /Zidane KO himself so Freya can land the final hit/);
  assert.match(guidance.setupAdvice, /KO Zidane and Freya/);
  assert.ok(guidance.sourceIds.includes("gamefaqs-hunt-minigame-71891"));
  assert.ok(guidance.sourceIds.includes("cavesofnarshe-hunt-enemies"));
  assert.ok(enemy.sourceIds.includes("jegged-lindblum"));
  assert.match(gamefaqs?.notes ?? "", /Level 9 row is the enemy stat/);
  assert.match(jegged?.notes ?? "", /no normal party-level recommendation/);
  assert.ok(section?.sourceIds.includes("gamefaqs-hunt-minigame-71891"));
  assert.match(prepStep?.text ?? "", /Bandit and Beast Killer/);
  assert.match(prepStep?.detail ?? "", /Level 9 is Zaghnol's enemy stat/);
  assert.match(fightStep?.detail ?? "", /weak to Water/);
  assert.match(fightStep?.detail ?? "", /Freya can Jump or heal/);
  assert.match(fightStep?.detail ?? "", /GameFAQs says Zidane usually needs to be KO/);
});

test("Opening Masked Man preparation covers the forced tutorial and source-backed steals", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.masked-man-opening");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-alexandria-71891");
  const jegged = sources.find((entry) => entry.id === "jegged-prima-vista");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-1.alexandria")
    ?.sections.find((entry) => entry.id === "tantalus-opening");
  const prepStep = section?.steps.find((entry) => entry.id === "masked-man-preparation");
  const stealStep = section?.steps.find((entry) => entry.id === "masked-man-steals");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 1);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 1 is the Masked Man's enemy stat/);
  assert.match(guidance.levelRationale, /no party-level recommendation/);
  assert.match(guidance.difficultyAssessment ?? "", /subjective route assessment/);
  assert.match(guidance.optionalGrinding, /no pre-fight battle or required grind/);
  assert.match(guidance.optionalGrinding, /no EXP or AP/);
  assert.match(guidance.setupAdvice, /collect 47 Gil and the Potion/);
  assert.match(guidance.setupAdvice, /all have Steal/);
  assert.match(guidance.setupAdvice, /Potion, Wrist, and Mage Masher/);
  assert.match(guidance.setupAdvice, /Ow/);
  assert.match(guidance.setupAdvice, /188/);
  assert.match(guidance.setupAdvice, /160/);
  assert.ok(["gamefaqs-alexandria-71891", "jegged-prima-vista", "rpgclassics-primavista"]
    .every((id) => guidance.sourceIds.includes(id) && enemy.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(gamefaqs?.notes ?? "", /all four party members can steal/);
  assert.match(jegged?.notes ?? "", /Level 1, 188 HP/);
  assert.ok(section?.sourceIds.includes("jegged-prima-vista"));
  assert.match(prepStep?.text ?? "", /not a party-level target/);
  assert.match(stealStep?.text ?? "", /all four characters can attempt steals/);
});

test("Crash Site Baku preparation keeps the solo duel, level guidance, and steal conflicts scoped", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.baku-crash-site");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-evil-forest-71891");
  const jegged = sources.find((entry) => entry.id === "jegged-evil-forest");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-1.evil-forest")
    ?.sections.find((entry) => entry.id === "prima-vista-wreckage");
  const fightStep = section?.steps.find((entry) => entry.id === "baku-wreckage-fight");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 2);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 2 is Baku's enemy stat/);
  assert.match(guidance.levelRationale, /no party-level recommendation/);
  assert.match(guidance.levelRationale, /Plant Brain battle, not Baku/);
  assert.match(guidance.optionalGrinding, /0 EXP, AP, and Gil/);
  assert.match(guidance.setupAdvice, /Potion from the chest/);
  assert.match(guidance.setupAdvice, /Mage Masher/);
  assert.match(guidance.setupAdvice, /60 HP/);
  assert.match(guidance.setupAdvice, /no Fire caster/);
  assert.ok(["gamefaqs-evil-forest-71891", "jegged-evil-forest", "gamefaqs-walkthrough-15690"]
    .every((id) => guidance.sourceIds.includes(id) && enemy.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.ok(enemy.sourceIds.includes("cour89-baku-crash-site") && sources.some((source) => source.id === "cour89-baku-crash-site"));
  for (const field of ["level", "HP", "MP", "EXP", "AP", "Gil"]) assert.ok(enemy.stats.find((entry) => entry.field === field && entry.value !== 160)?.sourceIds.includes("cour89-baku-crash-site"), `Baku ${field} omits Cour89`);
  assert.deepEqual(enemy.stats.find((entry) => entry.field === "HP" && entry.value === 160)?.sourceIds, ["gamefaqs-walkthrough-15690"]);
  assert.match(gamefaqs?.notes ?? "", /solo Zidane/);
  assert.match(jegged?.notes ?? "", /Rare Iron Sword \(6%\) per connected steal attempt/);
  assert.match(fightStep?.text ?? "", /Zidane's solo fight and a one-time steal window/);
  assert.match(guidance.levelRationale, /Level 2 is Baku's enemy stat/);
  assert.match(guidance.setupAdvice, /older FAQ estimates about 160/);
  assert.match(guidance.setupAdvice, /Jegged reports Rare at 6%/);
});

test("Treno Catoblepas arena profile and preparation keep single-source stats and Flactem steals scoped", () => {
  const arenaEnemy = enemyRecords.find((entry) => entry.id === "enemy.catoblepas-treno-arena");
  const fieldEnemy = enemyRecords.find((entry) => entry.id === "enemy.catoblepas");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.treno.catoblepas-challenge");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-3.card-tournament");
  const section = chapter?.sections.find((entry) => entry.id === "card-tournament-treno-sweep");
  const guidance = section?.preparationGuidance;

  assert.ok(arenaEnemy);
  assert.ok(fieldEnemy);
  assert.ok(encounter);
  assert.ok(guidance);
  assert.strictEqual(arenaEnemy.preparationGuidance, guidance);
  assert.equal(arenaEnemy.chapterId, "disc-3.card-tournament");
  assert.equal(encounter.kind, "boss");
  assert.deepEqual(encounter.formation, [{ enemyId: arenaEnemy.id, quantity: 1 }]);
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "level")?.value, 32);
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "level")?.verification, "cross-checked");
  assert.ok(["elitegrindlab-treno", "ffwiki-catoblepas"].every((id) => arenaEnemy.stats.find((entry) => entry.field === "level")?.sourceIds.includes(id)));
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "HP")?.value, 3727);
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "HP")?.verification, "cross-checked");
  assert.deepEqual(arenaEnemy.stats.filter((entry) => ["EXP", "AP", "Gil"].includes(entry.field)).map((entry) => [entry.field, entry.value]), [["EXP", 0], ["AP", 0], ["Gil", 0]]);
  assert.deepEqual(arenaEnemy.steals.map((slot) => [slot.slot, slot.itemId]), [
    ["common", "game-item.soft"],
    ["uncommon", "game-item.hi-potion"],
    ["semi-rare", "game-item.phoenix-pinion"],
    ["rare", "game-item.ether"],
  ]);
  assert.ok(arenaEnemy.drops.every((entry) => entry.itemId === null && entry.itemName === "Nothing"));
  assert.equal(fieldEnemy.stats.find((entry) => entry.field === "level")?.value, 32);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 32 and 3,727 HP/);
  assert.match(guidance.levelRationale, /cross-check the Treno arena Catoblepas/);
  assert.match(guidance.levelRationale, /does not establish a party-level target/);
  assert.match(guidance.optionalGrinding, /optional, one-time challenge/);
  assert.match(guidance.setupAdvice, /Jelly/);
  assert.match(guidance.setupAdvice, /Beast Killer/);
  assert.match(guidance.setupAdvice, /Coral Ring, Auto-Reflect, or Auto-Float/);
  assert.match(guidance.setupAdvice, /Soft, Hi-Potion, Phoenix Pinion, and Ether/);
  assert.ok(["gamefaqs-card-tournament-71891", "flactem-disc-3-treno", "elitegrindlab-treno"]
    .every((sourceId) => guidance.sourceIds.includes(sourceId) && section.sourceIds.includes(sourceId) && sources.some((source) => source.id === sourceId)));
});

test("Treno Amdusias is a distinct optional arena encounter with source-linked preparation", () => {
  const arenaEnemy = enemyRecords.find((entry) => entry.id === "enemy.amdusias-treno-arena");
  const storyEnemy = enemyRecords.find((entry) => entry.id === "enemy.amdusias-fixed");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.treno.amdusias-challenge");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-3.aerial-exploration")
    ?.sections.find((entry) => entry.id === "aerial-treno-amdusias-preparation");
  const step = section?.steps.find((entry) => entry.id === "aerial-treno-amdusias");
  const guidance = section?.preparationGuidance;
  const gameFAQs = sources.find((entry) => entry.id === "gamefaqs-weapon-shop-monsters-71891");

  assert.ok(arenaEnemy);
  assert.ok(storyEnemy);
  assert.ok(encounter);
  assert.ok(section);
  assert.ok(guidance);
  assert.strictEqual(arenaEnemy.preparationGuidance, guidance);
  assert.equal(arenaEnemy.chapterId, "disc-3.aerial-exploration");
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "level")?.value, 42);
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "level")?.verification, "cross-checked");
  assert.ok(["elitegrindlab-treno", "ffwiki-amdusias"].every((id) => arenaEnemy.stats.find((entry) => entry.field === "level")?.sourceIds.includes(id)));
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "HP")?.value, 6578);
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "HP")?.verification, "cross-checked");
  assert.deepEqual(arenaEnemy.stats.filter((entry) => ["EXP", "AP", "Gil"].includes(entry.field)).map((entry) => [entry.field, entry.value]), [["EXP", 0], ["AP", 0], ["Gil", 0]]);
  assert.deepEqual(arenaEnemy.steals, []);
  assert.ok(arenaEnemy.drops.every((entry) => entry.itemId === null && entry.itemName === "Nothing"));
  assert.ok(arenaEnemy.missableIds.includes("missable.disc-3.preparing-to-leave.amdasias-running-shoes"));
  assert.ok(arenaEnemy.cutoffIds.includes("cutoff.shimmering-island.disc-iii-departure"));
  assert.ok(storyEnemy.stats.some((entry) => entry.field === "level"));
  assert.equal(encounter.kind, "boss");
  assert.equal(encounter.formation[0]?.enemyId, arenaEnemy.id);
  assert.equal(encounter.formation[0]?.quantity, 1);
  assert.equal(step?.kind, "combat");
  assert.ok(step?.objectiveIds?.includes("disc-3.aerial-exploration.treno-return"));
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 42 and 6,578 HP/);
  assert.match(guidance.levelRationale, /Pandemonium story encounter remains a separate form/);
  assert.match(guidance.setupAdvice, /Sargatanas.*Soul Blade to Petrify/);
  assert.match(guidance.setupAdvice, /Dagger's single-target Silence or Blind/);
  assert.match(guidance.setupAdvice, /Quina's Bad Breath/);
  assert.ok(guidance.sourceIds.includes("elitegrindlab-treno"));
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId) && sources.some((source) => source.id === sourceId)));
  assert.match(gameFAQs?.notes ?? "", /no detailed arena stats or separate steal table/);
});

test("Treno Disc IV Behemoth arena profile preserves single-source stats and disputed EXP", () => {
  const arenaEnemy = enemyRecords.find((entry) => entry.id === "enemy.behemoth-treno-arena");
  const memoriaEnemy = enemyRecords.find((entry) => entry.id === "enemy.memoria-behemoth-b");
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.treno.behemoth-challenge");
  const guidance = arenaEnemy?.preparationGuidance;

  assert.ok(arenaEnemy);
  assert.ok(memoriaEnemy);
  assert.ok(encounter);
  assert.ok(guidance);
  assert.equal(arenaEnemy.chapterId, "disc-4.return-to-gaia");
  assert.equal(encounter.kind, "boss");
  assert.deepEqual(encounter.formation, [{ enemyId: arenaEnemy.id, quantity: 1 }]);
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "level")?.value, 71);
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "level")?.verification, "cross-checked");
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "HP")?.value, 24123);
  assert.equal(arenaEnemy.stats.find((entry) => entry.field === "HP")?.verification, "cross-checked");
  const expClaims = arenaEnemy.stats.filter((entry) => entry.field === "EXP");
  assert.equal(expClaims.find((entry) => entry.value === 53168)?.verification, "disputed");
  assert.ok(expClaims.find((entry) => entry.value === 53168)?.sourceIds.includes("elitegrindlab-treno"));
  assert.equal(expClaims.find((entry) => entry.value === 0)?.verification, "disputed");
  assert.ok(["gamefaqs-weapon-shop-monsters-71891", "ffwiki-behemoth"].every((id) => expClaims.find((entry) => entry.value === 0)?.sourceIds.includes(id)));
  assert.deepEqual(arenaEnemy.steals, []);
  assert.ok(arenaEnemy.drops.every((entry) => entry.itemId === null && entry.itemName === "Nothing"));
  assert.ok(arenaEnemy.routeObjectiveIds.includes("disc-4.return-to-gaia.behemoth"));
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 71 and 24,123 HP/);
  assert.match(guidance.levelRationale, /Do not use another Behemoth form/);
});

test("Iifa Tree Mistodon lower-route triggers preserve 1-2 formation ranges separately from the downhill pool", () => {
  const midpoint = enemyEncounters.find((entry) => entry.id === "encounter.iifa-tree-return.mistodon-kouryaku-midpoint");
  const finalTrigger = enemyEncounters.find((entry) => entry.id === "encounter.iifa-tree-return.mistodon-kouryaku-before-summoning-mound");
  const downhillPool = enemyEncounters.find((entry) => entry.id === "encounter.iifa-tree-return.mistodon-reported-downhill-pool");
  const mistodonA = enemyRecords.find((entry) => entry.id === "enemy.mistodon-a");

  assert.ok(midpoint);
  assert.ok(finalTrigger);
  assert.ok(downhillPool);
  assert.ok(mistodonA);
  for (const trigger of [midpoint, finalTrigger]) {
    assert.equal(trigger.kind, "fixed");
    assert.deepEqual(trigger.formation, [{ enemyId: "enemy.mistodon-a", quantity: null, quantityRange: { min: 1, max: 2 } }]);
    assert.ok(trigger.sourceIds.includes("ff9-kouryaku-disc2-iifa-tree"));
    assert.ok(mistodonA.encounterIds.includes(trigger.id));
  }
  assert.equal(downhillPool.kind, "random-pool");
  assert.deepEqual(downhillPool.formation, [{ enemyId: "enemy.mistodon-a", quantity: null }]);
});

test("Treno Griffin preparation keeps the enemy stat separate from optional Steiner benchmarks", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.griffin-treno-arena");
  const guidance = enemy?.preparationGuidance;
  const olderGameFAQs = sources.find((entry) => entry.id === "gamefaqs-boss-guide-37182");
  const jegged = sources.find((entry) => entry.id === "jegged-treno");
  const vgr = sources.find((entry) => entry.id === "vgr-no-spoiler-walkthrough");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-2.treno")
    ?.sections.find((entry) => entry.id === "treno-griffin-preparation");
  const fightStep = section?.steps.find((entry) => entry.id === "treno-griffin-arena");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.strictEqual(section?.preparationGuidance, guidance);
  assert.ok(guidance.sourceIds.every((sourceId) => section?.sourceIds.includes(sourceId)));
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 16);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 16 is the arena Griffin's enemy stat/);
  assert.match(guidance.levelRationale, /optional PlayStation benchmark/);
  assert.match(guidance.levelRationale, /Disc I/);
  assert.match(guidance.optionalGrinding, /No reviewed route establishes a required party level/);
  assert.match(guidance.optionalGrinding, /lower levels/);
  assert.match(guidance.setupAdvice, /Blood Sword/);
  assert.match(guidance.setupAdvice, /Gold Choker/);
  assert.match(guidance.setupAdvice, /Bird Killer/);
  assert.match(guidance.setupAdvice, /Auto-Reflect does not block Aero or Aera/);
  assert.doesNotMatch(guidance.setupAdvice, /Quina/);
  assert.ok(["gamefaqs-boss-guide-37182", "jegged-treno", "rpgclassics-treno-monsters", "vgr-no-spoiler-walkthrough"]
    .every((id) => guidance.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(olderGameFAQs?.notes ?? "", /Level 15–16/);
  assert.match(olderGameFAQs?.notes ?? "", /labels the Knight's House Griffin Disc I/);
  assert.match(jegged?.notes ?? "", /two or three hits even at lower levels/);
  assert.match(vgr?.notes ?? "", /Auto-Reflect does not block the spells/);
  assert.match(fightStep?.text ?? "", /choose one active fighter/);
  assert.match(fightStep?.detail ?? "", /The arena Griffin is Level 16/);
  assert.match(fightStep?.detail ?? "", /Only Steiner or Dagger can enter this Disc II solo duel/);
  assert.match(fightStep?.detail ?? "", /Aero and Aera, which bypass Auto-Reflect/);
  assert.ok(section?.sourceIds.includes("gamefaqs-boss-guide-37182"));
  assert.ok(section?.sourceIds.includes("vgr-no-spoiler-walkthrough"));
});

test("Treno's arena Griffin records no item drops apart from its fixed card reward", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.griffin-treno-arena");
  const slots = ["always", "common", "uncommon", "rare"];

  assert.ok(enemy);
  assert.deepEqual(enemy.drops.map((drop) => drop.slot), slots);
  assert.ok(enemy.drops.every((drop) => drop.itemId === null && drop.itemName === "Nothing"));
  assert.ok(enemy.drops.every((drop) => drop.sourceIds.includes("gamefaqs-weapon-shop-monsters-71891")));
  assert.ok(enemy.routeObjectiveIds.includes("disc-2.treno.griffin-challenge"));
});

test("Scarlet Hair preparation keeps Zidane's level open and preserves the movement-timing disagreement", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.scarlet-hair");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-return-to-madain-sari-71891");
  const jegged = sources.find((entry) => entry.id === "jegged-return-to-madain-sari");
  const gamerGuides = sources.find((entry) => entry.id === "gamerguides-revisiting-madain-sari");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-2.return-to-madain-sari")
    ?.sections.find((entry) => entry.id === "return-madain-scarlet-hair");
  const fightStep = section?.steps.find((entry) => entry.id === "return-madain-scarlet-steals");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 22);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.equal(guidance.confidence, "disputed");
  assert.match(guidance.levelRationale, /Scarlet Hair's cross-checked Level 22 is an enemy stat, not a Zidane target/);
  assert.match(guidance.levelRationale, /do not establish a required or recommended party-level range/);
  assert.match(guidance.optionalGrinding, /No reviewed standard route prescribes extra battles/);
  assert.match(guidance.setupAdvice, /Morrison's free healing/);
  assert.match(guidance.setupAdvice, /Man Eater and Counter if learned/);
  assert.match(guidance.setupAdvice, /Auto-Haste only if it fits/);
  assert.match(guidance.setupAdvice, /Common Ether and Uncommon Poison Knuckles/);
  assert.match(guidance.setupAdvice, /Gamer Guides recommends waiting/);
  assert.match(guidance.setupAdvice, /Jegged says attacks can still hit/);
  assert.ok(["gamefaqs-return-to-madain-sari-71891", "jegged-return-to-madain-sari", "gamerguides-revisiting-madain-sari"]
    .every((id) => guidance.sourceIds.includes(id) && enemy.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(gamefaqs?.notes ?? "", /equipping Man Eater and Counter/);
  assert.match(jegged?.notes ?? "", /Zidane can still hit it/);
  assert.match(gamerGuides?.notes ?? "", /waiting for “Here I go”/);
  assert.match(fightStep?.text ?? "", /while Jegged says attacks can still hit/);
  assert.match(fightStep?.detail ?? "", /no exact HP or turn count/);
});

test("Quale preparation keeps the 99-frog trigger optional and records sourced countermeasures", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.quale");
  const guidance = enemy?.preparationGuidance;
  const gamefaqs = sources.find((entry) => entry.id === "gamefaqs-frog-catching-71891");
  const eliteGrindLab = sources.find((entry) => entry.id === "elitegrindlab-qus-marsh");
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-4.return-to-gaia");
  const frogStep = chapter?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "gaia-return-frog-catching");

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.stats.find((entry) => entry.field === "level")?.value, 76);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 76 is Quale's enemy stat/);
  assert.match(guidance.levelRationale, /no party-level target is inferred/);
  assert.match(guidance.optionalGrinding, /Stop at 98 frogs/);
  assert.match(guidance.optionalGrinding, /not a game restriction/);
  assert.match(guidance.setupAdvice, /Water-resistant gear/);
  assert.match(guidance.setupAdvice, /Antibody, Clear Headed, Loudmouth, and Accuracy\+/);
  assert.match(guidance.setupAdvice, /Bandit and Master Thief/);
  assert.match(guidance.setupAdvice, /Quina ready with Magic Hammer/);
  assert.match(guidance.setupAdvice, /Rare Robe of Lords table rate as 0\.39%/);
  assert.match(guidance.setupAdvice, /source-reported rate not tested on modern releases/);
  assert.match(enemy.strategies.find((entry) => entry.title === "Steal the four slots before finishing")?.detail ?? "", /100%, 25%, 6\.25%, and 0\.39% respectively/);
  assert.match(guidance.setupAdvice, /exploit Lightning and avoid Water/);
  assert.ok(["gamefaqs-frog-catching-71891", "elitegrindlab-qus-marsh"]
    .every((id) => guidance.sourceIds.includes(id) && enemy.sourceIds.includes(id) && sources.some((source) => source.id === id)));
  assert.match(gamefaqs?.notes ?? "", /saving at 98/);
  assert.match(eliteGrindLab?.notes ?? "", /Master Thief recommendation/);
  assert.match(frogStep?.text ?? "", /stop at 98 until ready/i);
  assert.match(frogStep?.text ?? "", /automatically starts Quale at whichever pond/);
  assert.match(frogStep?.detail ?? "", /planned route timing, not a game restriction/);
});

test("Prison Cage preparation prioritizes captive survival across the back-to-back forms", () => {
  const garnetEnemy = enemyRecords.find((entry) => entry.id === "enemy.prison-cage-garnet");
  const viviEnemy = enemyRecords.find((entry) => entry.id === "enemy.prison-cage-vivi");
  const garnetGuidance = garnetEnemy?.preparationGuidance;
  const viviGuidance = viviEnemy?.preparationGuidance;
  const jegged = sources.find((entry) => entry.id === "jegged-evil-forest");
  const section = walkthroughChapters.find((entry) => entry.areaId === "disc-1.evil-forest")
    ?.sections.find((entry) => entry.id === "crash-site-and-prison-cages");
  const garnetStep = section?.steps.find((entry) => entry.id === "prison-cage-garnet");
  const viviStep = section?.steps.find((entry) => entry.id === "prison-cage-vivi");

  assert.ok(garnetEnemy);
  assert.ok(viviEnemy);
  assert.ok(garnetGuidance);
  assert.ok(viviGuidance);
  assert.equal(garnetGuidance, viviGuidance);
  assert.equal(section?.preparationGuidance, garnetGuidance);
  assert.equal(garnetEnemy.stats.find((entry) => entry.field === "level")?.value, 2);
  assert.equal(viviEnemy.stats.find((entry) => entry.field === "level")?.value, 2);
  assert.equal(garnetGuidance.suggestedLevelRange, undefined);
  assert.equal(viviGuidance.suggestedLevelRange, undefined);
  assert.match(garnetGuidance.levelRationale, /Both Prison Cage forms are Level 2 enemy entries/);
  assert.match(garnetGuidance.optionalGrinding, /No reviewed route recommends grinding for this scripted rescue sequence/);
  assert.match(garnetGuidance.setupAdvice, /Zidane enters Trance/);
  assert.match(garnetGuidance.setupAdvice, /Free Energy/);
  assert.match(garnetGuidance.setupAdvice, /rather than Tidal Flame/);
  assert.match(garnetGuidance.setupAdvice, /Heal Garnet with a Potion after two Absorbs/);
  assert.match(garnetGuidance.setupAdvice, /Trance does not carry/);
  assert.match(viviGuidance.setupAdvice, /second capture starts immediately with no setup pause/);
  assert.match(viviGuidance.setupAdvice, /Vivi automatically casts Fire/);
  assert.match(viviGuidance.setupAdvice, /Common Broadsword and Uncommon Leather Wrist/);
  assert.match(viviGuidance.setupAdvice, /heal after two Absorbs or stop stealing/);
  assert.match(viviGuidance.setupAdvice, /GameFAQs lists 533 and Jegged 513/);
  assert.equal(viviGuidance.confidence, "disputed");
  assert.ok(["gamefaqs-evil-forest-71891", "jegged-evil-forest"].every((id) =>
    garnetGuidance.sourceIds.includes(id) && viviGuidance.sourceIds.includes(id)));
  assert.match(jegged?.notes ?? "", /Lv\. 3–4 suggestion is for Plant Brain preparation, not the Prison Cage fights/);
  assert.ok(section?.sourceIds.includes("gamefaqs-evil-forest-71891"));
  assert.match(garnetStep?.detail ?? "", /[Uu]se a Potion after two Absorbs/);
  assert.match(garnetStep?.detail ?? "", /no party-level target/);
  assert.match(viviStep?.text ?? "", /no preparation pause/);
  assert.match(viviStep?.text ?? "", /after two Absorbs/);
  assert.match(viviStep?.detail ?? "", /70%\/23% per connected steal attempt/);
});

test("new combat records keep distinct forms, route encounters, core stats, strict slot provenance, and exact item paths", () => {
  const expected = {
    "enemy.type-c": { stats: [13, 623, 447, 629, 336], wikiSource: "ffwiki-type-c", slotSources: ["ffwiki-type-c", "cour89-type-c"] },
    "enemy.epitaph": { stats: [32, 3732, 300, 0, 0], wikiSource: "ffwiki-epitaph", slotSources: ["ffwiki-epitaph", "cour89-epitaph"] },
    "enemy.yan": { stats: [72, 19465, 3378, 42673, 2218], wikiSource: "ffwiki-yan", slotSources: ["ffwiki-yan", "cour89-yan"] },
    "enemy.friendly-yan": { stats: [61, 65535, 2588, 0, 0], wikiSource: "ffwiki-yan" },
    "enemy.ring-leader": { stats: [51, 9569, 2030, 18816, 1868], wikiSource: "ffwiki-ring-leader", slotSources: ["ffwiki-ring-leader", "cour89-ring-leader"] },
    "enemy.armodullahan": { stats: [13, 818, 4598, 809, 474], wikiSource: "ffwiki-armodullahan", slotSources: ["ffwiki-armodullahan", "cour89-armodullahan"] },
  };
  for (const [id, { stats: values, wikiSource, slotSources }] of Object.entries(expected)) {
    const expectedSlotSources = slotSources ?? [wikiSource];
    const record = enemyRecords.find((entry) => entry.id === id);
    assert.ok(record, id);
    assert.deepEqual(["level", "HP", "MP", "EXP", "Gil"].map((field) => record.stats.find((stat) => stat.field === field)?.value), values, id);
    for (const encounterId of record.encounterIds) assert.ok(enemyEncounters.find((entry) => entry.id === encounterId), `${id} encounter`);
    for (const slot of [...record.steals, ...record.drops].filter((entry) => entry.itemId)) {
      const method = record.steals.includes(slot) ? "steal" : "drop";
      assert.deepEqual(slot.sourceIds, expectedSlotSources, `${id} ${method} ${slot.slot} provenance`);
      const path = itemAcquisitionPaths.find((entry) => entry.enemyId === id && entry.method === method && entry.enemyLootSlot === slot.slot && entry.itemId === slot.itemId);
      assert.ok(path, `${id} ${method} ${slot.slot}`);
      assert.deepEqual(path.sourceIds, expectedSlotSources, `${id} ${method} ${slot.slot} path provenance must stay strictly slot-scoped`);
    }
  }
  const yan = enemyRecords.find((entry) => entry.id === "enemy.yan");
  const friendlyYan = enemyRecords.find((entry) => entry.id === "enemy.friendly-yan");
  const armodullahan = enemyRecords.find((entry) => entry.id === "enemy.armodullahan");
  assert.equal(yan?.kind, "ordinary");
  assert.equal(friendlyYan?.kind, "friendly");
  assert.equal(friendlyYan?.stats.find((stat) => stat.field === "AP")?.verification, "cross-checked");
  assert.ok(!yan?.facts.some((fact) => /Earth is absorbed/i.test(fact.label)));
  assert.ok(!armodullahan?.facts.some((fact) => /Earth is absorbed/i.test(fact.label)));
  assert.deepEqual(friendlyYan?.steals, []);
  assert.deepEqual(friendlyYan?.drops, []);
  assert.ok(itemAcquisitionPaths.find((path) => path.id === "item-path.disc-3.aerial-exploration.rosetta-ring-friendly-yan-gift"));
});

test("all eight Oeilvert character mirrors preserve conditional form boundaries and strict slot provenance", () => {
  const expected = [
    ["enemy.zidane-mirror", "ffwiki-zidane-mirror", 6],
    ["enemy.dagger-mirror", "ffwiki-dagger-mirror", 6],
    ["enemy.vivi-mirror", "ffwiki-vivi-mirror", 7],
    ["enemy.steiner-mirror", "ffwiki-steiner-mirror", 5],
    ["enemy.freya-mirror", "ffwiki-freya-mirror", 7],
    ["enemy.quina-mirror", "ffwiki-quina-mirror", 6],
    ["enemy.eiko-mirror", "ffwiki-eiko-mirror", 6],
    ["enemy.amarant-mirror", "ffwiki-amarant-mirror", 6],
  ];
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.oeilvert.epitaph-pool");
  for (const [enemyId, sourceId, itemSlotCount] of expected) {
    const cour89Id = sourceId.replace("ffwiki-", "cour89-");
    const record = enemyRecords.find((entry) => entry.id === enemyId);
    assert.ok(record, enemyId);
    assert.equal(record.kind, "ordinary");
    assert.deepEqual(["level", "HP", "MP", "EXP", "Gil"].map((field) => record.stats.find((stat) => stat.field === field)?.value), [32, 1867, 1066, 9913, 2218]);
    assert.ok(record.stats.every((stat) => stat.verification === "cross-checked" && stat.sourceIds[0] === sourceId && stat.sourceIds[1] === cour89Id));
    assert.ok(encounter?.formation.some((member) => member.enemyId === enemyId && member.quantity === null));
    const slots = [...record.steals, ...record.drops].filter((slot) => slot.itemId);
    assert.equal(slots.length, itemSlotCount);
    assert.ok(slots.every((slot) => JSON.stringify(slot.sourceIds) === JSON.stringify(
      ["enemy.vivi-mirror", "enemy.quina-mirror"].includes(enemyId) && slot.itemId === "game-item.peridot"
        ? [sourceId, cour89Id, "gamefaqs-enemy-list-71891", "cavesofnarshe-peridot"]
        : [sourceId, cour89Id],
    )));
    const paths = itemAcquisitionPaths.filter((path) => path.enemyId === enemyId);
    assert.equal(paths.length, itemSlotCount);
    assert.ok(paths.every((path) => path.availability === "conditional" && path.encounterIds?.includes("encounter.oeilvert.epitaph-pool") && JSON.stringify(path.sourceIds) === JSON.stringify(
      ["enemy.vivi-mirror", "enemy.quina-mirror"].includes(enemyId) && path.itemId === "game-item.peridot"
        ? [sourceId, cour89Id, "gamefaqs-enemy-list-71891", "cavesofnarshe-peridot"]
        : [sourceId, cour89Id],
    )));
  }
  const dagger = enemyRecords.find((entry) => entry.id === "enemy.dagger-mirror");
  const daggerPaths = itemAcquisitionPaths.filter((path) => path.enemyId === "enemy.dagger-mirror");
  assert.ok(dagger?.notes.some((note) => /later Hilda Garde III return.*cuts her hair/i.test(note)));
  assert.ok(daggerPaths.every((path) => /later Hilda Garde III return.*haircut/i.test(path.conditions)));
  assert.match(encounter?.notes.join(" ") ?? "", /conditional summons, not a claim that all forms appear together/);
});
test("Ragtime Mouse quiz profiles preserve answer-target and reward semantics", () => {
  const encounter = enemyEncounters.find((entry) => entry.id === "encounter.ragtime-mouse.world-map-forest-quiz");
  const mouse = enemyRecords.find((entry) => entry.id === "enemy.ragtime-mouse");
  const truth = enemyRecords.find((entry) => entry.id === "enemy.ragtime-true");
  const falsehood = enemyRecords.find((entry) => entry.id === "enemy.ragtime-false");
  assert.ok(encounter);
  assert.equal(encounter.kind, "fixed");
  assert.deepEqual(encounter.formation, [
    { enemyId: "enemy.ragtime-mouse", quantity: 1 },
    { enemyId: "enemy.ragtime-true", quantity: 1 },
    { enemyId: "enemy.ragtime-false", quantity: 1 },
  ]);
  assert.deepEqual(["level", "HP", "MP", "EXP", "Gil"].map((field) => mouse?.stats.find((stat) => stat.field === field)?.value), [31, 3584, 1045, 23852, 59630]);
  assert.deepEqual(["level", "HP", "MP", "EXP", "Gil"].map((field) => truth?.stats.find((stat) => stat.field === field)?.value), [11, 589, 377, 0, 0]);
  assert.deepEqual(["level", "HP", "MP", "EXP", "Gil"].map((field) => falsehood?.stats.find((stat) => stat.field === field)?.value), [11, 594, 376, 23852, 0]);
  assert.deepEqual(truth?.stats.filter((stat) => stat.field === "MP").map((stat) => [stat.value, stat.verification]), [[377, "disputed"], [0, "disputed"]]);
  assert.deepEqual(falsehood?.stats.filter((stat) => stat.field === "EXP").map((stat) => [stat.value, stat.verification]), [[23852, "disputed"], [0, "disputed"]]);
  for (const [record, hp] of [[mouse, 3584], [truth, 589], [falsehood, 594]]) {
    assert.deepEqual(record?.stats.filter((stat) => stat.field === "HP").map((stat) => [stat.value, stat.verification]), [[hp, "disputed"], [60000, "disputed"], [0, "disputed"]]);
    assert.ok(record?.stats.find((stat) => stat.field === "HP" && stat.value === hp)?.sourceIds.includes("cavesofnarshe-ragtime-mouse"));
    assert.ok(record?.stats.find((stat) => stat.field === "HP" && stat.value === 60000)?.sourceIds.includes("opatil-friendly-creature-stats"));
  }
  assert.equal(mouse?.stats.find((stat) => stat.field === "MP")?.verification, "cross-checked");
  assert.equal(falsehood?.stats.find((stat) => stat.field === "MP")?.verification, "cross-checked");
  assert.ok(falsehood?.stats.find((stat) => stat.field === "EXP" && stat.value === 23852)?.sourceIds.includes("cavesofnarshe-ragtime-mouse"));
  assert.ok(falsehood?.stats.find((stat) => stat.field === "EXP" && stat.value === 0)?.sourceIds.includes("jinsoku-ragtime-false"));
  assert.ok([mouse, truth, falsehood].every((record) => record?.steals.length === 0 && record.drops.length === 0));
  assert.match(mouse?.notes.join(" ") ?? "", /quiz reward; no ordinary KO loot slot/);
  assert.match(truth?.notes.join(" ") ?? "", /no separate True-target drop/);
  assert.match(falsehood?.notes.join(" ") ?? "", /not promised for selecting False/);
  assert.ok(itemAcquisitionPaths.some((path) => path.id === "item-path.disc-3.aerial-exploration.protect-ring-ragtime-reward" && path.method === "quest-reward"));
  assert.ok(encounter.cutoffIds.includes("cutoff.ragtime-mouse.first-quiz-window"));
  assert.ok(encounter.cutoffIds.includes("cutoff.ragtime-mouse.before-final-battle"));
});

test("Jegged Bestiary, Caves of Narshe, Final Fantasy Wiki, and Cour89 corroborate Feather Circle AP, four disputed boss/arena outliers, and remaining multi-source enemy facts and strategies", () => {
  const featherCircle = enemyRecords.find((entry) => entry.id === "enemy.feather-circle");
  const featherCircleAp = featherCircle?.stats.find((stat) => stat.field === "AP" && stat.value === 2);
  assert.equal(featherCircleAp?.verification, "cross-checked");
  assert.deepEqual(featherCircleAp?.sourceIds, ["gamefaqs-enemy-list-71891", "jegged-bestiary-feather-circle"]);
  assert.ok(featherCircle?.facts.find((fact) => fact.category === "elemental-resistance")?.sourceIds.includes("jegged-bestiary-feather-circle"));
  assert.ok(featherCircle?.facts.find((fact) => fact.label === "Trouble Tail")?.sourceIds.includes("jegged-bestiary-feather-circle"));

  for (const [enemyId, field, value] of [
    ["enemy.behemoth-treno-arena", "EXP", 53168],
    ["enemy.scarlet-hair", "HP", 18985],
    ["enemy.garland", "HP", 50728],
    ["enemy.kuja", "HP", 52382],
  ]) {
    const claim = enemyRecords.find((entry) => entry.id === enemyId)?.stats.find((stat) => stat.field === field && stat.value === value);
    assert.equal(claim?.verification, "disputed");
    assert.ok(claim?.sourceIds.includes("cavesofnarshe-enemies"), `${enemyId} ${field}=${value}`);
  }

  for (const mirrorId of [
    "enemy.zidane-mirror", "enemy.dagger-mirror", "enemy.vivi-mirror", "enemy.steiner-mirror",
    "enemy.freya-mirror", "enemy.quina-mirror", "enemy.eiko-mirror", "enemy.amarant-mirror",
  ]) {
    const mirror = enemyRecords.find((entry) => entry.id === mirrorId);
    assert.ok(mirror?.facts.find((fact) => fact.category === "status-vulnerability")?.sourceIds.includes("cavesofnarshe-enemies"), mirrorId);
  }
  const epitaph = enemyRecords.find((entry) => entry.id === "enemy.epitaph");
  const epitaphStatus = epitaph?.facts.find((fact) => fact.category === "status-vulnerability");
  assert.ok(epitaphStatus?.sourceIds.includes("cavesofnarshe-enemies"));
  assert.ok(epitaphStatus?.sourceIds.includes("jegged-oeilvert"));

  const ozma = enemyRecords.find((entry) => entry.id === "enemy.ozma");
  assert.ok(ozma?.facts.find((fact) => fact.label === "Flare Star")?.sourceIds.includes("cour89-ozma"));
  assert.ok(ozma?.facts.find((fact) => fact.label === "Meteor")?.sourceIds.includes("ffwiki-ozma"));
  assert.ok(ozma?.strategies.find((strategy) => strategy.title === "Do not rely on Slow for extra turns")?.sourceIds.includes("ffwiki-ozma"));
  assert.ok(ozma?.strategies.find((strategy) => strategy.title === "Do not rely on Slow for extra turns")?.sourceIds.includes("cour89-ozma"));

  const grandDragon = enemyRecords.find((entry) => entry.id === "enemy.grand-dragon");
  assert.ok(grandDragon?.strategies[0]?.sourceIds.includes("ffwiki-grand-dragon"));
  assert.ok(grandDragon?.strategies[0]?.sourceIds.includes("cour89-grand-dragon"));

  const gimmeCat = enemyRecords.find((entry) => entry.id === "enemy.gimme-cat");
  assert.ok(gimmeCat?.strategies.find((strategy) => strategy.title === "Use non-elemental damage")?.sourceIds.includes("cour89-gimme-cat"));
  assert.ok(gimmeCat?.strategies.find((strategy) => strategy.title === "Follow the attack-stance cue")?.sourceIds.includes("jegged-blue-narciss"));
  assert.ok(gimmeCat?.strategies.find((strategy) => strategy.title === "Follow the attack-stance cue")?.sourceIds.includes("ffwiki-gimme-cat"));

  const tranceKuja = enemyRecords.find((entry) => entry.id === "enemy.trance-kuja");
  assert.ok(tranceKuja?.facts.find((fact) => fact.category === "elemental-weakness")?.sourceIds.includes("cavesofnarshe-enemies"));
  assert.ok(tranceKuja?.facts.find((fact) => fact.category === "elemental-resistance")?.sourceIds.includes("cavesofnarshe-enemies"));

  const kingLeo = enemyRecords.find((entry) => entry.id === "enemy.king-leo-stage");
  assert.ok(kingLeo?.strategies[0]?.sourceIds.includes("jegged-alexandria"));
  assert.ok(kingLeo?.strategies[0]?.sourceIds.includes("cour89-king-leo"));
});
