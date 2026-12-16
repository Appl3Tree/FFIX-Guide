import { useMemo, useState } from "react";
import { Check, ChevronDown, ExternalLink, Search } from "lucide-react";
import type { EnemyFact, EnemyRecord } from "../data/enemies";
import { enemyCatalogCoverage, enemyEncounters } from "../data/enemyEncountersData";
import { enemyRecordsPart1 } from "../data/enemyRecordsPart1";
import { enemyRecordsPart2 } from "../data/enemyRecordsPart2";
import { enemyRecordsPart3 } from "../data/enemyRecordsPart3";
import { arcs, guideAreas, missables, objectives, type MissableRecord } from "../data/guide";
import { sourceLinks } from "../data/sourceLinks";
import { enemyLootItemNames } from "../data/enemyLootNames";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";
import type { AppView } from "../domain/navigation";

const enemyRecords: EnemyRecord[] = [...enemyRecordsPart1, ...enemyRecordsPart2, ...enemyRecordsPart3];

function enemyChapterScope(areaId: string) {
  const area = guideAreas.find((chapter) => chapter.id === areaId);
  const arc = area ? arcs.find((entry) => entry.id === area.arcId) : undefined;
  return area ? (arc?.label ?? "Story") + " · " + area.title : areaId;
}

function lootItemName(itemId: string | null, itemName?: string) {
  if (itemId) return enemyLootItemNames[itemId] ?? itemId;
  return itemName ?? "Unrecorded";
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


export function EnemyReference({ profile, onToggleObjective, onOpenChapter, onNavigate, isObjectiveComplete }: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  onNavigate: (view: AppView) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
}) {
  const [enemyQuery, setEnemyQuery] = useState("");
  const [enemyKindFilter, setEnemyKindFilter] = useState<"all" | EnemyRecord["kind"]>("all");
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
  return (
    <>
      <section className="enemy-reference" aria-labelledby="enemy-reference-heading">
        <div className="enemy-reference-heading">
          <div>
            <div className="eyebrow">BESTIARY · 199 RECORDS · 256 ENCOUNTERS</div>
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
                <span className="enemy-record-name"><strong>{enemy.name}</strong><small>{enemy.kind === "friendly" ? "Friendly creature" : enemy.kind === "boss" ? "Story boss" : enemy.kind === "component" ? "Targetable component" : encounterTitles.some((encounter) => encounter.kind === "random-pool") ? "Random encounter enemy" : "Fixed encounter enemy"} · {encounterTitles.length} linked {encounterTitles.length === 1 ? "encounter group" : "encounter groups"}</small></span>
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
                      <p className="enemy-preparation-confidence"><strong>Evidence status:</strong> {enemy.preparationGuidance.confidence === "partial" ? "Published guide consensus; live gameplay and cross-release parity are not directly tested." : "Published guides differ; compare the linked sources."}</p>
                      <div className="enemy-preparation-sources"><span>Guidance sources</span>{enemy.preparationGuidance.sourceIds.map((sourceId) => {
                        const source = sourceLinks.find((item) => item.id === sourceId);
                        return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                      })}</div>
                    </div>}
                    <ul className="enemy-strategies">{enemy.strategies.map((strategy) => <li key={strategy.title}><strong>{strategy.title}</strong><span>{strategy.detail}</span></li>)}</ul>
                    {encounterTitles.length > 0 && <div className="enemy-encounter-list"><h4>Encounter locations</h4><ul>{encounterTitles.map((encounter) => {
                      const encounterSpecificSources = encounter.sourceIds.filter((sourceId) => !enemy.sourceIds.includes(sourceId));
                      const reportedQuantityRanges = encounter.formation.flatMap((member) => member.quantityRange ? [`${member.quantityRange.min}–${member.quantityRange.max}× ${enemyRecords.find((entry) => entry.id === member.enemyId)?.name ?? member.enemyId}`] : []);
                      return <li key={encounter.id}>
                        <strong>{encounter.kind === "random-pool" ? "Random encounter pool" : encounter.kind === "boss" ? "Story boss" : "Fixed encounter"}</strong>
                        <span>{encounter.title}</span>
                        <small>{encounter.location}</small>
                        {reportedQuantityRanges.map((range) => <small key={range}>Reported formation: {range}</small>)}
                        {encounterSpecificSources.map((sourceId) => {
                          const source = sourceLinks.find((item) => item.id === sourceId);
                          return source ? <small key={sourceId}>Encounter source: <a href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a></small> : null;
                        })}
                        {encounter.sourceFormations && encounter.sourceFormations.length > 0 && <details className="enemy-source-formations">
                          <summary>Source-listed formations · {encounter.sourceFormations.length} alternatives; rates not listed</summary>
                          <ul>{encounter.sourceFormations.map((sourceFormation, formationIndex) => <li key={`${sourceFormation.terrain}-${formationIndex}`}>
                            <strong>{sourceFormation.terrain}</strong>
                            <span>{sourceFormation.members.map((member) => `${member.quantity}× ${enemyRecords.find((entry) => entry.id === member.enemyId)?.name ?? member.enemyId}`).join(" + ")}</span>
                          </li>)}</ul>
                        </details>}
                      </li>;
                    })}</ul></div>}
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
                  const source = sourceLinks.find((item) => item.id === sourceId);
                  return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={11} aria-hidden="true" /></a> : null;
                })}</div>
              </div>
            </details>;
          })}
          {filteredEnemies.length === 0 && <p className="empty-state">No enemy records match those filters.</p>}
        </div>
        <p className="enemy-coverage-footnote">Expand any dossier to review its cross-checked stats, loot tables, encounter links, and preserved publisher differences. Direct live-gameplay and release-by-release parity checks remain manual.</p>
      </section>
      <section className="blue-magic-index" aria-labelledby="blue-magic-index-heading">
        <div className="blue-magic-index-heading">
          <div>
            <div className="eyebrow">QUINA · BLUE MAGIC · ALL 24 SPELLS</div>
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
                      const source = sourceLinks.find((item) => item.id === sourceId);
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

    </>
  );
}
