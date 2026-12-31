import assert from "node:assert/strict";
import test from "node:test";
import {
  abilityEquipmentChapterIds,
  abilityEquipmentClaims,
  abilityEquipmentItems,
  actionAbilityRouteSummaries,
} from "../src/data/abilityEquipmentIndex.ts";
import { actionAbilityMastery } from "../src/data/abilityMastery.ts";
import { equipmentAbilityChapterIds } from "../src/data/equipmentAbilityChapters.ts";
import { equipmentAbilityClaims, gameItems, itemAcquisitionPaths } from "../src/data/items.ts";

test("generated abilityEquipmentIndex matches canonical claims, items, chapters, and action-ability route summaries", () => {
  assert.deepEqual(
    abilityEquipmentClaims,
    equipmentAbilityClaims.map(({ itemId, abilityName, sourceIds, verification, sourceConflict }) => ({
      itemId,
      abilityName,
      sourceIds,
      verification,
      ...(sourceConflict ? { sourceConflict } : {}),
    })),
  );

  const itemById = new Map(abilityEquipmentItems.map((item) => [item.id, item]));
  const itemByName = new Map(abilityEquipmentItems.map((item) => [item.name, item]));
  const gameItemById = new Map(gameItems.map((item) => [item.id, item]));
  const gameItemByName = new Map(gameItems.map((item) => [item.name, item]));

  for (const claim of equipmentAbilityClaims) {
    const canonical = gameItemById.get(claim.itemId);
    assert.ok(canonical, `missing canonical item ${claim.itemId}`);
    assert.deepEqual(itemById.get(claim.itemId), { id: canonical.id, name: canonical.name });
    assert.deepEqual(
      abilityEquipmentChapterIds[claim.itemId] ?? [],
      equipmentAbilityChapterIds[claim.itemId] ?? [],
    );
  }

  const actionEquipmentIds = new Set();
  for (const entry of actionAbilityMastery) {
    for (const equipmentName of entry.equipmentNames) {
      const canonical = gameItemByName.get(equipmentName);
      if (!canonical) continue;
      actionEquipmentIds.add(canonical.id);
      assert.deepEqual(itemByName.get(equipmentName), { id: canonical.id, name: canonical.name });
      assert.deepEqual(
        abilityEquipmentChapterIds[canonical.id] ?? [],
        equipmentAbilityChapterIds[canonical.id] ?? [],
      );
    }
  }

  const actualSummaryKeys = new Set(
    actionAbilityRouteSummaries.map((s) => `${s.itemId}\0${s.chapterId}\0${s.method}\0${s.availability}`),
  );
  assert.equal(actualSummaryKeys.size, actionAbilityRouteSummaries.length, "route summaries should be deduplicated");

  for (const path of itemAcquisitionPaths) {
    if (path.auditOnly || !actionEquipmentIds.has(path.itemId)) continue;
    const chapters = equipmentAbilityChapterIds[path.itemId];
    if (!chapters || !chapters.includes(path.chapterId)) continue;
    const key = `${path.itemId}\0${path.chapterId}\0${path.method}\0${path.availability}`;
    assert.ok(actualSummaryKeys.has(key), `missing route summary ${key}`);
  }
});
