import { useMemo, useState, type KeyboardEvent } from "react";
import { AlertTriangle, BookOpen, Check } from "lucide-react";
import { guideAreas, missables, objectives } from "../data/guide";
import { sideContentRecords } from "../data/sideContent";
import type { PlaythroughProfile } from "../domain/progress";
import { formatPlayerText } from "../lib/playerCopy";

type CollectionKey = "stellazzio" | "friendly" | "stiltzkin" | "coffees" | "mognet";

const COLLECTION_TABS: Array<{
  key: CollectionKey;
  sideContentId: string;
  label: string;
  shortNote: string;
}> = [
  {
    key: "stellazzio",
    sideContentId: "side-content.stellazzio",
    label: "Stellazzio Coins",
    shortNote: "All 13 Zodiac coins, Queen Stella milestone rewards, and the unique Hammer.",
  },
  {
    key: "friendly",
    sideContentId: "side-content.friendly-creatures",
    label: "Friendly Creatures",
    shortNote: "All 9 non-hostile world-map creatures, gemstone gifts, AP rewards, and Ozma unlocks.",
  },
  {
    key: "stiltzkin",
    sideContentId: "side-content.stiltzkin-shopping",
    label: "Stiltzkin Bundles",
    shortNote: "All 8 traveling bundles across Discs I–IV (#1–#7 are missable) plus the bonus Ribbon.",
  },
  {
    key: "coffees",
    sideContentId: "side-content.morrids-coffees",
    label: "Morrid's Coffees",
    shortNote: "Moccha, Kirman, and the Disc III Dali Burman Coffee detour before Shimmering Island.",
  },
  {
    key: "mognet",
    sideContentId: "side-content.mognet",
    label: "Mognet Central",
    shortNote: "Every Moogle letter handoff across Discs I–IV and the Disc IV Superslick repair chain.",
  },
];

const chapterTitleById = new Map(guideAreas.map((area) => [area.id, area.title]));
const objectiveById = new Map(objectives.map((objective) => [objective.id, objective]));
const missableByObjectiveId = new Map(missables.map((record) => [record.objectiveId, record]));

