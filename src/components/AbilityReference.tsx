import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { actionAbilityMastery, supportAbilityMastery } from "../data/abilityMastery";
import { blueMagicMastery } from "../data/blueMagicMastery";
import {
  abilityEquipmentChapterIds,
  abilityEquipmentClaims,
  abilityEquipmentItems,
  actionAbilityRouteSummaries,
  type AbilityEquipmentItem,
} from "../data/abilityEquipmentIndex";
import { gameRouteEdges, guideChapterSequence } from "../data/progression";
import { guideAreas } from "../data/guide";
import type { PlaythroughProfile } from "../domain/progress";

const guideAreaById = new globalThis.Map(guideAreas.map((area) => [area.id, area] as const));
const disputedLearningEquipment = new Set(abilityEquipmentClaims.flatMap((claim) => {
  if (!claim.sourceConflict) return [];
  const item = abilityEquipmentItems.find(({ id }) => id === claim.itemId);
  return item ? [`${claim.abilityName}:${item.name}`] : [];
}));

function teachingEquipment(entry: (typeof actionAbilityMastery)[number]) {
  return entry.equipmentNames.filter((name) => !disputedLearningEquipment.has(`${entry.abilityName}:${name}`));
}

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

type AbilityReferenceProps = {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  initialQuery?: string;
  queryNonce?: number;
};

