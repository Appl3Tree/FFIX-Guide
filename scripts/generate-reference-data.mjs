import { writeFile } from "node:fs/promises";
import { enemyEncounters, enemyRecords } from "../src/data/enemies.ts";
import { actionAbilityMastery } from "../src/data/abilityMastery.ts";
import { equipmentAbilityChapterIds } from "../src/data/equipmentAbilityChapters.ts";
import { equipmentAbilityClaims, gameItems, itemAcquisitionPaths } from "../src/data/items.ts";
import { sources } from "../src/data/sources.ts";


const itemEnemyRecords = enemyRecords.map(({ id, name, sourceIds, encounterIds, steals, drops }) => ({
  id,
  name,
  sourceIds,
  encounterIds,
  steals,
  drops,
}));
const itemEnemyEncounters = enemyEncounters.map(({ id, chapterId, location, sourceIds, formation }) => ({
  id,
  chapterId,
  location,
  sourceIds,
  formation: formation.map(({ enemyId, quantity, quantityRange }) => ({
    enemyId,
    quantity,
    ...(quantityRange ? { quantityRange } : {}),
  })),
}));

const blueMagicTeachersByAbility = new Map();
for (const enemy of enemyRecords) {
  for (const skill of enemy.blueMagic) {
    if (skill.command !== "Eat") continue;
    const teachers = blueMagicTeachersByAbility.get(skill.name) ?? [];
    const locations = [
      { chapterId: enemy.chapterId, objectiveIds: skill.objectiveIds, sourceIds: skill.sourceIds },
      ...(skill.additionalTeacherLocations ?? []),
    ];
    for (const location of locations) {
      const existing = teachers.find((teacher) => teacher.enemyName === enemy.name && teacher.chapterId === location.chapterId);
      if (existing) {
        existing.objectiveIds = [...new Set([...existing.objectiveIds, ...location.objectiveIds])];
        existing.sourceIds = [...new Set([...existing.sourceIds, ...location.sourceIds])];
      } else {
        teachers.push({
          enemyName: enemy.name,
          chapterId: location.chapterId,
          objectiveIds: [...location.objectiveIds],
          sourceIds: [...new Set(location.sourceIds)],
        });
        blueMagicTeachersByAbility.set(skill.name, teachers);
      }
    }
  }
}
const sortedBlueMagicTeachersByAbility = Object.fromEntries(
  [...blueMagicTeachersByAbility.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([abilityName, teachers]) => [
      abilityName,
      teachers.sort((left, right) => left.enemyName.localeCompare(right.enemyName) || left.chapterId.localeCompare(right.chapterId)),
    ]),
);

const itemIndexSource = `// Generated from enemies.ts. Run npm run generate:reference-data after changing bestiary records.\nimport type { EnemyEncounter, EnemyRecord } from "./enemies.ts";\n\nexport type ItemEnemyRecord = Pick<EnemyRecord, "id" | "name" | "sourceIds" | "encounterIds" | "steals" | "drops">;\nexport type ItemEnemyEncounter = Pick<EnemyEncounter, "id" | "chapterId" | "location" | "sourceIds" | "formation">;\n\nexport const itemEnemyRecords: ItemEnemyRecord[] = ${JSON.stringify(itemEnemyRecords, null, 2)};\n\nexport const itemEnemyEncounters: ItemEnemyEncounter[] = ${JSON.stringify(itemEnemyEncounters, null, 2)};\n`;
const blueMagicIndexSource = `// Generated from enemies.ts. Run npm run generate:reference-data after changing Blue Magic teachers.\nimport type { BlueMagicTeacher } from "./blueMagicMastery.ts";\n\nexport const blueMagicTeachersByAbility: Record<string, BlueMagicTeacher[]> = ${JSON.stringify(sortedBlueMagicTeachersByAbility, null, 2)};\n`;
const sourceLinkRecords = sources.map(({ id, title, publisher, url }) => ({ id, title, publisher, url }));
const sourceLinksSource = `// Generated from sources.ts. Run npm run generate:reference-data after changing the source register.\nimport type { GuideSource } from "./sources.ts";\n\n/** Compact citation labels for views that need display links but not full research notes. */\nexport type SourceLink = Pick<GuideSource, "id" | "title" | "publisher" | "url">;\nexport const sourceLinks: SourceLink[] = ${JSON.stringify(sourceLinkRecords, null, 2)};\n`;


