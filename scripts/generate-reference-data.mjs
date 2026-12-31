import { writeFile } from "node:fs/promises";
import { enemyCatalogCoverage, enemyEncounters, enemyRecords } from "../src/data/enemies.ts";
import { actionAbilityMastery, supportAbilityMastery } from "../src/data/abilityMastery.ts";
import { blueMagicMasteryObjectiveId } from "../src/data/blueMagicMastery.ts";
import { chocographMapObjectiveId, chocographMaps } from "../src/data/chocobo.ts";
import { characterCommandReference } from "../src/data/characterCommands.ts";
import { missables } from "../src/data/missables.ts";
import { ragtimeMouseQuestions } from "../src/data/ragtimeMouse.ts";
import { sideContentRecords } from "../src/data/sideContent.ts";
import { tetraMasterCardNames } from "../src/data/tetraMasterObjectives.ts";
import { formatPlayerLabel, formatPlayerText, isInternalProvenanceNote } from "../src/lib/playerCopy.ts";
import {
  androidAchievements,
  iosAchievements,
  ps4Trophies,
  steamAchievements,
  xboxAchievements,
} from "../src/data/achievements.ts";
import { equipmentAbilityChapterIds } from "../src/data/equipmentAbilityChapters.ts";
import { equipmentAbilityClaims, gameItems, itemAcquisitionPaths as sourceItemAcquisitionPaths, itemCategoryGuidance, sourceInventoryTargets } from "../src/data/items.ts";
import { synthesisRecipes } from "../src/data/synthesis.ts";
import { guideChapterSequence } from "../src/data/progression.ts";
import { guideAreas } from "../src/data/guide.ts";
import { activeTimeEvents } from "../src/data/ates.ts";
import { sources } from "../src/data/sources.ts";
import { walkthroughChapters } from "../src/data/walkthrough.ts";
import {
  ateSectionMap,
  encounterSectionMap,
  normalizeWalkthroughShopName,
  shopSectionMap,
  synthesisSectionMap,
  treasureSectionMap,
  walkthroughAreaPoolSupplements,
  walkthroughFixedEncounterSupplements,
} from "../src/data/walkthroughSectionMap.ts";
import { walkthroughFieldPickups } from "../src/data/walkthroughFieldPickups.ts";

const itemAcquisitionPaths = sourceItemAcquisitionPaths.filter((path) => !path.auditOnly);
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

// Chapters where Quina is not recruited or is absent from the active party.
// Never emit inline Eat checkboxes on enemies in these chapters, and route
// Blue Magic teacher index links to the earliest chapter where Quina can encounter them.
const NON_QUINA_CHAPTER_IDS = new Set([
  "disc-1.alexandria",
  "disc-1.evil-forest",
  "disc-1.ice-cavern",
  "disc-1.village-of-dali",
  "disc-1.cargo-ship",
  "disc-1.lindblum",
  "disc-2.journey-to-treno",
  "disc-2.treno",
  "disc-2.return-to-alexandria",
  "disc-2.pinnacle-rocks",
  "disc-2.return-to-lindblum",
  "disc-2.conde-petie-mountain-path",
  "disc-2.madain-sari",
  "disc-2.journey-to-iifa-tree",
  "disc-2.iifa-tree",
  "disc-2.return-to-madain-sari",
  "disc-2.battle-of-iifa-tree",
  "disc-3.the-home-front",
  "disc-3.card-tournament",
  "disc-3.trouble-on-the-home-front",
]);

const QUINA_EARLIEST_TEACHER_CHAPTER_BY_ENEMY_ID = {
  "enemy.carve-spider": "disc-1.exploring-lindblum-kingdom",
  "enemy.vice": "disc-1.exploring-lindblum-kingdom",
  "enemy.skeleton": "disc-1.journey-to-burmecia",
  "enemy.seeker-bat": "disc-2.journey-to-outer-continent",
  "enemy.goblin": "disc-3.on-the-high-seas",
  "enemy.mu": "disc-3.on-the-high-seas",
  "enemy.python": "disc-3.on-the-high-seas",
  "enemy.ghost": "disc-3.on-the-high-seas",
  "enemy.trick-sparrow": "disc-3.on-the-high-seas",
  "enemy.blazer-beetle": "disc-3.on-the-high-seas",
  "enemy.ochu": "disc-3.on-the-high-seas",
  "enemy.gnoll": "disc-3.on-the-high-seas",
  "enemy.troll": "disc-3.on-the-high-seas",
  "enemy.dracozombie": "disc-3.on-the-high-seas",
  "enemy.stroper": "disc-3.on-the-high-seas",
  "enemy.zombie": "disc-3.on-the-high-seas",
};

