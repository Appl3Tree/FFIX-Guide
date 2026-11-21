import { Check, ChevronDown, ExternalLink } from "lucide-react";
import { frogCatchingRewards } from "../data/frogCatching";
import { guideAreas, objectives } from "../data/guide";
import { sourceLinks } from "../data/sourceLinks";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";

const sourceById = new Map<string, (typeof sourceLinks)[number]>(sourceLinks.map((source) => [source.id, source] as const));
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
      <p>For future pond growth, leave at least one adult male and one adult female frog, plus the golden frog if one is present. Published route advice differs on clearing the pond; this guide follows the preservation recommendation.</p>
      <div className="frog-catching-note-sources" aria-label="Sources for Frog Catching pond advice">
        {["gamefaqs-frog-catching-71891", "jegged-catching-frogs"].map((sourceId) => {
          const source = sourceById.get(sourceId);
          return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
        })}
      </div>
    </div>

    <ol className="frog-catching-reward-list">
      {profileRewards.map((reward) => {
        const complete = isObjectiveComplete(reward.objectiveId);
        const chapter = chapterById.get(reward.chapterId);
        const rewardSources = [...new Set(reward.sourceIds)];

        return <li className="frog-catching-reward" key={reward.objectiveId}>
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
            <summary>Route and sources <ChevronDown size={14} aria-hidden="true" /></summary>
            <div className="frog-catching-reward-body">
              <p>{reward.detail}</p>
              {chapter && <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>Open {chapter.title} checklist</button>}
              <div className="frog-catching-reward-sources" aria-label={`Sources for ${reward.itemName}`}>
                {rewardSources.map((sourceId) => {
                  const source = sourceById.get(sourceId);
                  return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                })}
              </div>
            </div>
          </details>
        </li>;
      })}
    </ol>
    <p className="frog-catching-reference-note">Rewards and trigger wording follow the cited guides. Release-specific menu behavior and the pond cycle have not been checked in-game.</p>
  </section>;
}
