import { useMemo, useState } from "react";
import { Check, ChevronDown, Search } from "lucide-react";
import type { EnemyFact, EnemyRecord } from "../data/enemies";
import { enemyCatalogCoverage, enemyEncounters } from "../data/enemyEncountersData";
import { enemyRecordsPart1 } from "../data/enemyRecordsPart1";
import { enemyRecordsPart2 } from "../data/enemyRecordsPart2";
import { enemyRecordsPart3 } from "../data/enemyRecordsPart3";
import { arcs, guideAreas, missables, objectives, type MissableRecord } from "../data/guide";
import { enemyLootItemNames } from "../data/enemyLootNames";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";
import type { AppView } from "../domain/navigation";
import { formatPlayerText } from "../lib/playerCopy";
import { getEnemyPreparationCopy } from "../data/playerPreparationCopy";
import { REFERENCE_COUNTS } from "../data/referenceCounts";
import { blueMagicMastery } from "../data/blueMagicMastery";

const enemyRecords: EnemyRecord[] = [...enemyRecordsPart1, ...enemyRecordsPart2, ...enemyRecordsPart3];
const blueMagicMarks = new Map(blueMagicMastery.map(({ abilityName, id }) => [abilityName, id]));

function enemyChapterScope(areaId: string) {
  const area = guideAreas.find((chapter) => chapter.id === areaId);
  const arc = area ? arcs.find((entry) => entry.id === area.arcId) : undefined;
  return area ? (arc?.label ?? "Story") + " · " + area.title : "World Map / Multiple";
}