const blueMagicTeachersByAbility = new Map();
for (const enemy of enemyRecords) {
  for (const skill of enemy.blueMagic) {
    if (skill.command !== "Eat") continue;
    const teachers = blueMagicTeachersByAbility.get(skill.name) ?? [];
    const primaryChapterId = NON_QUINA_CHAPTER_IDS.has(enemy.chapterId)
      ? (QUINA_EARLIEST_TEACHER_CHAPTER_BY_ENEMY_ID[enemy.id] ?? enemy.chapterId)
      : enemy.chapterId;
    const locations = [
      { chapterId: primaryChapterId, objectiveIds: skill.objectiveIds, sourceIds: skill.sourceIds },
      ...(skill.additionalTeacherLocations ?? []).map((loc) => ({
        ...loc,
        chapterId: NON_QUINA_CHAPTER_IDS.has(loc.chapterId)
          ? (QUINA_EARLIEST_TEACHER_CHAPTER_BY_ENEMY_ID[enemy.id] ?? loc.chapterId)
          : loc.chapterId,
      })),
    ];
    for (const location of locations) {
      const existing = teachers.find((teacher) => teacher.enemyId === enemy.id && teacher.chapterId === location.chapterId);
      if (existing) {
        existing.objectiveIds = [...new Set([...existing.objectiveIds, ...location.objectiveIds])];
        existing.sourceIds = [...new Set([...existing.sourceIds, ...location.sourceIds])];
      } else {
        teachers.push({
          enemyId: enemy.id,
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
const ITEM_PATH_SHARD_COUNT = 6;
const itemPathsByItem = new Map();
for (const path of itemAcquisitionPaths) {
  const existing = itemPathsByItem.get(path.itemId);
  if (existing) existing.push(path);
  else itemPathsByItem.set(path.itemId, [path]);
}
const itemPathShardMaps = Array.from({ length: ITEM_PATH_SHARD_COUNT }, () => ({}));
const itemPathShardWeights = Array.from({ length: ITEM_PATH_SHARD_COUNT }, () => 0);
const itemPathShardByItemId = {};
const itemPathCountByItemId = {};
const weightedItemEntries = [...itemPathsByItem.entries()]
  .map(([itemId, paths]) => ({ itemId, paths, weight: JSON.stringify(paths).length }))
  .sort((left, right) => right.weight - left.weight || left.itemId.localeCompare(right.itemId));
for (const { itemId, paths, weight } of weightedItemEntries) {
  let targetShard = 0;
  for (let index = 1; index < ITEM_PATH_SHARD_COUNT; index += 1) {
    if (itemPathShardWeights[index] < itemPathShardWeights[targetShard]) targetShard = index;
  }
  itemPathShardMaps[targetShard][itemId] = paths;
  itemPathShardWeights[targetShard] += weight;
  itemPathShardByItemId[itemId] = targetShard;
  itemPathCountByItemId[itemId] = paths.length;
}
for (const item of gameItems) {
  if (!(item.id in itemPathCountByItemId)) itemPathCountByItemId[item.id] = 0;
}
const itemEnemyNames = Object.fromEntries(enemyRecords.map((enemy) => [enemy.id, enemy.name]));
const itemCatalogIndexSource = `// Generated from items.ts and enemies.ts. Run npm run generate:reference-data after changing item or enemy records.\nimport type { EquipmentAbilityClaim, GameItem, ItemCategoryGuidance, ItemInventoryTarget } from "./items.ts";\n\nexport const gameItems: GameItem[] = ${JSON.stringify(gameItems)};\nexport const sourceInventoryTargets: ItemInventoryTarget[] = ${JSON.stringify(sourceInventoryTargets)};\nexport const itemCategoryGuidance: ItemCategoryGuidance[] = ${JSON.stringify(itemCategoryGuidance)};\nexport const equipmentAbilityClaims: EquipmentAbilityClaim[] = ${JSON.stringify(equipmentAbilityClaims)};\nexport const itemEnemyNames: Record<string, string> = ${JSON.stringify(itemEnemyNames)};\nexport const itemPathCountByItemId: Record<string, number> = ${JSON.stringify(itemPathCountByItemId)};\nexport const itemPathShardByItemId: Record<string, number> = ${JSON.stringify(itemPathShardByItemId)};\nexport const totalItemAcquisitionPaths = ${itemAcquisitionPaths.length};\n`;
await writeFile(new URL("../src/data/itemCatalogIndex.ts", import.meta.url), itemCatalogIndexSource);
for (let index = 0; index < ITEM_PATH_SHARD_COUNT; index += 1) {
  const shardSource = `// Generated from items.ts. Run npm run generate:reference-data after changing item acquisition paths.\nimport type { ItemAcquisitionPath } from "./items.ts";\n\nexport const itemPathsByItemId: Record<string, ItemAcquisitionPath[]> = ${JSON.stringify(itemPathShardMaps[index])};\n`;
  await writeFile(new URL(`../src/data/itemPathsShard${index}.ts`, import.meta.url), shardSource);
}

const ENEMY_PART_COUNT = 3;
const enemyParts = Array.from({ length: ENEMY_PART_COUNT }, () => []);
const totalEnemyWeight = enemyRecords.reduce((sum, enemy) => sum + JSON.stringify(enemy).length, 0);
const targetEnemyPartWeight = totalEnemyWeight / ENEMY_PART_COUNT;
let currentEnemyPart = 0;
let currentEnemyWeight = 0;
for (const enemy of enemyRecords) {
  const weight = JSON.stringify(enemy).length;
  if (currentEnemyPart < ENEMY_PART_COUNT - 1 && currentEnemyWeight > 0 && currentEnemyWeight + weight > targetEnemyPartWeight) {
    currentEnemyPart += 1;
    currentEnemyWeight = 0;
  }
  enemyParts[currentEnemyPart].push(enemy);
  currentEnemyWeight += weight;
}
const enemyEncountersDataSource = `// Generated from enemies.ts. Run npm run generate:reference-data after changing bestiary records.\nimport type { EnemyEncounter, enemyCatalogCoverage as EnemyCatalogCoverageValue } from "./enemies.ts";\n\nexport const enemyCatalogCoverage: typeof EnemyCatalogCoverageValue = ${JSON.stringify(enemyCatalogCoverage)};\nexport const enemyEncounters: EnemyEncounter[] = ${JSON.stringify(enemyEncounters)};\n`;
await writeFile(new URL("../src/data/enemyEncountersData.ts", import.meta.url), enemyEncountersDataSource);
for (let index = 0; index < ENEMY_PART_COUNT; index += 1) {
  const partNumber = index + 1;
  const partSource = `// Generated from enemies.ts. Run npm run generate:reference-data after changing bestiary records.\nimport type { EnemyRecord } from "./enemies.ts";\n\nexport const enemyRecordsPart${partNumber}: EnemyRecord[] = ${JSON.stringify(enemyParts[index])};\n`;
  await writeFile(new URL(`../src/data/enemyRecordsPart${partNumber}.ts`, import.meta.url), partSource);
}
const chocographRewardPaths = itemAcquisitionPaths.filter((path) =>
  path.method === "chocograph" &&
  path.itemId !== "game-item.chocograph-piece" &&
  !path.itemId.startsWith("game-item.chocograph-"),
);
const chocographRewardItemIds = new Set(chocographRewardPaths.map((path) => path.itemId));
const chocographRewardItems = gameItems
  .filter((item) => chocographRewardItemIds.has(item.id))
  .map(({ id, name }) => ({ id, name }));
const chocographRewardsIndexSource = `// Generated from items.ts. Run npm run generate:reference-data after changing Chocograph item reward paths.\nimport type { GameItem, ItemAcquisitionPath } from "./items.ts";\n\nexport type ChocographRewardItem = Pick<GameItem, "id" | "name">;\nexport const chocographRewardItems: ChocographRewardItem[] = ${JSON.stringify(chocographRewardItems)};\nexport const chocographRewardPaths: ItemAcquisitionPath[] = ${JSON.stringify(chocographRewardPaths)};\n`;
await writeFile(new URL("../src/data/chocographRewardsIndex.ts", import.meta.url), chocographRewardsIndexSource);

const summonAbilityNames = new Set([
  "Shiva", "Ifrit", "Ramuh", "Atomos", "Odin", "Leviathan", "Bahamut", "Ark",
  "Carbuncle", "Fenrir", "Phoenix", "Madeen",
]);
const summonEquipmentNames = new Set(
  actionAbilityMastery
    .filter((entry) => summonAbilityNames.has(entry.abilityName))
    .map((entry) => entry.equipmentNames[0])
    .filter(Boolean),
);
const summonItems = gameItems.filter((item) => summonEquipmentNames.has(item.name));
const summonItemIds = new Set(summonItems.map((item) => item.id));
const summonItemPaths = itemAcquisitionPaths.filter((path) => summonItemIds.has(path.itemId));
const summonEnemyIds = new Set(summonItemPaths.map((path) => path.enemyId).filter(Boolean));
const summonEnemyNames = Object.fromEntries(
  enemyRecords.filter((enemy) => summonEnemyIds.has(enemy.id)).map((enemy) => [enemy.id, enemy.name]),
);
const summonReferenceIndexSource = `// Generated from items.ts, enemies.ts, and abilityMastery.ts. Run npm run generate:reference-data after changing summon learning items or routes.\nimport type { GameItem, ItemAcquisitionPath } from "./items.ts";\n\nexport const summonItems: GameItem[] = ${JSON.stringify(summonItems)};\nexport const summonItemPaths: ItemAcquisitionPath[] = ${JSON.stringify(summonItemPaths)};\nexport const summonEnemyNames: Record<string, string> = ${JSON.stringify(summonEnemyNames)};\n`;
await writeFile(new URL("../src/data/summonReferenceIndex.ts", import.meta.url), summonReferenceIndexSource);

const itemById = new Map(gameItems.map((item) => [item.id, item]));
const synthesisPathsByItemId = new Map();
for (const path of itemAcquisitionPaths) {
  if (path.method !== "synthesis") continue;
  const existing = synthesisPathsByItemId.get(path.itemId) ?? [];
  existing.push(path);
  synthesisPathsByItemId.set(path.itemId, existing);
}
const cleanOptionalText = (raw) => {
  if (!raw || isInternalProvenanceNote(raw)) return undefined;
  const cleaned = formatPlayerText(raw);
  return cleaned || undefined;
};
const cleanConditionText = (raw) => {
  if (!raw) return undefined;
  const cleaned = formatPlayerText(raw);
  return cleaned || undefined;
};

const synthesisReferenceRecords = synthesisRecipes.map((recipe) => {
  const resultItem = itemById.get(recipe.resultItemId);
  const windows = (synthesisPathsByItemId.get(recipe.resultItemId) ?? []).map((path) => {
    const cleanConditions = cleanConditionText(path.conditions);
    const cleanNotes = cleanOptionalText(path.notes);
    return {
      pathId: path.id,
      chapterId: path.chapterId,
      shopName: formatPlayerLabel(path.shopName ?? recipe.shopName),
      availability: path.availability,
      ...(path.cost ? { cost: path.cost } : {}),
      ...(cleanConditions ? { conditions: cleanConditions } : {}),
      ...(cleanNotes ? { notes: cleanNotes } : {}),
      sourceIds: path.sourceIds,
    };
  });
  const cleanRecipeNotes = cleanOptionalText(recipe.notes);
  return {
    id: recipe.id,
    resultItemId: recipe.resultItemId,
    resultName: resultItem?.name ?? recipe.resultItemId,
    resultCategory: resultItem?.category ?? "equipment",
    ingredients: recipe.ingredients.map((ingredient) => ({
      itemId: ingredient.itemId,
      name: itemById.get(ingredient.itemId)?.name ?? ingredient.itemId,
      quantity: ingredient.quantity,
    })),
    earliestChapterId: recipe.chapterId,
    earliestShopName: formatPlayerLabel(recipe.shopName),
    cost: recipe.cost,
    windows,
    ...(cleanRecipeNotes ? { notes: cleanRecipeNotes } : {}),
    sourceIds: recipe.sourceIds,
  };
}).sort((left, right) => left.resultName.localeCompare(right.resultName));
const synthesisReferenceIndexSource = `// Generated from synthesis.ts and items.ts. Run npm run generate:reference-data after changing synthesis recipes or paths.\nimport type { ItemAcquisitionAvailability, ItemCost } from "./items.ts";\n\nexport type SynthesisReferenceWindow = {\n  pathId: string;\n  chapterId: string;\n  shopName: string;\n  availability: ItemAcquisitionAvailability;\n  cost?: ItemCost;\n  conditions?: string;\n  notes?: string;\n  sourceIds: string[];\n};\n\nexport type SynthesisReferenceRecord = {\n  id: string;\n  resultItemId: string;\n  resultName: string;\n  resultCategory: string;\n  ingredients: { itemId: string; name: string; quantity: number }[];\n  earliestChapterId: string;\n  earliestShopName: string;\n  cost: ItemCost;\n  windows: SynthesisReferenceWindow[];\n  notes?: string;\n  sourceIds: string[];\n};\n\nexport const synthesisReferenceRecords: SynthesisReferenceRecord[] = ${JSON.stringify(synthesisReferenceRecords)};\n`;
await writeFile(new URL("../src/data/synthesisReferenceIndex.ts", import.meta.url), synthesisReferenceIndexSource);

const chapterOrderIndex = new Map(guideChapterSequence.map((chapterId, index) => [chapterId, index]));
const shopMethods = new Set(["shop", "shop-candidate", "mogshop", "moogle-shop", "auction"]);
const shopGroupsByKey = new Map();
for (const path of itemAcquisitionPaths) {
  if (!shopMethods.has(path.method)) continue;
  const kind = path.method === "auction" ? "auction" : path.method === "mogshop" || path.method === "moogle-shop" ? "mogshop" : "shop";
  const rawShopName = path.shopName ?? (kind === "auction" ? "Treno Auction House" : kind === "mogshop" ? "Moogle Shop" : "Shop");
  const shopName = normalizeWalkthroughShopName(formatPlayerLabel(rawShopName) || rawShopName, kind, path.chapterId);
  const key = `${path.chapterId}::${shopName}`;
  const group = shopGroupsByKey.get(key) ?? {
    id: key,
    chapterId: path.chapterId,
    shopName,
    kind,
    entries: [],
  };
  const item = itemById.get(path.itemId);
  const cleanConditions = cleanConditionText(path.conditions);
  const cleanNotes = cleanOptionalText(path.notes);
  group.entries.push({
    pathId: path.id,
    itemId: path.itemId,
    itemName: item?.name ?? path.itemId,
    itemCategory: item?.category ?? "equipment",
    method: path.method,
    availability: path.availability,
    ...(path.cost ? { cost: path.cost } : {}),
    ...(cleanConditions ? { conditions: cleanConditions } : {}),
    ...(cleanNotes ? { notes: cleanNotes } : {}),
    sourceIds: path.sourceIds,
  });
  shopGroupsByKey.set(key, group);
}
const shopReferenceGroups = [...shopGroupsByKey.values()]
  .map((group) => ({
    ...group,
    entries: group.entries.sort((left, right) => left.itemName.localeCompare(right.itemName)),
  }))
  .sort((left, right) => {
    const orderDiff = (chapterOrderIndex.get(left.chapterId) ?? 999) - (chapterOrderIndex.get(right.chapterId) ?? 999);
    if (orderDiff !== 0) return orderDiff;
    return left.shopName.localeCompare(right.shopName);
  });
const shopSplitIndex = Math.ceil(shopReferenceGroups.length / 2);
const shopReferenceGroupsPart1 = shopReferenceGroups.slice(0, shopSplitIndex);
const shopReferenceGroupsPart2 = shopReferenceGroups.slice(shopSplitIndex);
const shopTypesHeader = `// Generated from items.ts and progression.ts. Run npm run generate:reference-data after changing shop or auction paths.\nimport type { ItemAcquisitionAvailability, ItemAcquisitionMethod, ItemCost } from "./items.ts";\n\nexport type ShopReferenceEntry = {\n  pathId: string;\n  itemId: string;\n  itemName: string;\n  itemCategory: string;\n  method: ItemAcquisitionMethod;\n  availability: ItemAcquisitionAvailability;\n  cost?: ItemCost;\n  conditions?: string;\n  notes?: string;\n  sourceIds: string[];\n};\n\nexport type ShopReferenceGroup = {\n  id: string;\n  chapterId: string;\n  shopName: string;\n  kind: "shop" | "mogshop" | "auction";\n  entries: ShopReferenceEntry[];\n};\n`;
await writeFile(
  new URL("../src/data/shopReferencePart1.ts", import.meta.url),
  `${shopTypesHeader}\nexport const shopReferenceGroupsPart1: ShopReferenceGroup[] = ${JSON.stringify(shopReferenceGroupsPart1)};\n`,
);
await writeFile(
  new URL("../src/data/shopReferencePart2.ts", import.meta.url),
  `// Generated from items.ts and progression.ts. Run npm run generate:reference-data after changing shop or auction paths.\nimport type { ShopReferenceGroup } from "./shopReferencePart1.ts";\n\nexport const shopReferenceGroupsPart2: ShopReferenceGroup[] = ${JSON.stringify(shopReferenceGroupsPart2)};\n`,
);

const DISC4_STELLAZZIO_RECOVERY_MARK_OVERRIDES = {
  "item-path.disc-4.return-to-gaia.dali-aries-stellazzio": "kit.treasure:item-path.disc-1.village-of-dali.aries-stellazzio",
  "item-path.disc-4.return-to-gaia.burmecia-cancer-stellazzio": "kit.treasure:item-path.burmecia.cancer",
  "item-path.disc-4.return-to-gaia.quans-dwelling-scorpio-stellazzio": "kit.treasure:item-path.disc-2.journey-to-treno.scorpio-stellazzio",
  "item-path.disc-4.return-to-gaia.treno-gemini-stellazzio": "kit.treasure:item-path.disc-2.treno.gemini-stellazzio",
  "item-path.disc-4.return-to-gaia.treno-taurus-stellazzio": "kit.treasure:item-path.disc-2.treno.taurus-stellazzio",
  "item-path.disc-4.return-to-gaia.black-mage-village-virgo-stellazzio": "kit.treasure:item-path.disc-2.magdalene-forest.virgo-stellazzio",
  "item-path.disc-4.return-to-gaia.madain-sari-libra-stellazzio": "kit.treasure:item-path.disc-2.madain-sari.libra-stellazzio",
  "item-path.disc-4.return-to-gaia.alexandria-leo-stellazzio": "kit.treasure:item-path.disc-3.home-front.leo-stellazzio",
  "item-path.disc-4.return-to-gaia.lindblum-sagittarius-stellazzio": "kit.treasure:item-path.disc-3.the-aftermath.sagittarius-stellazzio",
  "item-path.disc-4.return-to-gaia.daguerreo-capricorn-stellazzio": "kit.treasure:item-path.disc-3.aerial-exploration.capricorn-stellazzio",
  "item-path.disc-4.return-to-gaia.ipsens-castle-aquarius-stellazzio": "kit.treasure:item-path.disc-3.ipsens-castle.aquarius-stellazzio",
};

const isOneTimeAvailability = (availability) =>
  availability === "one-time" ||
  availability === "single-use" ||
  availability === "one-time-encounter" ||
  availability === "limited-window";

const treasureMethods = new Set(["chest", "fixed-pickup", "hidden-pickup"]);
const treasureGroupsByChapter = new Map();
for (const path of itemAcquisitionPaths) {
  if (!treasureMethods.has(path.method)) continue;
  const group = treasureGroupsByChapter.get(path.chapterId) ?? {
    chapterId: path.chapterId,
    entries: [],
  };
  const item = itemById.get(path.itemId);
  const cleanConditions = cleanConditionText(path.conditions);
  const cleanNotes = cleanOptionalText(path.notes);
  group.entries.push({
    markId: DISC4_STELLAZZIO_RECOVERY_MARK_OVERRIDES[path.id] ?? `kit.treasure:${path.id}`,
    pathId: path.id,
    itemId: path.itemId,
    itemName: item?.name ?? path.itemId,
    itemCategory: item?.category ?? "equipment",
    method: path.method,
    availability: path.availability,
    ...(path.quantity !== undefined ? { quantity: path.quantity } : {}),
    ...(cleanConditions ? { conditions: cleanConditions } : {}),
    ...(cleanNotes ? { notes: cleanNotes } : {}),
    sourceIds: path.sourceIds,
  });
  treasureGroupsByChapter.set(path.chapterId, group);
}
const treasureReferenceGroups = [...treasureGroupsByChapter.values()]
  .map((group) => ({
    ...group,
    entries: group.entries.sort((left, right) => left.itemName.localeCompare(right.itemName)),
  }))
  .sort((left, right) => (chapterOrderIndex.get(left.chapterId) ?? 999) - (chapterOrderIndex.get(right.chapterId) ?? 999));
const treasureReferenceIndexSource = `// Generated from items.ts and progression.ts. Run npm run generate:reference-data after changing chest or field pickup paths.\nimport type { ItemAcquisitionAvailability, ItemAcquisitionMethod } from "./items.ts";\n\nexport type TreasureReferenceEntry = {\n  markId: string;\n  pathId: string;\n  itemId: string;\n  itemName: string;\n  itemCategory: string;\n  method: ItemAcquisitionMethod;\n  availability: ItemAcquisitionAvailability;\n  quantity?: number;\n  location?: string;\n  conditions?: string;\n  notes?: string;\n  sourceIds: string[];\n};\n\nexport type TreasureReferenceGroup = {\n  chapterId: string;\n  entries: TreasureReferenceEntry[];\n};\n\nexport const treasureReferenceGroups: TreasureReferenceGroup[] = ${JSON.stringify(treasureReferenceGroups)};\n`;
await writeFile(new URL("../src/data/treasureReferenceIndex.ts", import.meta.url), treasureReferenceIndexSource);

const enemyById = new Map(enemyRecords.map((enemy) => [enemy.id, enemy]));
const blueMagicByEnemyId = new Map();
for (const enemy of enemyRecords) {
  const skills = [];
  for (const skill of enemy.blueMagic) {
    if (skill.command !== "Eat") continue;
    if (!skills.includes(skill.name)) skills.push(skill.name);
  }
  if (skills.length > 0) {
    blueMagicByEnemyId.set(enemy.id, skills.sort((a, b) => a.localeCompare(b)));
  }
}

const firstChapterByEnemyId = new Map();
for (const encounter of [...enemyEncounters].sort((a, b) => (chapterOrderIndex.get(a.chapterId) ?? 999) - (chapterOrderIndex.get(b.chapterId) ?? 999))) {
  for (const member of encounter.formation) {
    if (!firstChapterByEnemyId.has(member.enemyId)) firstChapterByEnemyId.set(member.enemyId, encounter.chapterId);
  }
}

const firstChapterByShopItemId = new Map();
for (const group of shopReferenceGroups) {
  for (const entry of group.entries) {
    if (!firstChapterByShopItemId.has(entry.itemId)) firstChapterByShopItemId.set(entry.itemId, group.chapterId);
  }
}

const confirmedShopMethods = new Set(["shop", "mogshop", "moogle-shop", "auction"]);
const confirmedLastShopChapterByItemId = new Map();
const hasDisc4RecoveryPathByItemId = new Set();
const disc4SynthResultItemIds = new Set();
const nonSynthConfirmedItemIds = new Set();
for (const path of itemAcquisitionPaths) {
  if (path.method === "shop-candidate" || path.availability === "window-unverified") continue;
  if (path.method === "synthesis") {
    if (path.chapterId.startsWith("disc-4.")) {
      disc4SynthResultItemIds.add(path.itemId);
    }
    continue;
  }
  nonSynthConfirmedItemIds.add(path.itemId);
  // True Disc IV recoverability: direct Disc IV acquisition paths, Chocographs (all 24 stay open
  // on Disc IV), or persistent Treno Auction House listings (never pre-Disc-4 repeatable dungeon loot).
  const openOnDisc4 =
    path.chapterId.startsWith("disc-4.") ||
    path.method === "chocograph" ||
    (path.method === "auction" && !isOneTimeAvailability(path.availability));
  if (openOnDisc4) {
    hasDisc4RecoveryPathByItemId.add(path.itemId);
  }
  if (confirmedShopMethods.has(path.method)) {
    const idx = chapterOrderIndex.get(path.chapterId) ?? -1;
    const prev = confirmedLastShopChapterByItemId.get(path.itemId);
    if (!prev || idx > prev.idx) {
      confirmedLastShopChapterByItemId.set(path.itemId, { idx, chapterId: path.chapterId });
    }
  }
}
// Iterative fixed-point for Disc IV synthesis: a synthesis result is only recoverable on Disc IV
// if a Disc IV synthesis hub offers it AND every required ingredient is itself recoverable on Disc IV
// (excluding the unique one-copy Hammer).
let recoveryFixedPointChanged = true;
while (recoveryFixedPointChanged) {
  recoveryFixedPointChanged = false;
  for (const recipe of synthesisRecipes) {
    if (hasDisc4RecoveryPathByItemId.has(recipe.resultItemId)) continue;
    if (!disc4SynthResultItemIds.has(recipe.resultItemId) && !recipe.chapterId.startsWith("disc-4.")) continue;
    const allIngredientsRecoverable = recipe.ingredients.every(
      (ingredient) => ingredient.itemId !== "game-item.hammer" && hasDisc4RecoveryPathByItemId.has(ingredient.itemId),
    );
    if (allIngredientsRecoverable) {
      hasDisc4RecoveryPathByItemId.add(recipe.resultItemId);
      recoveryFixedPointChanged = true;
    }
  }
}

const uniqueAbilityItemSetsByName = new Map();
for (const claim of equipmentAbilityClaims) {
  if (claim.sourceConflict) continue;
  const set = uniqueAbilityItemSetsByName.get(claim.abilityName) ?? new Set();
  set.add(claim.itemId);
  uniqueAbilityItemSetsByName.set(claim.abilityName, set);
}
const uniqueAbilitiesByItemId = new Map();
for (const [abilityName, itemSet] of uniqueAbilityItemSetsByName.entries()) {
  if (itemSet.size !== 1) continue;
  const [onlyItemId] = itemSet;
  const list = uniqueAbilitiesByItemId.get(onlyItemId) ?? [];
  if (!list.includes(abilityName)) list.push(abilityName);
  uniqueAbilitiesByItemId.set(onlyItemId, list);
}

const LIMITED_SYNTH_INGREDIENT_IDS = new Set([
  "game-item.hammer",
  "game-item.javelin",
  "game-item.silver-gloves",
  "game-item.mythril-sword",
  "game-item.chain-mail",
  "game-item.air-racket",
  "game-item.bandana",
  "game-item.mythril-vest",
  "game-item.pumice-piece",
  "game-item.dark-matter",
  "game-item.octagon-rod",
  "game-item.rod",
  "game-item.zorlin-shape",
  "game-item.sargatanas",
]);
const NOTABLE_SHOP_SYNTH_BASE_IDS = new Set([
  ...LIMITED_SYNTH_INGREDIENT_IDS,
  "game-item.wrist",
  "game-item.steepled-hat",
]);
const synthRecipesUsingItemId = new Map();
for (const recipe of synthesisReferenceRecords) {
  for (const ingredient of recipe.ingredients) {
    const list = synthRecipesUsingItemId.get(ingredient.itemId) ?? [];
    if (!list.includes(recipe.resultName)) list.push(recipe.resultName);
    synthRecipesUsingItemId.set(ingredient.itemId, list);
  }
}

const SHOP_CUTOFF_LABELS_BY_CHAPTER = {
  "disc-1.lindblum": "Before Gizamaluke's Grotto",
  "disc-2.journey-to-treno": "Leaving Summit Station",
  "disc-2.treno": "Before Gargan Roo",
  "disc-2.cleyra": "Before Cleyra falls",
  "disc-2.return-to-lindblum": "Before Outer Continent",
  "disc-2.journey-to-outer-continent": "Before exiting Fossil Roo",
  "disc-2.outer-continent": "Pre-Shimmering Island",
  "disc-3.the-home-front": "Before Bahamut attacks",
  "disc-3.on-the-high-seas": "Pre-Desert Palace",
  "disc-3.picking-up-the-trail": "Pre-Shimmering Island",
  "disc-3.forgotten-continent": "Before Gulug Stone",
  "disc-3.desert-palace": "Pre-Shimmering Island",
  "disc-3.lost-continent": "Pre-Shimmering Island",
  "disc-3.aerial-exploration": "Pre-Shimmering Island",
  "disc-3.portal-to-another-world": "Leaving Terra",
  "disc-4.return-to-gaia": "Before Final Battle",
};

const firstChapterBySynthRecipeId = new Map();
for (const recipe of synthesisReferenceRecords) {
  const orderedWindows = [...recipe.windows].sort((a, b) => (chapterOrderIndex.get(a.chapterId) ?? 999) - (chapterOrderIndex.get(b.chapterId) ?? 999));
  if (orderedWindows[0]) firstChapterBySynthRecipeId.set(recipe.id, orderedWindows[0].chapterId);
  else firstChapterBySynthRecipeId.set(recipe.id, recipe.earliestChapterId);
}

function statSummaryValue(enemy, field, disputedStats) {
  const claims = enemy.stats.filter((entry) => entry.field === field);
  if (!claims.length) return "";
  const agreed = new Set(claims.filter((claim) => claim.verification !== "disputed").map((claim) => claim.value));
  if (agreed.size === 1) return String(agreed.values().next().value);
  disputedStats.push(field);
  // Keep the stored value for comparison in data checks. The card hides this field.
  return String(claims[0].value);
}

function formatCostSummary(cost) {
  if (!cost) return "";
  if (cost.currency === "gil") return `${cost.amount.toLocaleString("en-US")} Gil`;
  return `${cost.amount.toLocaleString("en-US")} ${cost.currency}`;
}

const walkthroughChapterById = new Map(walkthroughChapters.map((chapter) => [chapter.areaId, chapter]));

const ELEMENT_LIST_RE = /\b(Fire|Ice|Lightning|Thunder|Water|Wind|Earth|Holy|Shadow|All elements)\b/gi;

function cleanElementalWeakness(label) {
  if (typeof label !== "string") return "";
  const trimmed = label
    .replace(/\s*\((?:RPGClassics listing|reported by [^)]+|GameFAQs[^)]*|FFSKY[^)]*|disputed[^)]*)\)/gi, "")
    .replace(/\s+weakness reported$/i, "")
    .trim();
  if (!trimmed || /^(?:none|no\s)/i.test(trimmed)) return "";
  return formatPlayerLabel(trimmed);
}

function parseElementalResistances(facts) {
  const absorbs = [];
  const immunities = [];
  const seenAbsorb = new Set();
  const seenImmune = new Set();
  for (const fact of facts) {
    if (fact.category !== "elemental-resistance" || typeof fact.label !== "string") continue;
    const clauses = fact.label.split(";").map((c) => c.trim()).filter(Boolean);
    for (const rawClause of clauses) {
      const clause = rawClause.replace(/\s*\(disputed report\)/gi, "").trim();
      if (/^healing\b/i.test(clause) || /^none\b/i.test(clause) || /status effects/i.test(clause)) continue;
      if (/absorb/i.test(clause)) {
        if (/shadow absorbed if friendly creatures/i.test(clause)) {
          const tag = "Shadow (unless Friendly Creatures done)";
          if (!seenAbsorb.has(tag)) { seenAbsorb.add(tag); absorbs.push(tag); }
          continue;
        }
        // Handle mixed comma lists like "Fire (absorbed), Earth (nullified), and Healing (absorbed)"
        const subparts = clause.includes("nullif") ? clause.split(/,\s*(?:and\s+)?/i) : [clause];
        for (const part of subparts) {
          if (/^healing\b/i.test(part.trim()) || !/absorb/i.test(part)) continue;
          const elems = part.match(ELEMENT_LIST_RE);
          if (elems) {
            for (const el of elems) {
              const norm = el.toLowerCase() === "all elements" ? "All elements" : el[0].toUpperCase() + el.slice(1).toLowerCase();
              if (!seenAbsorb.has(norm)) { seenAbsorb.add(norm); absorbs.push(norm); }
            }
          }
        }
      }
      if (/nullif/i.test(clause)) {
        if (/resist elements bloodstone/i.test(clause)) {
          const tag = "All elements (while bloodstone active)";
          if (!seenImmune.has(tag)) { seenImmune.add(tag); immunities.push(tag); }
          continue;
        }
        const subparts = clause.includes("absorb") ? clause.split(/,\s*(?:and\s+)?/i) : [clause];
        for (const part of subparts) {
          if (!/nullif/i.test(part)) continue;
          const elems = part.match(ELEMENT_LIST_RE);
          if (elems) {
            for (const el of elems) {
              const norm = el.toLowerCase() === "all elements" ? "All elements" : el[0].toUpperCase() + el.slice(1).toLowerCase();
              if (!seenImmune.has(norm)) { seenImmune.add(norm); immunities.push(norm); }
            }
          }
        }
      }
    }
  }
  return { absorbs: absorbs.slice(0, 4), immunities: immunities.slice(0, 4) };
}

function parseStatusVulnerabilities(facts) {
  const result = [];
  const seen = new Set();
  for (const fact of facts) {
    if (fact.category !== "status-vulnerability" || typeof fact.label !== "string") continue;
    const raw = formatPlayerLabel(
      fact.label
        .replace(/\s*\((?:disputed[^)]*|reported[^)]*|RPGClassics[^)]*|GameFAQs[^)]*|FFSKY[^)]*)\)/gi, "")
        .trim(),
    );
    if (!raw || /^(?:none|no\s|immune)/i.test(raw)) continue;
    const parts = raw
      .split(/,\s*(?:and\s+)?|\s+and\s+/i)
      .map((token) => token.trim().replace(/\.$/, ""))
      .filter((token) => token.length > 0 && !/^(?:none|no\s|only\s)/i.test(token));
    for (const part of parts) {
      const key = part.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        result.push(part);
      }
    }
  }
  return result.slice(0, 8);
}

