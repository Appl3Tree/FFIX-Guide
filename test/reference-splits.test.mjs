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
