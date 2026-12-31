import { useMemo, useState } from "react";
import { AlertTriangle, BookOpen, Check, Clapperboard, Search } from "lucide-react";
import {
  androidAchievements,
  iosAchievements,
  ps4Trophies,
  steamAchievements,
  xboxAchievements,
  type AchievementRecord,
} from "../data/achievements";
import { movieCriticEligibleEvents, movieCriticTarget } from "../data/ates";
import {
  guideAreas,
  missables,
  objectives,
  type GuideArea,
  type PlatformChoice,
} from "../data/guide";
import type { PlaythroughProfile } from "../domain/progress";
import { platformOptions } from "../domain/platform";
import { formatPlayerText } from "../lib/playerCopy";
import { PageHeading } from "./PageHeading";

type AchievementsViewProps = {
  profile: PlaythroughProfile;
  platform: PlatformChoice;
  onPlatformChange: (platform: PlatformChoice) => void;
  onToggle: (id: string) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenAteTracker: () => void;
  initialQuery?: string;
  queryNonce?: number;
};

function achievementGuideAreas(achievement: AchievementRecord) {
  const linkedChapterIds = [
    ...(achievement.guideChapterIds ?? []),
    ...(achievement.guideObjectiveIds ?? []).flatMap((objectiveId) => objectives.find((objective) => objective.id === objectiveId)?.chapterIds ?? []),
  ];
  return [...new Set(linkedChapterIds)]
    .map((chapterId) => guideAreas.find((area) => area.id === chapterId))
    .filter((area): area is GuideArea => Boolean(area));
}

function achievementGuideMissables(achievement: AchievementRecord) {
  const linkedObjectiveIds = new Set(achievement.guideObjectiveIds ?? []);
  return missables.filter((record) => linkedObjectiveIds.has(record.objectiveId));
}