function parseKillMoves(facts) {
  const moves = [];
  const seen = new Set();
  for (const fact of facts) {
    if (fact.category !== "attack" || typeof fact.label !== "string") continue;
    const name = formatPlayerLabel(fact.label).trim();
    if (!name || /^same attacks as\b/i.test(name)) continue;
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const cleanedDetail = fact.detail && !isInternalProvenanceNote(fact.detail) ? formatPlayerText(fact.detail) : "";
    const note = cleanedDetail.length > 150
      ? `${cleanedDetail.slice(0, 147).replace(/\s+\S*$/, "")}…`
      : cleanedDetail;
    moves.push(note ? { name, note } : { name });
    if (moves.length >= 4) break;
  }
  return moves;
}

function buildInlineEnemy(enemy, chapterId, includeTactics) {
  const weaknesses = [];
  const seenWeak = new Set();
  for (const fact of enemy.facts) {
    if (fact.category !== "elemental-weakness") continue;
    const cleaned = cleanElementalWeakness(fact.label);
    if (cleaned && !seenWeak.has(cleaned.toLowerCase())) {
      seenWeak.add(cleaned.toLowerCase());
      weaknesses.push(cleaned);
    }
  }
  const { absorbs, immunities } = parseElementalResistances(enemy.facts);
  const steals = enemy.steals
    .filter((slot) => typeof slot.itemId === "string" && slot.itemId.length > 0)
    .map((slot) => ({
      markId: `kit.steal:${enemy.id}:${slot.slot}:${slot.itemId}`,
      slot: slot.slot,
      itemName: itemById.get(slot.itemId)?.name ?? slot.itemId,
    }));
  const drops = enemy.drops
    .filter((slot) => typeof slot.itemId === "string" && slot.itemId.length > 0)
    .map((slot) => ({
      slot: slot.slot,
      itemName: itemById.get(slot.itemId)?.name ?? slot.itemId,
    }));
  const blueMagic = NON_QUINA_CHAPTER_IDS.has(chapterId)
    ? []
    : (blueMagicByEnemyId.get(enemy.id) ?? []).map((abilityName) => ({
        abilityName,
        markId: blueMagicMasteryObjectiveId(abilityName),
      }));
  const abilityLessonStillAhead = chapterId === "disc-1.alexandria" || (
    chapterId === "disc-1.evil-forest" && (enemy.id.startsWith("enemy.prison-cage") || enemy.id === "enemy.baku-crash-site")
  );
  const disputedStats = [];
  const base = {
    enemyId: enemy.id,
    markId: `kit.enemy:${enemy.id}`,
    name: enemy.name,
    category: enemy.kind,
    isFirstAppearance: firstChapterByEnemyId.get(enemy.id) === chapterId,
    level: statSummaryValue(enemy, "level", disputedStats),
    hp: statSummaryValue(enemy, "HP", disputedStats),
    mp: statSummaryValue(enemy, "MP", disputedStats),
    ap: abilityLessonStillAhead ? "" : statSummaryValue(enemy, "AP", disputedStats),
    gil: statSummaryValue(enemy, "Gil", disputedStats),
    exp: statSummaryValue(enemy, "EXP", disputedStats),
    ...(disputedStats.length > 0 ? { disputedStats } : {}),
    weaknesses,
    absorbs,
    immunities,
    steals,
    drops,
    blueMagic,
  };
  if (includeTactics) {
    const statusVulnerabilities = parseStatusVulnerabilities(enemy.facts);
    if (statusVulnerabilities.length > 0) base.statusVulnerabilities = statusVulnerabilities;
    const killMoves = parseKillMoves(enemy.facts);
    if (killMoves.length > 0) base.killMoves = killMoves;
    base.tactics = enemy.strategies
      .slice(0, 2)
      .map((strategy) => ({
        title: formatPlayerLabel(strategy.title),
        detail: formatPlayerText(strategy.detail),
      }))
      .filter((tactic) => tactic.detail.length > 0);
  }
  return base;
}

// Build cross-platform achievement index keyed by parityId (Steam id)
const achievementPlatformsByParityId = new Map();
const addPlatformAch = (platform, record) => {
  const parityId = "parityId" in record ? record.parityId : record.id;
  const bucket = achievementPlatformsByParityId.get(parityId) ?? {
    parityId,
    name: record.name,
    criteria: record.criteria,
    guideObjectiveIds: record.guideObjectiveIds ?? [],
    guideChapterIds: record.guideChapterIds ?? [],
    byPlatform: {},
  };
  bucket.byPlatform[platform] = {
    objectiveId: record.objectiveId,
    name: record.name,
    criteria: record.criteria,
  };
  if (bucket.guideObjectiveIds.length === 0 && record.guideObjectiveIds?.length) {
    bucket.guideObjectiveIds = record.guideObjectiveIds;
  }
  if (bucket.guideChapterIds.length === 0 && record.guideChapterIds?.length) {
    bucket.guideChapterIds = record.guideChapterIds;
  }
  achievementPlatformsByParityId.set(parityId, bucket);
};
for (const a of steamAchievements) addPlatformAch("steam", a);
for (const a of ps4Trophies) addPlatformAch("ps4", a);
for (const a of xboxAchievements) addPlatformAch("xbox", a);
for (const a of iosAchievements) addPlatformAch("ios", a);
for (const a of androidAchievements) addPlatformAch("android", a);

// Map every objectiveId to its ordered walkthrough step locations in story order
const walkthroughStepsByObjectiveId = new Map();
for (const chapterId of guideChapterSequence) {
  const chapter = walkthroughChapterById.get(chapterId);
  if (!chapter) continue;
  for (const section of chapter.sections) {
    for (const step of section.steps) {
      for (const objId of step.objectiveIds ?? []) {
        const list = walkthroughStepsByObjectiveId.get(objId) ?? [];
        list.push({ chapterId, sectionId: section.id, stepId: step.id });
        walkthroughStepsByObjectiveId.set(objId, list);
      }
    }
  }
}

// Place each achievement either on its exact Walkthrough completion step or on its chapter header
const stepAchievementsByChapterSection = new Map();
const chapterWideAchievementsByChapter = new Map();
for (const entry of achievementPlatformsByParityId.values()) {
  const matchedSteps = [];
  for (const objId of entry.guideObjectiveIds) {
    const locs = walkthroughStepsByObjectiveId.get(objId);
    if (locs) matchedSteps.push(...locs);
  }
  if (matchedSteps.length > 0) {
    // Single-objective achievements attach to their earliest unlock step (e.g. Disc I Alexandria Jump Rope);
    // multi-objective cumulative achievements attach to their final completion step (e.g. Movie Critic, Stiltzkin).
    matchedSteps.sort((a, b) => (chapterOrderIndex.get(a.chapterId) ?? 999) - (chapterOrderIndex.get(b.chapterId) ?? 999));
    const target = entry.guideObjectiveIds.length > 1
      ? matchedSteps[matchedSteps.length - 1]
      : matchedSteps[0];
    const key = `${target.chapterId}::${target.sectionId}`;
    const list = stepAchievementsByChapterSection.get(key) ?? [];
    list.push({
      parityId: entry.parityId,
      stepId: target.stepId,
      name: entry.name,
      criteria: entry.criteria,
      byPlatform: entry.byPlatform,
    });
    stepAchievementsByChapterSection.set(key, list);
  } else if (entry.guideChapterIds.length > 0) {
    // Chapter-wide cumulative / milestone achievements (e.g. Auctioneer in Treno, Card wins in Tournament, endgame grinds)
    const sortedChapters = [...entry.guideChapterIds].sort(
      (a, b) => (chapterOrderIndex.get(a) ?? 999) - (chapterOrderIndex.get(b) ?? 999),
    );
    const targetChapter = sortedChapters[sortedChapters.length - 1];
    const list = chapterWideAchievementsByChapter.get(targetChapter) ?? [];
    list.push({
      parityId: entry.parityId,
      name: entry.name,
      criteria: entry.criteria,
      byPlatform: entry.byPlatform,
    });
    chapterWideAchievementsByChapter.set(targetChapter, list);
  }
}

const chapterInlineBundles = {};

