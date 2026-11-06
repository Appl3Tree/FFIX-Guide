import { useMemo, useState } from "react";
import { AlertTriangle, Archive, ArrowDownToLine, ArrowUpFromLine, Check, ChevronDown, ExternalLink, Search } from "lucide-react";
import { PageHeading } from "./PageHeading";
import { actionAbilityMastery, supportAbilityMastery } from "../data/abilityMastery";
import { blueMagicMastery } from "../data/blueMagicMastery";
import { characterCommandReference } from "../data/characterCommands";
import { tetraMasterCards } from "../data/tetraMasterCards";
import { equipmentAbilityChapterIds } from "../data/equipmentAbilityChapters";
import { enemyCatalogCoverage, enemyEncounters, enemyRecords, type EnemyFact, type EnemyRecord } from "../data/enemies";
import { equipmentAbilityClaims, gameItems, itemAcquisitionPaths, itemCategoryGuidance, sourceInventoryTargets, type EquipmentAbilityClaim, type GameItem, type ItemAbilityLearningNote, type ItemAcquisitionPath, type ItemCategoryGuidance, type ItemInventoryTarget } from "../data/items";
import { gameRouteEdges, guideChapterSequence } from "../data/progression";
import { arcs, guideAreas, missables, objectives, referenceInventory, sideContentInventory, type MissableRecord } from "../data/guide";
import { sources } from "../data/sources";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";
import type { AppView } from "../domain/navigation";

const sourceById = new globalThis.Map<string, (typeof sources)[number]>(sources.map((source) => [source.id, source] as const));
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

function lootItemName(itemId: string | null, itemName?: string) {
  if (itemId) return gameItems.find((item) => item.id === itemId)?.name ?? itemId;
  return itemName ?? "Unrecorded";
}

