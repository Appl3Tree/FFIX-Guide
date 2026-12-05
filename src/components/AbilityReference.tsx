import { useMemo, useState } from "react";
import { ChevronDown, ExternalLink, Search } from "lucide-react";
import { actionAbilityMastery, supportAbilityMastery } from "../data/abilityMastery";
import { blueMagicMastery } from "../data/blueMagicMastery";
import {
  abilityEquipmentChapterIds,
  abilityEquipmentClaims,
  abilityEquipmentItems,
  actionAbilityRouteSummaries,
  type AbilityEquipmentClaim,
  type AbilityEquipmentItem,
} from "../data/abilityEquipmentIndex";
import { gameRouteEdges, guideChapterSequence } from "../data/progression";
import { guideAreas } from "../data/guide";
import { sourceLinks } from "../data/sourceLinks";
import type { PlaythroughProfile } from "../domain/progress";

const sourceById = new globalThis.Map<string, (typeof sourceLinks)[number]>(sourceLinks.map((source) => [source.id, source] as const));
const guideAreaById = new globalThis.Map(guideAreas.map((area) => [area.id, area] as const));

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

type AbilityReferenceProps = {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
};

export function AbilityReference({ profile, onToggleObjective, onOpenChapter }: AbilityReferenceProps) {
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

  const equipmentAbilityIndex = useMemo(() => {
    const itemById = new globalThis.Map(abilityEquipmentItems.map((item) => [item.id, item] as const));
    const byAbility = new globalThis.Map<string, globalThis.Map<string, { item: AbilityEquipmentItem; sourceIds: Set<string>; verification: AbilityEquipmentClaim["verification"]; sourceConflict?: string }>>();
    for (const claim of abilityEquipmentClaims) {
      const item = itemById.get(claim.itemId);
      if (!item) continue;
      const equipment = byAbility.get(claim.abilityName) ?? new globalThis.Map<string, { item: AbilityEquipmentItem; sourceIds: Set<string>; verification: AbilityEquipmentClaim["verification"]; sourceConflict?: string }>();
      const entry = equipment.get(item.id) ?? { item, sourceIds: new Set<string>(), verification: claim.verification, sourceConflict: claim.sourceConflict };
      claim.sourceIds.forEach((sourceId) => entry.sourceIds.add(sourceId));
      equipment.set(item.id, entry);
      byAbility.set(claim.abilityName, equipment);
    }
    return [...byAbility.entries()].map(([name, equipment]) => ({
      name,
      equipment: [...equipment.values()].map(({ item, sourceIds, verification, sourceConflict }) => ({
        item,
        sourceIds: [...sourceIds],
        verification,
        sourceConflict,
        chapterIds: abilityEquipmentChapterIds[item.id] ?? [],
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

  const catalogEquipmentNames = useMemo(() => new Set(abilityEquipmentItems.map((item) => item.name)), []);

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
    const itemByName = new globalThis.Map(abilityEquipmentItems.map((item) => [item.name, item] as const));
    const pathsByItemId = new globalThis.Map<string, typeof actionAbilityRouteSummaries>();
    for (const path of actionAbilityRouteSummaries) {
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
        for (const chapterId of abilityEquipmentChapterIds[item.id] ?? []) {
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

  const renderSourceLinks = (sourceIds: string[]) => sourceIds.map((sourceId) => {
    const source = sourceById.get(sourceId);
    return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
  });

  return <>
    <div className="equipment-ability-index-heading"><p>{abilityReferenceIndex.length} ability names, including {supportAbilityMastery.length} support mastery entries, {actionAbilityMastery.length} equipment-learned action entries across {new Set(actionAbilityMastery.map(({ character }) => character)).size} characters, and {blueMagicMastery.length} Quina Blue Magic entries. Learned marks save to the active profile. The current item catalog records {abilityEquipmentClaims.length} partial equipment ability claims across {new Set(abilityEquipmentClaims.map((claim) => claim.itemId)).size} items.</p></div>
    <label className="equipment-ability-search">
      <Search size={15} aria-hidden="true" />
      <span className="sr-only">Search ability, character, or equipment</span>
      <input value={abilityQuery} onChange={(event) => setAbilityQuery(event.target.value)} placeholder="Search ability, character, or equipment" />
    </label>
    <p className="equipment-ability-index-note equipment-ability-timeline-note">{profile.currentAreaId
      ? `Learning chapters are compared with ${guideAreaById.get(profile.currentAreaId)?.title ?? "the current area"} using the partial route map and guide order.`
      : "Set a current-area marker from Overview or Route Map to compare learning chapters with your guide progress."} A route-linked label means a directed route exists in the modeled graph; guide-order labels alone do not establish game access. None of these labels confirms item ownership or release-specific availability.</p>
    <section className="ability-next-sources" aria-labelledby="ability-next-sources-heading">
      <div className="ability-next-sources-heading"><span className="eyebrow">UNLEARNED CHARACTER ABILITIES · PARTIAL ROUTE DATA</span><h3 id="ability-next-sources-heading">Next learning routes</h3></div>
      <p>Suggestions cover equipment-learned action abilities and Quina's listed Blue Magic teachers. They rank links from the current-area marker in the modeled route map, then use guide order when a link is not mapped. Acquisition labels reflect the item paths; party access, exact shop stock, inventory, and release behavior still require separate checking.</p>
      {nextLearningRoutes.length > 0 ? <ol className="ability-next-source-list">
        {nextLearningRoutes.map(({ entryId, character, abilityName, learningKind, chapterId, chapterIndex, routeDistance, learningDetail, sourceSummary }) => {
          const chapter = guideAreaById.get(chapterId);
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
              {ability.mastery[0] && renderSourceLinks(ability.mastery[0].sourceIds)}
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
              {renderSourceLinks([...new Set(ability.actionMastery.flatMap((entry) => [...entry.apSourceIds, ...entry.detailSourceIds]))])}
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
              {renderSourceLinks(ability.blueMagicMastery.flatMap((entry) => entry.sourceIds).filter((sourceId, index, all) => all.indexOf(sourceId) === index))}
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
                  const chapter = guideAreaById.get(teacher.chapterId);
                  return <div className="blue-magic-teacher" key={`${teacher.enemyName}.${teacher.chapterId}`}>
                    {chapter
                      ? <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>{teacher.enemyName} · {chapter.title}</button>
                      : <span>{teacher.enemyName}</span>}
                    <div className="blue-magic-teacher-sources">
                      {renderSourceLinks(teacher.sourceIds)}
                    </div>
                  </div>;
                })}
              </div>}
              {entry.researchNote && <p className="equipment-ability-research-note">{entry.researchNote}</p>}
            </div>)}
          </section>}
          {ability.equipment.length > 0 ? <ul className="equipment-ability-items">
            {ability.equipment.map(({ item, sourceIds, verification, sourceConflict, chapterIds }) => <li className="equipment-ability-item" key={item.id}>
              <strong>{item.name}</strong>
              <small className="equipment-ability-coverage">Coverage: {verification}</small>
              {sourceConflict && <p className="equipment-ability-research-note"><strong>Source conflict.</strong> {sourceConflict}</p>}
              {chapterIds.length > 0 && <div className="equipment-ability-chapters">
                <span>Acquisition chapters</span>
                {chapterIds.map((chapterId) => {
                  const chapter = guideAreaById.get(chapterId);
                  return chapter ? <div className="equipment-ability-chapter-route" key={chapterId}>
                    <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>{chapter.title}</button>
                    <small>{learningChapterPosition(chapterId)}</small>
                  </div> : null;
                })}
              </div>}
              <div className="equipment-ability-sources">
                {renderSourceLinks(sourceIds)}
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

export default AbilityReference;