for (const chapterId of guideChapterSequence) {
  const chapter = walkthroughChapterById.get(chapterId);
  if (!chapter) throw new Error(`Missing walkthrough chapter for ${chapterId}`);
  const validSectionIds = new Set(chapter.sections.map((section) => section.id));
  const validStepIdsBySection = new Map(chapter.sections.map((section) => [section.id, new Set(section.steps.map((step) => step.id))]));
  const sections = {};
  for (const section of chapter.sections) {
    sections[section.id] = {
      sectionId: section.id,
      treasures: [],
      bossEncounters: [],
      areaPools: [],
      shops: [],
      synthesis: [],
      ates: [],
      achievements: stepAchievementsByChapterSection.get(`${chapterId}::${section.id}`) ?? [],
    };
  }

  function validateStepPlacement(placement, label) {
    if (!placement || !validSectionIds.has(placement.sectionId)) {
      throw new Error(`Invalid section mapping for ${label} in ${chapterId}`);
    }
    if (!placement.stepId || !validStepIdsBySection.get(placement.sectionId)?.has(placement.stepId)) {
      throw new Error(`Invalid stepId mapping (${placement.stepId ?? "missing"}) for ${label} in ${chapterId}::${placement.sectionId}`);
    }
  }

  // Mandatory linear story Key Items that remain in the item catalog / Reference → Treasures
  // for lookup, but should not render as optional pickup checkboxes in the Walkthrough.
  const MANDATORY_STORY_INLINE_TREASURE_PATH_IDS = {
    "item-path.burmecia.protection-bell": true,
    "item-path.disc-3.the-aftermath.strange-potion-michaels-studio": true,
    "item-path.disc-3.forgotten-continent.gulug-stone-oeilvert": true,
    "item-path.disc-3.ipsens-castle.fire-mirror": true,
    "item-path.disc-3.ipsens-castle.wind-mirror": true,
    "item-path.disc-3.ipsens-castle.earth-mirror": true,
    "item-path.disc-3.ipsens-castle.water-mirror": true,
  };

  // 1. Treasures & field pickups (item paths + Gil / field cards / missing chests) in canonical walking order
  const treasureGroup = treasureGroupsByChapter.get(chapterId);
  const chapterExtraPickups = walkthroughFieldPickups.filter((pickup) => pickup.chapterId === chapterId);
  const placedTreasures = [
    ...(treasureGroup?.entries ?? []).filter((entry) => !MANDATORY_STORY_INLINE_TREASURE_PATH_IDS[entry.pathId]).map((entry) => {
      const placement = treasureSectionMap[entry.pathId];
      validateStepPlacement(placement, entry.pathId);
      return {
        sectionId: placement.sectionId,
        stepId: placement.stepId,
        order: placement.order,
        record: {
          markId: entry.markId ?? `kit.treasure:${entry.pathId}`,
          pathId: entry.pathId,
          stepId: placement.stepId,
          itemId: entry.itemId,
          itemName: entry.itemName,
          method: entry.method,
          availability: entry.availability,
          ...(isOneTimeAvailability(entry.availability)
            ? { recoveryStatus: hasDisc4RecoveryPathByItemId.has(entry.itemId) ? "recoverable" : "permanent" }
            : {}),
          ...(entry.quantity !== undefined ? { quantity: entry.quantity } : {}),
          ...(entry.location ? { location: entry.location } : {}),
          ...(entry.conditions ? { conditions: entry.conditions } : {}),
        },
      };
    }),
    ...chapterExtraPickups.map((pickup) => {
      validateStepPlacement({ sectionId: pickup.sectionId, stepId: pickup.stepId }, pickup.id);
      return {
        sectionId: pickup.sectionId,
        stepId: pickup.stepId,
        order: pickup.order,
        record: {
          markId: `kit.pickup:${pickup.id}`,
          pathId: `field-pickup.${pickup.id}`,
          stepId: pickup.stepId,
          itemId: pickup.itemId ?? "",
          itemName: pickup.itemName,
          method: pickup.method,
          availability: pickup.availability,
          ...(isOneTimeAvailability(pickup.availability)
            ? {
                recoveryStatus:
                  pickup.method === "gil"
                    ? "recoverable"
                    : pickup.method === "card"
                      ? (pickup.itemId === "game-item.namingway-card" || /namingway/i.test(pickup.itemName)
                          ? "permanent"
                          : "recoverable")
                      : (pickup.itemId && hasDisc4RecoveryPathByItemId.has(pickup.itemId)
                          ? "recoverable"
                          : "permanent"),
              }
            : {}),
          ...(pickup.quantity !== undefined ? { quantity: pickup.quantity } : {}),
          location: pickup.location,
        },
      };
    }),
  ].sort((left, right) => left.order - right.order);

  for (const { sectionId, record } of placedTreasures) {
    sections[sectionId].treasures.push(record);
  }

  // Encounters kept in Bestiary/enemyEncounters but rendered via dedicated inline walkthrough
  // widgets (such as RagtimeInlineTracker) instead of combat boss cards.
  const INLINE_EXCLUDED_ENCOUNTER_IDS = new Set([
    "encounter.ragtime-mouse.world-map-forest-quiz",
  ]);

  // 2. Boss/fixed encounters & area random pools in canonical encounter order
  const chapterEncounters = enemyEncounters
    .filter((encounter) => !INLINE_EXCLUDED_ENCOUNTER_IDS.has(encounter.id))
    .filter((encounter) => (encounterSectionMap[encounter.id]?.chapterId ?? encounter.chapterId) === chapterId)
    .map((encounter) => {
      const placement = encounterSectionMap[encounter.id];
      if (!placement || !validSectionIds.has(placement.sectionId)) {
        throw new Error(`Invalid encounter section mapping for ${encounter.id} in ${chapterId}`);
      }
      return { encounter, placement };
    })
    .sort((left, right) => left.placement.order - right.placement.order);

  // Only genuinely optional / avoidable bosses and fixed ambushes show a Defeated checkbox in the
  // Walkthrough. Mandatory linear story battles keep their stats, tactics, and optional Steal
  // checkboxes without requiring players to check off unavoidable story fights.
  // Friendly Yan is a non-hostile Diamond gift encounter (not a defeat battle).
  const OPTIONAL_INLINE_BOSS_ENCOUNTER_IDS = {
    "encounter.burmecia.suburb.mimic-chest-1": true,
    "encounter.burmecia.suburb.mimic-chest-2": true,
    "encounter.burmecia.uptown.mimic-chest": true,
    "encounter.treno.griffin-challenge": true,
    "encounter.tantarian.disc-2-library": true,
    "encounter.treno.catoblepas-challenge": true,
    "encounter.tantarian.disc-3-library": true,
    "encounter.picking-up-trail.antlion-wrong-sandpit": true,
    "encounter.mount-gulug.red-dragon-mineshaft": true,
    "encounter.treno.amdusias-challenge": true,
    "encounter.qus-marsh.quale-99-frogs": true,
    "encounter.treno.behemoth-challenge": true,
    "encounter.disc4.burmecia.suburb.mimic-chest-1": true,
    "encounter.disc4.burmecia.suburb.mimic-chest-2": true,
    "encounter.disc4.burmecia.uptown.mimic-chest": true,
    "encounter.memoria.hades": true,
    "encounter.final-preparations.ozma": true,
  };
  const INLINE_COMPONENT_ONLY_ENEMY_IDS = new Set(["enemy.sand-golem-core"]);
  const uniqueAreaEnemyIds = new Set();
  let bossCount = 0;
  for (const { encounter, placement } of chapterEncounters) {
    const seenEnemyIds = new Set();
    const formationEnemies = [];
    for (const member of encounter.formation) {
      if (seenEnemyIds.has(member.enemyId)) continue;
      seenEnemyIds.add(member.enemyId);
      const enemy = enemyById.get(member.enemyId);
      if (enemy) formationEnemies.push(enemy);
    }
    if (encounter.kind === "boss" || encounter.kind === "fixed") {
      validateStepPlacement(placement, encounter.id);
      bossCount += 1;
      sections[placement.sectionId].bossEncounters.push({
        encounterId: encounter.id,
        stepId: placement.stepId,
        title: formatPlayerLabel(encounter.title),
        kind: encounter.kind,
        ...(OPTIONAL_INLINE_BOSS_ENCOUNTER_IDS[encounter.id] ? { optional: true } : {}),
        ...(encounter.location ? { location: formatPlayerText(encounter.location) } : {}),
        enemies: formationEnemies.map((enemy) => buildInlineEnemy(enemy, chapterId, true)),
      });
    } else {
      const areaPoolEnemies = formationEnemies.filter((enemy) => !INLINE_COMPONENT_ONLY_ENEMY_IDS.has(enemy.id));
      for (const enemy of areaPoolEnemies) uniqueAreaEnemyIds.add(enemy.id);
      sections[placement.sectionId].areaPools.push({
        encounterId: encounter.id,
        title: formatPlayerLabel(encounter.title),
        ...(encounter.location ? { location: formatPlayerText(encounter.location) } : {}),
        enemies: areaPoolEnemies.map((enemy) => buildInlineEnemy(enemy, chapterId, false)),
      });
    }
  }

  for (const supplement of walkthroughAreaPoolSupplements) {
    if (supplement.chapterId !== chapterId) continue;
    if (!validSectionIds.has(supplement.sectionId)) {
      throw new Error(`Invalid area pool supplement section ${supplement.sectionId} in ${chapterId}`);
    }
    const supplementEnemies = supplement.enemyIds
      .map((id) => enemyById.get(id))
      .filter(Boolean);
    if (supplementEnemies.length === 0) continue;
    for (const enemy of supplementEnemies) uniqueAreaEnemyIds.add(enemy.id);
    sections[supplement.sectionId].areaPools.push({
      encounterId: supplement.encounterId,
      title: formatPlayerLabel(supplement.title),
      location: formatPlayerText(supplement.location),
      enemies: supplementEnemies.map((enemy) => buildInlineEnemy(enemy, chapterId, false)),
    });
  }

  for (const supplement of walkthroughFixedEncounterSupplements) {
    if (supplement.chapterId !== chapterId) continue;
    validateStepPlacement(supplement, supplement.encounterId);
    const supplementEnemies = supplement.enemyIds
      .map((id) => enemyById.get(id))
      .filter(Boolean);
    if (supplementEnemies.length === 0) continue;
    bossCount += 1;
    sections[supplement.sectionId].bossEncounters.push({
      encounterId: supplement.encounterId,
      stepId: supplement.stepId,
      title: formatPlayerLabel(supplement.title),
      kind: "fixed",
      location: formatPlayerText(supplement.location),
      enemies: supplementEnemies.map((enemy) => buildInlineEnemy(enemy, chapterId, true)),
    });
  }

  // 3. Normalized & deduplicated Shops / Mogshops / Auction
  const mergedShops = new Map();
  for (const group of shopReferenceGroups) {
    if (group.chapterId !== chapterId) continue;
    const normName = normalizeWalkthroughShopName(group.shopName, group.kind, chapterId);
    const key = `${chapterId}::${normName}`;
    if (!mergedShops.has(key)) {
      mergedShops.set(key, { key, shopName: normName, kind: group.kind, itemsById: new Map() });
    }
    const target = mergedShops.get(key);
    for (const entry of group.entries) {
      const existing = target.itemsById.get(entry.itemId);
      const priceText = formatCostSummary(entry.cost);
      if (!existing || (!existing.price && priceText)) {
        const isLimited = isOneTimeAvailability(entry.availability);
        const lastConfirmed = confirmedLastShopChapterByItemId.get(entry.itemId)?.chapterId;
        const hasDisc4Recovery = hasDisc4RecoveryPathByItemId.has(entry.itemId);
        const isSharedShimmeringCutoff =
          !hasDisc4Recovery &&
          chapterId === "disc-3.lost-continent" &&
          lastConfirmed === "disc-3.aerial-exploration" &&
          (entry.itemId === "game-item.octagon-rod" || entry.itemId === "game-item.hamelin");
        const isFinalShop = entry.method !== "shop-candidate" && isLimited && (lastConfirmed === chapterId || isSharedShimmeringCutoff);
        const cutoffLabel = isFinalShop ? (SHOP_CUTOFF_LABELS_BY_CHAPTER[chapterId] ?? "Limited window") : undefined;
        const teachesUnique = uniqueAbilitiesByItemId.get(entry.itemId);
        const synthUsedIn = chapterOrderIndex.get(chapterId) >= chapterOrderIndex.get("disc-1.lindblum") && NOTABLE_SHOP_SYNTH_BASE_IDS.has(entry.itemId)
          ? (synthRecipesUsingItemId.get(entry.itemId) ?? []).slice(0, 2)
          : undefined;
        const recoveryStatus = entry.method !== "shop-candidate" && (isFinalShop || isLimited)
          ? (hasDisc4Recovery ? "recoverable" : "permanent")
          : undefined;
        target.itemsById.set(entry.itemId, {
          markId: `kit.shop:${entry.itemId}`,
          pathId: entry.pathId,
          itemId: entry.itemId,
          itemName: entry.itemName,
          price: priceText,
          availability: entry.availability,
          isFirstAppearance: firstChapterByShopItemId.get(entry.itemId) === chapterId,
          ...(isFinalShop ? { isFinalShop: true } : {}),
          ...(cutoffLabel ? { cutoffLabel } : {}),
          ...(teachesUnique && teachesUnique.length > 0 ? { teachesUnique } : {}),
          ...(synthUsedIn && synthUsedIn.length > 0 ? { synthUsedIn } : {}),
          ...(recoveryStatus ? { recoveryStatus } : {}),
        });
      }
    }
  }
  const placedShops = [...mergedShops.values()].map((shop) => {
    const placement = shopSectionMap[shop.key];
    validateStepPlacement(placement, shop.key);
    return { shop, placement };
  }).sort((left, right) => left.placement.order - right.placement.order);

  for (const { shop, placement } of placedShops) {
    const itemsList = [...shop.itemsById.values()].sort((left, right) => {
      if (left.isFirstAppearance !== right.isFirstAppearance) return left.isFirstAppearance ? -1 : 1;
      return left.itemName.localeCompare(right.itemName);
    });
    sections[placement.sectionId].shops.push({
      id: shop.key,
      stepId: placement.stepId,
      shopName: shop.shopName,
      kind: shop.kind,
      items: itemsList,
    });
  }

  // 4. Normalized & deduplicated Synthesis hubs
  const mergedSynth = new Map();
  for (const recipe of synthesisReferenceRecords) {
    const matchingWindows = recipe.windows.filter((window) => window.chapterId === chapterId);
    for (const window of matchingWindows) {
      const normName = normalizeWalkthroughShopName(window.shopName, "shop", chapterId);
      const key = `${chapterId}::${normName}`;
      if (!mergedSynth.has(key)) mergedSynth.set(key, { key, shopName: normName, recipesById: new Map() });
      const target = mergedSynth.get(key);
      if (!target.recipesById.has(recipe.id)) {
        const isSynthExclusive = !nonSynthConfirmedItemIds.has(recipe.resultItemId);
        const limitedIngredients = recipe.ingredients.filter((ingredient) => LIMITED_SYNTH_INGREDIENT_IDS.has(ingredient.itemId));
        const hasUniqueHammer = recipe.ingredients.some((ingredient) => ingredient.itemId === "game-item.hammer");
        const isSynthLocked = isSynthExclusive || limitedIngredients.length > 0;
        const synthLockNote = hasUniqueHammer
          ? "Consumes unique Hammer (ending tradeoff)"
          : limitedIngredients.length > 0
            ? `Limited base: ${limitedIngredients.map((ingredient) => ingredient.name).join(", ")}`
            : isSynthExclusive
              ? "Synth-exclusive"
              : undefined;
        const hasPermanentBaseRisk = hasUniqueHammer || limitedIngredients.some((ingredient) => !hasDisc4RecoveryPathByItemId.has(ingredient.itemId));
        const recoveryStatus = hasPermanentBaseRisk
          ? "permanent"
          : isSynthLocked
            ? (hasDisc4RecoveryPathByItemId.has(recipe.resultItemId) ? "recoverable" : "permanent")
            : undefined;
        target.recipesById.set(recipe.id, {
          markId: `kit.synth:${recipe.id}`,
          recipeId: recipe.id,
          resultName: recipe.resultName,
          price: formatCostSummary(window.cost ?? recipe.cost),
          ingredients: recipe.ingredients.map((ingredient) => ingredient.quantity > 1 ? `${ingredient.name} ×${ingredient.quantity}` : ingredient.name).join(" + "),
          isFirstAppearance: firstChapterBySynthRecipeId.get(recipe.id) === chapterId,
          ...(isSynthLocked ? { isSynthLocked: true } : {}),
          ...(synthLockNote ? { synthLockNote } : {}),
          ...(recoveryStatus ? { recoveryStatus } : {}),
        });
      }
    }
  }
  const placedSynth = [...mergedSynth.values()].map((hub) => {
    const placement = synthesisSectionMap[hub.key];
    validateStepPlacement(placement, hub.key);
    return { hub, placement };
  }).sort((left, right) => left.placement.order - right.placement.order);

  for (const { hub, placement } of placedSynth) {
    const recipesList = [...hub.recipesById.values()].sort((left, right) => {
      if (left.isFirstAppearance !== right.isFirstAppearance) return left.isFirstAppearance ? -1 : 1;
      return left.resultName.localeCompare(right.resultName);
    });
    sections[placement.sectionId].synthesis.push({
      id: hub.key,
      stepId: placement.stepId,
      shopName: hub.shopName,
      recipes: recipesList,
    });
  }

  // 5. ATEs in canonical viewing order
  const placedAtes = activeTimeEvents
    .filter((event) => event.chapterId === chapterId)
    .map((event) => {
      const placement = ateSectionMap[event.id];
      validateStepPlacement(placement, event.id);
      return { event, placement };
    })
    .sort((left, right) => left.placement.order - right.placement.order);

  for (const { event, placement } of placedAtes) {
    sections[placement.sectionId].ates.push({
      markId: event.objectiveId,
      id: event.id,
      stepId: placement.stepId,
      title: event.title,
      location: formatPlayerLabel(event.location),
      trigger: formatPlayerText(event.trigger),
      triggerMode: event.triggerMode,
      countsTowardMovieCritic: event.countsTowardMovieCritic,
    });
  }

  chapterInlineBundles[chapterId] = {
    chapterId,
    totals: {
      treasures: placedTreasures.length,
      bosses: bossCount,
      areaEnemies: uniqueAreaEnemyIds.size,
      shops: placedShops.length,
      synthesis: placedSynth.length,
      ates: placedAtes.length,
    },
    chapterAchievements: chapterWideAchievementsByChapter.get(chapterId) ?? [],
    sections,
  };
}

