import { useMemo, useState } from "react";
import { ChevronDown, ExternalLink, Search } from "lucide-react";
import { actionAbilityMastery, supportAbilityMastery } from "../data/abilityMastery";
import { blueMagicMastery } from "../data/blueMagicMastery";
import { equipmentAbilityChapterIds } from "../data/equipmentAbilityChapters";
import { enemyRecords, type EnemyRecord } from "../data/enemies";
import { equipmentAbilityClaims, gameItems, itemAcquisitionPaths, itemCategoryGuidance, sourceInventoryTargets, type EquipmentAbilityClaim, type GameItem, type ItemAbilityLearningNote, type ItemAcquisitionPath, type ItemCategoryGuidance, type ItemInventoryTarget } from "../data/items";
import { gameRouteEdges, guideChapterSequence } from "../data/progression";
import { arcs, guideAreas } from "../data/guide";
import { sourceLinks } from "../data/sourceLinks";
import type { PlaythroughProfile } from "../domain/progress";

const sourceById = new globalThis.Map<string, (typeof sourceLinks)[number]>(sourceLinks.map((source) => [source.id, source] as const));
const enemyById = new globalThis.Map<string, EnemyRecord>(enemyRecords.map((enemy) => [enemy.id, enemy] as const));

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
  paths: ItemAcquisitionPath[];
  targets: ItemInventoryTarget[];
  categoryGuidance: ItemCategoryGuidance[];
  abilities: EquipmentAbilityClaim[];
  abilityLearningNote?: ItemAbilityLearningNote;
  searchText: string;
};