export function AchievementsView({ profile, platform, onPlatformChange, onToggle, onOpenChapter, onOpenAteTracker, initialQuery, queryNonce }: AchievementsViewProps) {
  const activeCatalog = useMemo(() => (
    platform === "steam"
      ? { id: "steam", label: "Steam", records: steamAchievements }
      : platform === "ps4"
        ? { id: "ps4", label: "PlayStation 4", records: ps4Trophies }
        : platform === "xbox"
          ? { id: "xbox", label: "Xbox", records: xboxAchievements }
          : platform === "ios"
            ? { id: "ios", label: "iOS / Game Center", records: iosAchievements }
            : platform === "android"
              ? { id: "android", label: "Android / Google Play", records: androidAchievements }
              : null
  ), [platform]);
  const activeCatalogDescription = platform === "steam"
    ? "85 Steam achievements. PC boosters do not disable achievement unlocks."
    : platform === "ps4"
      ? "52 trophies total: 51 gameplay trophies plus the automatic Heroes of Gaia Platinum."
      : platform === "xbox"
        ? "51 Xbox achievements matching the PlayStation gameplay trophy list."
        : platform === "ios"
          ? "83 Game Center achievements (omits Backstabber and Movie Critic compared to Steam and Android)."
          : "85 Google Play achievements matching the Steam achievement list.";
  const noCatalogNote = platform === "ps1"
    ? "The original PlayStation release has no platform trophy or achievement list. Use the Walkthrough, Missables, and Active Time Events to track 100% in-game completion."
    : platform === "switch"
      ? "Nintendo Switch has no platform trophy or achievement system. Use the Walkthrough, Missables, and Active Time Events to track 100% in-game completion."
      : "Choose your platform above to load its achievement or trophy checklist (Steam: 85 · PS4: 52 · Xbox: 51 · iOS: 83 · Android: 85; PS1 and Switch have no platform list).";
  const [query, setQuery] = useState(initialQuery ?? "");
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  if (queryNonce && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    setQuery(initialQuery ?? "");
  }
  const [statusFilter, setStatusFilter] = useState<"all" | "remaining" | "unlocked" | "missable">("all");
  const activeCompleted = activeCatalog?.records.filter((achievement) => profile.marks[achievement.objectiveId]?.complete === true).length ?? 0;
  const catalogTitleId = activeCatalog ? `${activeCatalog.id}-catalog-title` : undefined;
  const filteredRecords = useMemo(() => {
    if (!activeCatalog) return [];
    const normalizedQuery = query.trim().toLowerCase();
    return activeCatalog.records.filter((achievement) => {
      const done = profile.marks[achievement.objectiveId]?.complete === true;
      if (statusFilter === "remaining" && done) return false;
      if (statusFilter === "unlocked" && !done) return false;
      if (statusFilter === "missable" && achievementGuideMissables(achievement).length === 0) return false;
      if (!normalizedQuery) return true;
      const hay = `${achievement.name} ${achievement.criteria} ${achievement.guideNote ?? ""}`.toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [activeCatalog, profile.marks, query, statusFilter]);
  const hasFilters = query.trim().length > 0 || statusFilter !== "all";

  return (
    <>
      <PageHeading eyebrow="PLATFORM GOALS" title="Achievements" lead="Track platform trophies and achievements with walkthrough chapter links, tips, and missable cutoff warnings." />
      {profile.goal === "custom" && !profile.customCategories.includes("achievement") && <p className="method-note">The platform checklist remains available for reference, though achievements are excluded from your Custom Completion goal.</p>}
      <div className="achievement-toolbar"><label className="field-label" htmlFor="achievement-platform">Selected platform</label><select id="achievement-platform" value={platform} onChange={(event) => onPlatformChange(event.target.value as PlatformChoice)}>{platformOptions(platform).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select><span className="coverage-status">{activeCatalog ? `${activeCompleted} / ${activeCatalog.records.length} unlocked` : platform === "ps1" || platform === "switch" ? "No platform trophy list" : "Choose a platform"}</span></div>
      {activeCatalog && catalogTitleId ? <section className="achievement-catalog" aria-labelledby={catalogTitleId}>
        <div className="achievement-catalog-header"><div><div className="eyebrow">{activeCatalog.label.toUpperCase()}</div><h2 id={catalogTitleId}>All {activeCatalog.records.length} {platform === "ps4" ? "trophies" : "achievements"}</h2><p>{activeCatalogDescription}</p></div><span className="coverage-status">{activeCompleted} / {activeCatalog.records.length} unlocked</span></div>
        <div className="achievement-filter-toolbar">
          <label className="achievement-search-label">
            <Search size={15} aria-hidden="true" />
            <span className="sr-only">Search achievements by name, criteria, or guide note</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search achievement name, criteria, or guide note" />
          </label>
          <label className="achievement-filter-select">
            <span className="sr-only">Filter achievements by unlock or missable status</span>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as typeof statusFilter)}>
              <option value="all">All ({activeCatalog.records.length})</option>
              <option value="remaining">Remaining ({activeCatalog.records.length - activeCompleted})</option>
              <option value="unlocked">Unlocked ({activeCompleted})</option>
              <option value="missable">Has missable cutoff</option>
            </select>
          </label>
        </div>
        {hasFilters && <div className="filter-result-bar"><span>Showing {filteredRecords.length} of {activeCatalog.records.length} {platform === "ps4" ? "trophies" : "achievements"}.</span><button type="button" className="inline-link" onClick={() => { setQuery(""); setStatusFilter("all"); }}>Reset filters</button></div>}
        <div className="achievement-catalog-list" aria-label={`${activeCatalog.label} achievement criteria`}>
          {filteredRecords.map((achievement) => {
            const done = profile.marks[achievement.objectiveId]?.complete === true;
            const linkedAreas = achievementGuideAreas(achievement);
            const linkedMissables = achievementGuideMissables(achievement);
            const statusChecklist = achievement.guideChecklist ?? [];
            const markedStatusCount = statusChecklist.filter((item) => profile.marks[item.id]?.complete === true).length;
            const isMovieCritic = achievement.id === "movie-critic" || ("parityId" in achievement && achievement.parityId === "movie-critic");
            const ateMarkedCount = isMovieCritic ? movieCriticEligibleEvents.filter((event) => profile.marks[event.objectiveId]?.complete === true).length : 0;
            const controlId = `${activeCatalog.id}-achievement-${achievement.id}`;
            const chapterLink = (area: GuideArea) => <button type="button" key={area.id} onClick={() => onOpenChapter(area.id)} aria-label={`Open ${area.title} walkthrough`}><BookOpen size={12} aria-hidden="true" /> {area.title}</button>;
            return <div
              className={`achievement-entry ${done ? "achievement-entry-done" : ""}`}
              key={achievement.id}
              onClick={(event) => {
                if (event.target instanceof Element && event.target.closest("button, a, input, label, summary, .achievement-guide-links, .achievement-guide-context")) return;
                if (window.getSelection()?.toString()) return;
                onToggle(achievement.objectiveId);
              }}
            >
              <label className="achievement-entry-control" htmlFor={controlId}>
                <input id={controlId} type="checkbox" checked={done} onChange={() => onToggle(achievement.objectiveId)} aria-label={`${done ? "Unmark" : "Mark"} ${achievement.name} unlocked`} />
                <span className="custom-check" aria-hidden="true"><Check size={12} /></span>
              </label>
              <label className="achievement-entry-copy" htmlFor={controlId}><strong>{achievement.name}</strong><small>{achievement.criteria}</small></label>
              <label className="achievement-entry-state" htmlFor={controlId}>{done ? "Unlocked" : "Not marked"}</label>
              {linkedAreas.length === 1 && <div className="achievement-guide-links">{chapterLink(linkedAreas[0])}</div>}
              {linkedAreas.length > 1 && <details className="achievement-guide-links"><summary>Guide sections · {linkedAreas.length}</summary><div>{linkedAreas.map(chapterLink)}</div></details>}
              {(achievement.guideNote || linkedMissables.length > 0 || isMovieCritic || statusChecklist.length > 0) && <div className="achievement-guide-context">
                {isMovieCritic && <p className="achievement-ate-progress"><span><strong>ATE scenes marked:</strong> {Math.min(ateMarkedCount, movieCriticTarget)} / {movieCriticTarget}</span><button className="text-action" type="button" onClick={onOpenAteTracker}><Clapperboard size={12} aria-hidden="true" /> Open Active Time Events</button></p>}
                {formatPlayerText(achievement.guideNote) && <p>{formatPlayerText(achievement.guideNote)}</p>}
                {statusChecklist.length > 0 && <details className="achievement-status-checklist">
                  <summary>Status checklist · {markedStatusCount} / {statusChecklist.length} marked</summary>
                  <p className="achievement-status-instructions">Mark each status after applying it to the same tracked character. Optional rows are edge-case statuses that may not be required.</p>
                  {(["beneficial", "detrimental"] as const).map((group) => {
                    const groupItems = statusChecklist.filter((item) => item.group === group);
                    return <section className="achievement-status-group" key={group} aria-label={`${group} status effects`}>
                      <h4>{group === "beneficial" ? "Beneficial" : "Detrimental"} · {groupItems.length}</h4>
                      <ul>{groupItems.map((item) => {
                        const checked = profile.marks[item.id]?.complete === true;
                        const controlId = `${activeCatalog.id}-status-${item.id}`;
                        return <li className={checked ? "achievement-status-done" : ""} key={item.id}>
                          <label htmlFor={controlId}>
                            <input
                              id={controlId}
                              type="checkbox"
                              checked={checked}
                              onChange={() => {
                                onToggle(item.id);
                                if (
                                  achievement.id === "a-clean-bill-of-health"
                                  && !checked
                                  && !done
                                  && statusChecklist.every((entry) => entry.id === item.id || profile.marks[entry.id]?.complete === true)
                                ) {
                                  onToggle(achievement.objectiveId);
                                }
                              }}
                            />
                            <span><strong>{item.status}</strong>{item.confidence === "candidate-status" && <em>Optional</em>}<small>{formatPlayerText(item.method)}</small>{formatPlayerText(item.note) && <small className="achievement-status-note">{formatPlayerText(item.note)}</small>}</span>
                          </label>
                        </li>;
                      })}</ul>
                    </section>;
                  })}
                </details>}
                {linkedMissables.length === 1 && <p className="achievement-missable-note"><AlertTriangle size={12} aria-hidden="true" /><span><strong>Missable cutoff:</strong> {formatPlayerText(linkedMissables[0].deadline)}</span></p>}
                {linkedMissables.length > 1 && <details className="achievement-missable-list"><summary><AlertTriangle size={12} aria-hidden="true" /> Missable windows · {linkedMissables.length}</summary><ul>{linkedMissables.map((record) => <li key={record.id}><strong>{record.title}:</strong> {formatPlayerText(record.deadline)}</li>)}</ul></details>}
              </div>}
            </div>;
          })}
          {filteredRecords.length === 0 && <div className="empty-state">No {platform === "ps4" ? "trophies" : "achievements"} match that filter.</div>}
        </div>
      </section> : <p className="method-note">{noCatalogNote}</p>}
    </>
  );
}