const chapterInlineTypesSource = `// Generated from walkthrough.ts, walkthroughSectionMap.ts, items.ts, enemies.ts, synthesis.ts, and ates.ts.
// Run npm run generate:reference-data after changing chapter items, enemies, shops, synthesis, ATEs, or section mappings.

export type InlineRecoveryStatus = "permanent" | "recoverable";

export type InlineTreasureEntry = {
  markId: string;
  pathId: string;
  stepId?: string;
  itemId: string;
  itemName: string;
  method: string;
  availability: string;
  recoveryStatus?: InlineRecoveryStatus;
  quantity?: number;
  location?: string;
  conditions?: string;
};

export type InlineEnemyEntry = {
  enemyId: string;
  markId: string;
  name: string;
  category: string;
  isFirstAppearance: boolean;
  level: string;
  hp: string;
  mp: string;
  ap: string;
  gil: string;
  exp: string;
  disputedStats?: ("level" | "HP" | "MP" | "AP" | "Gil" | "EXP")[];
  weaknesses: string[];
  absorbs: string[];
  immunities: string[];
  steals: { markId: string; slot: string; itemName: string }[];
  drops: { slot: string; itemName: string }[];
  blueMagic: { abilityName: string; markId: string }[];
  statusVulnerabilities?: string[];
  killMoves?: { name: string; note?: string }[];
  tactics?: { title: string; detail: string }[];
};

export type InlineBossEncounter = {
  encounterId: string;
  stepId?: string;
  title: string;
  kind: "boss" | "fixed";
  /** True when the player can skip or avoid this encounter. */
  optional?: boolean;
  location?: string;
  enemies: InlineEnemyEntry[];
};

export type InlineAreaEnemyPool = {
  encounterId: string;
  title: string;
  location?: string;
  enemies: InlineEnemyEntry[];
};

export type InlineShopGroup = {
  id: string;
  stepId?: string;
  shopName: string;
  kind: string;
  items: {
    markId: string;
    pathId: string;
    itemId: string;
    itemName: string;
    price: string;
    availability: string;
    isFirstAppearance: boolean;
    isFinalShop?: boolean;
    cutoffLabel?: string;
    teachesUnique?: string[];
    synthUsedIn?: string[];
    recoveryStatus?: InlineRecoveryStatus;
  }[];
};

export type InlineSynthesisGroup = {
  id: string;
  stepId?: string;
  shopName: string;
  recipes: {
    markId: string;
    recipeId: string;
    resultName: string;
    price: string;
    ingredients: string;
    isFirstAppearance: boolean;
    isSynthLocked?: boolean;
    synthLockNote?: string;
    recoveryStatus?: InlineRecoveryStatus;
  }[];
};

export type InlineAteEntry = {
  markId: string;
  id: string;
  stepId?: string;
  title: string;
  location: string;
  trigger: string;
  triggerMode: string;
  countsTowardMovieCritic: boolean;
};

export type InlinePlatformAchievementInfo = {
  objectiveId: string;
  name: string;
  criteria: string;
};

export type InlineChapterAchievement = {
  parityId: string;
  stepId?: string;
  name: string;
  criteria: string;
  byPlatform: Partial<Record<"steam" | "ps4" | "xbox" | "ios" | "android", InlinePlatformAchievementInfo>>;
};

export type WalkthroughSectionInlineData = {
  sectionId: string;
  treasures: InlineTreasureEntry[];
  bossEncounters: InlineBossEncounter[];
  areaPools: InlineAreaEnemyPool[];
  shops: InlineShopGroup[];
  synthesis: InlineSynthesisGroup[];
  ates: InlineAteEntry[];
  achievements: InlineChapterAchievement[];
};

export type ChapterInlineBundle = {
  chapterId: string;
  totals: {
    treasures: number;
    bosses: number;
    areaEnemies: number;
    shops: number;
    synthesis: number;
    ates: number;
  };
  chapterAchievements: InlineChapterAchievement[];
  sections: Record<string, WalkthroughSectionInlineData>;
};
`;

await writeFile(new URL("../src/data/chapterInlineTypes.ts", import.meta.url), chapterInlineTypesSource);

for (const discNum of [1, 2, 3, 4]) {
  const prefix = `disc-${discNum}.`;
  const shard = Object.fromEntries(
    Object.entries(chapterInlineBundles).filter(([chapterId]) => chapterId.startsWith(prefix)),
  );
  const shardSource = `// Generated from walkthrough.ts, walkthroughSectionMap.ts, items.ts, enemies.ts, synthesis.ts, and ates.ts.\nimport type { ChapterInlineBundle } from "./chapterInlineTypes.ts";\n\nexport const chapterInlineDisc${discNum}: Record<string, ChapterInlineBundle> = ${JSON.stringify(shard)};\n`;
  await writeFile(new URL(`../src/data/chapterInlineDisc${discNum}.ts`, import.meta.url), shardSource);
}

// Build exact 1:1 objective <-> inline checklist links so walkthrough steps never render
// duplicate checkboxes (e.g., a standalone steal objective right above a Boss Card's steal pills)
// while keeping Overview, Missables, ATE Tracker, Achievements, and Firestore progress 100% synced.
const allInlineBossesByEncounterId = new Map();
const allInlineTreasuresByStepId = new Map();
const allInlineTreasuresByChapterId = new Map();
const allInlineAtesByStepId = new Map();
const allInlineAtesByChapterId = new Map();
const allInlineAchievementsByParityId = new Map();

for (const bundle of Object.values(chapterInlineBundles)) {
  const chTreasures = [];
  const chAtes = [];
  allInlineTreasuresByChapterId.set(bundle.chapterId, chTreasures);
  allInlineAtesByChapterId.set(bundle.chapterId, chAtes);
  for (const ach of bundle.chapterAchievements ?? []) {
    if (!allInlineAchievementsByParityId.has(ach.parityId)) allInlineAchievementsByParityId.set(ach.parityId, ach);
  }
  for (const sec of Object.values(bundle.sections)) {
    for (const boss of sec.bossEncounters) {
      allInlineBossesByEncounterId.set(boss.encounterId, boss);
    }
    for (const tr of sec.treasures) {
      chTreasures.push(tr);
      if (!tr.stepId) continue;
      if (!allInlineTreasuresByStepId.has(tr.stepId)) allInlineTreasuresByStepId.set(tr.stepId, []);
      allInlineTreasuresByStepId.get(tr.stepId).push(tr);
    }
    for (const ate of sec.ates) {
      chAtes.push(ate);
      if (!ate.stepId) continue;
      if (!allInlineAtesByStepId.has(ate.stepId)) allInlineAtesByStepId.set(ate.stepId, []);
      allInlineAtesByStepId.get(ate.stepId).push(ate);
    }
    for (const ach of sec.achievements) {
      if (!allInlineAchievementsByParityId.has(ach.parityId)) allInlineAchievementsByParityId.set(ach.parityId, ach);
    }
  }
}

const bossStealObjectiveToEncounterIds = {
  "disc-1.alexandria.masked-man-steals": ["encounter.alexandria.masked-man-opening"],
  "disc-1.evil-forest.prison-cage-steals": ["encounter.evil-forest.prison-cage-vivi"],
  "disc-1.evil-forest.baku-steals": ["encounter.evil-forest.baku-crash-site"],
  "disc-1.evil-forest.plant-brain-steals": ["encounter.evil-forest.plant-brain"],
  "disc-1.ice-cavern.boss-steals": ["encounter.ice-cavern.black-waltz-1-sealion"],
  "disc-1.village-of-dali.black-waltz-2-steals": ["encounter.dali.black-waltz-2"],
  "disc-1.cargo-ship.black-waltz-3-steals": ["encounter.cargo-ship.black-waltz-3"],
  "disc-1.lindblum.zaghnol-steals": ["encounter.lindblum.festival-zaghnol"],
  "disc-1.journey-to-burmecia.gizamaluke-steals": ["encounter.gizamaluke-grotto.gizamaluke"],
  "disc-1.burmecia.beatrix-steals": ["encounter.burmecia.beatrix"],
  "disc-2.journey-to-treno.black-waltz-3-steals": ["encounter.summit-station.black-waltz-3-rematch"],
  "disc-2.journey-to-cleyra.ralvurahva-steals": ["encounter.gargan-roo.ralvurahva"],
  "disc-2.cleyra.antlion-steals": ["encounter.cleyra.antlion"],
  "disc-2.cleyra.beatrix-steals": ["encounter.cleyra.beatrix"],
  "disc-2.return-to-alexandria.zorn-thorn-steals": ["encounter.return-to-alexandria.zorn-thorn"],
  "disc-2.return-to-alexandria.beatrix-steals": ["encounter.return-to-alexandria.beatrix"],
  "disc-2.return-to-alexandria.ralvuimago-steals": ["encounter.return-to-alexandria.ralvuimago"],
  "disc-2.journey-to-outer-continent.lani-steals": ["encounter.fossil-roo.lani"],
  "disc-2.conde-petie-mountain-path.hilgigars-steals": ["encounter.conde-petie-mountain-path.hilgigars"],
  "disc-2.iifa-tree.zombie-trio-loot": ["encounter.iifa-tree.fixed-zombie-trio"],
  "disc-2.iifa-tree.dracozombie-fixed-loot": ["encounter.iifa-tree.fixed-dracozombie"],
  "disc-2.iifa-tree.soulcage-steals": ["encounter.iifa-tree.soulcage"],
  "disc-2.return-to-madain-sari.scarlet-hair-steals": ["encounter.return-madain-sari.scarlet-hair"],
  "disc-2.battle-of-iifa-tree.mistodon-steals": ["encounter.iifa-tree-return.mistodon-kouryaku-midpoint"],
  "disc-3.forgotten-continent.ark-steals": ["encounter.oeilvert.ark"],
  "disc-3.lost-continent.meltigemini-steals": ["encounter.mount-gulug.meltigemini"],
  "disc-3.ipsens-castle.taharka-steals": ["encounter.ipsens-castle.taharka"],
  "disc-3.breaking-the-seal.earth-guardian-steals": ["encounter.breaking-the-seal.earth-guardian"],
  "disc-3.portal-to-another-world.pandemonium-boss-steals": [
    "encounter.pandemonium.silver-dragon",
    "encounter.pandemonium.garland",
    "encounter.pandemonium.kuja",
  ],
  "disc-4.second-battle-of-iifa-tree.nova-dragon-steals": ["encounter.iifa-tree.nova-dragon"],
  "disc-4.memoria.maliris-steals": ["encounter.memoria.maliris"],
  "disc-4.memoria.tiamat-steals": ["encounter.memoria.tiamat"],
  "disc-4.memoria.hades-steals": ["encounter.memoria.hades"],
  "disc-4.memoria.kraken-steals": ["encounter.memoria.kraken"],
  "disc-4.memoria.lich-steals": ["encounter.memoria.lich"],
  "disc-4.memoria.deathguise-steals": ["encounter.memoria.deathguise"],
  "disc-4.final-preparations.ozma-steals": ["encounter.final-preparations.ozma"],
  "disc-4.the-final-battle.trance-kuja-steals": ["encounter.final-battle.trance-kuja"],
  "disc-4.the-final-battle.necron-steals": ["encounter.final-battle.necron"],
};

const bossDefeatObjectiveToEnemyId = {
  "disc-2.treno.griffin-challenge": "enemy.griffin-treno-arena",
  "disc-2.return-to-alexandria.tantarian": "enemy.tantarian",
  "disc-3.card-tournament.catoblepas": "enemy.catoblepas-treno-arena",
  "disc-3.aerial-exploration.treno-return": "enemy.amdusias-treno-arena",
  "disc-4.return-to-gaia.frog-catching.reward-99-gastro-fork": "enemy.quale",
  "disc-4.return-to-gaia.behemoth": "enemy.behemoth-treno-arena",
  "disc-4.memoria.hades": "enemy.hades",
  "disc-4.final-preparations.ozma-defeated": "enemy.ozma",
  "disc-4.final-preparations.ozma-achievement": "enemy.ozma",
};