export function CollectionsTracker({
  onToggleObjective,
  onOpenChapter,
  isObjectiveComplete,
  initialQuery,
  queryNonce,
}: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (chapterId: string) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
  initialQuery?: string;
  queryNonce?: number;
}) {
  const [activeKey, setActiveKey] = useState<CollectionKey>("stellazzio");
  const [hideCompleted, setHideCompleted] = useState(false);
  const [prevNonce, setPrevNonce] = useState(queryNonce);

  if (queryNonce && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    const q = (initialQuery ?? "").toLowerCase();
    if (q.includes("friendly") || q.includes("yan") || q.includes("jabberwock")) setActiveKey("friendly");
    else if (q.includes("stiltzkin")) setActiveKey("stiltzkin");
    else if (q.includes("coffee") || q.includes("morrid") || q.includes("burman")) setActiveKey("coffees");
    else if (q.includes("mognet") || q.includes("superslick")) setActiveKey("mognet");
    else if (q.includes("stellazzio") || q.includes("ophiuchus") || q.includes("ophiucus") || q.includes("hammer")) setActiveKey("stellazzio");
  }

  const summaries = useMemo(() => {
    return COLLECTION_TABS.map((tab) => {
      const record = sideContentRecords.find((item) => item.id === tab.sideContentId);
      const ids = record?.objectiveIds ?? [];
      const done = ids.filter((id) => isObjectiveComplete(id)).length;
      return { ...tab, record, ids, done, total: ids.length };
    });
  }, [isObjectiveComplete]);

  const active = summaries.find((item) => item.key === activeKey) ?? summaries[0];
  const percent = active.total > 0 ? Math.round((active.done / active.total) * 100) : 0;

  const visibleIds = useMemo(() => {
    return active.ids.filter((id) => !hideCompleted || !isObjectiveComplete(id));
  }, [active.ids, hideCompleted, isObjectiveComplete]);

  const handlePillKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = summaries.map((item) => item.key);
    const idx = keys.indexOf(activeKey);
    const nextIdx = event.key === "ArrowRight" || event.key === "ArrowDown"
      ? (idx + 1) % keys.length
      : event.key === "ArrowLeft" || event.key === "ArrowUp"
        ? (idx - 1 + keys.length) % keys.length
        : event.key === "Home" ? 0
          : event.key === "End" ? keys.length - 1
            : null;
    if (nextIdx === null) return;
    event.preventDefault();
    setActiveKey(keys[nextIdx]);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIdx]?.focus();
  };

  return (
    <section className="collections-tracker" aria-label="Iconic FFIX sidequest and collection trackers">
      <div className="collections-pill-bar" role="tablist" aria-label="Select a collection tracker" onKeyDown={handlePillKeyDown}>
        {summaries.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={activeKey === item.key}
            tabIndex={activeKey === item.key ? 0 : -1}
            className={`collections-pill${activeKey === item.key ? " is-active" : ""}${item.done === item.total && item.total > 0 ? " is-complete" : ""}`}
            onClick={() => setActiveKey(item.key)}
          >
            <span>{item.label}</span>
            <span className="collections-pill-count" title="Total quest checklist steps (pickups + milestone turn-ins)">{item.done}/{item.total}</span>
          </button>
        ))}
      </div>

      <div className="collections-panel" role="tabpanel" aria-label={active.label}>
        <div className="collections-panel-head">
          <div>
            <span className="eyebrow">COLLECTION TRACKER · DISCS I–IV</span>
            <h3>{active.label}</h3>
            <p>{active.record ? formatPlayerText(active.record.summary) : active.shortNote}</p>
          </div>
          <div className="collections-meter-box">
            <strong>{active.done} / {active.total} steps ({percent}%)</strong>
            <div className="collections-meter" role="progressbar" aria-label={`${active.label} progress`} aria-valuemin={0} aria-valuemax={Math.max(1, active.total)} aria-valuenow={active.done}>
              <span style={{ width: `${percent}%` }} />
            </div>
            <label className="wt-hide-done-toggle">
              <input type="checkbox" checked={hideCompleted} onChange={(event) => setHideCompleted(event.target.checked)} />
              <span>Hide completed</span>
            </label>
          </div>
        </div>

        <ol className="collections-checklist">
          {visibleIds.map((objectiveId, index) => {
            const objective = objectiveById.get(objectiveId);
            if (!objective) return null;
            const done = isObjectiveComplete(objectiveId);
            const missable = missableByObjectiveId.get(objectiveId);
            const firstChapterId = objective.chapterIds?.[0];
            const firstChapterTitle = firstChapterId ? chapterTitleById.get(firstChapterId) : undefined;
            const laterChapters = (objective.chapterIds ?? []).slice(1).map((id) => chapterTitleById.get(id)).filter(Boolean);
            return (
              <li key={objectiveId} className={`collections-row${done ? " is-complete" : ""}`}>
                <label className="collections-check">
                  <input type="checkbox" checked={done} onChange={() => onToggleObjective(objectiveId)} />
                  <span className="custom-check" aria-hidden="true"><Check size={13} /></span>
                  <span className="collections-row-copy">
                    <span className="collections-row-top">
                      <span className="collections-row-num">{String(index + 1).padStart(2, "0")}</span>
                      <strong>{formatPlayerText(objective.title)}</strong>
                      {missable ? (
                        <span className="wt-badge wt-badge-warn">
                          <AlertTriangle size={10} aria-hidden="true" /> Missable
                        </span>
                      ) : null}
                    </span>
                    <small className="collections-row-meta">
                      {firstChapterTitle ? `Chapter: ${firstChapterTitle}` : "World map / multi-chapter"}
                      {laterChapters.length > 0 ? ` · Also reachable: ${laterChapters.join(", ")}` : ""}
                      {missable ? ` · Cutoff: ${formatPlayerText(missable.deadline)}` : ""}
                    </small>
                  </span>
                </label>
                {firstChapterId ? (
                  <button
                    type="button"
                    className="collections-jump-btn"
                    onClick={() => onOpenChapter(firstChapterId)}
                  >
                    <BookOpen size={13} aria-hidden="true" />
                    <span>Walkthrough</span>
                  </button>
                ) : null}
              </li>
            );
          })}
          {visibleIds.length === 0 ? (
            <li className="collections-empty">All {active.total} steps in {active.label} are marked complete!</li>
          ) : null}
        </ol>
      </div>
    </section>
  );
}
