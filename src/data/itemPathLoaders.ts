import type { ItemAcquisitionPath } from "./items.ts";
import { itemPathShardByItemId } from "./itemCatalogIndex.ts";

export const ITEM_PATH_SHARD_COUNT = 6;

const shardCache = new globalThis.Map<number, Promise<Record<string, ItemAcquisitionPath[]>>>();
let allItemPathsPromise: Promise<Record<string, ItemAcquisitionPath[]>> | null = null;

function importItemPathShard(shardIndex: number): Promise<Record<string, ItemAcquisitionPath[]>> {
  switch (shardIndex) {
    case 0:
      return import("./itemPathsShard0.ts").then((module) => module.itemPathsByItemId);
    case 1:
      return import("./itemPathsShard1.ts").then((module) => module.itemPathsByItemId);
    case 2:
      return import("./itemPathsShard2.ts").then((module) => module.itemPathsByItemId);
    case 3:
      return import("./itemPathsShard3.ts").then((module) => module.itemPathsByItemId);
    case 4:
      return import("./itemPathsShard4.ts").then((module) => module.itemPathsByItemId);
    case 5:
      return import("./itemPathsShard5.ts").then((module) => module.itemPathsByItemId);
    default:
      return Promise.resolve({});
  }
}

export function loadItemPathsShard(shardIndex: number): Promise<Record<string, ItemAcquisitionPath[]>> {
  const cached = shardCache.get(shardIndex);
  if (cached) return cached;
  const loaded = importItemPathShard(shardIndex);
  shardCache.set(shardIndex, loaded);
  return loaded;
}

export async function loadItemPathsForItem(itemId: string): Promise<ItemAcquisitionPath[]> {
  const shardIndex = itemPathShardByItemId[itemId];
  if (shardIndex === undefined) return [];
  const shard = await loadItemPathsShard(shardIndex);
  return shard[itemId] ?? [];
}

export function loadAllItemPaths(): Promise<Record<string, ItemAcquisitionPath[]>> {
  if (!allItemPathsPromise) {
    allItemPathsPromise = Promise.all(
      Array.from({ length: ITEM_PATH_SHARD_COUNT }, (_, shardIndex) => loadItemPathsShard(shardIndex)),
    ).then((shards) => Object.assign({}, ...shards));
  }
  return allItemPathsPromise;
}