export function AbilityReference({ profile, onToggleObjective, onOpenChapter, initialQuery, queryNonce }: AbilityReferenceProps) {
  const [abilityQuery, setAbilityQuery] = useState(initialQuery ?? "");
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  if (queryNonce !== undefined && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    setAbilityQuery(initialQuery ?? "");
  }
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

  const learningChapterPosition = (chapterId: string, index = guideChapterSequence.indexOf(chapterId)) => {
    if (currentGuideIndex < 0 || index < 0) return null;
    if (index === currentGuideIndex) return "Current chapter";
    if (index > currentGuideIndex) return "Upcoming chapter";
    return modeledRouteDistances.has(chapterId)
      ? "Earlier chapter — backtrack required"
      : "Earlier chapter — may no longer be reachable";
  };

  const equipmentAbilityIndex = useMemo(() => {
    const itemById = new globalThis.Map(abilityEquipmentItems.map((item) => [item.id, item] as const));
    const byAbility = new Map<string, Map<string, AbilityEquipmentItem>>();
    for (const claim of abilityEquipmentClaims) {
      if (claim.sourceConflict) continue;
      const item = itemById.get(claim.itemId);
      if (!item) continue;
      const equipment = byAbility.get(claim.abilityName) ?? new Map<string, AbilityEquipmentItem>();
      equipment.set(item.id, item);
      byAbility.set(claim.abilityName, equipment);
    }
    return [...byAbility.entries()].map(([name, equipment]) => ({
      name,
      equipment: [...equipment.values()].map((item) => ({
        item,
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

  const deepLinkQuery = queryNonce !== undefined && normalizedAbilityQuery === initialQuery?.trim().toLowerCase() ? normalizedAbilityQuery : "";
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
      for (const itemName of teachingEquipment(entry)) {
        const item = itemByName.get(itemName);
        if (!item) continue;
        for (const chapterId of abilityEquipmentChapterIds[item.id] ?? []) {
          const chapterIndex = guideChapterSequence.indexOf(chapterId);
          if (!isRelevantChapter(chapterId, chapterIndex)) continue;
          const routeDistance = modeledRouteDistances.get(chapterId) ?? null;
          const sourcePaths = (pathsByItemId.get(item.id) ?? []).filter((path) => path.chapterId === chapterId);
          const sourceSummary = [...new Set(sourcePaths.map((path) =>
            `${acquisitionMethodLabels[path.method] ?? path.method} · ${acquisitionAvailabilityLabels[path.availability] ?? path.availability}`,
          ))].slice(0, 3).join("; ");
          routes.push({
            entryId: entry.id,
            character: entry.character,
            abilityName: entry.abilityName,
            learningKind: "Action ability",
            chapterId,
            chapterIndex,
            routeDistance,
            learningDetail: entry.apDisputed ? itemName : `${entry.apToMaster} AP · ${itemName}`,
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
          sourceSummary: "Or use Cook in Trance at 50% HP or less.",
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

  return <>
    <div className="equipment-ability-index-heading"><p>Browse {abilityReferenceIndex.length} abilities, including all {blueMagicMastery.length} of Quina’s Blue Magic spells. Mark each ability after learning it in-game.</p></div>
    <label className="equipment-ability-search">
      <Search size={15} aria-hidden="true" />
      <span className="sr-only">Search ability, character, or equipment</span>
      <input value={abilityQuery} onChange={(event) => setAbilityQuery(event.target.value)} placeholder="Search ability, character, or equipment" />
    </label>
    <p className="equipment-ability-index-note equipment-ability-timeline-note">{profile.currentAreaId
      ? `Showing learning chapters relative to ${guideAreaById.get(profile.currentAreaId)?.title ?? "your current area"}.`
      : "Set your current area in Overview or Route Map to see which unlearned abilities are coming up next."}</p>
    <section className="ability-next-sources" aria-labelledby="ability-next-sources-heading">
      <div className="ability-next-sources-heading"><span className="eyebrow">UPCOMING UNLEARNED ABILITIES</span><h3 id="ability-next-sources-heading">Next learning routes</h3></div>
      <p>Highlights upcoming equipment-learned action abilities and Quina’s Blue Magic teachers based on your current story position.</p>
      {nextLearningRoutes.length > 0 ? <ol className="ability-next-source-list">
        {nextLearningRoutes.map(({ entryId, character, abilityName, learningKind, chapterId, chapterIndex, learningDetail, sourceSummary }) => {
          const chapter = guideAreaById.get(chapterId);
          const routePosition = learningChapterPosition(chapterId, chapterIndex);
          return chapter ? <li key={entryId}>
            <strong>{character} · {abilityName}</strong>
            <span className="ability-source-kind">{learningKind}</span>
            <span>{learningDetail}</span>
            {routePosition && <span className="ability-source-position">{routePosition}</span>}
            {sourceSummary && <span className="ability-source-acquisition">{sourceSummary}</span>}
            <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>{chapter.title}</button>
          </li> : null;
        })}
      </ol> : <p>{actionAbilityMastery.every(({ id }) => profile.marks[id]?.complete) && blueMagicMastery.every(({ id }) => profile.marks[id]?.complete)
        ? "All tracked action abilities and Blue Magic learned."
        : "No upcoming opportunities for your remaining action abilities or Blue Magic. Check your equipment and enemies in earlier areas you can still visit."}</p>}
    </section>
    <div className="equipment-ability-index-list">
      {filteredEquipmentAbilityIndex.map((ability) => {
        const masteryEntries = [...ability.mastery, ...ability.actionMastery, ...ability.blueMagicMastery];
        const learnedCount = masteryEntries.filter((entry) => profile.marks[entry.id]?.complete === true).length;
        const actionEquipmentWithoutItemRecord = [...new Set(ability.actionMastery.flatMap((entry) => entry.equipmentNames))]
          .filter((name) => !catalogEquipmentNames.has(name));
        const openOnNavigation = Boolean(deepLinkQuery) && (filteredEquipmentAbilityIndex.length === 1 || ability.name.toLowerCase() === deepLinkQuery);
        const summary = [
          masteryEntries.length > 0 ? `${learnedCount}/${masteryEntries.length} learned` : "",
          ability.equipment.length > 0 ? `${ability.equipment.length} equipment ${ability.equipment.length === 1 ? "source" : "sources"}` : "",
        ].filter(Boolean).join(" · ");
        return <details className="equipment-ability-entry" key={openOnNavigation ? `${ability.name}:${queryNonce}` : ability.name} open={openOnNavigation || undefined}>
          <summary>
            <span className="equipment-ability-name"><strong>{ability.name}</strong>{summary && <small>{summary}</small>}</span>
            <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
          </summary>
          {ability.mastery.length > 0 && <section className="equipment-ability-mastery" aria-label={`${ability.name} character mastery requirements`}>
            <div className="equipment-ability-subheading">
              <h3>Support mastery</h3>
            </div>
            {ability.mastery[0]?.effect && <p className="ability-effect-note">{ability.mastery[0].effect}</p>}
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
            </div>
            <table className="equipment-ability-mastery-table">
              <caption className="sr-only">AP, MP cost, and learned state for {ability.name}</caption>
              <thead><tr><th scope="col">Character</th><th scope="col">AP to master</th><th scope="col">MP cost</th><th scope="col">Progress</th></tr></thead>
              <tbody>{ability.actionMastery.map((entry) => {
                const learned = profile.marks[entry.id]?.complete === true;
                return <tr key={entry.id}>
                  <th scope="row">{entry.character}</th>
                  <td>{entry.apDisputed ? "—" : entry.apToMaster}</td>
                  <td>{entry.mpDisputed ? "—" : entry.mpCost ?? "None"}</td>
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
              {entry.versionTip && <p>{entry.versionTip}</p>}
              <p><strong>Learned from:</strong> {teachingEquipment(entry).join(", ")}</p>
            </div>)}
            {actionEquipmentWithoutItemRecord.length > 0 && <p className="equipment-ability-index-note">Also learned from: {actionEquipmentWithoutItemRecord.join(", ")}.</p>}
          </section>}
          {ability.blueMagicMastery.length > 0 && <section className="equipment-ability-mastery" aria-label={`${ability.name} Quina Blue Magic progress`}>
            <div className="equipment-ability-subheading">
              <h3>Quina Blue Magic</h3>
            </div>
            <p className="equipment-ability-index-note">Use Eat when an enemy is at 25% HP or less (or Trance Cook at 50% HP or less) to learn Blue Magic.</p>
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
                <span>Enemy teachers</span>
                {entry.teachers.map((teacher) => {
                  const chapter = guideAreaById.get(teacher.chapterId);
                  return <div className="blue-magic-teacher" key={`${teacher.enemyName}.${teacher.chapterId}`}>
                    {chapter
                      ? <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>{teacher.enemyName} · {chapter.title}</button>
                      : <span>{teacher.enemyName}</span>}
                  </div>;
                })}
              </div>}
            </div>)}
          </section>}
          {ability.equipment.length > 0 && <ul className="equipment-ability-items">
            {ability.equipment.map(({ item, chapterIds }) => <li className="equipment-ability-item" key={item.id}>
              <strong>{item.name}</strong>
              {chapterIds.length > 0 && <div className="equipment-ability-chapters">
                <span>Where to find</span>
                {chapterIds.map((chapterId) => {
                  const chapter = guideAreaById.get(chapterId);
                  const position = learningChapterPosition(chapterId);
                  return chapter ? <div className="equipment-ability-chapter-route" key={chapterId}>
                    <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>{chapter.title}</button>
                    {position && <small>{position}</small>}
                  </div> : null;
                })}
              </div>}
            </li>)}
          </ul>}
        </details>;
      })}
      {filteredEquipmentAbilityIndex.length === 0 && <p className="empty-state">No ability, character, or equipment name matches that search.</p>}
    </div>
    <p className="equipment-ability-index-note">Dagger’s Summon MP costs reflect her full-power late-game values and are higher during early story chapters. Mark abilities as learned once mastered in-game.</p>
  </>;
}

export default AbilityReference;
