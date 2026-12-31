import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { EquipmentAbilityClaim, GameItem, ItemAbilityLearningNote, ItemAcquisitionPath, ItemCategoryGuidance, ItemInventoryTarget } from "../data/items";
import {
  equipmentAbilityClaims,
  gameItems,
  itemCategoryGuidance,
  itemEnemyNames,
  itemPathCountByItemId,
  sourceInventoryTargets,
  totalItemAcquisitionPaths,
} from "../data/itemCatalogIndex";
import { loadAllItemPaths, loadItemPathsForItem } from "../data/itemPathLoaders";
import { guideChapterSequence } from "../data/progression";
import { arcs, guideAreas } from "../data/guide";
import { formatPlayerLabel, formatPlayerText } from "../lib/playerCopy";
const chapterOrder = new globalThis.Map(guideChapterSequence.map((chapterId, index) => [chapterId, index] as const));
const sortByChapter = <T extends { chapterId: string }>(left: T, right: T) =>
  (chapterOrder.get(left.chapterId) ?? Number.MAX_SAFE_INTEGER) - (chapterOrder.get(right.chapterId) ?? Number.MAX_SAFE_INTEGER);

const acquisitionMethodLabels: Record<string, string> = {
  "starting-inventory": "Starting inventory",
  chest: "Chest",
  "hidden-pickup": "Hidden pickup",
  "fixed-pickup": "Pickup",
  "moogle-shop": "Moogle shop",
  shop: "Shop",
  "shop-candidate": "Shop",
  mogshop: "Mogshop",
  "mognet-reward": "Mognet reward",
  "quest-reward": "Quest reward",
  "point-redemption": "Point reward",
  steal: "Steal",
  drop: "Drop",
  "ability-extract": "Ability source",
  "hot-and-cold": "Hot & Cold excavation",
  chocograph: "Chocograph",
  "item-exchange": "Item exchange",
  auction: "Auction",
  "starting-equipment": "Starting equipment",
  synthesis: "Synthesis",
};

const acquisitionAvailabilityLabels: Record<string, string> = {
  "single-use": "single-use",
  "one-time-encounter": "one-time encounter",
  "limited-window": "limited window",
  conditional: "conditional",
  repeatable: "repeatable",
  "window-unverified": "stock may vary",
};

function enemyChapterScope(areaId: string) {
  const area = guideAreas.find((chapter) => chapter.id === areaId);
  const arc = area ? arcs.find((entry) => entry.id === area.arcId) : undefined;
  return area ? (arc?.label ?? "Story") + " · " + area.title : "World Map / Multiple";
}

const inventoryTargetBasisLabels: Record<ItemInventoryTarget["basis"], string> = {
  "route-need": "Route need",
  "end-inventory": "End inventory",
  "purchase-recommendation": "Purchase recommendation",
  "checkpoint-total": "Checkpoint total",
  "buy-column-total": "Buy / synthesis total",
  "challenge-maximum": "Optional challenge maximum",
};

const abilityLearningStatusLabels: Record<ItemAbilityLearningNote["status"], string> = {
  "not-equippable": "Not equippable; Throw ammunition",
  "none-listed": "Teaches no abilities",
};

type ItemReferenceRecord = {
  item: GameItem;
  pathCount: number;
  targets: ItemInventoryTarget[];
  categoryGuidance: ItemCategoryGuidance[];
  abilities: EquipmentAbilityClaim[];
  abilityLearningNote?: ItemAbilityLearningNote;
  baseSearchText: string;
};

function routeSearchText(paths: ItemAcquisitionPath[]) {
  return paths.flatMap((path) => [
    path.shopName,
    path.enemyId ? itemEnemyNames[path.enemyId] : "",
    enemyChapterScope(path.chapterId),
    acquisitionMethodLabels[path.method],
    acquisitionAvailabilityLabels[path.availability],
    path.conditions,
    path.cost?.amount,
  ]).filter(Boolean).join(" ").toLowerCase();
}

