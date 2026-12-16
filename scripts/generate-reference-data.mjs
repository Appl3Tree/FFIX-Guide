import { writeFile } from "node:fs/promises";
import { enemyCatalogCoverage, enemyEncounters, enemyRecords } from "../src/data/enemies.ts";
import { actionAbilityMastery } from "../src/data/abilityMastery.ts";
import { equipmentAbilityChapterIds } from "../src/data/equipmentAbilityChapters.ts";
import { equipmentAbilityClaims, gameItems, itemAcquisitionPaths, itemCategoryGuidance, sourceInventoryTargets } from "../src/data/items.ts";
import { synthesisRecipes } from "../src/data/synthesis.ts";
import { guideChapterSequence } from "../src/data/progression.ts";
import { activeTimeEvents } from "../src/data/ates.ts";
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
const synthesisReferenceRecords = synthesisRecipes.map((recipe) => {
  const resultItem = itemById.get(recipe.resultItemId);
  const windows = (synthesisPathsByItemId.get(recipe.resultItemId) ?? []).map((path) => ({
    pathId: path.id,
    chapterId: path.chapterId,
    shopName: path.shopName ?? recipe.shopName,
    availability: path.availability,
    ...(path.cost ? { cost: path.cost } : {}),
    ...(path.conditions ? { conditions: path.conditions } : {}),
    ...(path.notes ? { notes: path.notes } : {}),
    sourceIds: path.sourceIds,
  }));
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
    earliestShopName: recipe.shopName,
    cost: recipe.cost,
    windows,
    ...(recipe.notes ? { notes: recipe.notes } : {}),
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
  const shopName = path.shopName ?? (path.method === "auction" ? "Treno Auction House" : path.method === "mogshop" || path.method === "moogle-shop" ? "Moogle Shop" : "Shop");
  const key = `${path.chapterId}::${shopName}`;
  const group = shopGroupsByKey.get(key) ?? {
    id: key,
    chapterId: path.chapterId,
    shopName,
    kind: path.method === "auction" ? "auction" : path.method === "mogshop" || path.method === "moogle-shop" ? "mogshop" : "shop",
    entries: [],
  };
  const item = itemById.get(path.itemId);
  group.entries.push({
    pathId: path.id,
    itemId: path.itemId,
    itemName: item?.name ?? path.itemId,
    itemCategory: item?.category ?? "equipment",
    method: path.method,
    availability: path.availability,
    ...(path.cost ? { cost: path.cost } : {}),
    ...(path.conditions ? { conditions: path.conditions } : {}),
    ...(path.notes ? { notes: path.notes } : {}),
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

const treasureMethods = new Set(["chest", "fixed-pickup", "hidden-pickup"]);
const treasureGroupsByChapter = new Map();
for (const path of itemAcquisitionPaths) {
  if (!treasureMethods.has(path.method)) continue;
  const group = treasureGroupsByChapter.get(path.chapterId) ?? {
    chapterId: path.chapterId,
    entries: [],
  };
  const item = itemById.get(path.itemId);
  group.entries.push({
    pathId: path.id,
    itemId: path.itemId,
    itemName: item?.name ?? path.itemId,
    itemCategory: item?.category ?? "equipment",
    method: path.method,
    availability: path.availability,
    ...(path.quantity !== undefined ? { quantity: path.quantity } : {}),
    ...(path.location ? { location: path.location } : {}),
    ...(path.conditions ? { conditions: path.conditions } : {}),
    ...(path.notes ? { notes: path.notes } : {}),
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
const treasureReferenceIndexSource = `// Generated from items.ts and progression.ts. Run npm run generate:reference-data after changing chest or field pickup paths.\nimport type { ItemAcquisitionAvailability, ItemAcquisitionMethod } from "./items.ts";\n\nexport type TreasureReferenceEntry = {\n  pathId: string;\n  itemId: string;\n  itemName: string;\n  itemCategory: string;\n  method: ItemAcquisitionMethod;\n  availability: ItemAcquisitionAvailability;\n  quantity?: number;\n  location?: string;\n  conditions?: string;\n  notes?: string;\n  sourceIds: string[];\n};\n\nexport type TreasureReferenceGroup = {\n  chapterId: string;\n  entries: TreasureReferenceEntry[];\n};\n\nexport const treasureReferenceGroups: TreasureReferenceGroup[] = ${JSON.stringify(treasureReferenceGroups)};\n`;
await writeFile(new URL("../src/data/treasureReferenceIndex.ts", import.meta.url), treasureReferenceIndexSource);

const enemyById = new Map(enemyRecords.map((enemy) => [enemy.id, enemy]));
const blueMagicByEnemyId = new Map();
for (const [spellName, teachers] of blueMagicTeachersByAbility.entries()) {
  for (const teacher of teachers) {
    const list = blueMagicByEnemyId.get(teacher.enemyId) ?? [];
    if (!list.includes(spellName)) list.push(spellName);
    blueMagicByEnemyId.set(teacher.enemyId, list);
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

const firstChapterBySynthRecipeId = new Map();
for (const recipe of synthesisReferenceRecords) {
  const orderedWindows = [...recipe.windows].sort((a, b) => (chapterOrderIndex.get(a.chapterId) ?? 999) - (chapterOrderIndex.get(b.chapterId) ?? 999));
  if (orderedWindows[0]) firstChapterBySynthRecipeId.set(recipe.id, orderedWindows[0].chapterId);
  else firstChapterBySynthRecipeId.set(recipe.id, recipe.earliestChapterId);
}

function statSummaryValue(enemy, field) {
  const matches = enemy.stats.filter((entry) => entry.field === field);
  if (matches.length === 0) return "";
  const primary = matches.find((entry) => entry.status === "baseline") ?? matches[0];
  return String(primary.value);
}

function formatCostSummary(cost) {
  if (!cost) return "";
  if (cost.currency === "gil") return `${cost.amount.toLocaleString("en-US")} Gil`;
  return `${cost.amount.toLocaleString("en-US")} ${cost.currency}`;
}

const rolePriority = { boss: 0, friendly: 1, "event-battle": 2, ordinary: 3 };
const chapterFieldKits = {};

for (const chapterId of guideChapterSequence) {
  const treasureGroup = treasureGroupsByChapter.get(chapterId);
  const treasures = (treasureGroup?.entries ?? [])
    .slice()
    .sort((left, right) => left.itemName.localeCompare(right.itemName))
    .map((entry) => ({
      markId: `kit.treasure:${entry.pathId}`,
      itemId: entry.itemId,
      itemName: entry.itemName,
      method: entry.method,
      availability: entry.availability,
      ...(entry.quantity !== undefined ? { quantity: entry.quantity } : {}),
      ...(entry.location ? { location: entry.location } : {}),
      ...(entry.conditions ? { conditions: entry.conditions } : {}),
    }));

  const chapterEnemyIds = new Set();
  for (const encounter of enemyEncounters) {
    if (encounter.chapterId !== chapterId) continue;
    for (const member of encounter.formation) chapterEnemyIds.add(member.enemyId);
  }
  const enemies = [...chapterEnemyIds]
    .map((enemyId) => enemyById.get(enemyId))
    .filter(Boolean)
    .sort((left, right) => {
      const rankDiff = (rolePriority[left.kind] ?? 9) - (rolePriority[right.kind] ?? 9);
      if (rankDiff !== 0) return rankDiff;
      return left.name.localeCompare(right.name);
    })
    .map((enemy) => {
      const weaknesses = enemy.facts
        .filter((fact) => fact.category === "weakness" || fact.category === "status-vulnerability")
        .map((fact) => fact.label)
        .slice(0, 6);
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
      const blueMagic = (blueMagicByEnemyId.get(enemy.id) ?? []).slice().sort();
      const tactics = enemy.strategies.slice(0, 2).map((strategy) => ({
        title: strategy.title,
        detail: strategy.detail,
      }));
      return {
        enemyId: enemy.id,
        markId: `kit.enemy:${enemy.id}`,
        name: enemy.name,
        category: enemy.kind,
        isFirstAppearance: firstChapterByEnemyId.get(enemy.id) === chapterId,
        level: statSummaryValue(enemy, "Level"),
        hp: statSummaryValue(enemy, "HP"),
        ap: statSummaryValue(enemy, "AP"),
        gil: statSummaryValue(enemy, "Gil"),
        exp: statSummaryValue(enemy, "EXP"),
        weaknesses,
        steals,
        drops,
        blueMagic,
        tactics,
      };
    });

  const shops = shopReferenceGroups
    .filter((group) => group.chapterId === chapterId)
    .map((group) => ({
      id: group.id,
      shopName: group.shopName,
      kind: group.kind,
      items: group.entries.map((entry) => ({
        markId: `kit.shop:${entry.itemId}`,
        pathId: entry.pathId,
        itemId: entry.itemId,
        itemName: entry.itemName,
        price: formatCostSummary(entry.cost),
        availability: entry.availability,
        isFirstAppearance: firstChapterByShopItemId.get(entry.itemId) === chapterId,
      })),
    }));

  const synthesis = synthesisReferenceRecords
    .flatMap((recipe) => {
      const matchingWindows = recipe.windows.filter((window) => window.chapterId === chapterId);
      const chosenWindow = matchingWindows[0];
      if (!chosenWindow && recipe.earliestChapterId !== chapterId) return [];
      return [{
        markId: `kit.synth:${recipe.id}`,
        recipeId: recipe.id,
        resultName: recipe.resultName,
        shopName: chosenWindow?.shopName ?? recipe.earliestShopName,
        price: formatCostSummary(chosenWindow?.cost ?? recipe.cost),
        ingredients: recipe.ingredients.map((ingredient) => ingredient.quantity > 1 ? `${ingredient.name} ×${ingredient.quantity}` : ingredient.name).join(" + "),
        isFirstAppearance: firstChapterBySynthRecipeId.get(recipe.id) === chapterId,
      }];
    })
    .sort((left, right) => left.resultName.localeCompare(right.resultName));

  const ates = activeTimeEvents
    .filter((event) => event.chapterId === chapterId)
    .map((event) => ({
      markId: event.objectiveId,
      id: event.id,
      title: event.title,
      location: event.location,
      trigger: event.trigger,
      triggerMode: event.triggerMode,
      countsTowardMovieCritic: event.countsTowardMovieCritic,
    }));

  chapterFieldKits[chapterId] = {
    chapterId,
    treasures,
    enemies,
    shops,
    synthesis,
    ates,
  };
}

const chapterFieldKitTypesSource = `// Generated from items.ts, enemies.ts, synthesis.ts, ates.ts, and progression.ts. Run npm run generate:reference-data after changing chapter items, enemies, shops, synthesis, or ATEs.\nexport type FieldKitTreasure = {\n  markId: string;\n  itemId: string;\n  itemName: string;\n  method: string;\n  availability: string;\n  quantity?: number;\n  location?: string;\n  conditions?: string;\n};\n\nexport type FieldKitEnemy = {\n  enemyId: string;\n  markId: string;\n  name: string;\n  category: string;\n  isFirstAppearance: boolean;\n  level: string;\n  hp: string;\n  ap: string;\n  gil: string;\n  exp: string;\n  weaknesses: string[];\n  steals: { markId: string; slot: string; itemName: string }[];\n  drops: { slot: string; itemName: string }[];\n  blueMagic: string[];\n  tactics: { title: string; detail: string }[];\n};\n\nexport type FieldKitShopItem = {\n  markId: string;\n  pathId: string;\n  itemId: string;\n  itemName: string;\n  price: string;\n  availability: string;\n  isFirstAppearance: boolean;\n};\n\nexport type FieldKitShop = {\n  id: string;\n  shopName: string;\n  kind: "shop" | "mogshop" | "auction";\n  items: FieldKitShopItem[];\n};\n\nexport type FieldKitSynthesis = {\n  markId: string;\n  recipeId: string;\n  resultName: string;\n  shopName: string;\n  price: string;\n  ingredients: string;\n  isFirstAppearance: boolean;\n};\n\nexport type FieldKitAte = {\n  markId: string;\n  id: string;\n  title: string;\n  location: string;\n  trigger: string;\n  triggerMode: string;\n  countsTowardMovieCritic: boolean;\n};\n\nexport type ChapterFieldKit = {\n  chapterId: string;\n  treasures: FieldKitTreasure[];\n  enemies: FieldKitEnemy[];\n  shops: FieldKitShop[];\n  synthesis: FieldKitSynthesis[];\n  ates: FieldKitAte[];\n};\n`;
await writeFile(new URL("../src/data/chapterFieldKitTypes.ts", import.meta.url), chapterFieldKitTypesSource);

for (const discNum of [1, 2, 3, 4]) {
  const prefix = `disc-${discNum}.`;
  const shard = Object.fromEntries(
    Object.entries(chapterFieldKits).filter(([chapterId]) => chapterId.startsWith(prefix)),
  );
  const shardSource = `// Generated from items.ts, enemies.ts, synthesis.ts, ates.ts, and progression.ts. Run npm run generate:reference-data after changing chapter items, enemies, shops, synthesis, or ATEs.\nimport type { ChapterFieldKit } from "./chapterFieldKitTypes.ts";\n\nexport const chapterFieldKitsDisc${discNum}: Record<string, ChapterFieldKit> = ${JSON.stringify(shard)};\n`;
  await writeFile(new URL(`../src/data/chapterFieldKitDisc${discNum}.ts`, import.meta.url), shardSource);
}
console.log(
  `Generated item enemy index (${itemEnemyRecords.length} enemies, ${itemEnemyEncounters.length} encounters), Blue Magic teacher index (${blueMagicTeachersByAbility.size} spells), and ability equipment index (${abilityEquipmentClaimRecords.length} claims, ${abilityEquipmentItems.length} items, ${actionAbilityRouteSummaries.length} route summaries).`,
);