// Exact pickup objectives (single-step, multi-step, or chapter-wide sweeps) matched to their
// inline treasure markIds so walkthrough steps never duplicate inline PICKUPS HERE checkboxes
// while keeping Overview, Missables, and chapter totals two-way synced.
const treasureObjectiveRules = [
  { objectiveId: "disc-1.alexandria.optional-town-cards", stepIds: ["toms-kitten", "steeple-pickups"], itemNames: ["Bomb Card", "Ironite Card", "Goblin Card", "Fang Card"] },
  { objectiveId: "disc-1.alexandria.town-collectibles", chapterId: "disc-1.alexandria", excludeStepIds: ["name-zidane", "toms-kitten", "guardhouse-pickup-mognet"] },
  { objectiveId: "disc-1.evil-forest.treasure-sweep", chapterId: "disc-1.evil-forest" },
  { objectiveId: "disc-1.ice-cavern.north-gate-detour", stepIds: ["north-gate-eye-drops", "north-gate-potion-chest"] },
  { objectiveId: "disc-1.ice-cavern.treasure-sweep", chapterId: "disc-1.ice-cavern", excludeStepIds: ["north-gate-eye-drops", "north-gate-potion-chest", "observatory-mountain"] },
  { objectiveId: "disc-1.ice-cavern.observatory-pickups", stepId: "observatory-mountain" },
  { objectiveId: "disc-1.village-of-dali.first-visit-pickups", stepIds: ["dali-inn-bedroom-items", "dali-cat-eye-and-road-gil"] },
  { objectiveId: "disc-1.village-of-dali.underground-treasure-sweep", chapterId: "disc-1.village-of-dali", excludeStepIds: ["dali-inn-bedroom-items", "dali-aries-stellazzio", "dali-cat-eye-and-road-gil"] },
  { objectiveId: "disc-1.lindblum.first-visit-pickups", chapterId: "disc-1.lindblum" },
  { objectiveId: "disc-1.journey-to-burmecia.grotto-hidden-equipment", stepIds: ["journey-grotto-type-a-and-bronze-vest", "journey-grotto-mythril-magus-hat"] },
  { objectiveId: "disc-1.journey-to-burmecia.south-gate-pickups", stepIds: ["journey-south-gate-multina-racket", "journey-south-gate-station"] },
  { objectiveId: "disc-1.burmecia.treasure-sweep", chapterId: "disc-1.burmecia" },
  { objectiveId: "disc-2.journey-to-treno.dali-elixir", stepId: "journey-treno-dali-garden-elixir", itemNames: ["Elixir"] },
  { objectiveId: "disc-2.treno.first-visit-pickups", chapterId: "disc-2.treno" },
  { objectiveId: "disc-2.cleyra.treasure-sweep", chapterId: "disc-2.cleyra" },
  { objectiveId: "disc-2.pinnacle-rocks.treasure-sweep", chapterId: "disc-2.pinnacle-rocks" },
  { objectiveId: "disc-2.return-to-lindblum.treasure-sweep", chapterId: "disc-2.return-to-lindblum" },
  { objectiveId: "disc-2.journey-to-outer-continent.treasure-sweep", chapterId: "disc-2.journey-to-outer-continent" },
  { objectiveId: "disc-2.conde-petie-mountain-path.treasure-sweep", stepIds: ["mountain-path-remedy-blue-stone", "mountain-path-tent-red-stone", "mountain-path-ether-green-stone"], itemNames: ["Remedy", "Tent", "Ether"] },
  { objectiveId: "disc-2.madain-sari.treasure-sweep", stepIds: ["madain-sari-libra-and-dagger-ate", "madain-sari-tent-and-moco-scene", "madain-sari-resting-room-items"] },
  { objectiveId: "disc-2.iifa-tree.treasure-sweep", chapterId: "disc-2.iifa-tree" },
  { objectiveId: "disc-3.the-home-front.alexandria-pickups", chapterId: "disc-3.the-home-front", excludeStepIds: ["home-front-steeple-cards"] },
  { objectiveId: "disc-3.card-tournament.dali-detour", stepId: "card-tournament-dali-mayor-key" },
  { objectiveId: "disc-3.the-aftermath.pickups", chapterId: "disc-3.the-aftermath" },
  { objectiveId: "disc-3.on-the-high-seas.alexandria-ruins", stepIds: ["high-seas-alexandria-harbor", "high-seas-alexandria-square", "high-seas-alexandria-streets-letter"] },
  { objectiveId: "disc-3.on-the-high-seas.dive-spots", stepId: "high-seas-dive-spots" },
  { objectiveId: "disc-3.on-the-high-seas.south-gates", stepId: "high-seas-south-gates" },
  { objectiveId: "disc-3.forgotten-continent.mountain-cracks", stepId: "forgotten-continent-mountain-cracks" },
  { objectiveId: "disc-3.forgotten-continent.oeilvert-treasures", chapterId: "disc-3.forgotten-continent", excludeStepIds: ["forgotten-continent-mountain-cracks"] },
  { objectiveId: "disc-3.lost-continent.mount-gulug-sweep", chapterId: "disc-3.lost-continent", excludeStepIds: ["lost-continent-esto-gaza-wing-edge"] },
  { objectiveId: "disc-3.aerial-exploration.airship-pickups", stepIds: ["aerial-ship-elixir", "aerial-ship-tent"] },
  { objectiveId: "disc-3.aerial-exploration.daguerreo-sweep", stepIds: ["aerial-daguerreo-arrival", "aerial-daguerreo-library-items"] },
  { objectiveId: "disc-3.ipsens-castle.fresco-puzzle", stepId: "ipsens-fresco-and-barette", itemNames: ["Barette"] },
  { objectiveId: "disc-3.ipsens-castle.pickups", stepIds: ["ipsens-foyer-pickups", "ipsens-cat-claws", "ipsens-ladder-weapons", "ipsens-fresco-and-barette"] },
  { objectiveId: "disc-3.ipsens-castle.treasure-sweep", stepIds: ["ipsens-maiden-prayer", "ipsens-air-racket-and-pots", "ipsens-chandelier-weapons"] },
  { objectiveId: "disc-3.portal-to-another-world.terra-treasures", stepIds: ["portal-terra-first-fork", "portal-terra-web-ladders", "portal-terra-spiral-minerva"] },
  { objectiveId: "disc-3.portal-to-another-world.bran-bal-treasures", stepIds: ["portal-bran-bal-flash-hat", "portal-bran-bal-laboratory-elixir", "portal-bran-bal-inn-elixir", "portal-bran-bal-angel-earrings", "portal-bran-bal-wing-edge-moorock"] },
  { objectiveId: "disc-3.portal-to-another-world.pandemonium-treasures", stepIds: ["portal-pandemonium-moorock-holy-miter", "portal-pandemonium-heading-three", "portal-pandemonium-maze-entry", "portal-pandemonium-battle-boots"] },
  { objectiveId: "disc-4.return-to-gaia.burmecia-pickup-sweep", stepId: "gaia-return-burmecia-old-pickups" },
  { objectiveId: "disc-4.memoria.fixed-weapons", stepIds: ["memoria-kains-lance-and-phantom", "memoria-angel-flute-checkpoint-04", "memoria-rune-claws-checkpoint-07", "memoria-mace-and-dark-phantom"] },
  { objectiveId: "disc-1.village-of-dali.aries-stellazzio", stepId: "dali-aries-stellazzio", itemNames: ["Aries Stellazzio"] },
  { objectiveId: "disc-1.lindblum.autograph-moogle-suit", stepId: "lindblum-lowell-autograph-moogle-suit", itemNames: ["Autograph", "Moogle Suit"] },
  { objectiveId: "disc-1.exploring-lindblum-kingdom.pinnacle-rocks-pickups", stepId: "explore-pinnacle-rocks-early-treasure" },
  { objectiveId: "disc-1.exploring-lindblum-kingdom.bohden-arch-ether", stepId: "explore-bohden-arch-pickups", itemNames: ["Ether"] },
  { objectiveId: "disc-1.exploring-lindblum-kingdom.moccha-coffee", stepId: "explore-bohden-arch-pickups", itemNames: ["Moccha Coffee"] },
  { objectiveId: "disc-1.journey-to-burmecia.burmecia-arch-pickups", stepId: "journey-burmecian-arch-pickups" },
  { objectiveId: "disc-1.burmecia.cancer-stellazzio", stepId: "burmecia-cancer-blue-magic", itemNames: ["Cancer Stellazzio"] },
  { objectiveId: "disc-1.burmecia.germinas-boots", stepId: "burmecia-germinas-boots-trap", itemNames: ["Germinas Boots"] },
  { objectiveId: "disc-2.journey-to-treno.south-gate-gil", stepId: "journey-treno-south-gate-pickup", itemNames: ["1,610 Gil"] },
  { objectiveId: "disc-2.journey-to-treno.scorpio-stellazzio", stepId: "journey-treno-quans-dwelling", itemNames: ["Scorpio Stellazzio"] },
  { objectiveId: "disc-2.journey-to-treno.quans-dwelling", stepId: "journey-treno-quans-dwelling" },
  { objectiveId: "disc-2.treno.power-belt", stepId: "treno-power-belt-intercept", itemNames: ["Power Belt"] },
  { objectiveId: "disc-2.treno.gemini-stellazzio", stepId: "treno-gemini-and-slums", itemNames: ["Gemini Stellazzio"] },
  { objectiveId: "disc-2.treno.taurus-stellazzio", stepId: "treno-gemini-and-slums", itemNames: ["Taurus Stellazzio"] },
  { objectiveId: "disc-2.journey-to-cleyra.gargan-roo-chests", stepId: "journey-cleyra-gargan-roo-chests" },
  { objectiveId: "disc-2.cleyra.rubbish-pit-chests", stepId: "cleyra-quina-rubbish-pit" },
  { objectiveId: "disc-2.cleyra.emerald", stepId: "cleyra-post-antlion-rewards", itemNames: ["Emerald"] },
  { objectiveId: "disc-2.return-to-alexandria.treasure-sweep", stepId: "return-alexandria-secret-passage-items" },
  { objectiveId: "disc-2.outer-continent.conde-petie-treasure-sweep", stepId: "conde-petie-pickups" },
  { objectiveId: "disc-2.magdalene-forest.treasure-sweep", stepId: "black-mage-village-pickup-sweep" },
  { objectiveId: "disc-2.magdalene-forest.virgo-stellazzio", stepId: "black-mage-village-virgo", itemNames: ["Virgo Stellazzio"] },
  { objectiveId: "disc-2.conde-petie-mountain-path.blue-stone", stepId: "mountain-path-remedy-blue-stone", itemNames: ["Blue Stone"] },
  { objectiveId: "disc-2.conde-petie-mountain-path.red-stone", stepId: "mountain-path-tent-red-stone", itemNames: ["Red Stone"] },
  { objectiveId: "disc-2.conde-petie-mountain-path.yellow-stone", stepId: "mountain-path-yellow-stone", itemNames: ["Yellow Stone"] },
  { objectiveId: "disc-2.conde-petie-mountain-path.green-stone", stepId: "mountain-path-ether-green-stone", itemNames: ["Green Stone"] },
  { objectiveId: "disc-2.madain-sari.libra-stellazzio", stepId: "madain-sari-libra-and-dagger-ate", itemNames: ["Libra Stellazzio"] },
  { objectiveId: "disc-2.madain-sari.kirman-coffee", stepId: "madain-sari-kirman-coffee", itemNames: ["Kirman Coffee"] },
  { objectiveId: "disc-2.return-to-madain-sari.hidden-room", stepId: "return-madain-open-hidden-room-chests" },
  { objectiveId: "disc-2.return-to-madain-sari.wall-rewards", stepId: "return-madain-wall-rewards-and-heal" },
  { objectiveId: "disc-3.the-home-front.steeple-cards", stepId: "home-front-steeple-cards" },
  { objectiveId: "disc-3.the-home-front.leo-stellazzio", stepId: "home-front-castle-items", itemNames: ["Leo Stellazzio"] },
  { objectiveId: "disc-3.card-tournament.chimera-armlet", stepId: "card-tournament-city-ates", itemNames: ["Chimera Armlet"] },
  { objectiveId: "disc-3.the-aftermath.sagittarius", stepId: "aftermath-sagittarius-gon-chests", itemNames: ["Sagittarius Stellazzio"] },
  { objectiveId: "disc-3.on-the-high-seas.tantalus-gil-chests", stepId: "high-seas-tantalus-gil" },
  { objectiveId: "disc-3.desert-palace.fairy-earrings", stepId: "desert-palace-fairy-earrings", itemNames: ["Fairy Earrings"] },
  { objectiveId: "disc-3.aerial-exploration.quan-running-shoes", stepId: "aerial-quan-running-shoes", itemNames: ["Running Shoes"] },
  { objectiveId: "disc-3.aerial-exploration.capricorn-stellazzio", stepId: "aerial-daguerreo-arrival", itemNames: ["Capricorn Stellazzio"] },
  { objectiveId: "disc-3.ipsens-castle.aquarius-stellazzio", stepId: "ipsens-foyer-pickups", itemNames: ["Aquarius Stellazzio"] },
  { objectiveId: "disc-4.return-to-gaia.pisces-stellazzio", stepId: "gaia-return-pisces", itemNames: ["Pisces Stellazzio"] },
  { objectiveId: "disc-4.return-to-gaia.ophiucus-stellazzio", stepId: "gaia-return-ophiucus-hammer", itemNames: ["Ophiuchus Stellazzio"] },
  { objectiveId: "disc-4.memoria.kains-lance", stepId: "memoria-kains-lance-and-phantom", itemNames: ["Kain's Lance"] },
  { objectiveId: "disc-4.memoria.the-tower", stepId: "memoria-kains-lance-and-phantom", itemNames: ["The Tower"] },
  { objectiveId: "disc-4.memoria.angel-flute", stepId: "memoria-angel-flute-checkpoint-04", itemNames: ["Angel's Flute"] },
  { objectiveId: "disc-4.memoria.rune-claws", stepId: "memoria-rune-claws-checkpoint-07", itemNames: ["Rune Claws"] },
  { objectiveId: "disc-4.memoria.mace-of-zeus", stepId: "memoria-mace-and-dark-phantom", itemNames: ["Mace of Zeus"] },
  { objectiveId: "advanced.excalibur-ii.acquire", stepId: "memoria-lich-reward-checkpoints", itemNames: ["Excalibur II"] },
  { objectiveId: "disc-4.final-preparations.ozma-rewards", stepId: "final-preparations-ozma-rewards" },
];

const ateObjectiveRules = [
  { objectiveId: "disc-1.evil-forest.mogster-lesson-1", stepId: "camp-ate-and-key-items", titles: ["Teach Me, Mogster! Lesson 1"] },
  { objectiveId: "disc-1.evil-forest.movie-critic-ates", chapterId: "disc-1.evil-forest", movieCriticOnly: true },
  { objectiveId: "disc-1.ice-cavern.mogster-lesson-2", stepId: "ice-mois-ate", titles: ["Teach Me, Mogster! Lesson 2"] },
  { objectiveId: "disc-1.village-of-dali.movie-critic-ates", chapterId: "disc-1.village-of-dali", movieCriticOnly: true },
  { objectiveId: "disc-1.lindblum.mogster-lesson-3", stepId: "lindblum-inn-mognet-ate", titles: ["Teach Me, Mogster! My First Synthesis Lesson"] },
  { objectiveId: "disc-1.lindblum.movie-critic-ates", chapterId: "disc-1.lindblum", movieCriticOnly: true },
  { objectiveId: "disc-2.treno.ates", chapterId: "disc-2.treno", movieCriticOnly: true },
  { objectiveId: "disc-2.cleyra.movie-critic-ates", stepId: "cleyra-four-ates" },
  { objectiveId: "disc-2.return-to-alexandria.friendship-ate", stepId: "return-alexandria-friendship-ate" },
  { objectiveId: "disc-2.return-to-lindblum.ates", chapterId: "disc-2.return-to-lindblum", movieCriticOnly: true },
  { objectiveId: "disc-2.outer-continent.conde-petie-ates", chapterId: "disc-2.outer-continent", movieCriticOnly: true },
  { objectiveId: "disc-2.magdalene-forest.ates", chapterId: "disc-2.magdalene-forest", movieCriticOnly: true },
  { objectiveId: "disc-2.conde-petie-mountain-path.nuptial-joy", stepId: "conde-petie-nuptial-joy-ate" },
  { objectiveId: "disc-2.madain-sari.ates", chapterId: "disc-2.madain-sari", movieCriticOnly: true },
  { objectiveId: "disc-3.the-home-front.ates", chapterId: "disc-3.the-home-front", movieCriticOnly: true },
  { objectiveId: "disc-3.card-tournament.ates", chapterId: "disc-3.card-tournament", movieCriticOnly: true },
  { objectiveId: "disc-3.the-aftermath.ates", chapterId: "disc-3.the-aftermath", movieCriticOnly: true },
  { objectiveId: "disc-3.lost-continent.lindblum-ates", stepId: "lost-continent-lindblum-ates" },
  { objectiveId: "disc-3.portal-to-another-world.bran-bal-ates", stepId: "portal-bran-bal-four-ates" },
  { objectiveId: "disc-3.portal-to-another-world.elevator-ate", stepId: "portal-pandemonium-elevator-ate" },
];