function ItemReferenceEntry({ entry, loadedPaths, onOpenChapter, initiallyOpen }: {
  entry: ItemReferenceRecord;
  loadedPaths?: ItemAcquisitionPath[];
  onOpenChapter: (id: string) => void;
  initiallyOpen: boolean;
}) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const [itemPaths, setItemPaths] = useState<ItemAcquisitionPath[] | null>(() => (entry.pathCount === 0 ? [] : loadedPaths ?? null));
  const resolvedPaths = loadedPaths ?? itemPaths;

  useEffect(() => {
    if (!isOpen || resolvedPaths !== null) return;
    let active = true;
    void loadItemPathsForItem(entry.item.id).then((paths) => {
      if (active) setItemPaths([...paths].sort(sortByChapter));
    });
    return () => {
      active = false;
    };
  }, [entry.item.id, isOpen, resolvedPaths]);

  return <details className="item-reference-entry" open={isOpen} onToggle={(event) => setIsOpen(event.currentTarget.open)}>
    <summary>
      <span className="item-reference-name"><strong>{entry.item.name}</strong><small>{entry.item.category} · {entry.pathCount} {entry.pathCount === 1 ? "route" : "routes"}{entry.targets.length > 0 ? ` · ${entry.targets.length} ${entry.targets.length === 1 ? "quantity target" : "quantity targets"}` : ""}{entry.abilities.length > 0 ? ` · teaches ${entry.abilities.length} ${entry.abilities.length === 1 ? "ability" : "abilities"}` : ""}</small></span>
      <ChevronDown size={15} aria-hidden="true" />
    </summary>
    {isOpen && resolvedPaths === null && <p className="reference-loading" role="status">Loading acquisition routes…</p>}
    {isOpen && resolvedPaths !== null && <div className="item-reference-detail">
      {entry.targets.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.name} recommended quantities`}>
        <h3>Recommended quantities</h3>
        <ul className="item-reference-target-list">{entry.targets.map((target) => <li key={target.id}>
          <div className="item-reference-row-heading"><strong>{target.targetQuantity}× · {inventoryTargetBasisLabels[target.basis]}</strong><button type="button" className="inline-link" onClick={() => onOpenChapter(target.chapterId)}>Open {enemyChapterScope(target.chapterId)}</button></div>
          {formatPlayerText(target.interpretation) && <p>{formatPlayerText(target.interpretation)}</p>}
        </li>)}</ul>
      </section>}
      {entry.categoryGuidance.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.category} notes`}>
        <h3>Category notes</h3>
        <ul className="item-reference-target-list">{entry.categoryGuidance.map((guidance) => <li key={guidance.id}>
          <strong>{guidance.title}</strong>
          {formatPlayerText(guidance.interpretation) && <p>{formatPlayerText(guidance.interpretation)}</p>}
        </li>)}</ul>
      </section>}
      {resolvedPaths.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.name} acquisition routes`}>
        <h3>Where to get it</h3>
        <ul className="item-reference-path-list">{resolvedPaths.map((path) => {
          const conditionText = formatPlayerText(path.conditions);
          return <li key={path.id}>
            <div className="item-reference-row-heading">
              <strong>{formatPlayerLabel(path.shopName) || (path.enemyId ? itemEnemyNames[path.enemyId] : undefined) || acquisitionMethodLabels[path.method]}</strong>
              <button type="button" className="inline-link" onClick={() => onOpenChapter(path.chapterId)}>Open {enemyChapterScope(path.chapterId)}</button>
            </div>
            <p className="item-reference-route-meta">{acquisitionMethodLabels[path.method]} · {acquisitionAvailabilityLabels[path.availability]} · {path.quantity}×{path.cost ? ` · ${path.cost.amount.toLocaleString()} Gil` : ""}</p>
            {conditionText && <p>{conditionText}</p>}
          </li>;

        })}</ul>
      </section>}
      {entry.abilities.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.name} taught abilities`}>
        <h3>Teaches abilities</h3>
        <ul className="item-reference-target-list">{entry.abilities.map((claim) => <li key={claim.id}>
          <strong>{claim.abilityName}</strong>
        </li>)}</ul>
      </section>}
      {entry.abilityLearningNote && <section className="item-reference-group" aria-label={`${entry.item.name} ability notes`}>
        <h3>Ability notes</h3>
        <p><strong>{abilityLearningStatusLabels[entry.abilityLearningNote.status]}</strong></p>
        {formatPlayerText(entry.abilityLearningNote.interpretation) && <p>{formatPlayerText(entry.abilityLearningNote.interpretation)}</p>}
      </section>}
    </div>}
  </details>;
}


type ItemAbilityReferenceProps = {
  onOpenChapter: (id: string) => void;
  initialQuery?: string;
  queryNonce?: number;
};

