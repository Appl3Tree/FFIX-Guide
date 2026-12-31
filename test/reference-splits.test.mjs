import test from "node:test";
import assert from "node:assert/strict";
import { enemyCatalogCoverage, enemyEncounters, enemyRecords } from "../src/data/enemies.ts";
import { enemyCatalogCoverage as splitEnemyCoverage, enemyEncounters as splitEnemyEncounters } from "../src/data/enemyEncountersData.ts";
import { enemyRecordsPart1 } from "../src/data/enemyRecordsPart1.ts";
import { enemyRecordsPart2 } from "../src/data/enemyRecordsPart2.ts";
import { enemyRecordsPart3 } from "../src/data/enemyRecordsPart3.ts";
import { gameItems, itemAcquisitionPaths, sourceInventoryTargets, equipmentAbilityClaims } from "../src/data/items.ts";
import {
  gameItems as splitGameItems,
  sourceInventoryTargets as splitTargets,
  equipmentAbilityClaims as splitClaims,
  itemPathCountByItemId,
  itemPathShardByItemId,
  totalItemAcquisitionPaths,
} from "../src/data/itemCatalogIndex.ts";
import { ITEM_PATH_SHARD_COUNT, loadAllItemPaths, loadItemPathsForItem } from "../src/data/itemPathLoaders.ts";
import { synthesisRecipes } from "../src/data/synthesis.ts";
import { synthesisReferenceRecords } from "../src/data/synthesisReferenceIndex.ts";
import { shopReferenceGroupsPart1 } from "../src/data/shopReferencePart1.ts";
import { shopReferenceGroupsPart2 } from "../src/data/shopReferencePart2.ts";
import { treasureReferenceGroups } from "../src/data/treasureReferenceIndex.ts";

test("split enemy reference shards preserve exact enemy record and encounter parity", () => {
  const combined = [...enemyRecordsPart1, ...enemyRecordsPart2, ...enemyRecordsPart3];
  assert.equal(combined.length, enemyRecords.length);
  assert.deepEqual(combined.map((entry) => entry.id), enemyRecords.map((entry) => entry.id));
  assert.equal(splitEnemyEncounters.length, enemyEncounters.length);
  assert.deepEqual(splitEnemyCoverage, enemyCatalogCoverage);
});

const publishedItemPaths = itemAcquisitionPaths.filter((path) => !path.auditOnly);

test("split item path shards preserve every playable acquisition path and per-item loader lookup", async () => {
  assert.equal(splitGameItems.length, gameItems.length);
  assert.equal(splitTargets.length, sourceInventoryTargets.length);
  assert.equal(splitClaims.length, equipmentAbilityClaims.length);
  assert.equal(totalItemAcquisitionPaths, publishedItemPaths.length);

  const allPathsByItem = await loadAllItemPaths();
  const loadedPathIds = Object.values(allPathsByItem).flat().map((path) => path.id).sort();
  assert.deepEqual(loadedPathIds, publishedItemPaths.map((path) => path.id).sort());

  const powerWristPaths = await loadItemPathsForItem("game-item.power-wrist");
  assert.equal(powerWristPaths.length, itemPathCountByItemId["game-item.power-wrist"]);
  assert.ok(powerWristPaths.length > 0);
  assert.ok(itemPathShardByItemId["game-item.power-wrist"] >= 0 && itemPathShardByItemId["game-item.power-wrist"] < ITEM_PATH_SHARD_COUNT);

  assert.deepEqual(await loadItemPathsForItem("game-item.nonexistent-id"), []);
});