await writeFile(new URL("../src/data/itemEnemyIndex.ts", import.meta.url), itemIndexSource);
await writeFile(new URL("../src/data/blueMagicTeacherIndex.ts", import.meta.url), blueMagicIndexSource);
await writeFile(new URL("../src/data/sourceLinks.ts", import.meta.url), sourceLinksSource);
const claimItemIds = new Set(equipmentAbilityClaims.map((claim) => claim.itemId));
const actionEquipmentNames = new Set(actionAbilityMastery.flatMap((entry) => entry.equipmentNames));
const abilityEquipmentItems = gameItems
  .filter((item) => claimItemIds.has(item.id) || actionEquipmentNames.has(item.name))
  .map(({ id, name }) => ({ id, name }));
const relevantAbilityItemIds = new Set(abilityEquipmentItems.map((item) => item.id));
const actionEquipmentItemIds = new Set(
  abilityEquipmentItems.filter((item) => actionEquipmentNames.has(item.name)).map((item) => item.id),
);
const abilityEquipmentClaimRecords = equipmentAbilityClaims.map(({ itemId, abilityName, sourceIds, verification, sourceConflict }) => ({
  itemId,
  abilityName,
  sourceIds,
  verification,
  ...(sourceConflict ? { sourceConflict } : {}),
}));
const abilityEquipmentChapters = Object.fromEntries(
  Object.entries(equipmentAbilityChapterIds).filter(([itemId]) => relevantAbilityItemIds.has(itemId)),
);
const actionAbilityRouteSummaries = [];
const seenRouteSummaries = new Set();
for (const path of itemAcquisitionPaths) {
  if (!actionEquipmentItemIds.has(path.itemId)) continue;
  const chapterIds = abilityEquipmentChapters[path.itemId];
  if (!chapterIds || !chapterIds.includes(path.chapterId)) continue;
  const summaryKey = `${path.itemId}\0${path.chapterId}\0${path.method}\0${path.availability}`;
  if (seenRouteSummaries.has(summaryKey)) continue;
  seenRouteSummaries.add(summaryKey);
  actionAbilityRouteSummaries.push({
    itemId: path.itemId,
    chapterId: path.chapterId,
    method: path.method,
    availability: path.availability,
  });
}

const abilityEquipmentIndexSource = `// Generated from items.ts, abilityMastery.ts, and equipmentAbilityChapters.ts. Run npm run generate:reference-data after changing equipment ability claims, mastery, or item routes.\nimport type { EquipmentAbilityClaim, GameItem, ItemAcquisitionPath } from "./items.ts";\n\nexport type AbilityEquipmentClaim = Pick<EquipmentAbilityClaim, "itemId" | "abilityName" | "sourceIds" | "verification" | "sourceConflict">;\nexport type AbilityEquipmentItem = Pick<GameItem, "id" | "name">;\nexport type ActionAbilityRouteSummary = Pick<ItemAcquisitionPath, "itemId" | "chapterId" | "method" | "availability">;\n\nexport const abilityEquipmentClaims: AbilityEquipmentClaim[] = ${JSON.stringify(abilityEquipmentClaimRecords, null, 2)};\n\nexport const abilityEquipmentItems: AbilityEquipmentItem[] = ${JSON.stringify(abilityEquipmentItems, null, 2)};\n\nexport const abilityEquipmentChapterIds: Record<string, string[]> = ${JSON.stringify(abilityEquipmentChapters, null, 2)};\n\nexport const actionAbilityRouteSummaries: ActionAbilityRouteSummary[] = ${JSON.stringify(actionAbilityRouteSummaries, null, 2)};\n`;
await writeFile(new URL("../src/data/abilityEquipmentIndex.ts", import.meta.url), abilityEquipmentIndexSource);
console.log(
  `Generated item enemy index (${itemEnemyRecords.length} enemies, ${itemEnemyEncounters.length} encounters), Blue Magic teacher index (${blueMagicTeachersByAbility.size} spells), and ability equipment index (${abilityEquipmentClaimRecords.length} claims, ${abilityEquipmentItems.length} items, ${actionAbilityRouteSummaries.length} route summaries).`,
);