export function ItemAbilityReference({ onOpenChapter, initialQuery, queryNonce }: ItemAbilityReferenceProps) {
  const [itemQuery, setItemQuery] = useState(initialQuery ?? "");
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  if (queryNonce !== undefined && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    setItemQuery(initialQuery ?? "");
  }
  const [allPathsByItem, setAllPathsByItem] = useState<Record<string, ItemAcquisitionPath[]> | null>(null);
  const normalizedItemQuery = itemQuery.trim().toLowerCase();

  useEffect(() => {
    if (!normalizedItemQuery || allPathsByItem !== null) return;
    let active = true;
    void loadAllItemPaths().then((pathsByItem) => {
      if (!active) return;
      const sorted: Record<string, ItemAcquisitionPath[]> = {};
      for (const [itemId, paths] of Object.entries(pathsByItem)) {
        sorted[itemId] = [...paths].sort(sortByChapter);
      }
      setAllPathsByItem(sorted);
    });
    return () => {
      active = false;
    };
  }, [normalizedItemQuery, allPathsByItem]);

  const itemReferenceIndex = useMemo(() => {
    const targetsByItem = new globalThis.Map<string, ItemInventoryTarget[]>();
    const abilitiesByItem = new globalThis.Map<string, EquipmentAbilityClaim[]>();
    for (const target of sourceInventoryTargets) targetsByItem.set(target.itemId, [...(targetsByItem.get(target.itemId) ?? []), target]);
    for (const claim of equipmentAbilityClaims) {
      if (claim.sourceConflict) continue;
      abilitiesByItem.set(claim.itemId, [...(abilitiesByItem.get(claim.itemId) ?? []), claim]);
    }

    return gameItems.map((item) => {
      const targets = [...(targetsByItem.get(item.id) ?? [])].sort(sortByChapter);
      const categoryGuidance = itemCategoryGuidance.filter((guidance) => guidance.category === item.category);
      const abilities = [...(abilitiesByItem.get(item.id) ?? [])].sort((left, right) => left.abilityName.localeCompare(right.abilityName));
      const abilityLearningNote = item.abilityLearningNote;
      const baseSearchText = [
        item.name,
        item.id,
        item.category,
        ...(abilityLearningNote ? [abilityLearningStatusLabels[abilityLearningNote.status], abilityLearningNote.interpretation] : []),
        ...targets.flatMap((target) => [target.targetQuantity, inventoryTargetBasisLabels[target.basis], target.interpretation, enemyChapterScope(target.chapterId)]),
        ...categoryGuidance.flatMap((guidance) => [guidance.title, guidance.interpretation]),
        ...abilities.flatMap((claim) => [claim.abilityName]),
      ].filter(Boolean).join(" ").toLowerCase();
      return { item, pathCount: itemPathCountByItemId[item.id] ?? 0, targets, categoryGuidance, abilities, abilityLearningNote, baseSearchText };
    }).sort((left, right) => left.item.name.localeCompare(right.item.name));
  }, []);

  const routeSearchByItemId = useMemo(() => {
    if (!allPathsByItem) return null;
    const index = new globalThis.Map<string, string>();
    for (const [itemId, paths] of Object.entries(allPathsByItem)) {
      index.set(itemId, routeSearchText(paths));
    }
    return index;
  }, [allPathsByItem]);

  const filteredItemReferenceIndex = normalizedItemQuery
    ? itemReferenceIndex.filter((entry) =>
        entry.baseSearchText.includes(normalizedItemQuery) ||
        (routeSearchByItemId?.get(entry.item.id)?.includes(normalizedItemQuery) ?? false),
      )
    : itemReferenceIndex;
  const deepLinkQuery = queryNonce !== undefined && normalizedItemQuery === initialQuery?.trim().toLowerCase() ? normalizedItemQuery : "";
  return <>
    <div className="item-reference-index-heading"><p>{gameItems.length} items, {totalItemAcquisitionPaths.toLocaleString()} acquisition routes, and {equipmentAbilityClaims.length} equipment-taught abilities across Discs I–IV.</p></div>
    <div className="item-reference-browser">
      <label className="item-reference-search">
        <Search size={15} aria-hidden="true" />
        <span className="sr-only">Search items, routes, shops, enemies, or taught abilities</span>
        <input value={itemQuery} onChange={(event) => setItemQuery(event.target.value)} placeholder="Search items, shops, drops, steals, or abilities" />
      </label>
      <p className="item-reference-result-count" aria-live="polite">Showing {filteredItemReferenceIndex.length} of {itemReferenceIndex.length} items.</p>
      <div className="item-reference-list">
        {filteredItemReferenceIndex.map((entry) => {
          const openOnNavigation = Boolean(deepLinkQuery) && (filteredItemReferenceIndex.length === 1 || entry.item.name.toLowerCase() === deepLinkQuery);
          return <ItemReferenceEntry
            key={openOnNavigation ? `${entry.item.id}:${queryNonce}` : entry.item.id}
            entry={entry}
            loadedPaths={allPathsByItem?.[entry.item.id]}
            onOpenChapter={onOpenChapter}
            initiallyOpen={openOnNavigation}
          />;
        })}
        {filteredItemReferenceIndex.length === 0 && <p className="empty-state">No item records match that search.</p>}
      </div>
    </div>
  </>;
}

export default ItemAbilityReference;