const inventoryTargetBasisLabels: Record<ItemInventoryTarget["basis"], string> = {
  "route-need": "Route need",
  "end-inventory": "End inventory",
  "purchase-recommendation": "Purchase recommendation",
  "checkpoint-total": "Checkpoint total",
  "buy-column-total": "Buy / synthesis total",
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

const enemyFieldLabels = {
  level: "Level",
  HP: "HP",
  MP: "MP",
  EXP: "EXP",
  AP: "AP",
  Gil: "Gil",
} as const;

const enemyFactLabels: Record<EnemyFact["category"], string> = {
  type: "Type",
  "elemental-weakness": "Weak to",
  "elemental-resistance": "Resists",
  "status-vulnerability": "Status weaknesses",
  attack: "Attack",
};

const partialReferenceSections = new Set([
  "Enemies and variants",
  "Bosses",
  "Items and equipment",
  "Abilities and equipment sources",
  "Blue Magic",
  "Synthesis",
  "Treasures and field pickups",
  "ATEs",
  "Achievements",
  "Locations and encounters",
]);

export function ReferenceView({ profile, profileCount, profileMessage, onExport, onImport, onToggleObjective, onOpenChapter, onNavigate, isObjectiveComplete }: {
  profile: PlaythroughProfile;
  profileCount: number;
  profileMessage: string;
  onExport: () => void;
  onImport: () => void;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  onNavigate: (view: AppView) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
}) {
  const [enemyQuery, setEnemyQuery] = useState("");
  const [abilityQuery, setAbilityQuery] = useState("");
  const [itemQuery, setItemQuery] = useState("");
  const [cardQuery, setCardQuery] = useState("");
  const [enemyKindFilter, setEnemyKindFilter] = useState<"all" | EnemyRecord["kind"]>("all");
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
  const encounterKindCounts = enemyEncounters.reduce((counts, encounter) => ({ ...counts, [encounter.kind]: counts[encounter.kind] + 1 }), { fixed: 0, boss: 0, "random-pool": 0 });
  const filteredEnemies = enemyRecords.filter((enemy) => {
    if (enemyKindFilter !== "all" && enemy.kind !== enemyKindFilter) return false;
    const query = enemyQuery.trim().toLowerCase();
    if (!query) return true;
    const relatedText = [
      enemy.name,
      ...enemy.facts.flatMap((fact) => [fact.label, fact.detail ?? ""]),
      ...enemy.blueMagic.map((entry) => entry.name),
      ...enemy.strategies.flatMap((strategy) => [strategy.title, strategy.detail]),
      ...(enemy.preparationGuidance ? [
        enemy.preparationGuidance.levelRationale,
        ...(enemy.preparationGuidance.difficultyAssessment ? [enemy.preparationGuidance.difficultyAssessment] : []),
        enemy.preparationGuidance.optionalGrinding,
        enemy.preparationGuidance.setupAdvice,
        ...(enemy.preparationGuidance.suggestedLevelRange ? [
          `level ${enemy.preparationGuidance.suggestedLevelRange.min} ${enemy.preparationGuidance.suggestedLevelRange.max}`,
        ] : []),
        enemy.preparationGuidance.suggestedLevelSubject ?? "",
      ] : []),
      ...enemy.steals.map((entry) => lootItemName(entry.itemId, entry.itemName)),
      ...enemy.drops.map((entry) => lootItemName(entry.itemId, entry.itemName)),
    ].join(" ").toLowerCase();
    return relatedText.includes(query);
  });
  const tetraMasterCardsForProfile = tetraMasterCards.filter((card) => {
    const objective = objectives.find((entry) => entry.id === card.objectiveId);
    return objective ? objectiveAppliesToProfile(objective, profile) : false;
  });
  const tetraMasterCardAlerts = tetraMasterCards.flatMap((card) => (card.missableIds ?? []).flatMap((missableId) => {
    const record = missables.find((entry) => entry.id === missableId);
    return record && !isObjectiveComplete(card.objectiveId) ? [{ card, record }] : [];
  }));
  const filteredTetraMasterCards = tetraMasterCardsForProfile.filter((card) => {
    const query = cardQuery.trim().toLowerCase();
    const routeText = [
      card.firstListedOpportunity.summary,
      card.firstListedOpportunity.availability,
      ...(card.additionalOpportunities ?? []).flatMap((opportunity) => [opportunity.summary, opportunity.availability]),
      ...(card.sourceAliases ?? []).map((alias) => alias.name),
    ].join(" ").toLowerCase();
    return !query || card.name.toLowerCase().includes(query) || String(card.number).includes(query) || routeText.includes(query);
  });
  const heldTetraMasterCards = tetraMasterCardsForProfile.filter((card) => isObjectiveComplete(card.objectiveId)).length;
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
  const blueMagicIndex = useMemo(() => {
    const bySpell = new globalThis.Map<string, Map<string, { enemy: EnemyRecord; chapterId: string; sourceIds: Set<string> }>>();
    for (const enemy of enemyRecords) {
      for (const skill of enemy.blueMagic) {
        const teachers = bySpell.get(skill.name) ?? new globalThis.Map<string, { enemy: EnemyRecord; chapterId: string; sourceIds: Set<string> }>();
        const locations = [
          { chapterId: enemy.chapterId, sourceIds: skill.sourceIds },
          ...(skill.additionalTeacherLocations ?? []),
        ];
        for (const location of locations) {
          const teacherKey = `${enemy.id}:${location.chapterId}`;
          const teacher = teachers.get(teacherKey) ?? { enemy, chapterId: location.chapterId, sourceIds: new Set<string>() };
          location.sourceIds.forEach((sourceId) => teacher.sourceIds.add(sourceId));
          teachers.set(teacherKey, teacher);
        }
        bySpell.set(skill.name, teachers);
      }
    }
    const chapterOrder = new globalThis.Map(guideAreas.map((chapter, index) => [chapter.id, index] as const));
    return [...bySpell.entries()].map(([name, teachers]) => ({
      name,
      teachers: [...teachers.values()].map(({ enemy, chapterId, sourceIds }) => ({ enemy, chapterId, sourceIds: [...sourceIds] }))
        .sort((left, right) => (chapterOrder.get(left.chapterId) ?? Number.MAX_SAFE_INTEGER) - (chapterOrder.get(right.chapterId) ?? Number.MAX_SAFE_INTEGER) || left.enemy.name.localeCompare(right.enemy.name)),
    })).sort((left, right) => left.name.localeCompare(right.name));
  }, []);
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

  return (
    <>
      <PageHeading eyebrow="SYSTEMS & DATA" title="Reference" lead="Browse the source-linked combat and collection records now available." />
      <section className="enemy-reference" aria-labelledby="enemy-reference-heading">
        <div className="enemy-reference-heading">
          <div>
            <div className="eyebrow">BESTIARY · PARTIAL COVERAGE</div>
            <h2 id="enemy-reference-heading">Enemy, boss, and friendly encounters</h2>
            <p>{enemyRecords.length} enemy records · {enemyEncounters.length} encounter groups ({encounterKindCounts.fixed} fixed, {encounterKindCounts.boss} boss, {encounterKindCounts["random-pool"]} random pools).</p>
            <details className="enemy-reference-scope">
              <summary>Research coverage and verification limits</summary>
              <p>{enemyCatalogCoverage.note}</p>
            </details>
          </div>
          <label className="enemy-reference-open">
            <span className="sr-only">Open a walkthrough chapter with enemy reference coverage</span>
            <select defaultValue="" aria-label="Open a covered walkthrough chapter" onChange={(event) => {
              if (event.currentTarget.value) onOpenChapter(event.currentTarget.value);
            }}>
              <option value="" disabled>Open a covered chapter…</option>
              {enemyCatalogCoverage.chapterIds.map((chapterId) => {
                const area = guideAreas.find((chapter) => chapter.id === chapterId);
                return <option key={chapterId} value={chapterId}>{area?.title ?? "Walkthrough"}</option>;
              })}
            </select>
          </label>
        </div>
        <div className="enemy-reference-toolbar">
          <label className="enemy-search-label">
            <Search size={15} aria-hidden="true" />
            <span className="sr-only">Search enemy records</span>
            <input type="search" value={enemyQuery} onChange={(event) => setEnemyQuery(event.target.value)} placeholder="Search names, items, attacks, or weaknesses" />
          </label>
          <label className="enemy-filter-label">
            <span>Record type</span>
            <select value={enemyKindFilter} onChange={(event) => setEnemyKindFilter(event.target.value as typeof enemyKindFilter)}>
              <option value="all">All records</option>
              <option value="ordinary">Ordinary enemy</option>
              <option value="boss">Boss</option>
              <option value="component">Boss component</option>
              <option value="friendly">Friendly creature</option>
            </select>
          </label>
        </div>
        <div className="enemy-reference-list">
          {filteredEnemies.map((enemy, index) => {
            const statsByField = enemy.stats.reduce<Partial<Record<keyof typeof enemyFieldLabels, EnemyRecord["stats"]>>>(
              (groups, claim) => ({ ...groups, [claim.field]: [...(groups[claim.field] ?? []), claim] }),
              {},
            );
            const encounterTitles = enemy.encounterIds
              .map((encounterId) => enemyEncounters.find((encounter) => encounter.id === encounterId))
              .filter((encounter): encounter is (typeof enemyEncounters)[number] => Boolean(encounter));
            const relatedMissables = enemy.missableIds
              .map((missableId) => missables.find((record) => record.id === missableId))
              .filter((record): record is MissableRecord => Boolean(record));
            const linkedObjectives = [...new Set([...enemy.routeObjectiveIds, ...enemy.blueMagic.flatMap((entry) => entry.objectiveIds)])]
              .map((objectiveId) => objectives.find((objective) => objective.id === objectiveId))
              .filter((objective): objective is (typeof objectives)[number] => objective !== undefined && objectiveAppliesToProfile(objective, profile));

            return <details className="enemy-record" key={enemy.id}>
              <summary className="enemy-record-summary">
                <span className="reference-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="enemy-record-name"><strong>{enemy.name}</strong><small>{enemy.kind === "friendly" ? "Friendly creature" : enemy.kind === "boss" ? "Story boss" : enemy.kind === "component" ? "Boss component" : encounterTitles.some((encounter) => encounter.kind === "random-pool") ? "Random encounter enemy" : "Fixed encounter enemy"} · {encounterTitles.length} linked {encounterTitles.length === 1 ? "encounter group" : "encounter groups"}</small></span>
                <span className="enemy-record-scope">{enemyChapterScope(enemy.chapterId)}</span>
                <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
              </summary>
              <div className="enemy-record-body">
                <p className="enemy-version-note">{enemy.versionScope}</p>
                <div className="enemy-detail-grid">
                  <section className="enemy-detail-section" aria-label={`${enemy.name} statistics`}>
                    <h3>Statistics</h3>
                    <dl className="enemy-stat-list">
                      {Object.entries(enemyFieldLabels).map(([field, label]) => {
                        const claims = statsByField[field as keyof typeof enemyFieldLabels] ?? [];
                        if (claims.length === 0) return null;
                        return <div key={field}><dt>{label}</dt><dd>{claims.map((claim) => <span className={claim.verification === "disputed" ? "enemy-stat-disputed" : ""} key={`${field}-${claim.value}`}>{claim.value.toLocaleString()}{claim.verification === "disputed" ? " · source difference" : ""}</span>)}</dd></div>;
                      })}
                    </dl>
                  </section>
                  <section className="enemy-detail-section" aria-label={`${enemy.name} steals and drops`}>
                    <h3>Steal and drop tables</h3>
                    <div className="enemy-loot-tables">
                      {(["steals", "drops"] as const).map((tableName) => <div key={tableName}>
                        <h4>{tableName === "steals" ? "Steals" : "Drops"}</h4>
                        {enemy[tableName].length === 0 ? <p>No entries in the cited table.</p> : <dl>{enemy[tableName].map((entry) => <div key={`${tableName}-${entry.slot}`}>
                          <dt>{entry.slot}</dt>
                          <dd>{lootItemName(entry.itemId, entry.itemName)}{entry.note && <small>{entry.note}</small>}</dd>
                        </div>)}</dl>}
                      </div>)}
                    </div>
                  </section>
                  <section className="enemy-detail-section enemy-combat-facts" aria-label={`${enemy.name} combat details`}>
                    <h3>Combat details</h3>
                    <dl>{enemy.facts.map((fact, factIndex) => <div key={`${fact.category}-${factIndex}`}>
                      <dt>{enemyFactLabels[fact.category]}</dt>
                      <dd><strong>{fact.label}</strong>{fact.detail && <small>{fact.detail}</small>}</dd>
                    </div>)}</dl>
                    {enemy.blueMagic.length > 0 && <div className="enemy-blue-magic">
                      <h4>Blue Magic</h4>
                      {enemy.blueMagic.map((entry) => <p key={entry.name}><strong>{entry.name}</strong> — Quina learns it with {entry.command}.</p>)}
                    </div>}
                  </section>
                  <section className="enemy-detail-section" aria-label={`${enemy.name} route and preparation notes`}>
                    <h3>Route and preparation</h3>
                    {enemy.preparationGuidance && <div className="enemy-preparation-guidance">
                      <h4>Optional preparation guidance</h4>
                      <p>{enemy.preparationGuidance.suggestedLevelRange && <><strong>Optional level range:</strong> Lv. {enemy.preparationGuidance.suggestedLevelRange.min}–{enemy.preparationGuidance.suggestedLevelRange.max}{enemy.preparationGuidance.suggestedLevelSubject ? ` for ${enemy.preparationGuidance.suggestedLevelSubject}` : ""}. </>}{enemy.preparationGuidance.levelRationale}</p>
                      {enemy.preparationGuidance.difficultyAssessment && <p><strong>Published difficulty:</strong> {enemy.preparationGuidance.difficultyAssessment}</p>}
                      <p><strong>Grinding:</strong> {enemy.preparationGuidance.optionalGrinding}</p>
                      <p><strong>Setup:</strong> {enemy.preparationGuidance.setupAdvice}</p>
                      <p className="enemy-preparation-confidence"><strong>Evidence status:</strong> {enemy.preparationGuidance.confidence === "partial" ? "Partial; source and version coverage is limited, and guidance is not gameplay-tested." : "Disputed; compare the linked sources."}</p>
                      <div className="enemy-preparation-sources"><span>Guidance sources</span>{enemy.preparationGuidance.sourceIds.map((sourceId) => {
                        const source = sources.find((item) => item.id === sourceId);
                        return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                      })}</div>
                    </div>}
                    <ul className="enemy-strategies">{enemy.strategies.map((strategy) => <li key={strategy.title}><strong>{strategy.title}</strong><span>{strategy.detail}</span></li>)}</ul>
                    {encounterTitles.length > 0 && <div className="enemy-encounter-list"><h4>Encounter locations</h4><ul>{encounterTitles.map((encounter) => <li key={encounter.id}>
                      <strong>{encounter.kind === "random-pool" ? "Random encounter pool" : encounter.kind === "boss" ? "Story boss" : "Fixed encounter"}</strong>
                      <span>{encounter.title}</span>
                      <small>{encounter.location}</small>
                      {encounter.sourceFormations && encounter.sourceFormations.length > 0 && <details className="enemy-source-formations">
                        <summary>Source-listed formations · {encounter.sourceFormations.length} alternatives; rates not listed</summary>
                        <ul>{encounter.sourceFormations.map((sourceFormation, formationIndex) => <li key={`${sourceFormation.terrain}-${formationIndex}`}>
                          <strong>{sourceFormation.terrain}</strong>
                          <span>{sourceFormation.members.map((member) => `${member.quantity}× ${enemyRecords.find((entry) => entry.id === member.enemyId)?.name ?? member.enemyId}`).join(" + ")}</span>
                        </li>)}</ul>
                      </details>}
                    </li>)}</ul></div>}
                    {enemy.notes.map((note) => <p className="enemy-conflict-note" key={note}>{note}</p>)}
                    {relatedMissables.length > 0 && <div className="enemy-cutoff-links">
                      {relatedMissables.map((record) => <p key={record.id}><strong>One-time window:</strong> {record.deadline} <button type="button" className="inline-link" onClick={() => onNavigate("missables")}>Review missable</button></p>)}
                    </div>}
                    {linkedObjectives.length > 0 && <div className="enemy-objectives">
                      {linkedObjectives.map((objective) => <label className="chapter-objective enemy-objective" key={objective.id}>
                        <input type="checkbox" checked={isObjectiveComplete(objective.id)} onChange={() => onToggleObjective(objective.id)} />
                        <span className="custom-check"><Check size={12} /></span>
                        <span>{objective.title}</span>
                      </label>)}
                    </div>}
                  </section>
                </div>
                <div className="enemy-source-list"><span>Sources</span>{enemy.sourceIds.map((sourceId) => {
                  const source = sources.find((item) => item.id === sourceId);
                  return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={11} aria-hidden="true" /></a> : null;
                })}</div>
              </div>
            </details>;
          })}
          {filteredEnemies.length === 0 && <p className="empty-state">No enemy records match those filters.</p>}
        </div>
        <p className="enemy-coverage-footnote">This bestiary is partial. Expand a dossier to review its source scope, loot, encounter links, and any unresolved differences. Other areas and release-by-release parity remain to be researched.</p>
      </section>
      <section className="item-reference-index" aria-labelledby="item-reference-index-heading">
        <div className="item-reference-index-heading">
          <div className="eyebrow">ITEM CATALOG · ACQUISITION ROUTES · SOURCE-SPECIFIC TARGETS</div>
          <h2 id="item-reference-index-heading">Items and equipment</h2>
          <p>{gameItems.length} item records, {itemAcquisitionPaths.length.toLocaleString()} acquisition routes, {sourceInventoryTargets.length} source-specific inventory targets, and {equipmentAbilityClaims.length} equipment ability claims. Category-level source advice appears separately from numeric targets.</p>
        </div>
        <details className="item-reference-disclosure">
          <summary><span><strong>Browse the searchable item catalog</strong><small>Find items by name, route, seller, location, ability, target, source advice, or source</small></span><ChevronDown size={16} aria-hidden="true" /></summary>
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
        </details>
      </section>
      <section className="equipment-ability-index" aria-labelledby="equipment-ability-index-heading">
        <div className="equipment-ability-index-heading">
          <div className="eyebrow">CHARACTER MASTERY · EQUIPMENT SOURCES · PARTIAL COVERAGE</div>
          <h2 id="equipment-ability-index-heading">Ability reference</h2>
          <p>{abilityReferenceIndex.length} ability names, including {supportAbilityMastery.length} support mastery entries, {actionAbilityMastery.length} equipment-learned action entries across {new Set(actionAbilityMastery.map(({ character }) => character)).size} characters, and {blueMagicMastery.length} Quina Blue Magic entries. Learned marks save to the active profile. The current item catalog records {equipmentAbilityClaims.length} partial equipment ability claims across {new Set(equipmentAbilityClaims.map((claim) => claim.itemId)).size} items.</p>
        </div>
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
                  const source = sources.find((entry) => entry.id === sourceId);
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
                  const source = sources.find((entry) => entry.id === sourceId);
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
                  const source = sources.find((entry) => entry.id === sourceId);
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
                          const source = sources.find((item) => item.id === sourceId);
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
                    const source = sources.find((entry) => entry.id === sourceId);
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
      </section>
      <section className="character-command-index" aria-labelledby="character-command-index-heading">
        <div className="character-command-index-heading">
          <div className="eyebrow">CHARACTER COMMANDS · TRANCE · PLAYSTATION REFERENCE</div>
          <h2 id="character-command-index-heading">Character commands and Trance</h2>
          <p>{characterCommandReference.length} playable characters have their command sets and Trance behavior indexed. Zidane’s eight Dyne techniques also show their paired Skill, MP cost, and damage multiplier.</p>
        </div>
        <div className="character-command-index-list">
          {characterCommandReference.map((entry) => (
            <details className="character-command-entry" key={entry.id}>
              <summary>
                <span className="character-command-name"><strong>{entry.character}</strong><small>{entry.commands.join(" · ")} · Trance: {entry.trance.name}</small></span>
                <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
              </summary>
              <div className="character-command-detail">
                <p><strong>Commands</strong><span>{entry.commands.join(" · ")}</span></p>
                {entry.commandConditions && Object.entries(entry.commandConditions).map(([command, condition]) => (
                  <p key={command}><strong>{command} condition</strong><span>{condition}</span></p>
                ))}
                {entry.additionalCommandUsers && Object.entries(entry.additionalCommandUsers).map(([command, characters]) => (
                  <p key={command}><strong>{command}</strong><span>Also available to temporary characters: {characters.join(", ")}.</span></p>
                ))}
                <p><strong>Trance · {entry.trance.name}{entry.trance.replacesCommand ? ` replaces ${entry.trance.replacesCommand}` : ""}</strong><span>{entry.trance.effect}</span></p>
                {entry.trance.techniques && <div className="character-trance-table-wrap"><table className="character-trance-table">
                  <caption className="sr-only">Zidane's Dyne techniques, paired Skill abilities, MP costs, and effects</caption>
                  <thead><tr><th scope="col">Dyne</th><th scope="col">Skill needed</th><th scope="col">MP</th><th scope="col">Effect</th></tr></thead>
                  <tbody>{entry.trance.techniques.map((technique) => <tr key={technique.name}>
                    <th scope="row">{technique.name}</th><td>{technique.requiresSkill}</td><td>{technique.mpCost}</td><td>{technique.effect}</td>
                  </tr>)}</tbody>
                </table></div>}
                <div className="character-command-sources">
                  {entry.sourceIds.map((sourceId) => {
                    const source = sources.find((item) => item.id === sourceId);
                    return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                  })}
                </div>
              </div>
            </details>
          ))}
        </div>
        <p className="equipment-ability-index-note">This index documents command assignment and Trance behavior from the original PlayStation guide. The detailed action abilities, learned-from equipment, AP requirements, and version-specific behavior remain incomplete; the Steal note also preserves the guide’s three temporary users.</p>
      </section>
      <section className="blue-magic-index" aria-labelledby="blue-magic-index-heading">
        <div className="blue-magic-index-heading">
          <div>
            <div className="eyebrow">QUINA · BLUE MAGIC · PARTIAL COVERAGE</div>
            <h2 id="blue-magic-index-heading">Blue Magic spell index</h2>
            <p>{blueMagicIndex.length} distinct spells across {blueMagicIndex.reduce((total, spell) => total + spell.teachers.length, 0)} source-linked teacher locations. Expand a spell to review its known teachers, open the walkthrough chapter, and follow the enemy-level citations.</p>
          </div>
        </div>
        <div className="blue-magic-index-list">
          {blueMagicIndex.map((spell) => <details className="blue-magic-spell" key={spell.name}>
            <summary>
              <span className="blue-magic-spell-name"><strong>{spell.name}</strong><small>{`${spell.teachers.length} teacher ${spell.teachers.length === 1 ? "location" : "locations"}`}</small></span>
              <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
            </summary>
            <ul className="blue-magic-teachers">
              {spell.teachers.map(({ enemy, chapterId, sourceIds }) => {
                const chapter = guideAreas.find((area) => area.id === chapterId);
                return <li className="blue-magic-teacher" key={`${enemy.id}.${chapterId}`}>
                  <div className="blue-magic-teacher-heading">
                    <span><strong>{enemy.name}</strong><small>{chapter?.title ?? "Chapter not assigned"}</small></span>
                    {chapter && <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>Open chapter</button>}
                  </div>
                  <div className="blue-magic-teacher-sources">
                    {sourceIds.map((sourceId) => {
                      const source = sources.find((item) => item.id === sourceId);
                      return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                    })}
                  </div>
                </li>;
              })}
            </ul>
          </details>)}
        </div>
        <p className="blue-magic-index-note">Quina learns a listed skill by successfully using Eat on a teacher. This index groups the enemy records already in the reference; it does not prove each encounter is available on every release. Use the linked chapter checklist to track each route opportunity, and check the source notes where teacher or access claims differ.</p>
      </section>
      {tetraMasterCardsForProfile.length > 0 && <section className="tetra-master-card-index" aria-labelledby="tetra-master-card-index-heading">
        <div className="tetra-master-card-heading">
          <div>
            <div className="eyebrow">TETRA MASTER · COLLECTION TRACKER</div>
            <h2 id="tetra-master-card-index-heading">Tetra Master card collection</h2>
            <p>{heldTetraMasterCards} of 100 card types marked as currently held in this profile. The index follows card-menu order; rows show each card's first FAQ entry and all other entries where crosswalked. The PlayStation FAQ marks Save the Queen's Tot entry “[no cards]”; it is preserved for context, not as a card source.</p>
          </div>
          <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-4.final-preparations")}>Open final collection checkpoint</button>
        </div>
        <div className="tetra-master-card-sources" aria-label="Tetra Master sources">
          {["gamefaqs-card-locations-24067", "rpgclassics-tetra-master", "gamefaqs-tetra-master-71891"].map((sourceId) => {
            const source = sources.find((item) => item.id === sourceId);
            return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
          })}
        </div>
        {tetraMasterCardAlerts.map(({ card, record }) => <aside className="tetra-master-card-alert" key={record.id} aria-labelledby={`tetra-master-card-alert-${card.number}`}>
          <div className="tetra-master-card-alert-heading">
            <AlertTriangle size={16} aria-hidden="true" />
            <div><div className="eyebrow">CARD AVAILABILITY</div><h3 id={`tetra-master-card-alert-${card.number}`}>{record.title}</h3></div>
          </div>
          <p>{record.consequence}</p>
          <p className="tetra-master-card-alert-deadline"><strong>Last documented window:</strong> {record.deadline}</p>
          <div className="tetra-master-card-alert-actions">
            <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-3.card-tournament")}>Open Treno tournament</button>
            <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-3.desert-palace")}>Open Desert Palace fallback</button>
          </div>
          <details>
            <summary>Show recovery details and sources</summary>
            <p>{record.action}</p>
            <p>{record.recovery}</p>
            {record.note && <p className="tetra-master-card-alert-note">{record.note}</p>}
            <div className="tetra-master-card-alert-sources">
              {record.sourceIds.map((sourceId) => {
                const source = sources.find((item) => item.id === sourceId);
                return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
              })}
            </div>
          </details>
        </aside>)}
        <details className="tetra-master-card-disclosure">
          <summary><span>Show or update the 100 card types</span><small>{heldTetraMasterCards}/100 held</small></summary>
          <label className="tetra-master-card-search">
            <Search size={15} aria-hidden="true" />
            <span className="sr-only">Search Tetra Master card names, source spellings, numbers, routes, or opponents</span>
            <input type="search" value={cardQuery} onChange={(event) => setCardQuery(event.target.value)} placeholder="Search card, alias, opponent, or area" />
          </label>
          <ul className="tetra-master-card-list">
            {filteredTetraMasterCards.map((card) => {
              const held = isObjectiveComplete(card.objectiveId);
              return <li className="tetra-master-card-row" key={card.id}>
                <label>
                  <input type="checkbox" checked={held} onChange={() => onToggleObjective(card.objectiveId)} aria-label={`${held ? "Mark as not held" : "Mark as currently held"}: ${card.name}`} />
                  <span className="tetra-master-card-number">{String(card.number).padStart(3, "0")}</span>
                  <span className="tetra-master-card-entry">
                    <span className="tetra-master-card-name">{card.name}</span>
                    {card.sourceAliases && <span className="tetra-master-card-alias">Source spellings: {card.sourceAliases.map((alias) => alias.name).join(" · ")}</span>}
                    <span className="tetra-master-card-route">{card.firstListedOpportunity.summary} · {card.firstListedOpportunity.availability}</span>
                    {(card.additionalOpportunities ?? []).map((opportunity, routeIndex) => <span className="tetra-master-card-route" key={`${card.id}:${opportunity.sourceId}:${opportunity.summary}:${routeIndex}`}>Other source-listed route: {opportunity.summary} · {opportunity.availability}</span>)}
                  </span>
                </label>
              </li>;
            })}
          </ul>
          {filteredTetraMasterCards.length === 0 && <p className="empty-state">No Tetra Master card types match that search.</p>}
          <details className="tetra-master-card-rules">
            <summary>How card ownership and collection rank work</summary>
            <ul>
              <li>Players carry up to 100 cards, but only five are taken into a match. Winning can transfer an opposing card, so a won card is not guaranteed to remain yours.</li>
              <li>Card types are only one part of Collector’s Rank. Unique arrow layouts and cards that reach X or A power classes add separate rank points; those randomized or usage-based properties are outside this checklist.</li>
              <li>For advanced duplicate-card collecting, the original PlayStation guide says transport cards can be found through Hot &amp; Cold, while the Four-Armed Man at Daguerreo is the repeat source for extra copies of most of them. Challenge him for any needed copies before revealing his identity; the guide lists Invincible and Viltgance as exceptions. This route is not needed to collect one of each type.</li>
              <li>The same PlayStation guide warns that a 1,700-point Collector’s Rank triggers a display glitch and recommends stopping at 1,699. That behavior has not been checked on modern releases.</li>
              <li>Tetra Master is optional except for one story progression match. Keep a usable five-card hand before that section; the linked rules guides explain the board, battle order, and combo risk.</li>
            </ul>
          </details>
          <p className="tetra-master-card-note">Mark a type only while you hold at least one copy. Cards can change owners in matches, so clear a mark if you lose the card. The first route listed is not always the earliest by disc; separately highlighted routes correct known ordering gaps, but the index is not yet an exhaustive route list and does not verify live opponent availability. This tracker covers card types, not randomized stats, arrow layouts, lifetime pickups, or Collector’s Rank. Modern-release behavior still needs review, and card-match achievements are tracked separately from this 100-type collection.</p>
        </details>
      </section>}
      <section className="reference-coverage" aria-label="Reference database inventory">
        {referenceInventory.map((item, index) => {
          const partial = partialReferenceSections.has(item);
          return <div key={item} className="reference-row"><span className="reference-index">{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong><span className="status-label"><span className={`state-dot ${partial ? "partial" : "planned"}`} />{partial ? "Partial" : "Planned"}</span></div>;
        })}
      </section>
      <section className="data-principles">
        <div><div className="eyebrow">CONTENT RELATIONSHIPS</div><h2>One objective, one progress ID.</h2><p>Walkthrough checklists and global reference trackers will point to the same stable objective IDs. Updating chapter text will not reset saved progress.</p></div>
        <div className="profile-backup-panel"><div className="backup-heading"><Archive size={17} /><div><strong>Progress backup</strong><span>{profileCount} profile{profileCount === 1 ? "" : "s"} · local export available</span></div></div><div className="backup-actions"><button className="secondary-button" onClick={onExport}><ArrowDownToLine size={15} /> Export all</button><button className="secondary-button" onClick={onImport}><ArrowUpFromLine size={15} /> Restore backup</button></div><span className="sr-only" aria-live="polite">{profileMessage}</span></div>
      </section>
      <div className="inventory-strip"><strong>Side-content inventory seed</strong><span>{sideContentInventory.length} activity headings identified for later verification.</span></div>
    </>
  );
}
