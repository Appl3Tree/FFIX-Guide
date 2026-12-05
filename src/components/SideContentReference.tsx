import { Check, ChevronDown, ExternalLink, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { guideAreas, missables, objectives } from "../data/guide";
import { sideContentRecords, type SideContentKind } from "../data/sideContent";
import { sourceLinks } from "../data/sourceLinks";
import type { AppView } from "../domain/navigation";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";

const chapterById = new Map(guideAreas.map((chapter) => [chapter.id, chapter] as const));
const objectiveById = new Map(objectives.map((objective) => [objective.id, objective] as const));
const missableById = new Map(missables.map((missable) => [missable.id, missable] as const));
const sourceById = new Map<string, (typeof sourceLinks)[number]>(sourceLinks.map((source) => [source.id, source]));

const kindLabels: Record<SideContentKind, string> = {
  minigame: "Minigame",
  sidequest: "Sidequest",
  collection: "Collection",
  "optional-boss": "Optional boss",
  "shop-hub": "Shop / hub",
};

const INLINE_OBJECTIVE_LIMIT = 12;

export function SideContentReference({ profile, onToggleObjective, onOpenChapter, onNavigate, isObjectiveComplete }: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  onNavigate: (view: AppView) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
}) {
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<SideContentKind | "all">("all");

  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return sideContentRecords.filter((record) => {
      if (kindFilter !== "all" && record.kind !== kindFilter) return false;
      if (!normalizedQuery) return true;
      const chapterTitles = record.chapterIds.map((id) => chapterById.get(id)?.title ?? "");
      const missableTitles = record.missableIds.map((id) => missableById.get(id)?.title ?? "");
      const searchText = [
        record.name,
        kindLabels[record.kind],
        record.window,
        record.summary,
        ...chapterTitles,
        ...missableTitles,
      ].join(" ").toLowerCase();
      return searchText.includes(normalizedQuery);
    });
  }, [kindFilter, query]);

  const totalTracked = useMemo(() => {
    const uniqueProfileObjectiveIds = new Set<string>();
    for (const record of sideContentRecords) {
      for (const objectiveId of record.objectiveIds) {
        const objective = objectiveById.get(objectiveId);
        if (objective && objectiveAppliesToProfile(objective, profile)) {
          uniqueProfileObjectiveIds.add(objectiveId);
        }
      }
    }
    let completed = 0;
    for (const objectiveId of uniqueProfileObjectiveIds) {
      if (isObjectiveComplete(objectiveId)) completed += 1;
    }
    return { completed, total: uniqueProfileObjectiveIds.size };
  }, [isObjectiveComplete, profile]);

  return <section className="side-content-reference" aria-labelledby="side-content-reference-heading">
    <div className="side-content-reference-heading">
      <div>
        <div className="eyebrow">SIDEQUESTS · MINIGAMES · OPTIONAL BOSSES</div>
        <h2 id="side-content-reference-heading">Side-content index ({sideContentRecords.length} activities)</h2>
        <p>{totalTracked.completed} of {totalTracked.total} shared side-content objectives marked for this profile. Each activity links directly to its walkthrough chapters, missable warnings, and published citations.</p>
      </div>
    </div>

    <div className="side-content-controls">
      <label className="side-content-search">
        <Search size={15} aria-hidden="true" />
        <span className="sr-only">Search sidequests, minigames, chapters, or warnings</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sidequests, minigames, chapters, or rewards" />
      </label>
      <label className="side-content-filter">
        <span className="sr-only">Filter side content by activity type</span>
        <select value={kindFilter} onChange={(event) => setKindFilter(event.target.value as SideContentKind | "all")}>
          <option value="all">All types ({sideContentRecords.length})</option>
          {(Object.keys(kindLabels) as SideContentKind[]).map((kind) => (
            <option key={kind} value={kind}>{kindLabels[kind]}</option>
          ))}
        </select>
      </label>
    </div>

    <p className="side-content-result-count">Showing {filteredRecords.length} of {sideContentRecords.length} activities.</p>

    <ol className="side-content-list">
      {filteredRecords.map((record) => {
        const profileObjectives = record.objectiveIds
          .map((objectiveId) => objectiveById.get(objectiveId))
          .filter((objective): objective is NonNullable<typeof objective> => objective !== undefined && objectiveAppliesToProfile(objective, profile));
        const completedCount = profileObjectives.filter((objective) => isObjectiveComplete(objective.id)).length;
        const recordChapters = record.chapterIds
          .map((chapterId) => chapterById.get(chapterId))
          .filter((chapter): chapter is NonNullable<typeof chapter> => chapter !== undefined);
        const recordMissables = record.missableIds
          .map((missableId) => missableById.get(missableId))
          .filter((missable): missable is NonNullable<typeof missable> => missable !== undefined);
        const recordSources = [...new Set(record.sourceIds)];

        return <li className="side-content-entry" key={record.id}>
          <details>
            <summary>
              <span className="side-content-name">
                <strong>{record.name}</strong>
                <small>
                  {kindLabels[record.kind]} · {profileObjectives.length > 0 ? `${completedCount}/${profileObjectives.length} tracked` : "0 objectives in current goal"}
                  {recordMissables.length > 0 ? ` · ${recordMissables.length} cutoff warning${recordMissables.length === 1 ? "" : "s"}` : ""}
                </small>
              </span>
              <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
            </summary>
            <div className="side-content-entry-body">
              <p className="side-content-window"><strong>Window:</strong> {record.window}</p>
              <p className="side-content-summary">{record.summary}</p>

              {recordChapters.length > 0 && <div className="side-content-chapters" aria-label={`Walkthrough chapters for ${record.name}`}>
                {recordChapters.map((chapter) => (
                  <button key={chapter.id} type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>
                    Open {chapter.title}
                  </button>
                ))}
                {recordMissables.length > 0 && (
                  <button type="button" className="inline-link" onClick={() => onNavigate("missables")}>
                    Review {recordMissables.length} missable warning{recordMissables.length === 1 ? "" : "s"}
                  </button>
                )}
              </div>}

              {profileObjectives.length > 0 && profileObjectives.length <= INLINE_OBJECTIVE_LIMIT && (
                <ul className="side-content-objectives" aria-label={`Tracked objectives for ${record.name}`}>
                  {profileObjectives.map((objective) => {
                    const checked = isObjectiveComplete(objective.id);
                    return <li key={objective.id}>
                      <label className="side-content-objective-toggle">
                        <input type="checkbox" checked={checked} onChange={() => onToggleObjective(objective.id)} />
                        <span className="custom-check"><Check size={12} /></span>
                        <span>{objective.title}</span>
                      </label>
                    </li>;
                  })}
                </ul>
              )}

              {profileObjectives.length > INLINE_OBJECTIVE_LIMIT && (
                <p className="side-content-bulk-note">
                  {completedCount} of {profileObjectives.length} shared objectives completed. Use the dedicated Reference section above or the linked walkthrough chapters to mark individual steps.
                </p>
              )}

              <div className="side-content-sources" aria-label={`Sources for ${record.name}`}>
                {recordSources.map((sourceId) => {
                  const source = sourceById.get(sourceId);
                  return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                })}
              </div>
            </div>
          </details>
        </li>;
      })}
    </ol>
    <p className="side-content-reference-note">Side-content windows, missability notes, and rewards reflect cited published guides; current-release and in-game verification remain open.</p>
  </section>;
}