test("generated synthesisReferenceIndex preserves all 64 synthesis recipes, ingredients, and synthesis windows", () => {
  assert.equal(synthesisReferenceRecords.length, synthesisRecipes.length);
  const recipeById = new Map(synthesisRecipes.map((recipe) => [recipe.id, recipe]));
  const itemNameById = new Map(gameItems.map((item) => [item.id, item.name]));
  const synthesisPathCountByItem = new Map();
  for (const path of itemAcquisitionPaths) {
    if (path.method !== "synthesis") continue;
    synthesisPathCountByItem.set(path.itemId, (synthesisPathCountByItem.get(path.itemId) ?? 0) + 1);
  }
  for (const record of synthesisReferenceRecords) {
    const recipe = recipeById.get(record.id);
    assert.ok(recipe, `Missing source recipe ${record.id}`);
    assert.equal(record.resultName, itemNameById.get(recipe.resultItemId));
    assert.equal(record.ingredients.length, recipe.ingredients.length);
    for (let index = 0; index < recipe.ingredients.length; index += 1) {
      assert.equal(record.ingredients[index].name, itemNameById.get(recipe.ingredients[index].itemId));
      assert.equal(record.ingredients[index].quantity, recipe.ingredients[index].quantity);
    }
    assert.equal(record.windows.length, synthesisPathCountByItem.get(recipe.resultItemId) ?? 0);
  }
});

test("generated shop and treasure references match the playable paths and corrected stocks", () => {
  const shopReferenceGroups = [...shopReferenceGroupsPart1, ...shopReferenceGroupsPart2];
  const shopMethods = new Set(["shop", "shop-candidate", "mogshop", "moogle-shop", "auction"]);
  const canonicalShopPaths = publishedItemPaths.filter((path) => shopMethods.has(path.method));
  const indexedShopEntries = shopReferenceGroups.flatMap((group) => group.entries);
  assert.equal(indexedShopEntries.length, canonicalShopPaths.length);
  assert.ok(shopReferenceGroups.some((group) => group.kind === "auction"));
  assert.ok(shopReferenceGroups.some((group) => group.kind === "mogshop"));
  assert.ok(shopReferenceGroups.some((group) => group.kind === "shop"));

  const stocks = new Map(shopReferenceGroups.map(({ id, entries }) => [id, entries]));
  const prices = (id) => Object.fromEntries(stocks.get(id).map(({ itemName, cost }) => [itemName, cost?.amount]));
  assert.deepEqual(prices("disc-1.lindblum::Dragon's Gate Merchant"), {
    Potion: 50, "Phoenix Down": 150, "Echo Screen": 50, Soft: 100,
    Antidote: 50, "Eye Drops": 50, Tent: 800,
  });
  assert.deepEqual(prices("disc-3.ipsens-castle::Kumool's Mogshop"), {
    "Mage Masher": 500, "Iron Sword": 660, "Mythril Spear": 1100,
    "Poison Knuckles": 5000, "Multina Racket": 750, "Rising Sun": 500,
    "N-Kai Armlet": 3000, "Jade Armlet": 3400, "Venetia Shield": 2800,
    "Red Hat": 3000, "Golden Hairpin": 3700, "Cross Helm": 2200,
    "Diamond Helm": 3000, "Power Vest": 7200, "Gaia Gear": 8700,
    "Shield Armor": 4300, "Demon's Mail": 5900, Potion: 50,
    "Hi-Potion": 200, "Phoenix Down": 150, "Echo Screen": 50, Soft: 100,
    Antidote: 50, "Eye Drops": 50, "Magic Tag": 100, Vaccine: 100,
    Annoyntment: 150, Tent: 800,
  });
  assert.deepEqual([...new Set(stocks.get("disc-4.return-to-gaia::Kumool's Mogshop").map((entry) => entry.availability))], ["window-unverified"]);
  const summit = prices("disc-2.journey-to-treno::Summit Station Shop");
  assert.equal(summit["Silver Gloves"], 720);
  assert.equal(summit["Iron Helm"], 450);
  const trenoGlassArmlet = indexedShopEntries.find((entry) => entry.pathId === "item-path.disc-2.treno.glass-armlet-shop");
  assert.equal(trenoGlassArmlet?.cost?.amount, 250);

  const treasureMethods = new Set(["chest", "fixed-pickup", "hidden-pickup"]);
  const canonicalTreasurePaths = publishedItemPaths.filter((path) => treasureMethods.has(path.method));
  const indexedTreasureEntries = treasureReferenceGroups.flatMap((group) => group.entries);
  assert.equal(indexedTreasureEntries.length, canonicalTreasurePaths.length);
  assert.ok(treasureReferenceGroups.length >= 20);
});