const objectiveToAchievementParityId = {
  "disc-1.alexandria.jump-rope-king": "hail-to-the-king",
  "disc-1.alexandria.swordfight.applause": "a-round-of-applause",
  "disc-1.evil-forest.getting-emotional": "getting-emotional",
  "disc-1.evil-forest.one-nag-too-many": "one-nag-too-many",
  "disc-1.village-of-dali.your-lucky-day": "your-lucky-day",
  "disc-1.lindblum.festival-vivi-win": "a-hunting-we-will-go",
  "disc-2.cleyra.out-of-harms-way": "out-of-harms-way",
  "disc-2.journey-to-outer-continent.peek-a-boo": "peek-a-boo",
  "disc-2.journey-to-outer-continent.one-ring": "the-one-ring",
  "disc-2.conde-petie-mountain-path.fenrir-summon": "wolf-insanity",
  "disc-3.the-home-front.hippaul-racing": "track-star",
  "disc-3.the-home-front.found-in-the-shuffle": "found-in-the-shuffle",
  "disc-3.aerial-exploration.take-to-the-skies": "take-to-the-skies",
  "disc-3.aerial-exploration.all-chocograph-treasures": "diggin-it",
  "disc-3.aerial-exploration.treasure-hunter-rank-s": "another-mans-treasure",
  "disc-3.preparing-to-leave.morrid-coffees": "my-little-airship",
  "disc-4.return-to-gaia.frog-catching": "frog-wrangler",
  "disc-4.return-to-gaia.frog-catching.reward-99-gastro-fork": "the-ultimate-fork",
  "disc-4.return-to-gaia.chocobo-beach": "beach-bum",
  "disc-4.return-to-gaia.behemoth": "dragon-lady",
  "disc-4.return-to-gaia.mognet-superslick": "well-lubricated",
  "disc-4.return-to-gaia.mognet-central": "back-online",
  "disc-4.return-to-gaia.eidolon-wall": "cracking-the-code",
  "disc-4.return-to-gaia.magical-fingertip": "sword-of-kings",
  "disc-4.memoria.kains-lance": "kains-legacy",
  "disc-4.memoria.the-tower": "close-but-no-cigar",
  "disc-4.memoria.angel-flute": "the-ultimate-flute",
  "disc-4.memoria.rune-claws": "the-ultimate-claws",
  "disc-4.memoria.mace-of-zeus": "the-ultimate-mace",
  "advanced.excalibur-ii.acquire": "the-ultimate-sword",
  "disc-4.memoria.maliris-achievement": "putting-out-the-fire",
  "disc-4.memoria.tiamat-achievement": "gone-with-the-winds",
  "disc-4.memoria.kraken-achievement": "all-washed-up",
  "disc-4.memoria.lich-achievement": "hitting-rock-bottom",
  "disc-4.final-preparations.ozma-achievement": "to-ozma-and-back",
  "disc-4.the-final-battle.complete-game": "alls-well-that-ends-well",
};

const objectiveToInlineMarks = {};
for (const [objectiveId, encounterIds] of Object.entries(bossStealObjectiveToEncounterIds)) {
  const marks = [];
  for (const encounterId of encounterIds) {
    const boss = allInlineBossesByEncounterId.get(encounterId);
    if (!boss) throw new Error(`Missing inline boss encounter for steal link: ${encounterId}`);
    for (const enemy of boss.enemies) {
      // Kraken's steal objective tracks Kraken's 3 main equipment steals, not tentacle Elixirs
      if (objectiveId === "disc-4.memoria.kraken-steals" && enemy.enemyId !== "enemy.kraken-memoria") continue;
      for (const steal of enemy.steals) {
        if (!marks.includes(steal.markId)) marks.push(steal.markId);
      }
    }
  }
  if (marks.length === 0) throw new Error(`Zero steal marks resolved for ${objectiveId}`);
  objectiveToInlineMarks[objectiveId] = marks;
}

const validInlineBossEnemyIds = new Set(
  [...allInlineBossesByEncounterId.values()].flatMap((boss) => boss.enemies.map((e) => e.enemyId)),
);
for (const [objectiveId, enemyId] of Object.entries(bossDefeatObjectiveToEnemyId)) {
  if (!validInlineBossEnemyIds.has(enemyId)) {
    throw new Error(`Missing inline boss enemyId ${enemyId} for defeat link ${objectiveId}`);
  }
  const markId = `kit.enemy:${enemyId}`;
  objectiveToInlineMarks[objectiveId] = [markId];
}

for (const rule of treasureObjectiveRules) {
  let pool = [];
  if (rule.chapterId) {
    pool = allInlineTreasuresByChapterId.get(rule.chapterId) ?? [];
    if (rule.excludeStepIds) {
      pool = pool.filter((tr) => !rule.excludeStepIds.includes(tr.stepId));
    }
  } else if (rule.stepIds) {
    pool = rule.stepIds.flatMap((sid) => allInlineTreasuresByStepId.get(sid) ?? []);
  } else {
    pool = allInlineTreasuresByStepId.get(rule.stepId) ?? [];
  }
  const matched = rule.itemNames
    ? pool.filter((tr) => rule.itemNames.includes(tr.itemName))
    : pool;
  const marks = [...new Set(matched.map((tr) => tr.markId))];
  if (marks.length === 0) {
    throw new Error(`Zero inline treasure marks resolved for ${rule.objectiveId}`);
  }
  objectiveToInlineMarks[rule.objectiveId] = marks;
}

for (const rule of ateObjectiveRules) {
  let pool = rule.chapterId
    ? (allInlineAtesByChapterId.get(rule.chapterId) ?? [])
    : (allInlineAtesByStepId.get(rule.stepId) ?? []);
  if (rule.movieCriticOnly) {
    pool = pool.filter((ate) => ate.countsTowardMovieCritic);
  }
  const matched = rule.titles
    ? pool.filter((ate) => rule.titles.includes(ate.title))
    : pool;
  const marks = [...new Set(matched.map((ate) => ate.markId))];
  if (marks.length === 0) {
    throw new Error(`Zero inline ATE marks resolved for ${rule.objectiveId}`);
  }
  objectiveToInlineMarks[rule.objectiveId] = marks;
}

const objectiveToAchievementObjectiveIds = {};
for (const [objectiveId, parityId] of Object.entries(objectiveToAchievementParityId)) {
  const ach = allInlineAchievementsByParityId.get(parityId);
  if (!ach) throw new Error(`Missing inline achievement parityId ${parityId} for ${objectiveId}`);
  objectiveToAchievementObjectiveIds[objectiveId] = Object.values(ach.byPlatform).map((entry) => entry.objectiveId);
}

// Compute each objective's canonical walkthrough chapter (first story-order appearance,
// with explicit overrides where the actual completion action occurs in a later chapter).
const canonicalChapterOverrides = {
  "disc-1.village-of-dali.mois-letter-delivery": "disc-1.village-of-dali",
  "disc-2.return-to-alexandria.mognet-handoff": "disc-2.return-to-alexandria",
  "disc-3.on-the-high-seas.blue-magic": "disc-3.on-the-high-seas",
  "disc-3.forgotten-continent.blue-magic-recovery": "disc-3.forgotten-continent",
  "disc-3.desert-palace.blue-magic": "disc-3.desert-palace",
  "disc-3.aerial-exploration.ragtime-mouse": "disc-3.aerial-exploration",
  "disc-4.return-to-gaia.nero-family-checkpoints": "disc-4.memoria",
  "disc-4.memoria.fixed-weapons": "disc-4.memoria",
};
const objectiveCanonicalChapter = { ...canonicalChapterOverrides };
for (const chapter of walkthroughChapters) {
  for (const section of chapter.sections) {
    for (const step of section.steps) {
      for (const id of step.objectiveIds ?? []) {
        if (!objectiveCanonicalChapter[id]) {
          objectiveCanonicalChapter[id] = chapter.areaId;
        }
      }
    }
  }
}

const walkthroughObjectiveLinksSource = `// Generated from walkthrough.ts, walkthroughSectionMap.ts, and chapterInlineDisc1-4.
// Exact 1:1 links between walkthrough objectives and their inline checklist controls (Boss Steals,
// Boss Defeated, Inline Treasures, Inline ATEs, and Platform Achievements) for two-way sync and
// single-checkbox deduplication without losing data provenance or progress tracking.

export const objectiveToInlineMarks: Record<string, readonly string[]> = ${JSON.stringify(objectiveToInlineMarks, null, 2)};

export const objectiveToAchievementParityId: Record<string, string> = ${JSON.stringify(objectiveToAchievementParityId, null, 2)};

export const objectiveToAchievementObjectiveIds: Record<string, readonly string[]> = ${JSON.stringify(objectiveToAchievementObjectiveIds, null, 2)};

export const objectiveCanonicalChapter: Record<string, string> = ${JSON.stringify(objectiveCanonicalChapter, null, 2)};
`;
await writeFile(new URL("../src/data/walkthroughObjectiveLinks.ts", import.meta.url), walkthroughObjectiveLinksSource);

