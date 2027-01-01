import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { enemyRecords } from "../src/data/enemies.ts";
import { gameItems } from "../src/data/items.ts";
import { walkthroughChapters } from "../src/data/walkthrough.ts";
import { tetraMasterCards } from "../src/data/tetraMasterCards.ts";
import * as tetraMasterGuide from "../src/data/tetraMasterGuide.ts";
import * as combatMechanics from "../src/data/combatMechanics.ts";

const META_LEAK_RE =
  /(?:^|[^a-zA-Z0-9_])(GameFAQs|Jegged|Final Fantasy Wiki|FFWiki|Wiki|Caves of Narshe|CavesOfNarshe|Cour89|FFSKY|RPGClassics|FFDic|Flactem|Gamer Guides|GamerGuides|Game8|Opa-?Til|FFOnline|PSNProfiles|TrueAchievements|TrueSteamAchievements|Exophase|Piggyback|Atomos199|FFUniverse|EliteGrindLab|DrSlice|Icksmehl|FFMASTER|BradyGames|Masvega|Xenomic|Kyokugen|Neoseeker|StrategyWiki|Kamigame|TozAnarkand|Rapla|Xiamut|Jinsoku|Syumimania|NYUSUKE|Papastew|VGKAMI|Kinkoma|Puki|Gbness|Blackestmage|Andrew_Testa|ATadeo_|Revival_Flame|VGR|Skasch|MIZUKEN|mikotomoki|Meristation|GameClue|GamerSky|GameRevolution|ArrPeeGeeZ|CouchPotato|LMagnuz|Magicxgame|Scizoreon|Sybillium|Ultima13|Vriske|YSF|bover_87|Nibelung|SaladFrog|TheSlacker|Lesieur|dammit9x|atwiki|wikiwiki|PlayStationTrophies|XboxAchievements|Hima Trophy|Gamers Wiki|Gorilla ?Wiki|Quest Compendium|Land Island|Balamb Garden|Seven Heavens|Trophies Hunter|Steam Community|Almar|Deis'? Discs|Megane Kangaroo|Game Dog|Noisy Pixel|RPG ?Site|X Buster|Red[_ ]Scarlet|PlayOnline|Kouryaku\.red|FF9Guide\.info|Final-Fantasy\.ch|FFDQ|Final Fantasy Exodus|Final Fantasy Extreme|Final Fantasy Online|source|sources|guide|guides|research|researched|researcher|coverage|verified|unverified|untested|provenance|modeled|modelled|canonical|gameplay[- ]?tested|crosswalk|cross-checked|audit|audited|owner[- ]?gated|single[- ]?source|multi[- ]?source|disputed|evidence status|\.(?:com|net|org|jp|de|it|info|red|ch)\b)(?:$|[^a-zA-Z0-9_])/i;

const RAW_FRACTION_RE = /\/(?:256|128|64)\b/;

function collectExportedStrings(rootLabel, value, out = []) {
  if (value === null || value === undefined) return out;
  if (typeof value === "string") {
    out.push({ label: rootLabel, value });
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectExportedStrings(`${rootLabel}[${index}]`, item, out));
    return out;
  }
  if (typeof value === "object") {
    for (const [key, nested] of Object.entries(value)) {
      collectExportedStrings(`${rootLabel}.${key}`, nested, out);
    }
  }
  return out;
}

function collectChapterIds(rootLabel, value, out = []) {
  if (value === null || value === undefined || typeof value !== "object") return out;
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectChapterIds(`${rootLabel}[${index}]`, item, out));
    return out;
  }
  for (const [key, nested] of Object.entries(value)) {
    if (/(?:^c|C)hapterId$/.test(key) && typeof nested === "string") {
      out.push({ label: `${rootLabel}.${key}`, chapterId: nested });
    } else {
      collectChapterIds(`${rootLabel}.${key}`, nested, out);
    }
  }
  return out;
}

