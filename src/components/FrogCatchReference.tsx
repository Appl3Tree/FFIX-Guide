import { Check, ChevronDown } from "lucide-react";
import { frogCatchingRewards } from "../data/frogCatching";
import { formatPlayerText } from "../lib/playerCopy";
import { guideAreas, objectives } from "../data/guide";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";

const chapterById = new Map<string, (typeof guideAreas)[number]>(guideAreas.map((chapter) => [chapter.id, chapter] as const));

export function FrogCatchReference({ profile, onToggleObjective, onOpenChapter, isObjectiveComplete }: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
}) {
  const profileRewards = frogCatchingRewards.filter((reward) => {
    const objective = objectives.find((entry) => entry.id === reward.objectiveId);
    return objective ? objectiveAppliesToProfile(objective, profile) : false;
  });
  const completedRewards = profileRewards.filter((reward) => isObjectiveComplete(reward.objectiveId)).length;

  return <section className="frog-catching-reference" aria-labelledby="frog-catching-reference-heading">
    <div className="frog-catching-reference-heading">
      <div>
        <div className="eyebrow">QU'S MARSH · CUMULATIVE REWARDS</div>
        <h2 id="frog-catching-reference-heading">Frog Catching reward ladder</h2>
        <p>{completedRewards} of {profileRewards.length} rewards marked. The count carries across the Qu's Marsh ponds, and each milestone has its own profile progress.</p>
      </div>
    </div>

    <aside className="frog-catching-warning" aria-label="Before catching the 99th frog">
      <strong>Plan the 99th catch</strong>
      <p>Catching frog 99 automatically starts the optional Quale fight at that pond. If you want to choose when it happens, stop at 98, save, and prepare first. Defeating Quale awards the Gastro Fork; the Disc IV stop is a planned route checkpoint, not a game restriction.</p>
    </aside>

    <div className="frog-catching-pond-note">
      <p>For faster pond regrowth, leave at least one adult male, one adult female, and any golden frog in each pond rather than catching every frog.</p>
    </div>

    <ol className="frog-catching-reward-list">
      {profileRewards.map((reward) => {
        const complete = isObjectiveComplete(reward.objectiveId);
        const chapter = chapterById.get(reward.chapterId);
        return <li
          className="frog-catching-reward"
          key={reward.objectiveId}
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("button, a, input, label, summary, .frog-catching-reward-details")) return;
            if (window.getSelection()?.toString()) return;
            onToggleObjective(reward.objectiveId);
          }}
        >
          <label className="frog-catching-reward-toggle">
            <input
              type="checkbox"
              checked={complete}
              onChange={() => onToggleObjective(reward.objectiveId)}
              aria-label={reward.catchCount === 99
                ? "Received Gastro Fork after defeating Quale"
                : `Received ${reward.itemName} after catching ${reward.catchCount} frogs`}
            />
            <span className="custom-check"><Check size={12} /></span>
            <span className="frog-catching-reward-name">
              <strong>{reward.catchCount === 99 ? "99 frogs · Quale victory" : `${reward.catchCount} frogs`}</strong>
              <span>{reward.itemName}</span>
            </span>
          </label>
          <details className="frog-catching-reward-details">
            <summary>Details <ChevronDown size={14} aria-hidden="true" /></summary>
            <div className="frog-catching-reward-body">
              <p>{formatPlayerText(reward.detail)}</p>
              {chapter && <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>Open {chapter.title} checklist</button>}
            </div>
          </details>
        </li>;
      })}
    </ol>
  </section>;
}
