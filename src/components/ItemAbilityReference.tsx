import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ExternalLink, Search } from "lucide-react";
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
import { sourceLinks } from "../data/sourceLinks";
const sourceById = new globalThis.Map<string, (typeof sourceLinks)[number]>(sourceLinks.map((source) => [source.id, source] as const));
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
  "shop-candidate": "Shop candidate",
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
  "single-use": "single-use source",
  "one-time-encounter": "one-time encounter",
  "limited-window": "limited window",
  conditional: "conditional source",
  repeatable: "repeatable source",
  "window-unverified": "window unverified",
};

function enemyChapterScope(areaId: string) {
  const area = guideAreas.find((chapter) => chapter.id === areaId);
  const arc = area ? arcs.find((entry) => entry.id === area.arcId) : undefined;
  return area ? (arc?.label ?? "Story") + " · " + area.title : areaId;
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
  "none-listed": "No abilities listed in cited item table",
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
    path.notes,
    path.cost?.amount,
    ...path.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId),
  ]).filter(Boolean).join(" ").toLowerCase();
}

function ItemReferenceEntry({ entry, loadedPaths, onOpenChapter }: {
  entry: ItemReferenceRecord;
  loadedPaths?: ItemAcquisitionPath[];
  onOpenChapter: (id: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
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

  const renderSourceLinks = (sourceIds: string[]) => sourceIds.map((sourceId) => {
    const source = sourceById.get(sourceId);
    return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
  });

  return <details className="item-reference-entry" onToggle={(event) => setIsOpen(event.currentTarget.open)}>
    <summary>
      <span className="item-reference-name"><strong>{entry.item.name}</strong><small>{entry.item.category} · {entry.pathCount} acquisition {entry.pathCount === 1 ? "route" : "routes"} · {entry.targets.length} source targets{entry.abilities.length > 0 ? ` · ${entry.abilities.length} ability claims` : ""}</small></span>
      <ChevronDown size={15} aria-hidden="true" />
    </summary>
    {isOpen && resolvedPaths === null && <p className="reference-loading" role="status">Loading acquisition routes…</p>}
    {isOpen && resolvedPaths !== null && <div className="item-reference-detail">
      {entry.targets.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.name} source inventory targets`}>
        <h3>Source inventory targets</h3>
        <ul className="item-reference-target-list">{entry.targets.map((target) => <li key={target.id}>
          <div className="item-reference-row-heading"><strong>{target.targetQuantity}× · {inventoryTargetBasisLabels[target.basis]}</strong><button type="button" className="inline-link" onClick={() => onOpenChapter(target.chapterId)}>Open {enemyChapterScope(target.chapterId)}</button></div>
          <p>{target.interpretation}</p>
          <div className="item-reference-sources">{renderSourceLinks(target.sourceIds)}</div>
        </li>)}</ul>
      </section>}
      {entry.categoryGuidance.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.category} source guidance`}>
        <h3>Source category guidance</h3>
        <ul className="item-reference-target-list">{entry.categoryGuidance.map((guidance) => <li key={guidance.id}>
          <strong>{guidance.title}</strong>
          <p>{guidance.interpretation}</p>
          <div className="item-reference-sources">{renderSourceLinks(guidance.sourceIds)}</div>
        </li>)}</ul>
      </section>}
      {resolvedPaths.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.name} acquisition routes`}>
        <h3>Acquisition routes</h3>
        <ul className="item-reference-path-list">{resolvedPaths.map((path) => <li key={path.id}>
          <div className="item-reference-row-heading">
            <strong>{path.shopName ?? (path.enemyId ? itemEnemyNames[path.enemyId] : undefined) ?? acquisitionMethodLabels[path.method]}</strong>
            <button type="button" className="inline-link" onClick={() => onOpenChapter(path.chapterId)}>Open {enemyChapterScope(path.chapterId)}</button>
          </div>
          <p className="item-reference-route-meta">{acquisitionMethodLabels[path.method]} · {acquisitionAvailabilityLabels[path.availability]} · {path.quantity}×{path.cost ? ` · ${path.cost.amount.toLocaleString()} Gil` : ""}</p>
          {path.conditions && <p>{path.conditions}</p>}
          {path.notes && <p>{path.notes}</p>}
          <div className="item-reference-sources">{renderSourceLinks(path.sourceIds)}</div>
        </li>)}</ul>
      </section>}
      {entry.abilities.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.name} ability claims`}>
        <h3>Equipment ability claims</h3>
        <ul className="item-reference-target-list">{entry.abilities.map((claim) => <li key={claim.id}>
          <strong>{claim.abilityName}</strong><p>Provenance: {claim.sourceConflict ? "Source conflict" : claim.sourceIds.length >= 2 ? "Multi-source" : "Single-source"}.</p>{claim.sourceConflict && <p className="equipment-ability-research-note"><strong>Source conflict.</strong> {claim.sourceConflict}</p>}<div className="item-reference-sources">{renderSourceLinks(claim.sourceIds)}</div>
        </li>)}</ul>
      </section>}
      {entry.abilityLearningNote && <section className="item-reference-group" aria-label={`${entry.item.name} ability-learning status`}>
        <h3>Ability-learning status</h3>
        <p><strong>{abilityLearningStatusLabels[entry.abilityLearningNote.status]}</strong></p>
        <p>{entry.abilityLearningNote.interpretation}</p>
        <div className="item-reference-sources">{renderSourceLinks(entry.abilityLearningNote.sourceIds)}</div>
      </section>}
      <section className="item-reference-group" aria-label={`${entry.item.name} catalog sources`}>
        <h3>Item record sources</h3><div className="item-reference-sources">{renderSourceLinks(entry.item.sourceIds)}</div>
      </section>
    </div>}
  </details>;
}