function lootItemName(itemId: string | null, itemName?: string) {
  return (itemId ? enemyLootItemNames[itemId] : undefined) ?? itemName ?? "—";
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


export function EnemyReference({ profile, onToggleObjective, onOpenChapter, onNavigate, isObjectiveComplete, isMarked, onToggleMark, initialQuery, queryNonce }: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  onNavigate: (view: AppView, query?: string) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
  isMarked?: (id: string) => boolean;
  onToggleMark?: (id: string) => void;
  initialQuery?: string;
  queryNonce?: number;
}) {
  const [enemyQuery, setEnemyQuery] = useState(initialQuery ?? "");
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  const [enemyKindFilter, setEnemyKindFilter] = useState<"all" | EnemyRecord["kind"]>("all");
  if (queryNonce !== undefined && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    setEnemyQuery(initialQuery ?? "");
    setEnemyKindFilter("all");
  }
  const query = enemyQuery.trim().toLowerCase();
  const encounterKindCounts = enemyEncounters.reduce((counts, encounter) => ({ ...counts, [encounter.kind]: counts[encounter.kind] + 1 }), { fixed: 0, boss: 0, "random-pool": 0 });
  const filteredEnemies = enemyRecords.filter((enemy) => {
    if (enemyKindFilter !== "all" && enemy.kind !== enemyKindFilter) return false;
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
  const blueMagicIndex = useMemo(() => {
    type Teacher = { enemy: EnemyRecord; chapterId: string };
    const bySpell = new Map<string, Map<string, Teacher>>();
    for (const enemy of enemyRecords) {
      for (const skill of enemy.blueMagic) {
        const teachers = bySpell.get(skill.name) ?? new Map<string, Teacher>();
        for (const { chapterId } of [{ chapterId: enemy.chapterId }, ...(skill.additionalTeacherLocations ?? [])]) {
          teachers.set(`${enemy.id}:${chapterId}`, { enemy, chapterId });
        }
        bySpell.set(skill.name, teachers);
      }
    }
    const chapterOrder = new Map(guideAreas.map((chapter, index) => [chapter.id, index] as const));
    return [...bySpell.entries()].map(([name, teachers]) => ({
      name,
      teachers: [...teachers.values()]
        .sort((left, right) => (chapterOrder.get(left.chapterId) ?? Number.MAX_SAFE_INTEGER) - (chapterOrder.get(right.chapterId) ?? Number.MAX_SAFE_INTEGER) || left.enemy.name.localeCompare(right.enemy.name)),
    })).sort((left, right) => left.name.localeCompare(right.name));
  }, []);
  const deepLinkQuery = queryNonce !== undefined && query === initialQuery?.trim().toLowerCase() ? query : "";
  const learnedToggle = (spell: string) => {
    const markId = blueMagicMarks.get(spell);
    if (!markId || !onToggleMark) return null;
    return <label className="chapter-objective ref-progress-check">
      <input type="checkbox" aria-label={`Learned ${spell}`} checked={isMarked?.(markId) ?? profile.marks[markId]?.complete === true} onChange={() => onToggleMark(markId)} />
      <span className="custom-check" aria-hidden="true"><Check size={12} /></span>
      <span>Learned</span>
    </label>;
  };
  return (
    <>
      <section className="enemy-reference" aria-labelledby="enemy-reference-heading">
        <div className="enemy-reference-heading">
          <div>
            <div className="eyebrow">BESTIARY · {REFERENCE_COUNTS.enemies} ENEMIES · {enemyEncounters.length} ENCOUNTERS</div>
            <h2 id="enemy-reference-heading">Enemy, boss, and friendly encounters</h2>
            <p>{encounterKindCounts.fixed} fixed encounters, {encounterKindCounts.boss} boss encounters, and {encounterKindCounts["random-pool"]} random encounter groups.</p>
          </div>
          <label className="enemy-reference-open">
            <span className="sr-only">Jump to a walkthrough chapter</span>
            <select defaultValue="" aria-label="Jump to a walkthrough chapter" onChange={(event) => {
              if (event.currentTarget.value) onOpenChapter(event.currentTarget.value);
            }}>
              <option value="" disabled>Jump to chapter…</option>
              {[...enemyCatalogCoverage.chapterIds]
                .sort((a, b) => {
                  const ai = guideAreas.findIndex((chapter) => chapter.id === a);
                  const bi = guideAreas.findIndex((chapter) => chapter.id === b);
                  return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
                })
                .map((chapterId) => {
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
            <span>Enemy type</span>
            <select value={enemyKindFilter} onChange={(event) => setEnemyKindFilter(event.target.value as typeof enemyKindFilter)}>
              <option value="all">All enemies</option>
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

            const openOnNavigation = Boolean(deepLinkQuery) && (filteredEnemies.length === 1 || enemy.name.toLowerCase() === deepLinkQuery);
            const seenMark = `kit.enemy:${enemy.id}`;
            return <details className="enemy-record" key={openOnNavigation ? `${enemy.id}:${queryNonce}` : enemy.id} open={openOnNavigation || undefined}>
              <summary className="enemy-record-summary">
                <span className="reference-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="enemy-record-name"><strong>{enemy.name}</strong><small>{enemy.kind === "friendly" ? "Friendly creature" : enemy.kind === "boss" ? "Story boss" : enemy.kind === "component" ? "Targetable component" : encounterTitles.some((encounter) => encounter.kind === "random-pool") ? "Random encounter enemy" : "Fixed encounter enemy"} · {encounterTitles.length} linked {encounterTitles.length === 1 ? "encounter group" : "encounter groups"}</small></span>
                <span className="enemy-record-scope">{enemyChapterScope(enemy.chapterId)}</span>
                <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
              </summary>
              <div className="enemy-record-body">
                {onToggleMark && <label className="chapter-objective ref-progress-check">
                  <input type="checkbox" aria-label={`Seen ${enemy.name}`} checked={isMarked?.(seenMark) ?? profile.marks[seenMark]?.complete === true} onChange={() => onToggleMark(seenMark)} />
                  <span className="custom-check" aria-hidden="true"><Check size={12} /></span>
                  <span>Seen</span>
                </label>}
                <div className="enemy-detail-grid">
                  <section className="enemy-detail-section" aria-label={`${enemy.name} statistics`}>
                    <h3>Statistics</h3>
                    <dl className="enemy-stat-list">
                      {Object.entries(enemyFieldLabels).map(([field, label]) => {
                        const claims = statsByField[field as keyof typeof enemyFieldLabels] ?? [];
                        if (claims.length === 0) return null;
                        const values = new Set(claims.filter((claim) => claim.verification !== "disputed").map((claim) => claim.value));
                        return values.size === 1 ? <div key={field}><dt>{label}</dt><dd>{[...values][0].toLocaleString()}</dd></div> : null;
                      })}
                    </dl>
                  </section>
                  <section className="enemy-detail-section" aria-label={`${enemy.name} steals and drops`}>
                    <h3>Steal and drop tables</h3>
                    <div className="enemy-loot-tables">
                      {(["steals", "drops"] as const).map((tableName) => <div key={tableName}>
                        <h4>{tableName === "steals" ? "Steals" : "Drops"}</h4>
                        {enemy[tableName].length === 0 ? <p>None</p> : <dl>{enemy[tableName].map((entry) => {
                          const noteText = formatPlayerText(entry.note);
                          return <div key={`${tableName}-${entry.slot}`}>
                            <dt>{entry.slot}</dt>
                            <dd>{lootItemName(entry.itemId, entry.itemName)}{noteText && <small>{noteText}</small>}</dd>
                          </div>;
                        })}</dl>}
                      </div>)}
                    </div>
                  </section>
                  <section className="enemy-detail-section enemy-combat-facts" aria-label={`${enemy.name} combat details`}>
                    <h3>Combat details</h3>
                    <dl>{enemy.facts.map((fact, factIndex) => {
                      const labelText = formatPlayerText(fact.label);
                      if (!labelText) return null;
                      const detailText = formatPlayerText(fact.detail);
                      return <div key={`${fact.category}-${factIndex}`}>
                        <dt>{enemyFactLabels[fact.category]}</dt>
                        <dd><strong>{labelText}</strong>{detailText && <small>{detailText}</small>}</dd>
                      </div>;
                    })}</dl>
                    {enemy.blueMagic.length > 0 && <div className="enemy-blue-magic">
                      <h4>Blue Magic</h4>
                      {enemy.blueMagic.map((entry) => <div className="enemy-blue-magic-entry" key={entry.name}>
                        <p><strong>{entry.name}</strong> — Quina learns it with {entry.command}.</p>
                        {learnedToggle(entry.name)}
                      </div>)}
                    </div>}
                  </section>
                  <section className="enemy-detail-section" aria-label={`${enemy.name} route and preparation notes`}>
                    <h3>Route and preparation</h3>
                    {enemy.preparationGuidance && (() => {
                      const prepCopy = getEnemyPreparationCopy(enemy.id);
                      const suggestedLevel = prepCopy?.suggestedLevel;
                      const profileText = prepCopy ? prepCopy.profile : formatPlayerText(enemy.preparationGuidance.difficultyAssessment);
                      const grindingText = prepCopy ? prepCopy.grinding : formatPlayerText(enemy.preparationGuidance.optionalGrinding);
                      const setupText = prepCopy ? prepCopy.setup : formatPlayerText(enemy.preparationGuidance.setupAdvice);
                      if (!suggestedLevel && !profileText && !grindingText && !setupText) return null;
                      return <div className="enemy-preparation-guidance">
                        <h4>Preparation</h4>
                        {suggestedLevel && <p><strong>Suggested level:</strong> {suggestedLevel}</p>}
                        {profileText && <p><strong>What to expect:</strong> {profileText}</p>}
                        {grindingText && <p><strong>Leveling:</strong> {grindingText}</p>}
                        {setupText && <p><strong>Setup:</strong> {setupText}</p>}
                      </div>;
                    })()}

                    <ul className="enemy-strategies">{enemy.strategies.map((strategy) => <li key={strategy.title}><strong>{strategy.title}</strong><span>{formatPlayerText(strategy.detail)}</span></li>)}</ul>
                    {encounterTitles.length > 0 && <div className="enemy-encounter-list"><h4>Encounter locations</h4><ul>{encounterTitles.map((encounter) => {
                      const reportedQuantityRanges = encounter.formation.flatMap((member) => member.quantityRange ? [`${member.quantityRange.min}–${member.quantityRange.max}× ${enemyRecords.find((entry) => entry.id === member.enemyId)?.name ?? member.enemyId}`] : []);
                      return <li key={encounter.id}>
                        <strong>{encounter.kind === "random-pool" ? "Random encounter pool" : encounter.kind === "boss" ? "Story boss" : "Fixed encounter"}</strong>
                        <span>{formatPlayerText(encounter.title)}</span>
                        <small>{formatPlayerText(encounter.location)}</small>
                        {reportedQuantityRanges.map((range) => <small key={range}>Formation: {range}</small>)}
                        {encounter.sourceFormations && encounter.sourceFormations.length > 0 && <details className="enemy-source-formations">
                          <summary>Encounter formations · {encounter.sourceFormations.length} variations</summary>
                          <ul>{encounter.sourceFormations.map((sourceFormation, formationIndex) => <li key={`${sourceFormation.terrain}-${formationIndex}`}>
                            <strong>{sourceFormation.terrain}</strong>
                            <span>{sourceFormation.members.map((member) => `${member.quantity}× ${enemyRecords.find((entry) => entry.id === member.enemyId)?.name ?? member.enemyId}`).join(" + ")}</span>
                          </li>)}</ul>
                        </details>}
                      </li>;
                    })}</ul></div>}
                    {relatedMissables.length > 0 && <div className="enemy-cutoff-links">
                      {relatedMissables.map((record) => <p key={record.id}><strong>One-time window:</strong> {formatPlayerText(record.deadline)} <button type="button" className="inline-link" onClick={() => onNavigate("missables", record.title)}>Review missable</button></p>)}
                    </div>}
                    {linkedObjectives.length > 0 && <div className="enemy-objectives">
                      {linkedObjectives.map((objective) => <label className="chapter-objective enemy-objective" key={objective.id}>
                        <input type="checkbox" checked={isObjectiveComplete(objective.id)} onChange={() => onToggleObjective(objective.id)} />
                        <span className="custom-check"><Check size={12} /></span>
                        <span>{formatPlayerText(objective.title)}</span>
                      </label>)}
                    </div>}
                  </section>
                </div>
              </div>
            </details>;
          })}
          {filteredEnemies.length === 0 && <p className="empty-state">No enemy records match those filters.</p>}
        </div>
      </section>
      <section className="blue-magic-index" aria-labelledby="blue-magic-index-heading">
        <div className="blue-magic-index-heading">
          <div>
            <div className="eyebrow">QUINA · BLUE MAGIC · ALL 24 SPELLS</div>
            <h2 id="blue-magic-index-heading">Blue Magic spell index</h2>
            <p>{blueMagicIndex.length} spells across {blueMagicIndex.reduce((total, spell) => total + spell.teachers.length, 0)} enemy teacher locations. Expand any spell to see which enemies teach it and jump straight to their walkthrough chapter.</p>
          </div>
        </div>
        <p className="blue-magic-index-note">To learn a spell, have Quina use Eat on an enemy that teaches it at 25% HP or less. In Trance, Cook works at 50% HP or less.</p>
        <div className="blue-magic-index-list">
          {blueMagicIndex.map((spell) => {
            const openOnNavigation = spell.name.toLowerCase() === deepLinkQuery;
            return <details className="blue-magic-spell" key={openOnNavigation ? `${spell.name}:${queryNonce}` : spell.name} open={openOnNavigation || undefined}>
            <summary>
              <span className="blue-magic-spell-name"><strong>{spell.name}</strong><small>{`${spell.teachers.length} teacher ${spell.teachers.length === 1 ? "location" : "locations"}`}</small></span>
              <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
            </summary>
            {learnedToggle(spell.name)}
            <ul className="blue-magic-teachers">
              {spell.teachers.map(({ enemy, chapterId }) => {
                const chapter = guideAreas.find((area) => area.id === chapterId);
                return <li className="blue-magic-teacher" key={`${enemy.id}.${chapterId}`}>
                  <div className="blue-magic-teacher-heading">
                    <span><strong>{enemy.name}</strong><small>{chapter?.title ?? "World Map / Multiple"}</small></span>
                    {chapter && <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>Open chapter</button>}
                  </div>
                </li>;
              })}
            </ul>
            </details>;
          })}
        </div>
      </section>

    </>
  );
}
