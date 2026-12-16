import type { ChapterFieldKit } from "../data/chapterFieldKitTypes";

export type FieldKitTab = "treasures" | "enemies" | "shops" | "synthesis" | "ates";

// Per-disc dynamic import keeps each Vite data shard under 250 kB and avoids loading later discs upfront.
export async function loadChapterFieldKitArc(arcId: string): Promise<Record<string, ChapterFieldKit>> {
  if (arcId === "disc-1") return (await import("../data/chapterFieldKitDisc1")).chapterFieldKitsDisc1;
  if (arcId === "disc-2") return (await import("../data/chapterFieldKitDisc2")).chapterFieldKitsDisc2;
  if (arcId === "disc-3") return (await import("../data/chapterFieldKitDisc3")).chapterFieldKitsDisc3;
  return (await import("../data/chapterFieldKitDisc4")).chapterFieldKitsDisc4;
}

export function getFieldKitCounts(kit: ChapterFieldKit | undefined, isMarked: (markId: string) => boolean) {
  if (!kit) {
    return {
      treasures: { done: 0, total: 0 },
      enemies: { done: 0, total: 0, stealsDone: 0, stealsTotal: 0 },
      shops: { done: 0, total: 0 },
      synthesis: { done: 0, total: 0 },
      ates: { done: 0, total: 0 },
    };
  }
  const uniqueShopItemMarkIds = new Set<string>();
  for (const shop of kit.shops) {
    for (const item of shop.items) uniqueShopItemMarkIds.add(item.markId);
  }
  let stealsDone = 0;
  let stealsTotal = 0;
  for (const enemy of kit.enemies) {
    stealsTotal += enemy.steals.length;
    stealsDone += enemy.steals.filter((steal) => isMarked(steal.markId)).length;
  }
  return {
    treasures: { done: kit.treasures.filter((entry) => isMarked(entry.markId)).length, total: kit.treasures.length },
    enemies: {
      done: kit.enemies.filter((entry) => isMarked(entry.markId)).length,
      total: kit.enemies.length,
      stealsDone,
      stealsTotal,
    },
    shops: {
      done: [...uniqueShopItemMarkIds].filter((markId) => isMarked(markId)).length,
      total: uniqueShopItemMarkIds.size,
    },
    synthesis: { done: kit.synthesis.filter((entry) => isMarked(entry.markId)).length, total: kit.synthesis.length },
    ates: { done: kit.ates.filter((entry) => isMarked(entry.markId)).length, total: kit.ates.length },
  };
}

export function findMatchingChapterEnemyId(kit: ChapterFieldKit | undefined, text: string): string | null {
  if (!kit || kit.enemies.length === 0) return null;
  const lowered = text.toLowerCase();
  const bossFirst = [...kit.enemies].sort((left, right) => {
    const leftBoss = left.category === "boss" ? 0 : 1;
    const rightBoss = right.category === "boss" ? 0 : 1;
    if (leftBoss !== rightBoss) return leftBoss - rightBoss;
    return right.name.length - left.name.length;
  });
  for (const enemy of bossFirst) {
    const baseName = enemy.name.replace(/\s*\([^)]*\)\s*/g, "").trim().toLowerCase();
    if (baseName.length >= 4 && lowered.includes(baseName)) return enemy.enemyId;
  }
  return null;
}
