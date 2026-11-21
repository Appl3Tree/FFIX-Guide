import assert from "node:assert/strict";
import test from "node:test";
import { actionAbilityMastery } from "../src/data/abilityMastery.ts";
import { gameItems, itemAcquisitionPaths, equipmentAbilityClaims } from "../src/data/items.ts";
import { sources } from "../src/data/sources.ts";

const expectedSummons = new Map([
  ["Shiva", "Dagger"],
  ["Ifrit", "Dagger"],
  ["Ramuh", "Dagger"],
  ["Atomos", "Dagger"],
  ["Odin", "Dagger"],
  ["Leviathan", "Dagger"],
  ["Bahamut", "Dagger"],
  ["Ark", "Dagger"],
  ["Carbuncle", "Eiko"],
  ["Fenrir", "Eiko"],
  ["Phoenix", "Eiko"],
  ["Madeen", "Eiko"],
]);

test("the summon reference has all 12 character-specific Eidolon mastery entries and source-backed learning routes", () => {
  const summons = actionAbilityMastery.filter((entry) => expectedSummons.has(entry.abilityName));
  assert.equal(summons.length, expectedSummons.size);
  assert.deepEqual(new Set(summons.map((entry) => entry.abilityName)), new Set(expectedSummons.keys()));

  for (const entry of summons) {
    assert.equal(entry.character, expectedSummons.get(entry.abilityName), `${entry.abilityName} character eligibility`);
    assert.match(entry.id, /^action-mastery\.(dagger|eiko)\./);
    assert.ok(entry.apToMaster > 0, `${entry.abilityName} AP requirement`);
    assert.ok(entry.mpCost > 0, `${entry.abilityName} listed MP cost`);
    assert.equal(entry.equipmentNames.length, 1, `${entry.abilityName} should have one listed learning item`);

    const item = gameItems.find(({ name }) => name === entry.equipmentNames[0]);
    assert.ok(item, `${entry.abilityName} learning item record`);
    assert.ok(entry.apSourceIds.length > 0 && entry.detailSourceIds.length > 0, `${entry.abilityName} citations`);
    for (const sourceId of [...entry.apSourceIds, ...entry.detailSourceIds]) {
      assert.ok(sources.some((source) => source.id === sourceId), `${entry.abilityName} source ${sourceId}`);
    }

    assert.ok(equipmentAbilityClaims.some((claim) => claim.itemId === item.id && claim.abilityName === entry.abilityName), `${item.name} ability claim`);
    const routes = itemAcquisitionPaths.filter((path) => path.itemId === item.id);
    assert.ok(routes.length > 0, `${item.name} should have an acquisition route`);
    for (const path of routes) {
      assert.ok(path.sourceIds.length > 0, `${path.id} citations`);
      for (const sourceId of path.sourceIds) {
        assert.ok(sources.some((source) => source.id === sourceId), `${path.id} source ${sourceId}`);
      }
    }
  }
});

test("Ark's Pumice source remains distinct from the Pumice Piece used to learn Boost", () => {
  const ark = actionAbilityMastery.find((entry) => entry.abilityName === "Ark");
  assert.deepEqual(ark?.equipmentNames, ["Pumice"]);
  assert.ok(gameItems.some((item) => item.id === "game-item.pumice-piece" && item.name === "Pumice Piece"));
  assert.ok(equipmentAbilityClaims.some((claim) => claim.itemId === "game-item.pumice-piece" && claim.abilityName === "Boost"));
  assert.ok(itemAcquisitionPaths.some((path) => path.itemId === "game-item.pumice" && path.method === "synthesis"));
});