test("every BOSS_STEAL_STOP_RULES entry matches enemies.ts IDs and exact steal slots/item names in gameItems", () => {
  const enemyById = new Map(enemyRecords.map((enemy) => [enemy.id, enemy]));
  const itemNameById = new Map(gameItems.map((item) => [item.id, item.name]));
  const seenEnemyIds = new Set();

  const requiredBossIds = [
    "enemy.masked-man-opening",
    "enemy.baku-crash-site",
    "enemy.black-waltz-1",
    "enemy.sealion",
    "enemy.black-waltz-2",
    "enemy.black-waltz-3-cargo-ship",
    "enemy.gizamaluke",
    "enemy.beatrix-burmecia",
    "enemy.black-waltz-3-rematch",
    "enemy.antlion-cleyra",
    "enemy.beatrix-cleyra",
    "enemy.ralvurahva",
    "enemy.beatrix-alexandria",
    "enemy.ralvuimago",
    "enemy.hilgigars",
    "enemy.lani",
    "enemy.soulcage",
    "enemy.scarlet-hair",
    "enemy.tantarian",
    "enemy.ark",
    "enemy.meltigemini",
    "enemy.taharka",
    "enemy.earth-guardian",
    "enemy.kuja",
    "enemy.nova-dragon",
    "enemy.maliris",
    "enemy.tiamat-memoria",
    "enemy.kraken-memoria",
    "enemy.lich-memoria",
    "enemy.deathguise",
    "enemy.trance-kuja",
    "enemy.quale",
    "enemy.ozma",
  ];

  for (const rule of combatMechanics.BOSS_STEAL_STOP_RULES) {
    assert.ok(!seenEnemyIds.has(rule.enemyId), `Duplicate boss stop rule for ${rule.enemyId}`);
    seenEnemyIds.add(rule.enemyId);

    const enemy = enemyById.get(rule.enemyId);
    assert.ok(enemy, `Unknown enemyId in BOSS_STEAL_STOP_RULES: ${rule.enemyId}`);
    assert.ok(rule.steals.length > 0, `Boss stop rule ${rule.enemyId} must list at least one steal`);

    const actualStealsBySlot = new Map();
    for (const stealSlot of enemy.steals) {
      if (!stealSlot.itemId) continue;
      const resolvedName = itemNameById.get(stealSlot.itemId);
      assert.ok(resolvedName, `Enemy ${enemy.id} steal ${stealSlot.itemId} missing in gameItems`);
      actualStealsBySlot.set(stealSlot.slot, resolvedName);
    }

    for (const listed of rule.steals) {
      const expectedName = actualStealsBySlot.get(listed.slot);
      assert.equal(
        listed.itemName,
        expectedName,
        `Steal mismatch on ${rule.enemyId} slot ${listed.slot}: listed "${listed.itemName}", expected "${expectedName}"`,
      );
    }

    assert.equal(
      rule.steals.length,
      actualStealsBySlot.size,
      `Boss stop rule ${rule.enemyId} should list every non-empty steal slot (${actualStealsBySlot.size})`,
    );
  }

  for (const bossId of requiredBossIds) {
    assert.ok(seenEnemyIds.has(bossId), `Required boss missing from BOSS_STEAL_STOP_RULES: ${bossId}`);
  }
});

test("every chapterId referenced in tetraMasterGuide.ts and combatMechanics.ts exists in walkthroughChapters", () => {
  const validChapterIds = new Set(walkthroughChapters.map((chapter) => chapter.areaId));
  const refs = [
    ...collectChapterIds("tetraMasterGuide", tetraMasterGuide),
    ...collectChapterIds("combatMechanics", combatMechanics),
  ];

  assert.ok(refs.length > 35, `Expected chapter references across both modules, found ${refs.length}`);
  for (const ref of refs) {
    assert.ok(
      validChapterIds.has(ref.chapterId),
      `Invalid chapterId "${ref.chapterId}" at ${ref.label}`,
    );
  }
});

test("Tetra Master Collector Rank sums to 1,700, hex brackets 0..F cover 0..255 contiguously, and all 5 Memoria Phantoms match tetraMasterCards", () => {
  // 4 code slots + Namingway worked example
  assert.equal(tetraMasterGuide.TETRA_MASTER_CODE_SLOTS.length, 4);
  assert.deepEqual(
    tetraMasterGuide.TETRA_MASTER_CODE_SLOTS.map((slot) => slot.position),
    [1, 2, 3, 4],
  );
  assert.equal(tetraMasterGuide.TETRA_MASTER_WORKED_EXAMPLE.cardNumber, 98);
  assert.equal(tetraMasterGuide.TETRA_MASTER_WORKED_EXAMPLE.cardName, "Namingway");
  assert.equal(tetraMasterGuide.TETRA_MASTER_WORKED_EXAMPLE.code, "7M77");

  // 16 hex brackets 0..F contiguous 0..255
  const expectedHex = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];
  assert.equal(tetraMasterGuide.TETRA_MASTER_HEX_BRACKETS.length, 16);
  tetraMasterGuide.TETRA_MASTER_HEX_BRACKETS.forEach((bracket, index) => {
    assert.equal(bracket.hex, expectedHex[index]);
    assert.equal(bracket.decimalIndex, index);
    assert.equal(bracket.min, index * 16);
    assert.equal(bracket.max, index * 16 + 15);
    if (index > 0) {
      assert.equal(bracket.min, tetraMasterGuide.TETRA_MASTER_HEX_BRACKETS[index - 1].max + 1);
    }
  });
  assert.equal(tetraMasterGuide.TETRA_MASTER_HEX_BRACKETS[0].min, 0);
  assert.equal(tetraMasterGuide.TETRA_MASTER_HEX_BRACKETS[15].max, 255);

  // Battle classes P, M, X, A
  assert.deepEqual(
    tetraMasterGuide.TETRA_MASTER_BATTLE_CLASSES.map((entry) => entry.code),
    ["P", "M", "X", "A"],
  );

  // Collector Rank exact 1,700 breakdown (100*10 + 100*5 + 100*2)
  const { maxPoints, ps1SafeCap, breakdown, milestones } = tetraMasterGuide.TETRA_MASTER_COLLECTOR_RANK;
  assert.equal(maxPoints, 1700);
  assert.equal(ps1SafeCap, 1699);
  let computedTotal = 0;
  for (const part of breakdown) {
    assert.equal(part.maxCount * part.pointsEach, part.maxPoints);
    computedTotal += part.maxPoints;
  }
  assert.equal(computedTotal, 1700);
  assert.deepEqual(
    breakdown.map((part) => part.maxPoints),
    [1000, 500, 200],
  );
  assert.ok(
    milestones.some((milestone) => milestone.minPoints === 1700 && milestone.title === "The Collector"),
    "Milestones must include 1,700 The Collector",
  );

  // All 5 Memoria Phantoms and valid card numbers/names
  const cardByNumber = new Map(tetraMasterCards.map((card) => [card.number, card.name]));
  assert.deepEqual(
    tetraMasterGuide.MEMORIA_PHANTOM_PLAYERS.map((phantom) => phantom.name),
    ["Master Phantom", "Defense Phantom", "Strong Phantom", "Rare Phantom", "Dark Phantom"],
  );
  for (const phantom of tetraMasterGuide.MEMORIA_PHANTOM_PLAYERS) {
    assert.equal(phantom.disc, 4);
    assert.equal(phantom.lateGameSpoiler, true);
    assert.equal(phantom.chapterId, "disc-4.memoria");
    assert.ok(phantom.notableCards.length > 0);
    for (const notable of phantom.notableCards) {
      assert.equal(
        cardByNumber.get(notable.cardNumber),
        notable.cardName,
        `Phantom ${phantom.name} card #${notable.cardNumber} name mismatch`,
      );
    }
  }
});

