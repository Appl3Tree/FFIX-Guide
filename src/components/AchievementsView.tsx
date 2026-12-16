import { useMemo, useState } from "react";
import { AlertTriangle, BookOpen, Check, Clapperboard, ExternalLink, Search } from "lucide-react";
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
  achievementSourceCounts,
  guideAreas,
  missables,
  objectives,
  type GuideArea,
  type PlatformChoice,
} from "../data/guide";
import { sourceLinks, type SourceLink } from "../data/sourceLinks";
import type { PlaythroughProfile } from "../domain/progress";
import { platformOptions } from "../domain/platform";
import { PageHeading } from "./PageHeading";

const sourceById = new globalThis.Map<string, SourceLink>(sourceLinks.map((source) => [source.id, source] as const));

type AchievementsViewProps = {
  profile: PlaythroughProfile;
  platform: PlatformChoice;
  onPlatformChange: (platform: PlatformChoice) => void;
  onToggle: (id: string) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenAteTracker: () => void;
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

export function AchievementsView({ profile, platform, onPlatformChange, onToggle, onOpenChapter, onOpenAteTracker }: AchievementsViewProps) {
  const steam = achievementSourceCounts.steam;
  const ps4 = achievementSourceCounts.ps4;
  const xbox = achievementSourceCounts.xbox;
  const ios = achievementSourceCounts.ios;
  const android = achievementSourceCounts.android;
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
    ? "Names and criteria are transcribed from Steam's global list. Mark an achievement when Steam records it as unlocked; the guide cannot read Steam's unlock state."
    : platform === "ps4"
      ? "The 51 gameplay criteria match Xbox; Heroes of Gaia is the automatic Platinum trophy. Mark a trophy after PlayStation records it as earned."
      : platform === "xbox"
        ? "These 51 Xbox criteria match the PS4 gameplay trophy set. Mark an achievement after Xbox records it as unlocked."
        : platform === "ios"
          ? "The 83-entry iOS list is transcribed from a secondary Game Center catalog. Square Enix confirms Game Center achievement support; the list omits Backstabber and Movie Critic. Device sign-in and unlock behavior remain unverified."
          : "The 85-entry Android list is transcribed from a secondary Google Play catalog and matches Steam by criterion. Square Enix confirms Google Play achievement support; device compatibility, sign-in, and unlock behavior remain unverified.";
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "remaining" | "unlocked" | "missable">("all");
  const activeCompleted = activeCatalog?.records.filter((achievement) => profile.marks[achievement.objectiveId]?.complete === true).length ?? 0;
  const activeMapped = activeCatalog?.records.filter((achievement) => achievementGuideAreas(achievement).length > 0).length ?? 0;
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
      <PageHeading eyebrow="PLATFORM GOALS" title="Achievements" lead="View every platform criterion with source-linked trigger, route, and missability guidance, then mark recorded unlocks. Current-build unlock behavior remains a manual platform check; iOS and Android stay separate because their published catalogs differ." />
      {profile.goal === "custom" && !profile.customCategories.includes("achievement") && <p className="method-note">The platform catalog remains available for reference, but achievement objectives are excluded from this Custom Completion profile.</p>}
      <div className="achievement-toolbar"><label className="field-label" htmlFor="achievement-platform">Selected platform</label><select id="achievement-platform" value={platform} onChange={(event) => onPlatformChange(event.target.value as PlatformChoice)}>{platformOptions(platform).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select><span className="coverage-status">{activeCatalog ? `${activeCompleted} / ${activeCatalog.records.length} marked unlocked · guide links for ${activeMapped}` : "No catalog is confirmed for this platform"}</span></div>
      <section className="achievement-source-list" aria-label="Achievement source coverage">
        <div className="achievement-source-row"><span className="platform-monogram">PS1</span><div className="achievement-source-copy"><strong>Original PlayStation</strong><span>No platform trophy or achievement checklist applies to the original release; game completion objectives are tracked separately.</span></div><span className="status-label"><span className="state-dot verified" /> No platform set</span><span className="source-unavailable">—</span></div>
        <div className="achievement-source-row"><span className="platform-monogram">PC</span><div className="achievement-source-copy"><strong>Steam</strong><span>All {steam.count} names and criteria have source-linked trigger, route, and missability notes. A <a href={sourceById.get("steamcommunity-boosters-665785611")?.url} target="_blank" rel="noreferrer">Steam booster guide</a> reports that PC boosters do not disable achievements, while current-build unlock and booster behavior remain untested.</span></div><span className="status-label"><span className="state-dot partial" /> Guide-complete</span><a href={sourceById.get(steam.sourceId)?.url} target="_blank" rel="noreferrer" aria-label="Open Steam achievement list"><ExternalLink size={15} /></a></div>
        <div className="achievement-source-row"><span className="platform-monogram">PS</span><div className="achievement-source-copy"><strong>PlayStation 4 / PS5 compatibility</strong><span>All {ps4.count} trophies are catalogued: 51 gameplay criteria shared with Xbox plus the automatic Heroes of Gaia Platinum, each with source-linked trigger and missability guidance. PS5 compatibility and live unlock behavior remain untested.</span></div><span className="status-label"><span className="state-dot partial" /> Guide-complete</span><a href={sourceById.get(ps4.sourceId)?.url} target="_blank" rel="noreferrer" aria-label="Open PlayStation trophy list"><ExternalLink size={15} /></a></div>
        <div className="achievement-source-row"><span className="platform-monogram">XB</span><div className="achievement-source-copy"><strong>Xbox One / Series X|S / Windows app</strong><span>All {xbox.count} criteria match the PS4 gameplay set and have source-linked trigger and missability guidance. Current Xbox/Windows unlock behavior remains untested.</span></div><span className="status-label"><span className="state-dot partial" /> Guide-complete</span><a href={sourceById.get(xbox.sourceId)?.url} target="_blank" rel="noreferrer" aria-label="Open Xbox achievement list"><ExternalLink size={15} /></a></div>
        <div className="achievement-source-row"><span className="platform-monogram">NS</span><div className="achievement-source-copy"><strong>Nintendo Switch</strong><span>The 2019 Switch review and <a href={sourceById.get("jegged-achievements")?.url} target="_blank" rel="noreferrer">Jegged's platform overview</a> report no platform-level trophy or achievement system. No Switch platform catalog is included; direct current-build verification remains open.</span></div><span className="status-label"><span className="state-dot partial" /> Source-reported</span><a href={sourceById.get("noisypixel-ffix-switch-review")?.url} target="_blank" rel="noreferrer" aria-label="Open Noisy Pixel Switch review"><ExternalLink size={15} /></a></div>
        <div className="achievement-source-row"><span className="platform-monogram">iOS</span><div className="achievement-source-copy"><strong>iOS / iPadOS · Game Center</strong><span>All {ios.count} criteria have source-linked trigger, route, and missability guidance; Square Enix confirms Game Center support. The list omits Backstabber and Movie Critic from the 85-entry Steam/Android sets. Unlock behavior remains unverified.</span></div><span className="status-label"><span className="state-dot partial" /> Guide-complete</span><span className="achievement-source-links"><a href={sourceById.get(ios.sourceId)?.url} target="_blank" rel="noreferrer" aria-label="Open iOS achievement criteria list"><ExternalLink size={15} /></a><a href={sourceById.get(ios.serviceSourceId)?.url} target="_blank" rel="noreferrer" aria-label="Open official iOS Game Center listing"><ExternalLink size={15} /></a><a href={sourceById.get(ios.supportSourceId)?.url} target="_blank" rel="noreferrer" aria-label="Open Square Enix mobile achievement support FAQ"><ExternalLink size={15} /></a></span></div>
        <div className="achievement-source-row"><span className="platform-monogram">AOS</span><div className="achievement-source-copy"><strong>Android · Google Play</strong><span>All {android.count} criteria match Steam by criterion and have source-linked trigger, route, and missability guidance; Square Enix confirms Google Play achievement support. Current store notes cover Android compatibility; unlock behavior remains unverified.</span></div><span className="status-label"><span className="state-dot partial" /> Guide-complete</span><span className="achievement-source-links"><a href={sourceById.get(android.sourceId)?.url} target="_blank" rel="noreferrer" aria-label="Open Android achievement criteria list"><ExternalLink size={15} /></a><a href={sourceById.get(android.serviceSourceId)?.url} target="_blank" rel="noreferrer" aria-label="Open official Google Play listing"><ExternalLink size={15} /></a><a href={sourceById.get(android.supportSourceId)?.url} target="_blank" rel="noreferrer" aria-label="Open Square Enix mobile achievement support FAQ"><ExternalLink size={15} /></a></span></div>
      </section>
      {activeCatalog && catalogTitleId ? <section className="achievement-catalog" aria-labelledby={catalogTitleId}>
        <div className="achievement-catalog-header"><div><div className="eyebrow">{activeCatalog.label.toUpperCase()} · MANUAL TRACKER</div><h2 id={catalogTitleId}>All {activeCatalog.records.length} {platform === "ps4" ? "trophies" : "achievements"}</h2><p>{activeCatalogDescription} All {activeMapped} entries link to walkthrough sections and include source-linked trigger and missability guidance; mark only unlocks observed on the selected platform.</p></div><span className="coverage-status">{activeCompleted} / {activeCatalog.records.length} marked unlocked</span></div>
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
            const linkedSources = (achievement.guideSourceIds ?? []).map((sourceId) => sourceById.get(sourceId)).filter((source): source is SourceLink => Boolean(source));
            const statusChecklist = achievement.guideChecklist ?? [];
            const markedStatusCount = statusChecklist.filter((item) => profile.marks[item.id]?.complete === true).length;
            const isMovieCritic = achievement.id === "movie-critic" || ("parityId" in achievement && achievement.parityId === "movie-critic");
            const ateMarkedCount = isMovieCritic ? movieCriticEligibleEvents.filter((event) => profile.marks[event.objectiveId]?.complete === true).length : 0;
            const controlId = `${activeCatalog.id}-achievement-${achievement.id}`;
            const chapterLink = (area: GuideArea) => <button type="button" key={area.id} onClick={() => onOpenChapter(area.id)} aria-label={`Open ${area.title} walkthrough`}><BookOpen size={12} aria-hidden="true" /> {area.title}</button>;
            return <div className={`achievement-entry ${done ? "achievement-entry-done" : ""}`} key={achievement.id}>
              <label className="achievement-entry-control" htmlFor={controlId}>
                <input id={controlId} type="checkbox" checked={done} onChange={() => onToggle(achievement.objectiveId)} aria-label={`${done ? "Unmark" : "Mark"} ${achievement.name} unlocked`} />
                <span className="custom-check" aria-hidden="true"><Check size={12} /></span>
              </label>
              <label className="achievement-entry-copy" htmlFor={controlId}><strong>{achievement.name}</strong><small>{achievement.criteria}</small></label>
              <span className="achievement-entry-state">{done ? "Unlocked" : "Not marked"}</span>
              {linkedAreas.length === 1 && <div className="achievement-guide-links">{chapterLink(linkedAreas[0])}</div>}
              {linkedAreas.length > 1 && <details className="achievement-guide-links"><summary>Guide sections · {linkedAreas.length}</summary><div>{linkedAreas.map(chapterLink)}</div></details>}
              {(achievement.guideNote || linkedMissables.length > 0 || isMovieCritic || statusChecklist.length > 0) && <div className="achievement-guide-context">
                {isMovieCritic && <p className="achievement-ate-progress"><span><strong>ATE scenes marked:</strong> {Math.min(ateMarkedCount, movieCriticTarget)} / {movieCriticTarget}</span><button className="text-action" type="button" onClick={onOpenAteTracker}><Clapperboard size={12} aria-hidden="true" /> Open ATE Tracker</button></p>}
                {achievement.guideNote && <p>{achievement.guideNote}{linkedSources.map((source) => <a href={source.url} target="_blank" rel="noreferrer" aria-label={`Open source: ${source.title}`} key={source.id}><ExternalLink size={11} aria-hidden="true" /></a>)}</p>}
                {statusChecklist.length > 0 && <details className="achievement-status-checklist">
                  <summary>Status checklist · {markedStatusCount} / {statusChecklist.length} marked</summary>
                  <p className="achievement-status-instructions">Mark a status only after it appears on the same tracked character. The two candidate rows are listed in general status references but are omitted from the reviewed achievement-specific lists.</p>
                  {(["beneficial", "detrimental"] as const).map((group) => {
                    const groupItems = statusChecklist.filter((item) => item.group === group);
                    return <section className="achievement-status-group" key={group} aria-label={`${group} status effects`}>
                      <h4>{group === "beneficial" ? "Beneficial" : "Detrimental"} · {groupItems.length}</h4>
                      <ul>{groupItems.map((item) => {
                        const checked = profile.marks[item.id]?.complete === true;
                        const controlId = `${activeCatalog.id}-status-${item.id}`;
                        return <li className={checked ? "achievement-status-done" : ""} key={item.id}>
                          <label htmlFor={controlId}>
                            <input id={controlId} type="checkbox" checked={checked} onChange={() => onToggle(item.id)} />
                            <span><strong>{item.status}</strong>{item.confidence === "candidate-status" && <em>Candidate</em>}<small>{item.method}</small>{item.note && <small className="achievement-status-note">{item.note}</small>}</span>
                          </label>
                        </li>;
                      })}</ul>
                    </section>;
                  })}
                </details>}
                {linkedMissables.length === 1 && <p className="achievement-missable-note"><AlertTriangle size={12} aria-hidden="true" /><span><strong>Missable cutoff:</strong> {linkedMissables[0].deadline}</span></p>}
                {linkedMissables.length > 1 && <details className="achievement-missable-list"><summary><AlertTriangle size={12} aria-hidden="true" /> Missable windows · {linkedMissables.length}</summary><ul>{linkedMissables.map((record) => <li key={record.id}><strong>{record.title}:</strong> {record.deadline}</li>)}</ul></details>}
              </div>}
            </div>;
          })}
          {filteredRecords.length === 0 && <div className="empty-state">No {platform === "ps4" ? "trophies" : "achievements"} match that filter.</div>}
        </div>
      </section> : <p className="method-note">Platform counts checked 3 Nov 2026. Square Enix confirms iOS Game Center and Android Google Play achievement support; the itemized mobile criteria come from secondary service catalogs. Google's current Android listing records a device-compatibility caveat despite adding latest-Android support; no device/build was tested. The Nintendo Switch release is reported to have no platform-level achievement/trophy system, but its current game build has not been checked directly.</p>}
    </>
  );
}
