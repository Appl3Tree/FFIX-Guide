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

test("split item path shards preserve every item acquisition path and per-item loader lookup", async () => {
  assert.equal(splitGameItems.length, gameItems.length);
  assert.equal(splitTargets.length, sourceInventoryTargets.length);
  assert.equal(splitClaims.length, equipmentAbilityClaims.length);
  assert.equal(totalItemAcquisitionPaths, itemAcquisitionPaths.length);

  const allPathsByItem = await loadAllItemPaths();
  const loadedPathIds = Object.values(allPathsByItem).flat().map((path) => path.id).sort();
  assert.deepEqual(loadedPathIds, itemAcquisitionPaths.map((path) => path.id).sort());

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

test("generated shopReferenceIndex and treasureReferenceIndex match every canonical shop, auction, chest, and pickup path", () => {
  const shopReferenceGroups = [...shopReferenceGroupsPart1, ...shopReferenceGroupsPart2];
  const shopMethods = new Set(["shop", "shop-candidate", "mogshop", "moogle-shop", "auction"]);
  const canonicalShopPaths = itemAcquisitionPaths.filter((path) => shopMethods.has(path.method));
  const indexedShopEntries = shopReferenceGroups.flatMap((group) => group.entries);
  assert.equal(indexedShopEntries.length, canonicalShopPaths.length);
  assert.ok(shopReferenceGroups.some((group) => group.kind === "auction"));
  assert.ok(shopReferenceGroups.some((group) => group.kind === "mogshop"));
  assert.ok(shopReferenceGroups.some((group) => group.kind === "shop"));

  const treasureMethods = new Set(["chest", "fixed-pickup", "hidden-pickup"]);
  const canonicalTreasurePaths = itemAcquisitionPaths.filter((path) => treasureMethods.has(path.method));
  const indexedTreasureEntries = treasureReferenceGroups.flatMap((group) => group.entries);
  assert.equal(indexedTreasureEntries.length, canonicalTreasurePaths.length);
  assert.ok(treasureReferenceGroups.length >= 20);
});

test("generated per-disc chapterFieldKit shards cover all 44 chapters with unique mark IDs and earliest-appearance flags", async () => {
  const [{ chapterFieldKitsDisc1 }, { chapterFieldKitsDisc2 }, { chapterFieldKitsDisc3 }, { chapterFieldKitsDisc4 }] = await Promise.all([
    import("../src/data/chapterFieldKitDisc1.ts"),
    import("../src/data/chapterFieldKitDisc2.ts"),
    import("../src/data/chapterFieldKitDisc3.ts"),
    import("../src/data/chapterFieldKitDisc4.ts"),
  ]);
  const allKits = { ...chapterFieldKitsDisc1, ...chapterFieldKitsDisc2, ...chapterFieldKitsDisc3, ...chapterFieldKitsDisc4 };
  assert.equal(Object.keys(allKits).length, 44);

  const alexandria = allKits["disc-1.alexandria"];
  assert.ok(alexandria);
  assert.ok(alexandria.treasures.length >= 10);
  const maskedMan = alexandria.enemies.find((enemy) => enemy.name.includes("Masked Man"));
  assert.ok(maskedMan, "Alexandria field kit must include Masked Man");
  assert.equal(maskedMan.category, "boss");
  assert.equal(maskedMan.isFirstAppearance, true);
  assert.ok(maskedMan.steals.length >= 3);
  const dali = allKits["disc-1.village-of-dali"];
  assert.ok(dali && dali.shops.length >= 1);
  const lindblum = allKits["disc-1.lindblum"];
  assert.ok(lindblum && lindblum.shops.length >= 2 && lindblum.synthesis.length >= 5);

  const evilForest = allKits["disc-1.evil-forest"];
  assert.ok(evilForest);
  assert.ok(evilForest.ates.length >= 6);
  assert.equal(evilForest.ates[0].markId.startsWith("ate.") || evilForest.ates[0].markId.startsWith("disc-1."), true);
});
