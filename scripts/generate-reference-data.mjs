import { writeFile } from "node:fs/promises";
import { enemyEncounters, enemyRecords } from "../src/data/enemies.ts";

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

await writeFile(new URL("../src/data/itemEnemyIndex.ts", import.meta.url), itemIndexSource);
await writeFile(new URL("../src/data/blueMagicTeacherIndex.ts", import.meta.url), blueMagicIndexSource);
console.log(`Generated item enemy index (${itemEnemyRecords.length} enemies, ${itemEnemyEncounters.length} encounters) and Blue Magic teacher index (${blueMagicTeachersByAbility.size} spells).`);