test("combatMechanics covers Steal slots, Support rules, Fixed-Damage formulas, Combat Essentials, and PS1 vs. HD differences", () => {
  assert.deepEqual(
    combatMechanics.STEAL_SLOT_ROWS.map((row) => row.slot),
    ["rare", "semi-rare", "uncommon", "common"],
  );
  assert.deepEqual(
    combatMechanics.STEAL_SLOT_ROWS.map((row) => row.masterThiefRateLabel),
    ["12.5%", "12.5%", "25%", "100%"],
  );

  assert.deepEqual(
    combatMechanics.STEAL_SUPPORT_RULES.map((rule) => rule.abilityName),
    ["Bandit", "Master Thief", "Mug", "Steal Gil"],
  );

  const formulaNames = new Set(combatMechanics.FIXED_DAMAGE_FORMULAS.map((card) => card.abilityName));
  for (const expected of [
    "Thievery",
    "Dragon's Crest",
    "Frog Drop",
    "Limit Glove",
    "Shock",
    "No Mercy",
    "Charge!",
    "Doomsday",
  ]) {
    assert.ok(formulaNames.has(expected), `Missing fixed-damage/combo card: ${expected}`);
  }

  assert.equal(combatMechanics.COMBAT_ESSENTIALS.length, 5);

  const pauseBoosters = combatMechanics.VERSION_DIFFERENCES.find((entry) => entry.id === "pause-menu-boosters");
  const configCheats = combatMechanics.VERSION_DIFFERENCES.find((entry) => entry.id === "config-menu-cheats");
  assert.equal(pauseBoosters?.disablesAchievements, false);
  assert.equal(configCheats?.disablesAchievements, true);
});

test("zero raw /256, /128, or /64 fractions and zero META_LEAK_RE terms appear in tetraMasterGuide.ts or combatMechanics.ts", () => {
  const strings = [
    ...collectExportedStrings("tetraMasterGuide", tetraMasterGuide),
    ...collectExportedStrings("combatMechanics", combatMechanics),
  ];

  const leaks = [];
  for (const { label, value } of strings) {
    const rawFractionMatch = value.match(RAW_FRACTION_RE);
    if (rawFractionMatch) {
      leaks.push(`${label}: raw fraction "${rawFractionMatch[0]}" in "${value}"`);
    }
    const metaMatch = value.match(META_LEAK_RE);
    if (metaMatch) {
      leaks.push(`${label}: meta leak "${metaMatch[1]}" in "${value}"`);
    }
  }

  // Also ensure raw source files contain zero /256, /128, or /64 fractions anywhere (including comments)
  for (const relPath of ["../src/data/tetraMasterGuide.ts", "../src/data/combatMechanics.ts"]) {
    const fileText = fs.readFileSync(fileURLToPath(new URL(relPath, import.meta.url)), "utf8");
    const rawMatch = fileText.match(RAW_FRACTION_RE);
    if (rawMatch) {
      leaks.push(`${relPath}: raw fraction "${rawMatch[0]}" in file text`);
    }
  }

  assert.deepEqual(leaks, []);
});