function ItemReferenceEntry({ entry, onOpenChapter }: {
  entry: ItemReferenceRecord;
  onOpenChapter: (id: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const sourceLinks = (sourceIds: string[]) => sourceIds.map((sourceId) => {
    const source = sourceById.get(sourceId);
    return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
  });

  return <details className="item-reference-entry" onToggle={(event) => setIsOpen(event.currentTarget.open)}>
    <summary>
      <span className="item-reference-name"><strong>{entry.item.name}</strong><small>{entry.item.category} · {entry.paths.length} acquisition {entry.paths.length === 1 ? "route" : "routes"} · {entry.targets.length} source targets{entry.abilities.length > 0 ? ` · ${entry.abilities.length} ability claims` : ""}</small></span>
      <ChevronDown size={15} aria-hidden="true" />
    </summary>
    {isOpen && <div className="item-reference-detail">
      {entry.targets.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.name} source inventory targets`}>
        <h3>Source inventory targets</h3>
        <ul className="item-reference-target-list">{entry.targets.map((target) => <li key={target.id}>
          <div className="item-reference-row-heading"><strong>{target.targetQuantity}× · {inventoryTargetBasisLabels[target.basis]}</strong><button type="button" className="inline-link" onClick={() => onOpenChapter(target.chapterId)}>Open {enemyChapterScope(target.chapterId)}</button></div>
          <p>{target.interpretation}</p>
          <div className="item-reference-sources">{sourceLinks(target.sourceIds)}</div>
        </li>)}</ul>
      </section>}
      {entry.categoryGuidance.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.category} source guidance`}>
        <h3>Source category guidance</h3>
        <ul className="item-reference-target-list">{entry.categoryGuidance.map((guidance) => <li key={guidance.id}>
          <strong>{guidance.title}</strong>
          <p>{guidance.interpretation}</p>
          <div className="item-reference-sources">{sourceLinks(guidance.sourceIds)}</div>
        </li>)}</ul>
      </section>}
      {entry.paths.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.name} acquisition routes`}>
        <h3>Acquisition routes</h3>
        <ul className="item-reference-path-list">{entry.paths.map((path) => <li key={path.id}>
          <div className="item-reference-row-heading">
            <strong>{path.shopName ?? (path.enemyId ? enemyById.get(path.enemyId)?.name : undefined) ?? acquisitionMethodLabels[path.method]}</strong>
            <button type="button" className="inline-link" onClick={() => onOpenChapter(path.chapterId)}>Open {enemyChapterScope(path.chapterId)}</button>
          </div>
          <p className="item-reference-route-meta">{acquisitionMethodLabels[path.method]} · {acquisitionAvailabilityLabels[path.availability]} · {path.quantity}×{path.cost ? ` · ${path.cost.amount.toLocaleString()} Gil` : ""}</p>
          {path.conditions && <p>{path.conditions}</p>}
          {path.notes && <p>{path.notes}</p>}
          <div className="item-reference-sources">{sourceLinks(path.sourceIds)}</div>
        </li>)}</ul>
      </section>}
      {entry.abilities.length > 0 && <section className="item-reference-group" aria-label={`${entry.item.name} ability claims`}>
        <h3>Equipment ability claims</h3>
        <ul className="item-reference-target-list">{entry.abilities.map((claim) => <li key={claim.id}>
          <strong>{claim.abilityName}</strong><p>Coverage: {claim.verification}.</p><div className="item-reference-sources">{sourceLinks(claim.sourceIds)}</div>
        </li>)}</ul>
      </section>}
      {entry.abilityLearningNote && <section className="item-reference-group" aria-label={`${entry.item.name} ability-learning status`}>
        <h3>Ability-learning status</h3>
        <p><strong>{abilityLearningStatusLabels[entry.abilityLearningNote.status]}</strong></p>
        <p>{entry.abilityLearningNote.interpretation}</p>
        <div className="item-reference-sources">{sourceLinks(entry.abilityLearningNote.sourceIds)}</div>
      </section>}
      <section className="item-reference-group" aria-label={`${entry.item.name} catalog sources`}>
        <h3>Item record sources</h3><div className="item-reference-sources">{sourceLinks(entry.item.sourceIds)}</div>
      </section>
    </div>}
  </details>;
}


type ItemAbilityReferenceProps = {
  section: "items" | "abilities";
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
};

export function ItemAbilityReference({ section, profile, onToggleObjective, onOpenChapter }: ItemAbilityReferenceProps) {
  const [itemQuery, setItemQuery] = useState("");
  const [abilityQuery, setAbilityQuery] = useState("");
  const currentGuideIndex = guideChapterSequence.indexOf(profile.currentAreaId ?? "");
  const modeledRouteDistances = useMemo(() => {
    const distances = new globalThis.Map<string, number>();
    const startChapterId = profile.currentAreaId;
    if (!startChapterId || currentGuideIndex < 0) return distances;
    const destinations = new globalThis.Map<string, string[]>();
    for (const edge of gameRouteEdges) {
      const outgoing = destinations.get(edge.fromChapterId) ?? [];
      outgoing.push(edge.toChapterId);
      destinations.set(edge.fromChapterId, outgoing);
    }
    const pending = [startChapterId];
    distances.set(startChapterId, 0);
    while (pending.length > 0) {
      const chapterId = pending.shift();
      if (!chapterId) continue;
      const nextDistance = (distances.get(chapterId) ?? 0) + 1;
      for (const nextChapterId of destinations.get(chapterId) ?? []) {
        if (distances.has(nextChapterId)) continue;
        distances.set(nextChapterId, nextDistance);
        pending.push(nextChapterId);
      }
    }
    return distances;
  }, [currentGuideIndex, profile.currentAreaId]);
  const learningChapterPosition = (chapterId: string) => {
    const index = guideChapterSequence.indexOf(chapterId);
    if (index < 0) return "Guide position not mapped";
    if (currentGuideIndex < 0) return "Set current area to compare";
    if (chapterId === profile.currentAreaId) return "Current marker";
    if (modeledRouteDistances.has(chapterId)) return "Linked in modeled route";
    if (index < currentGuideIndex) return "Before marker · return link not mapped";
    return "After marker · route link not mapped";
  };
  const routePositionLabel = (chapterId: string, chapterIndex: number, routeDistance: number | null) => {
    if (currentGuideIndex < 0) return "Guide-order listing";
    if (chapterId === profile.currentAreaId) return "Current area";
    if (routeDistance !== null) return "Linked from current area in route map";
    return chapterIndex > currentGuideIndex
      ? "Later in guide order · route link not mapped"
      : "Earlier chapter · return link not mapped";
  };
  const itemReferenceIndex = useMemo(() => {
    const pathsByItem = new globalThis.Map<string, ItemAcquisitionPath[]>();
    const targetsByItem = new globalThis.Map<string, ItemInventoryTarget[]>();
    const abilitiesByItem = new globalThis.Map<string, EquipmentAbilityClaim[]>();
    for (const path of itemAcquisitionPaths) pathsByItem.set(path.itemId, [...(pathsByItem.get(path.itemId) ?? []), path]);
    for (const target of sourceInventoryTargets) targetsByItem.set(target.itemId, [...(targetsByItem.get(target.itemId) ?? []), target]);
    for (const claim of equipmentAbilityClaims) abilitiesByItem.set(claim.itemId, [...(abilitiesByItem.get(claim.itemId) ?? []), claim]);
    const chapterOrder = new globalThis.Map(guideChapterSequence.map((chapterId, index) => [chapterId, index] as const));
    const sortByChapter = <T extends { chapterId: string }>(left: T, right: T) =>
      (chapterOrder.get(left.chapterId) ?? Number.MAX_SAFE_INTEGER) - (chapterOrder.get(right.chapterId) ?? Number.MAX_SAFE_INTEGER);

    return gameItems.map((item) => {
      const paths = [...(pathsByItem.get(item.id) ?? [])].sort(sortByChapter);
      const targets = [...(targetsByItem.get(item.id) ?? [])].sort(sortByChapter);
      const categoryGuidance = itemCategoryGuidance.filter((guidance) => guidance.category === item.category);
      const abilities = [...(abilitiesByItem.get(item.id) ?? [])].sort((left, right) => left.abilityName.localeCompare(right.abilityName));
      const abilityLearningNote = item.abilityLearningNote;
      const searchText = [
        item.name,
        item.id,
        item.category,
        ...(abilityLearningNote ? [abilityLearningStatusLabels[abilityLearningNote.status], abilityLearningNote.interpretation, ...abilityLearningNote.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId)] : []),
        ...item.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId),
        ...paths.flatMap((path) => [
          path.shopName,
          path.enemyId ? enemyById.get(path.enemyId)?.name : "",
          enemyChapterScope(path.chapterId),
          acquisitionMethodLabels[path.method],
          acquisitionAvailabilityLabels[path.availability],
          path.conditions,
          path.notes,
          path.cost?.amount,
          ...path.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId),
        ]),
        ...targets.flatMap((target) => [target.targetQuantity, inventoryTargetBasisLabels[target.basis], target.interpretation, enemyChapterScope(target.chapterId), ...target.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId)]),
        ...categoryGuidance.flatMap((guidance) => [guidance.title, guidance.interpretation, ...guidance.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId)]),
        ...abilities.flatMap((claim) => [claim.abilityName, ...claim.sourceIds.map((sourceId) => sourceById.get(sourceId)?.title ?? sourceId)]),
      ].filter(Boolean).join(" ").toLowerCase();
      return { item, paths, targets, categoryGuidance, abilities, abilityLearningNote, searchText };
    }).sort((left, right) => left.item.name.localeCompare(right.item.name));
  }, []);
  const normalizedItemQuery = itemQuery.trim().toLowerCase();
  const filteredItemReferenceIndex = normalizedItemQuery
    ? itemReferenceIndex.filter((entry) => entry.searchText.includes(normalizedItemQuery))
    : itemReferenceIndex;
  const equipmentAbilityIndex = useMemo(() => {
    const itemById = new globalThis.Map(gameItems.map((item) => [item.id, item] as const));
    const byAbility = new globalThis.Map<string, globalThis.Map<string, { item: (typeof gameItems)[number]; sourceIds: Set<string> }>>();
    for (const claim of equipmentAbilityClaims) {
      const item = itemById.get(claim.itemId);
      if (!item) continue;
      const equipment = byAbility.get(claim.abilityName) ?? new globalThis.Map<string, { item: (typeof gameItems)[number]; sourceIds: Set<string> }>();
      const entry = equipment.get(item.id) ?? { item, sourceIds: new Set<string>() };
      claim.sourceIds.forEach((sourceId) => entry.sourceIds.add(sourceId));
      equipment.set(item.id, entry);
      byAbility.set(claim.abilityName, equipment);
    }
    return [...byAbility.entries()].map(([name, equipment]) => ({
      name,
      equipment: [...equipment.values()].map(({ item, sourceIds }) => ({
        item,
        sourceIds: [...sourceIds],
        chapterIds: equipmentAbilityChapterIds[item.id] ?? [],
      })).sort((left, right) => left.item.name.localeCompare(right.item.name)),
    })).sort((left, right) => left.name.localeCompare(right.name));
  }, []);
  const abilityReferenceIndex = useMemo(() => {
    const references = new globalThis.Map(equipmentAbilityIndex.map((ability) => [ability.name, {
      ...ability,
      mastery: [] as typeof supportAbilityMastery,
      actionMastery: [] as typeof actionAbilityMastery,
      blueMagicMastery: [] as typeof blueMagicMastery,
    }] as const));
    for (const mastery of supportAbilityMastery) {
      const ability = references.get(mastery.abilityName) ?? {
        name: mastery.abilityName,
        equipment: [] as typeof equipmentAbilityIndex[number]["equipment"],
        mastery: [] as typeof supportAbilityMastery,
        actionMastery: [] as typeof actionAbilityMastery,
        blueMagicMastery: [] as typeof blueMagicMastery,
      };
      ability.mastery.push(mastery);
      references.set(mastery.abilityName, ability);
    }
    for (const mastery of actionAbilityMastery) {
      const ability = references.get(mastery.abilityName) ?? {
        name: mastery.abilityName,
        equipment: [] as typeof equipmentAbilityIndex[number]["equipment"],
        mastery: [] as typeof supportAbilityMastery,
        actionMastery: [] as typeof actionAbilityMastery,
        blueMagicMastery: [] as typeof blueMagicMastery,
      };
      ability.actionMastery.push(mastery);
      references.set(mastery.abilityName, ability);
    }
    for (const mastery of blueMagicMastery) {
      const ability = references.get(mastery.abilityName) ?? {
        name: mastery.abilityName,
        equipment: [] as typeof equipmentAbilityIndex[number]["equipment"],
        mastery: [] as typeof supportAbilityMastery,
        actionMastery: [] as typeof actionAbilityMastery,
        blueMagicMastery: [] as typeof blueMagicMastery,
      };
      ability.blueMagicMastery.push(mastery);
      references.set(mastery.abilityName, ability);
    }
    return [...references.values()].sort((left, right) => left.name.localeCompare(right.name));
  }, [equipmentAbilityIndex]);
  const normalizedAbilityQuery = abilityQuery.trim().toLowerCase();
  const filteredEquipmentAbilityIndex = normalizedAbilityQuery
    ? abilityReferenceIndex.filter((ability) => ability.name.toLowerCase().includes(normalizedAbilityQuery) ||
      ability.mastery.some(({ character }) => character.toLowerCase().includes(normalizedAbilityQuery)) ||
      ability.actionMastery.some(({ character }) => character.toLowerCase().includes(normalizedAbilityQuery)) ||
      ability.blueMagicMastery.some(({ character, teachers }) => character.toLowerCase().includes(normalizedAbilityQuery) ||
        teachers.some(({ enemyName }) => enemyName.toLowerCase().includes(normalizedAbilityQuery))) ||
      ability.equipment.some(({ item }) => item.name.toLowerCase().includes(normalizedAbilityQuery)))
    : abilityReferenceIndex;
  const catalogEquipmentNames = new Set(gameItems.map((item) => item.name));
  const nextLearningRoutes = useMemo(() => {
    type LearningRouteSuggestion = {
      entryId: string;
      character: string;
      abilityName: string;
      learningKind: "Action ability" | "Quina Blue Magic";
      chapterId: string;
      chapterIndex: number;
      routeDistance: number | null;
      learningDetail: string;
      sourceSummary: string;
    };
    const itemByName = new globalThis.Map(gameItems.map((item) => [item.name, item] as const));
    const pathsByItemId = new globalThis.Map<string, typeof itemAcquisitionPaths>();
    for (const path of itemAcquisitionPaths) {
      const paths = pathsByItemId.get(path.itemId) ?? [];
      paths.push(path);
      pathsByItemId.set(path.itemId, paths);
    }
    const suggestions: LearningRouteSuggestion[] = [];
    const compareRoutes = (left: LearningRouteSuggestion, right: LearningRouteSuggestion) =>
      (left.routeDistance ?? Number.MAX_SAFE_INTEGER) - (right.routeDistance ?? Number.MAX_SAFE_INTEGER)
      || left.chapterIndex - right.chapterIndex
      || left.abilityName.localeCompare(right.abilityName)
      || left.learningDetail.localeCompare(right.learningDetail);
    const isRelevantChapter = (chapterId: string, chapterIndex: number) =>
      chapterIndex >= 0 && !(currentGuideIndex >= 0 && chapterIndex < currentGuideIndex && !modeledRouteDistances.has(chapterId));

    for (const entry of actionAbilityMastery) {
      if (profile.marks[entry.id]?.complete === true) continue;
      const routes: LearningRouteSuggestion[] = [];
      for (const itemName of entry.equipmentNames) {
        const item = itemByName.get(itemName);
        if (!item) continue;
        for (const chapterId of equipmentAbilityChapterIds[item.id] ?? []) {
          const chapterIndex = guideChapterSequence.indexOf(chapterId);
          if (!isRelevantChapter(chapterId, chapterIndex)) continue;
          const routeDistance = modeledRouteDistances.get(chapterId) ?? null;
          const sourcePaths = (pathsByItemId.get(item.id) ?? []).filter((path) => path.chapterId === chapterId);
          const sourceSummary = [...new Set(sourcePaths.map((path) =>
            `${acquisitionMethodLabels[path.method] ?? path.method} · ${acquisitionAvailabilityLabels[path.availability] ?? path.availability}`,
          ))].slice(0, 3).join("; ") || "Acquisition details not indexed";
          routes.push({
            entryId: entry.id,
            character: entry.character,
            abilityName: entry.abilityName,
            learningKind: "Action ability",
            chapterId,
            chapterIndex,
            routeDistance,
            learningDetail: `${entry.apToMaster} AP · ${itemName}`,
            sourceSummary,
          });
        }
      }
      routes.sort(compareRoutes);
      const earliestRoute = routes[0];
      if (earliestRoute) suggestions.push(earliestRoute);
    }

    for (const entry of blueMagicMastery) {
      if (profile.marks[entry.id]?.complete === true) continue;
      const routes: LearningRouteSuggestion[] = [];
      for (const teacher of entry.teachers) {
        const chapterIndex = guideChapterSequence.indexOf(teacher.chapterId);
        if (!isRelevantChapter(teacher.chapterId, chapterIndex)) continue;
        routes.push({
          entryId: entry.id,
          character: entry.character,
          abilityName: entry.abilityName,
          learningKind: "Quina Blue Magic",
          chapterId: teacher.chapterId,
          chapterIndex,
          routeDistance: modeledRouteDistances.get(teacher.chapterId) ?? null,
          learningDetail: `Eat at ≤25% HP · ${teacher.enemyName}`,
          sourceSummary: "Enemy teacher · successful Eat required",
        });
      }
      routes.sort(compareRoutes);
      const earliestRoute = routes[0];
      if (earliestRoute) suggestions.push(earliestRoute);
    }

    return suggestions.sort((left, right) =>
      compareRoutes(left, right)
      || left.learningKind.localeCompare(right.learningKind)
      || left.character.localeCompare(right.character),
    ).slice(0, 5);
  }, [currentGuideIndex, modeledRouteDistances, profile.marks]);



  if (section === "items") {
    return <>
      <div className="item-reference-index-heading"><p>{gameItems.length} item records, {itemAcquisitionPaths.length.toLocaleString()} acquisition routes, {sourceInventoryTargets.length} source-specific inventory targets, and {equipmentAbilityClaims.length} equipment ability claims. Category-level source advice appears separately from numeric targets.</p></div>
          <div className="item-reference-browser">
            <label className="item-reference-search">
              <Search size={15} aria-hidden="true" />
              <span className="sr-only">Search items, routes, sellers, locations, source advice, or sources</span>
              <input value={itemQuery} onChange={(event) => setItemQuery(event.target.value)} placeholder="Search items, routes, sellers, locations, or source advice" />
            </label>
            <p className="item-reference-index-note">Inventory figures are transcribed from specific published guides and describe those sources' quantities or recommendations. They are reference data, not universal completion requirements or saved player progress. Current-build and release availability remain unverified.</p>
            <p className="item-reference-result-count" aria-live="polite">Showing {filteredItemReferenceIndex.length} of {itemReferenceIndex.length} item records.</p>
            <div className="item-reference-list">
              {filteredItemReferenceIndex.map((entry) => <ItemReferenceEntry key={entry.item.id} entry={entry} onOpenChapter={onOpenChapter} />)}
              {filteredItemReferenceIndex.length === 0 && <p className="empty-state">No item records match that search.</p>}
            </div>
          </div>
    </>;
  }

  return <>
    <div className="equipment-ability-index-heading"><p>{abilityReferenceIndex.length} ability names, including {supportAbilityMastery.length} support mastery entries, {actionAbilityMastery.length} equipment-learned action entries across {new Set(actionAbilityMastery.map(({ character }) => character)).size} characters, and {blueMagicMastery.length} Quina Blue Magic entries. Learned marks save to the active profile. The current item catalog records {equipmentAbilityClaims.length} partial equipment ability claims across {new Set(equipmentAbilityClaims.map((claim) => claim.itemId)).size} items.</p></div>
        <label className="equipment-ability-search">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Search ability, character, or equipment</span>
          <input value={abilityQuery} onChange={(event) => setAbilityQuery(event.target.value)} placeholder="Search ability, character, or equipment" />
        </label>
        <p className="equipment-ability-index-note equipment-ability-timeline-note">{profile.currentAreaId
          ? `Learning chapters are compared with ${guideAreas.find((area) => area.id === profile.currentAreaId)?.title ?? "the current area"} using the partial route map and guide order.`
          : "Set a current-area marker from Overview or Route Map to compare learning chapters with your guide progress."} A route-linked label means a directed route exists in the modeled graph; guide-order labels alone do not establish game access. None of these labels confirms item ownership or release-specific availability.</p>
        <section className="ability-next-sources" aria-labelledby="ability-next-sources-heading">
          <div className="ability-next-sources-heading"><span className="eyebrow">UNLEARNED CHARACTER ABILITIES · PARTIAL ROUTE DATA</span><h3 id="ability-next-sources-heading">Next learning routes</h3></div>
          <p>Suggestions cover equipment-learned action abilities and Quina's listed Blue Magic teachers. They rank links from the current-area marker in the modeled route map, then use guide order when a link is not mapped. Acquisition labels reflect the item paths; party access, exact shop stock, inventory, and release behavior still require separate checking.</p>
          {nextLearningRoutes.length > 0 ? <ol className="ability-next-source-list">
            {nextLearningRoutes.map(({ entryId, character, abilityName, learningKind, chapterId, chapterIndex, routeDistance, learningDetail, sourceSummary }) => {
              const chapter = guideAreas.find((area) => area.id === chapterId);
              const routePosition = routePositionLabel(chapterId, chapterIndex, routeDistance);
              return chapter ? <li key={entryId}>
                <strong>{character} · {abilityName}</strong>
                <span className="ability-source-kind">{learningKind}</span>
                <span>{learningDetail}</span>
                <span className="ability-source-position">{routePosition}</span>
                <span className="ability-source-acquisition">{sourceSummary}</span>
                <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>{chapter.title}</button>
              </li> : null;
            })}
          </ol> : <p>{currentGuideIndex < 0
            ? "No unlearned action ability or Blue Magic teacher has a route indexed in the current data."
            : "No unlearned action ability or Blue Magic teacher is linked from this marker or later in guide order."} Earlier items or encounters may still be usable if you already have access to them.</p>}
        </section>
        <div className="equipment-ability-index-list">
          {filteredEquipmentAbilityIndex.map((ability) => {
            const masteryEntries = [...ability.mastery, ...ability.actionMastery];
            const learnedCount = masteryEntries.filter((entry) => profile.marks[entry.id]?.complete === true).length;
            const actionEquipmentWithoutItemRecord = [...new Set(ability.actionMastery.flatMap((entry) => entry.equipmentNames))]
              .filter((name) => !catalogEquipmentNames.has(name));
            return <details className="equipment-ability-entry" key={ability.name}>
            <summary>
              <span className="equipment-ability-name"><strong>{ability.name}</strong><small>{masteryEntries.length > 0 ? `${masteryEntries.length} mastery record${masteryEntries.length === 1 ? "" : "s"} · ${learnedCount}/${masteryEntries.length} learned · ` : ""}{ability.equipment.length > 0 ? `${ability.equipment.length} equipment ${ability.equipment.length === 1 ? "source" : "sources"}` : "no equipment source recorded"}</small></span>
              <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
            </summary>
            {ability.mastery.length > 0 && <section className="equipment-ability-mastery" aria-label={`${ability.name} character mastery requirements`}>
              <div className="equipment-ability-subheading">
                <h3>Support mastery</h3>
                {ability.mastery[0]?.sourceIds.map((sourceId) => {
                  const source = sourceLinks.find((entry) => entry.id === sourceId);
                  return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                })}
              </div>
              <table className="equipment-ability-mastery-table">
                <caption className="sr-only">Magic Stone and AP requirements and learned state for {ability.name} by character</caption>
                <thead><tr><th scope="col">Character</th><th scope="col">Magic Stones</th><th scope="col">AP to master</th><th scope="col">Progress</th></tr></thead>
                <tbody>{ability.mastery.map((entry) => {
                  const learned = profile.marks[entry.id]?.complete === true;
                  return <tr key={entry.id}>
                    <th scope="row">{entry.character}</th>
                    <td>{entry.magicStones}</td>
                    <td>{entry.apToMaster}</td>
                    <td><button
                      type="button"
                      className={`ability-learning-toggle ${learned ? "is-learned" : ""}`}
                      aria-pressed={learned}
                      aria-label={`Mark ${ability.name} as ${learned ? "not learned" : "learned"} for ${entry.character}`}
                      onClick={() => onToggleObjective(entry.id)}
                    >{learned ? "Learned" : "Mark learned"}</button></td>
                  </tr>;
                })}</tbody>
              </table>
            </section>}
            {ability.actionMastery.length > 0 && <section className="equipment-ability-mastery" aria-label={`${ability.name} action mastery requirements`}>
              <div className="equipment-ability-subheading">
                <h3>Action mastery</h3>
                {[...new Set(ability.actionMastery.flatMap((entry) => [...entry.apSourceIds, ...entry.detailSourceIds]))].map((sourceId) => {
                  const source = sourceLinks.find((entry) => entry.id === sourceId);
                  return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                })}
              </div>
              <table className="equipment-ability-mastery-table">
                <caption className="sr-only">AP, MP cost, and learned state for {ability.name}</caption>
                <thead><tr><th scope="col">Character</th><th scope="col">AP to master</th><th scope="col">MP cost</th><th scope="col">Progress</th></tr></thead>
                <tbody>{ability.actionMastery.map((entry) => {
                  const learned = profile.marks[entry.id]?.complete === true;
                  return <tr key={entry.id}>
                    <th scope="row">{entry.character}</th>
                    <td>{entry.apToMaster}</td>
                    <td>{entry.mpCost ?? "None"}</td>
                    <td><button
                      type="button"
                      className={`ability-learning-toggle ${learned ? "is-learned" : ""}`}
                      aria-pressed={learned}
                      aria-label={`Mark ${ability.name} as ${learned ? "not learned" : "learned"} for ${entry.character}`}
                      onClick={() => onToggleObjective(entry.id)}
                    >{learned ? "Learned" : "Mark learned"}</button></td>
                  </tr>;
                })}</tbody>
              </table>
              {ability.actionMastery.map((entry) => <div className="equipment-ability-action-detail" key={`${entry.id}.detail`}>
                <p>{entry.effect}</p>
                <p><strong>Listed learning equipment:</strong> {entry.equipmentNames.join(", ")}</p>
                {entry.researchNote && <p className="equipment-ability-research-note">{entry.researchNote}</p>}
              </div>)}
              {actionEquipmentWithoutItemRecord.length > 0 && <p className="equipment-ability-index-note">Equipment not yet represented in the item catalog: {actionEquipmentWithoutItemRecord.join(", ")}.</p>}
            </section>}
            {ability.blueMagicMastery.length > 0 && <section className="equipment-ability-mastery" aria-label={`${ability.name} Quina Blue Magic progress`}>
              <div className="equipment-ability-subheading">
                <h3>Quina Blue Magic</h3>
                {ability.blueMagicMastery.flatMap((entry) => entry.sourceIds).filter((sourceId, index, all) => all.indexOf(sourceId) === index).map((sourceId) => {
                  const source = sourceLinks.find((entry) => entry.id === sourceId);
                  return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                })}
              </div>
              <p className="equipment-ability-index-note">Learn spells by using Eat when an enemy is at 25% HP or less; Trance Cook works at 50% HP or less. The teacher list links to encounters currently modeled in the guide.</p>
              <table className="equipment-ability-mastery-table">
                <caption className="sr-only">MP cost and learned state for Quina's {ability.name} Blue Magic</caption>
                <thead><tr><th scope="col">Character</th><th scope="col">MP cost</th><th scope="col">Progress</th></tr></thead>
                <tbody>{ability.blueMagicMastery.map((entry) => {
                  const learned = profile.marks[entry.id]?.complete === true;
                  return <tr key={entry.id}>
                    <th scope="row">{entry.character}</th>
                    <td>{entry.mpCost}</td>
                    <td><button
                      type="button"
                      className={`ability-learning-toggle ${learned ? "is-learned" : ""}`}
                      aria-pressed={learned}
                      aria-label={`Mark ${ability.name} as ${learned ? "not learned" : "learned"} for Quina`}
                      onClick={() => onToggleObjective(entry.id)}
                    >{learned ? "Learned" : "Mark learned"}</button></td>
                  </tr>;
                })}</tbody>
              </table>
              {ability.blueMagicMastery.map((entry) => <div className="equipment-ability-action-detail" key={`${entry.id}.detail`}>
                <p>{entry.effect}</p>
                {entry.teachers.length > 0 && <div className="equipment-ability-chapters">
                  <span>Enemy teachers in the guide</span>
                  {entry.teachers.map((teacher) => {
                    const chapter = guideAreas.find((area) => area.id === teacher.chapterId);
                    return <div className="blue-magic-teacher" key={`${teacher.enemyName}.${teacher.chapterId}`}>
                      {chapter
                        ? <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>{teacher.enemyName} · {chapter.title}</button>
                        : <span>{teacher.enemyName}</span>}
                      <div className="blue-magic-teacher-sources">
                        {teacher.sourceIds.map((sourceId) => {
                          const source = sourceLinks.find((item) => item.id === sourceId);
                          return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                        })}
                      </div>
                    </div>;
                  })}
                </div>}
                {entry.researchNote && <p className="equipment-ability-research-note">{entry.researchNote}</p>}
              </div>)}
            </section>}
            {ability.equipment.length > 0 ? <ul className="equipment-ability-items">
              {ability.equipment.map(({ item, sourceIds, chapterIds }) => <li className="equipment-ability-item" key={item.id}>
                <strong>{item.name}</strong>
                {chapterIds.length > 0 && <div className="equipment-ability-chapters">
                  <span>Acquisition chapters</span>
                  {chapterIds.map((chapterId) => {
                    const chapter = guideAreas.find((area) => area.id === chapterId);
                    return chapter ? <div className="equipment-ability-chapter-route" key={chapterId}>
                      <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>{chapter.title}</button>
                      <small>{learningChapterPosition(chapterId)}</small>
                    </div> : null;
                  })}
                </div>}
                <div className="equipment-ability-sources">
                  {sourceIds.map((sourceId) => {
                    const source = sourceLinks.find((entry) => entry.id === sourceId);
                    return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                  })}
                </div>
              </li>)}
            </ul> : <p className="equipment-ability-index-note">No equipment learning source is represented in the current item catalog for this ability.</p>}
          </details>;
          })}
          {filteredEquipmentAbilityIndex.length === 0 && <p className="empty-state">No ability, character, or equipment name matches that search.</p>}
        </div>
        <p className="equipment-ability-index-note">Support ability Magic Stone and AP values are transcribed from GameFAQs’ original PlayStation character tables. The action tracker covers the modeled abilities for all seven non-Quina characters, alongside all 24 modeled Quina Blue Magic spells. Dagger’s listed Summon MP costs are endgame figures that vary earlier; the Float equipment-source conflict remains visible. Item claims and acquisition chapters are shown where the catalog has them, but the equipment catalog remains partial. Learned marks are saved per profile and are player-reported; owning or equipping gear does not mark mastery. The next-route list uses the partial route graph and chapter order; full source availability, inventory ownership, goal-aware route planning, and release-specific behavior remain open.</p>
  </>;
}

export default ItemAbilityReference;
