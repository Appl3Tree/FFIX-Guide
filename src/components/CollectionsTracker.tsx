import { useMemo, useState, type KeyboardEvent, type MouseEvent } from "react";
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

const COLLECTION_QUICK_HINTS: Record<string, string> = {
  // Stellazzio Coins & milestones
  "disc-1.village-of-dali.aries-stellazzio": "1st coin · 1 coin → 1,000 Gil",
  "disc-1.burmecia.cancer-stellazzio": "2nd coin · 2 coins → Phoenix Pinion",
  "disc-2.journey-to-treno.scorpio-stellazzio": "3rd coin · 3 coins → 2,000 Gil",
  "disc-2.treno.gemini-stellazzio": "4th coin · 4 coins → Blood Sword",
  "disc-2.treno.taurus-stellazzio": "5th coin · 5 coins → 5,000 Gil",
  "disc-2.treno.stellazzio-rewards": "Milestones: 1k · Phoenix Pinion · 2k · Blood Sword · 5k · Elixir · 10k · Black Belt · 20k · Rosetta Ring · 30k · Robe of Lords",
  "disc-2.magdalene-forest.virgo-stellazzio": "6th coin · 6 coins → Elixir",
  "disc-2.madain-sari.libra-stellazzio": "7th coin · 7 coins → 10,000 Gil",
  "disc-3.the-home-front.leo-stellazzio": "8th coin · 8 coins → Black Belt",
  "disc-3.the-aftermath.sagittarius": "9th coin · 9 coins → 20,000 Gil",
  "disc-3.aerial-exploration.rosetta-ring-stellazzio": "10 coins → Rosetta Ring (Reflectx2, Level Up, Concentrate)",
  "disc-3.aerial-exploration.capricorn-stellazzio": "10th coin · 10 coins → Rosetta Ring",
  "disc-3.ipsens-castle.aquarius-stellazzio": "11th coin · 11 coins → 30,000 Gil",
  "disc-4.return-to-gaia.pisces-stellazzio": "12th coin · 12 coins → Robe of Lords",
  "disc-4.return-to-gaia.ophiucus-stellazzio": "13th coin · Quan's Dwelling (Scorpio's old spot)",
  "disc-4.return-to-gaia.hammer-reward": "13 coins → Unique Hammer (Tin Armor synth OR bonus ending scene)",
  "disc-4.final-preparations.hammer-ending": "Keep Hammer in inventory through final battle for extra scene",
  // Friendly Creatures (exact gift + AP + item reward)
  "disc-1.ice-cavern.mu-friendly-monster": "Give 1 Ore → 10 AP + Potion",
  "disc-2.journey-to-treno.friendly-ghost": "Give 1 Ore → 10 AP + Hi-Potion",
  "disc-2.outer-continent.friendly-ladybug": "Give 2 Ore → 20 AP + Ether",
  "disc-2.conde-petie-mountain-path.friendly-yeti": "Give 2 Ore → 20 AP + Elixir",
  "disc-2.journey-to-iifa-tree.nymph": "Give 3 Ore → 30 AP + Emerald (save for Jabberwock)",
  "disc-3.forgotten-continent.jabberwock": "Give 1 Emerald → 40 AP + Moonstone (save for Feather Circle)",
  "disc-3.lost-continent.feather-circle": "Give 1 Moonstone → 30 AP + Lapis Lazuli (save for Garuda)",
  "disc-3.aerial-exploration.garuda": "Give 1 Lapis Lazuli → 40 AP + Diamond (save for Yan)",
  "disc-3.aerial-exploration.friendly-yan": "Give 1 Diamond → 50 AP + Rosetta Ring + weakens Ozma",
  // Stiltzkin's 8 bundles
  "disc-1.burmecia.stiltzkin-1": "333 Gil · Soft, Hi-Potion, Ether",
  "disc-2.cleyra.stiltzkin-2": "444 Gil · Hi-Potion, Ether, Phoenix Pinion",
  "disc-2.fossil-roo.stiltzkin-3": "555 Gil · Phoenix Pinion, Remedy, Ether",
  "disc-2.conde-petie-mountain-path.stiltzkin-4": "666 Gil · Magic Tag, Tent, Ether",
  "disc-3.the-home-front.stiltzkin-5": "777 Gil · Phoenix Pinion, Hi-Potion, Elixir",
  "disc-3.forgotten-continent.stiltzkin-6": "888 Gil · Hi-Potion, Emerald, Elixir",
  "disc-3.portal-to-another-world.stiltzkin-7": "2,222 Gil · Diamond, Ether, Elixir",
  "disc-4.return-to-gaia.stiltzkin-eighth-bundle": "5,555 Gil · Moonstone, Ruby, Elixir (Alexandria Steeple)",
  "disc-4.return-to-gaia.stiltzkin-ribbon": "Talk to Stiltzkin again after bundle #8 → Ribbon",
  // Morrid's Coffees
  "disc-1.ice-cavern.morrid-coffee-start": "Observatory Mountain shack outside Dali",
  "disc-1.exploring-lindblum-kingdom.moccha-coffee": "Spring beside Bohden Arch (South Gate)",
  "disc-2.madain-sari.kirman-coffee": "Corner of Eiko's kitchen",
  "disc-3.card-tournament.dali-detour": "Mayor's House (Key) → Windmill chest (Burman Coffee)",
  "disc-3.preparing-to-leave.morrid-coffees": "Reward: Mini Prima-Vista (deliver before Shimmering Island)",
};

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
            const quickHint = COLLECTION_QUICK_HINTS[objectiveId];
            const handleRowClick = (event: MouseEvent<HTMLLIElement>) => {
              if (event.target instanceof Element && event.target.closest("button, a, input, label, summary")) return;
              if (window.getSelection()?.toString()) return;
              onToggleObjective(objectiveId);
            };
            return (
              <li key={objectiveId} className={`collections-row${done ? " is-complete" : ""}`} onClick={handleRowClick}>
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
                    {quickHint ? <small className="collections-row-hint">{quickHint}</small> : null}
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
