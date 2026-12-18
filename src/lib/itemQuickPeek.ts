import { guideAreas } from "../data/guide";
import { guideChapterSequence } from "../data/progression";
import { formatPlayerLabel, formatPlayerText } from "./playerCopy";

export type QuickPeekAbility = {
  name: string;
  kind: "Support" | "Action";
  learners: string[];
  effect?: string;
};

export type QuickPeekPath = {
  chapterTitle: string;
  methodLabel: string;
  detail: string;
  price?: string;
};

export type QuickPeekItem = {
  id: string;
  name: string;
  categoryLabel: string;
  earliestChapter?: string;
  taughtAbilities: QuickPeekAbility[];
  paths: QuickPeekPath[];
  totalPathCount: number;
};

const categoryLabels: Record<string, string> = {
  equipment: "Equipment",
  consumable: "Consumable",
  "key-item": "Key Item",
  collectible: "Collectible",
};

const methodLabels: Record<string, string> = {
  chest: "Chest",
  "fixed-pickup": "Pickup",
  "hidden-pickup": "Hidden (!)",
  shop: "Shop",
  "shop-candidate": "Shop",
  mogshop: "Mogshop",
  "moogle-shop": "Mogshop",
  auction: "Treno Auction",
  synthesis: "Synthesis",
  steal: "Steal",
  drop: "Drop",
  chocograph: "Chocograph",
  "hot-and-cold": "Hot & Cold",
  "quest-reward": "Quest Reward",
  "mognet-reward": "Mognet Reward",
  "point-redemption": "Redemption",
  "item-exchange": "Exchange",
  "starting-equipment": "Starting Gear",
  "starting-inventory": "Starting Item",
  "ability-extract": "Extract",
};

const chapterTitleById = new Map(guideAreas.map((area) => [area.id, area.title]));
const chapterOrderById = new Map(guideChapterSequence.map((id, idx) => [id, idx]));

type CatalogContext = {
  byId: Map<string, { id: string; name: string; category: string }>;
  byName: Map<string, { id: string; name: string; category: string }>;
  taughtByItemId: Map<string, QuickPeekAbility[]>;
  pathCountByItemId: Record<string, number>;
  loadItemPathsForItem: (itemId: string) => Promise<Array<{
    chapterId: string;
    method: string;
    shopName?: string;
    conditions?: string;
    notes?: string;
    cost?: { amount: number };
  }>>;
};

let catalogPromise: Promise<CatalogContext> | null = null;
const resolvedCache = new Map<string, QuickPeekItem>();

async function loadCatalogContext(): Promise<CatalogContext> {
  if (catalogPromise) return catalogPromise;
  catalogPromise = (async () => {
    // Sharded lazy imports keep the initial entry bundle small and avoid >500 kB Vite chunks.
    const [catalogMod, loadersMod, abilIdxMod, masteryMod] = await Promise.all([
      import("../data/itemCatalogIndex"),
      import("../data/itemPathLoaders"),
      import("../data/abilityEquipmentIndex"),
      import("../data/abilityMastery"),
    ]);

    const supportLearnersByAbility = new Map<string, string[]>();
    for (const row of masteryMod.supportAbilityMastery) {
      const list = supportLearnersByAbility.get(row.abilityName) ?? [];
      list.push(`${row.character} (${row.apToMaster} AP)`);
      supportLearnersByAbility.set(row.abilityName, list);
    }

    const actionLearnersByAbility = new Map<string, { learners: string[]; effect?: string }>();
    for (const row of masteryMod.actionAbilityMastery) {
      const entry = actionLearnersByAbility.get(row.abilityName) ?? { learners: [], effect: row.effect };
      entry.learners.push(`${row.character} (${row.apToMaster} AP)`);
      if (!entry.effect && row.effect) entry.effect = row.effect;
      actionLearnersByAbility.set(row.abilityName, entry);
    }

    const claimsByItemId = new Map<string, string[]>();
    for (const claim of abilIdxMod.abilityEquipmentClaims) {
      const list = claimsByItemId.get(claim.itemId) ?? [];
      if (!list.includes(claim.abilityName)) list.push(claim.abilityName);
      claimsByItemId.set(claim.itemId, list);
    }

    const taughtByItemId = new Map<string, QuickPeekAbility[]>();
    for (const [itemId, abilityNames] of claimsByItemId.entries()) {
      taughtByItemId.set(
        itemId,
        abilityNames.map((name) => {
          const action = actionLearnersByAbility.get(name);
          if (action) return { name, kind: "Action", learners: action.learners, effect: action.effect };
          return {
            name,
            kind: "Support",
            learners: supportLearnersByAbility.get(name) ?? [],
            effect: masteryMod.supportAbilityEffects[name],
          };
        }),
      );
    }

    const byId = new Map<string, { id: string; name: string; category: string }>();
    const byName = new Map<string, { id: string; name: string; category: string }>();
    for (const item of catalogMod.gameItems) {
      byId.set(item.id, item);
      byName.set(item.name.toLowerCase(), item);
    }

    return {
      byId,
      byName,
      taughtByItemId,
      pathCountByItemId: catalogMod.itemPathCountByItemId,
      loadItemPathsForItem: loadersMod.loadItemPathsForItem,
    };
  })();
  return catalogPromise;
}

export async function lookupQuickPeekItem(itemNameOrId: string): Promise<QuickPeekItem | null> {
  const ctx = await loadCatalogContext();
  const item = ctx.byId.get(itemNameOrId) ?? ctx.byName.get(itemNameOrId.toLowerCase());
  if (!item) return null;
  const cached = resolvedCache.get(item.id);
  if (cached) return cached;

  const rawPaths = [...(await ctx.loadItemPathsForItem(item.id))].sort(
    (a, b) => (chapterOrderById.get(a.chapterId) ?? 999) - (chapterOrderById.get(b.chapterId) ?? 999),
  );
  const earliestObtainable = rawPaths.find(
    (path) => !(path.method === "starting-equipment" && /cannot be unequipped|not a copy available/i.test(path.conditions ?? "")),
  ) ?? rawPaths[0];
  const earliestChapter = earliestObtainable ? chapterTitleById.get(earliestObtainable.chapterId) : undefined;

  const seenSummaries = new Set<string>();
  const paths: QuickPeekPath[] = [];
  for (const path of rawPaths) {
    const chapterTitle = chapterTitleById.get(path.chapterId) ?? path.chapterId;
    const methodLabel = methodLabels[path.method] ?? path.method;
    const rawDetail = path.shopName ?? path.conditions ?? path.notes ?? "";
    const detail = formatPlayerText(formatPlayerLabel(rawDetail));
    const price = path.cost?.amount ? `${path.cost.amount.toLocaleString()} Gil` : undefined;
    const dedupeKey = `${chapterTitle}|${methodLabel}|${detail}`;
    if (seenSummaries.has(dedupeKey)) continue;
    seenSummaries.add(dedupeKey);
    paths.push({ chapterTitle, methodLabel, detail, price });
    if (paths.length >= 5) break;
  }

  const entry: QuickPeekItem = {
    id: item.id,
    name: item.name,
    categoryLabel: categoryLabels[item.category] ?? item.category,
    earliestChapter,
    taughtAbilities: ctx.taughtByItemId.get(item.id) ?? [],
    paths,
    totalPathCount: ctx.pathCountByItemId[item.id] ?? rawPaths.length,
  };
  resolvedCache.set(item.id, entry);
  return entry;
}