// Build compact lazy-loaded Global Search Index across every walkthrough & reference database
function compactSnippet(raw, maxLen = 130) {
  const clean = formatPlayerText(raw).replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

const chapterTitleMap = new Map(guideAreas.map((area) => [area.id, area.title]));
const itemNameById = new Map(gameItems.map((item) => [item.id, item.name]));
const chapterDiscLabel = (chapterId) => {
  if (chapterId.startsWith("disc-1.")) return "Disc I";
  if (chapterId.startsWith("disc-2.")) return "Disc II";
  if (chapterId.startsWith("disc-3.")) return "Disc III";
  return "Disc IV";
};
const itemAbilitiesByItemId = new Map();
for (const claim of equipmentAbilityClaims) {
  if (claim.sourceConflict) continue;
  const list = itemAbilitiesByItemId.get(claim.itemId) ?? [];
  if (!list.includes(claim.abilityName)) list.push(claim.abilityName);
  itemAbilitiesByItemId.set(claim.itemId, list);
}
const globalSearchEntries = [];

// 1. Walkthrough Chapters, Sections, and Steps
for (const chapter of walkthroughChapters) {
  const chId = chapter.areaId;
  const chTitle = chapterTitleMap.get(chId) ?? chId;
  const discLabel = chapterDiscLabel(chId);
  globalSearchEntries.push({
    id: `gs.ch.${chId}`,
    category: "walkthrough",
    badge: "Chapter",
    title: chTitle,
    subtitle: `${discLabel} · ${compactSnippet(chapter.overview, 105)}`,
    keywords: `${discLabel} ${chId}`.toLowerCase(),
    target: { view: "walkthrough", chapterId: chId },
  });
  for (const section of chapter.sections) {
    globalSearchEntries.push({
      id: `gs.sec.${chId}.${section.id}`,
      category: "walkthrough",
      badge: "Section",
      title: section.title,
      subtitle: `${discLabel} · ${chTitle}${section.summary ? ` · ${compactSnippet(section.summary, 80)}` : ""}`,
      keywords: `${chTitle} ${discLabel}`.toLowerCase(),
      target: { view: "walkthrough", chapterId: chId, sectionId: section.id },
    });
    for (const step of section.steps) {
      const snippet = compactSnippet(step.text, 120);
      if (!snippet) continue;
      globalSearchEntries.push({
        id: `gs.step.${chId}.${step.id}`,
        category: "walkthrough",
        badge: "Step",
        title: snippet,
        subtitle: `${chTitle} · ${section.title}`,
        keywords: `${chTitle} ${section.title} ${step.kind}`.toLowerCase(),
        target: { view: "walkthrough", chapterId: chId, sectionId: section.id, stepId: step.id },
      });
    }
  }
}

// 2. Enemies & Bosses (199)
const encounterChapterById = new Map(enemyEncounters.map((enc) => [enc.id, enc.chapterId]));
for (const enemy of enemyRecords) {
  const enemyChapterIds = [...new Set((enemy.encounterIds ?? []).map((id) => encounterChapterById.get(id)).filter(Boolean))]
    .sort((a, b) => (chapterOrderIndex.get(a) ?? 999) - (chapterOrderIndex.get(b) ?? 999));
  const hp = enemy.stats.find((stat) => stat.field === "HP")?.value;
  const lv = (enemy.stats.find((stat) => stat.field === "level") ?? enemy.stats.find((stat) => stat.field === "Level"))?.value;
  const stealNames = enemy.steals.map((slot) => itemNameById.get(slot.itemId)).filter(Boolean);
  const dropNames = enemy.drops.map((slot) => itemNameById.get(slot.itemId)).filter(Boolean);
  const firstCh = enemyChapterIds[0] ? (chapterTitleMap.get(enemyChapterIds[0]) ?? enemyChapterIds[0]) : "";
  const categoryBadge = enemy.kind === "boss" ? "Boss" : enemy.kind === "friendly" ? "Friendly" : "Enemy";
  const blueMagicNames = enemy.blueMagic.map((skill) => typeof skill === "string" ? skill : skill.name).filter(Boolean);
  const parts = [firstCh, lv !== undefined ? `Lv ${lv}` : "", hp !== undefined ? `HP ${hp}` : ""];
  if (stealNames.length > 0) parts.push(`Steals: ${stealNames.slice(0, 3).join(", ")}`);
  if (blueMagicNames.length > 0) parts.push(`Eat: ${blueMagicNames.join(", ")}`);
  const weaknesses = enemy.facts?.filter((fact) => fact.category === "elemental-weakness").map((fact) => cleanElementalWeakness(fact.label)).filter(Boolean) ?? [];
  globalSearchEntries.push({
    id: `gs.enemy.${enemy.id}`,
    category: "enemy",
    badge: categoryBadge,
    title: enemy.name,
    subtitle: parts.filter(Boolean).join(" · "),
    keywords: [
      ...enemyChapterIds.map((id) => chapterTitleMap.get(id) ?? id),
      ...stealNames,
      ...dropNames,
      ...blueMagicNames,
      ...weaknesses,
      ...(enemy.sourceAliases?.map((a) => a.name) ?? []),
    ].join(" ").toLowerCase(),
    target: { view: "reference", refSection: "enemies", query: enemy.name },
  });
}

// 3. Items & Equipment (341)
const isLockedGuestEquipment = (path) =>
  path.method === "starting-equipment" && /cannot be unequipped|not a copy available/i.test(path.conditions ?? "");
const firstPathChapterByItem = new Map();
for (const path of itemAcquisitionPaths) {
  if (isLockedGuestEquipment(path)) continue;
  const existing = firstPathChapterByItem.get(path.itemId);
  const pathOrder = chapterOrderIndex.get(path.chapterId) ?? 999;
  const existingOrder = existing ? (chapterOrderIndex.get(existing) ?? 999) : 999;
  if (!existing || pathOrder < existingOrder) {
    firstPathChapterByItem.set(path.itemId, path.chapterId);
  }
}
for (const path of itemAcquisitionPaths) {
  if (!firstPathChapterByItem.has(path.itemId)) firstPathChapterByItem.set(path.itemId, path.chapterId);
}
for (const item of gameItems) {
  const taught = itemAbilitiesByItemId.get(item.id) ?? [];
  const firstCh = firstPathChapterByItem.get(item.id);
  const firstChName = firstCh ? (chapterTitleMap.get(firstCh) ?? firstCh) : "";
  const parts = [item.category, firstChName ? `First: ${firstChName}` : ""];
  if (taught.length > 0) parts.push(`Teaches: ${taught.slice(0, 3).join(", ")}`);
  globalSearchEntries.push({
    id: `gs.item.${item.id}`,
    category: "item",
    badge: item.category.replace(/-/g, " "),
    title: item.name,
    subtitle: parts.filter(Boolean).join(" · "),
    keywords: [item.category, ...taught, firstChName, ...(item.sourceAliases?.map((a) => a.name) ?? [])].join(" ").toLowerCase(),
    target: { view: "reference", refSection: "items", query: item.name },
  });
}

// 4. Support Abilities, Action Abilities, Blue Magic & Summons
const supportUsersByName = new Map();
const supportEffectByName = new Map();
for (const entry of supportAbilityMastery) {
  const list = supportUsersByName.get(entry.abilityName) ?? [];
  if (!list.includes(entry.character)) list.push(entry.character);
  supportUsersByName.set(entry.abilityName, list);
  if (entry.effect && !supportEffectByName.has(entry.abilityName)) {
    supportEffectByName.set(entry.abilityName, entry.effect);
  }
}
const itemsByAbilityName = new Map();
for (const claim of equipmentAbilityClaims) {
  if (claim.sourceConflict) continue;
  const name = itemNameById.get(claim.itemId);
  if (!name) continue;
  const list = itemsByAbilityName.get(claim.abilityName) ?? [];
  if (!list.includes(name)) list.push(name);
  itemsByAbilityName.set(claim.abilityName, list);
}
for (const [abilityName, users] of supportUsersByName.entries()) {
  const teachingItems = itemsByAbilityName.get(abilityName) ?? [];
  const effect = supportEffectByName.get(abilityName) ?? "";
  globalSearchEntries.push({
    id: `gs.sup.${abilityName}`,
    category: "ability",
    badge: "Support",
    title: abilityName,
    subtitle: `${effect ? `${effect}` : "Support ability"}${teachingItems.length > 0 ? ` · Learned from: ${teachingItems.slice(0, 3).join(", ")}` : ""}`,
    keywords: [...users, ...teachingItems, effect, "support ability"].filter(Boolean).join(" ").toLowerCase(),
    target: { view: "reference", refSection: "abilities", query: abilityName },
  });
}
const actionUsersByName = new Map();
for (const entry of actionAbilityMastery) {
  const list = actionUsersByName.get(entry.abilityName) ?? [];
  if (!list.includes(entry.character)) list.push(entry.character);
  actionUsersByName.set(entry.abilityName, list);
}
for (const [abilityName, users] of actionUsersByName.entries()) {
  const teachingItems = itemsByAbilityName.get(abilityName) ?? [];
  globalSearchEntries.push({
    id: `gs.act.${abilityName}`,
    category: "ability",
    badge: "Action",
    title: abilityName,
    subtitle: `${users.join(", ")}${teachingItems.length > 0 ? ` · ${teachingItems.slice(0, 3).join(", ")}` : ""}`,
    keywords: [...users, ...teachingItems, "action ability magic skill"].join(" ").toLowerCase(),
    target: { view: "reference", refSection: "abilities", query: abilityName },
  });
}
for (const [spellName, teachers] of blueMagicTeachersByAbility.entries()) {
  const teacherNames = [...new Set(teachers.map((t) => t.enemyName))];
  globalSearchEntries.push({
    id: `gs.blue.${spellName}`,
    category: "ability",
    badge: "Blue Magic",
    title: spellName,
    subtitle: `Quina Blue Magic · Eat: ${teacherNames.slice(0, 4).join(", ")}`,
    keywords: ["quina", "blue magic", "eat", ...teacherNames].join(" ").toLowerCase(),
    target: { view: "reference", refSection: "abilities", query: spellName },
  });
}
for (const entry of actionAbilityMastery.filter((row) => row.command === "Summon" || row.command === "Eidolon")) {
  const teachingItems = itemsByAbilityName.get(entry.abilityName) ?? [];
  globalSearchEntries.push({
    id: `gs.sum.${entry.id}`,
    category: "ability",
    badge: "Summon",
    title: `${entry.abilityName} (${entry.character})`,
    subtitle: ["Eidolon", teachingItems.length > 0 && `Learned from ${teachingItems.join(", ")}`, !entry.apDisputed && `${entry.apToMaster} AP`, !entry.mpDisputed && entry.mpCost !== null && `${entry.mpCost} MP`].filter(Boolean).join(" · "),
    keywords: [entry.abilityName, entry.character, ...teachingItems, "eidolon", "summon"].join(" ").toLowerCase(),
    target: { view: "reference", refSection: "summons", query: entry.abilityName },
  });
}

// 5. Synthesis Recipes (64) & Merged Shops (65)
for (const recipe of synthesisReferenceRecords) {
  const ingText = recipe.ingredients.map((i) => (i.quantity > 1 ? `${i.name} ×${i.quantity}` : i.name)).join(" + ");
  const shopNames = [...new Set(recipe.windows.map((w) => formatPlayerLabel(w.shopName)))];
  globalSearchEntries.push({
    id: `gs.synth.${recipe.id}`,
    category: "shop",
    badge: "Synthesis",
    title: recipe.resultName,
    subtitle: `${ingText}${recipe.cost ? ` · ${formatCostSummary(recipe.cost)}` : ""}`,
    keywords: [ingText, ...shopNames, "synthesis", "craft"].join(" ").toLowerCase(),
    target: { view: "reference", refSection: "synthesis", query: recipe.resultName },
  });
}
for (const [chapterId, bundle] of Object.entries(chapterInlineBundles)) {
  const chTitle = chapterTitleMap.get(chapterId) ?? chapterId;
  for (const section of Object.values(bundle.sections)) {
    for (const shop of section.shops) {
      const cleanName = formatPlayerLabel(shop.shopName);
      globalSearchEntries.push({
        id: `gs.shop.${shop.id}`,
        category: "shop",
        badge: shop.kind === "auction" ? "Auction" : shop.kind === "mogshop" ? "Mogshop" : "Shop",
        title: `${cleanName} — ${chTitle}`,
        subtitle: `${chapterDiscLabel(chapterId)} · ${shop.items.length} item${shop.items.length === 1 ? "" : "s"}`,
        keywords: [cleanName, chTitle, ...shop.items.slice(0, 12).map((i) => i.itemName)].join(" ").toLowerCase(),
        target: { view: "reference", refSection: "shops", query: cleanName },
      });
    }
  }
}

// 6. Treasures & Pickups (269) -> jump straight to exact Walkthrough step!
for (const [chapterId, bundle] of Object.entries(chapterInlineBundles)) {
  const chTitle = chapterTitleMap.get(chapterId) ?? chapterId;
  for (const [sectionId, section] of Object.entries(bundle.sections)) {
    for (const entry of section.treasures) {
      const loc = compactSnippet(entry.location ?? entry.conditions ?? "", 95);
      globalSearchEntries.push({
        id: `gs.tr.${entry.pathId}`,
        category: "treasure",
        badge: entry.method === "chest" ? "Chest" : entry.method === "hidden-pickup" ? "Hidden (!)" : "Pickup",
        title: `${entry.itemName}${entry.quantity && entry.quantity > 1 ? ` ×${entry.quantity}` : ""}`,
        subtitle: `${chTitle}${loc ? ` · ${loc}` : ""}`,
        keywords: `${entry.itemName} ${chTitle} ${loc} treasure chest pickup`.toLowerCase(),
        target: { view: "walkthrough", chapterId, sectionId, ...(entry.stepId ? { stepId: entry.stepId } : {}) },
      });
    }
  }
}

// 7. Missables (144)
for (const record of missables) {
  const firstWarningCh = record.warningChapterIds?.[0];
  const chTitle = firstWarningCh ? (chapterTitleMap.get(firstWarningCh) ?? "") : "";
  const deadlineText = compactSnippet(record.deadline, 90);
  globalSearchEntries.push({
    id: `gs.miss.${record.id}`,
    category: "missable",
    badge: "Missable",
    title: formatPlayerLabel(record.title),
    subtitle: [chTitle, deadlineText].filter(Boolean).join(" · "),
    keywords: `${record.title} ${chTitle} ${record.severity ?? ""} ${record.classification ?? ""}`.toLowerCase(),
    target: { view: "missables", query: formatPlayerLabel(record.title) },
  });
}

// 8. ATEs (83) -> jump straight to exact Walkthrough step!
for (const ate of activeTimeEvents) {
  const chTitle = chapterTitleMap.get(ate.chapterId) ?? ate.chapterId;
  const placement = ateSectionMap[ate.id];
  globalSearchEntries.push({
    id: `gs.ate.${ate.id}`,
    category: "ate",
    badge: ate.countsTowardMovieCritic ? "ATE · Movie Critic" : "ATE",
    title: ate.title,
    subtitle: `${chTitle} · ${compactSnippet(ate.trigger, 85)}`,
    keywords: `${ate.title} ${chTitle} ${ate.location} active time event`.toLowerCase(),
    target: placement
      ? { view: "walkthrough", chapterId: ate.chapterId, sectionId: placement.sectionId, ...(placement.stepId ? { stepId: placement.stepId } : {}) }
      : { view: "ates", query: ate.title },
  });
}

// 9. Ragtime Quiz (16), Chocographs (24), Tetra Master Cards (100), Sidequests (23), Characters (8)
for (const q of ragtimeMouseQuestions) {
  const answerBadge = q.answer ? "TRUE (O)" : "FALSE (X)";
  globalSearchEntries.push({
    id: `gs.rag.${q.id}`,
    category: "sidequest",
    badge: "Ragtime Quiz",
    title: q.statement,
    subtitle: `Answer: ${answerBadge} · Ragtime Mouse quiz`,
    keywords: `ragtime mouse quiz true false ${q.statement}`.toLowerCase(),
    target: { view: "reference", refSection: "ragtime", query: q.statement },
  });
}
for (const map of chocographMaps) {
  const mapObjId = chocographMapObjectiveId(map.number);
  const mapNumRe = new RegExp(`chocograph\\s*#?\\s*${map.number}\\b`, "i");
  const rewards = [...new Set(
    chocographRewardPaths
      .filter((path) => path.walkthroughObjectiveIds?.includes(mapObjId) || mapNumRe.test(`${path.id} ${path.conditions ?? ""}`))
      .map((path) => itemNameById.get(path.itemId))
      .filter(Boolean),
  )];
  const abilityLabel = map.rewardAbility ? `Unlocks ${map.rewardAbility} Choco` : map.digSite;
  globalSearchEntries.push({
    id: `gs.choco.${map.number}`,
    category: "sidequest",
    badge: `Chocograph #${map.number}`,
    title: map.name,
    subtitle: `${abilityLabel} · ${compactSnippet(map.treasureLocation, 70)}${rewards.length > 0 ? ` · ${rewards.slice(0, 3).join(", ")}` : ""}`,
    keywords: `chocobo chocograph ${map.name} ${map.digSite} ${map.rewardAbility ?? ""} ${map.treasureLocation} ${rewards.join(" ")}`.toLowerCase(),
    target: { view: "reference", refSection: "chocographs", query: map.name },
  });
}
tetraMasterCardNames.forEach((name, idx) => {
  const num = idx + 1;
  globalSearchEntries.push({
    id: `gs.card.${num}`,
    category: "sidequest",
    badge: `Card #${String(num).padStart(2, "0")}`,
    title: `${name} Card`,
    subtitle: `Tetra Master Card #${num} · Opponent & drop routes`,
    keywords: `tetra master card ${name} #${num}`.toLowerCase(),
    target: { view: "reference", refSection: "cards", query: name },
  });
});
for (const side of sideContentRecords) {
  globalSearchEntries.push({
    id: `gs.side.${side.id}`,
    category: "sidequest",
    badge: "Sidequest",
    title: side.name,
    subtitle: `${side.window} · ${compactSnippet(side.summary, 80)}`,
    keywords: `${side.name} ${side.kind} ${side.window}`.toLowerCase(),
    target: { view: "reference", refSection: "sidecontent", query: side.name },
  });
}
for (const char of characterCommandReference) {
  const dyneNames = char.trance.techniques?.map((t) => t.name) ?? [];
  globalSearchEntries.push({
    id: `gs.char.${char.id}`,
    category: "sidequest",
    badge: "Character",
    title: `${char.character} — Commands & Trance`,
    subtitle: `${char.commands.join(" · ")} · Trance: ${char.trance.name}`,
    keywords: `${char.character} ${char.commands.join(" ")} ${char.trance.name} ${dyneNames.join(" ")} trance dyne`.toLowerCase(),
    target: { view: "reference", refSection: "commands", query: char.character },
  });
}

const walkthroughSearch = globalSearchEntries.filter((entry) => entry.category === "walkthrough");
const searchPart1 = walkthroughSearch.slice(0, Math.ceil(walkthroughSearch.length / 2));
const searchPart4 = walkthroughSearch.slice(Math.ceil(walkthroughSearch.length / 2));
const searchPart2 = globalSearchEntries.filter((entry) => entry.category === "enemy" || entry.category === "item" || entry.category === "ability");
const searchPart3 = globalSearchEntries.filter((entry) =>
  entry.category !== "walkthrough" && entry.category !== "enemy" && entry.category !== "item" && entry.category !== "ability",
);
for (const [partNum, entries] of [[1, searchPart1], [2, searchPart2], [3, searchPart3], [4, searchPart4]]) {
  const partSource = `// Generated from walkthrough, enemies, items, abilities, synthesis, shops, treasures, missables, ATEs, Ragtime, Chocographs, cards, and side content.\nimport type { GlobalSearchEntry } from "./globalSearchTypes.ts";\n\nexport const globalSearchPart${partNum}: GlobalSearchEntry[] = ${JSON.stringify(entries)};\n`;
  await writeFile(new URL(`../src/data/globalSearchPart${partNum}.ts`, import.meta.url), partSource);
}

const referenceCountsSource = `// Generated by scripts/generate-reference-data.mjs. Do not edit by hand.\nexport const REFERENCE_COUNTS = {\n  enemies: ${enemyRecords.length},\n  items: ${gameItems.length},\n  itemRoutes: ${itemAcquisitionPaths.length},\n  shops: ${shopReferenceGroups.length},\n  synthesis: ${synthesisRecipes.length},\n  treasures: ${treasureReferenceGroups.reduce((sum, group) => sum + group.entries.length, 0)},\n} as const;\n`;
await writeFile(new URL("../src/data/referenceCounts.ts", import.meta.url), referenceCountsSource);
console.log(
  `Generated item enemy index (${itemEnemyRecords.length} enemies, ${itemEnemyEncounters.length} encounters), Blue Magic teacher index (${blueMagicTeachersByAbility.size} spells), and ability equipment index (${abilityEquipmentClaimRecords.length} claims, ${abilityEquipmentItems.length} items, ${actionAbilityRouteSummaries.length} route summaries).`,
);