type ItemAbilityReferenceProps = {
  onOpenChapter: (id: string) => void;
};

export function ItemAbilityReference({ onOpenChapter }: ItemAbilityReferenceProps) {
  const [itemQuery, setItemQuery] = useState("");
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
    for (const claim of equipmentAbilityClaims) abilitiesByItem.set(claim.itemId, [...(abilitiesByItem.get(claim.itemId) ?? []), claim]);

    return gameItems.map((item) => {
      const targets = [...(targetsByItem.get(item.id) ?? [])].sort(sortByChapter);
      const categoryGuidance = itemCategoryGuidance.filter((guidance) => guidance.category === item.category);
      const abilities = [...(abilitiesByItem.get(item.id) ?? [])].sort((left, right) => left.abilityName.localeCompare(right.abilityName));
      const abilityLearningNote = item.abilityLearningNote;
      const baseSearchText = [
        item.name,
        item.id,
        item.category,
        ...(abilityLearningNote ? [abilityLearningStatusLabels[abilityLearningNote.status], abilityLearningNote.interpretation, ...abilityLearningNote.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId)] : []),
        ...item.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId),
        ...targets.flatMap((target) => [target.targetQuantity, inventoryTargetBasisLabels[target.basis], target.interpretation, enemyChapterScope(target.chapterId), ...target.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId)]),
        ...categoryGuidance.flatMap((guidance) => [guidance.title, guidance.interpretation, ...guidance.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId)]),
        ...abilities.flatMap((claim) => [claim.abilityName, claim.verification, claim.sourceConflict, ...claim.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId)]),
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
  return <>
    <div className="item-reference-index-heading"><p>{gameItems.length} item records, {totalItemAcquisitionPaths.toLocaleString()} acquisition routes, {sourceInventoryTargets.length} source-specific inventory targets, and {equipmentAbilityClaims.length} equipment ability claims. Category-level source advice appears separately from numeric targets.</p></div>
    <div className="item-reference-browser">
      <label className="item-reference-search">
        <Search size={15} aria-hidden="true" />
        <span className="sr-only">Search items, routes, sellers, locations, source advice, or sources</span>
        <input value={itemQuery} onChange={(event) => setItemQuery(event.target.value)} placeholder="Search items, routes, sellers, locations, or source advice" />
      </label>
      <p className="item-reference-index-note">Inventory figures are transcribed from specific published guides and describe those sources' quantities or recommendations. They are reference data, not universal completion requirements or saved player progress. Current-build and release availability remain unverified.</p>
      <p className="item-reference-result-count" aria-live="polite">Showing {filteredItemReferenceIndex.length} of {itemReferenceIndex.length} item records.</p>
      <div className="item-reference-list">
        {filteredItemReferenceIndex.map((entry) => <ItemReferenceEntry key={entry.item.id} entry={entry} loadedPaths={allPathsByItem?.[entry.item.id]} onOpenChapter={onOpenChapter} />)}
        {filteredItemReferenceIndex.length === 0 && <p className="empty-state">No item records match that search.</p>}
      </div>
    </div>
  </>;
}

export default ItemAbilityReference;
