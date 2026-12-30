import { Check, ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { chocographMapObjectiveId, chocographMaps } from "../data/chocobo";
import { guideAreas, objectives } from "../data/guide";
import { chocographRewardItems, chocographRewardPaths } from "../data/chocographRewardsIndex";
import { tetraMasterCards } from "../data/tetraMasterCards";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";
import { formatPlayerText } from "../lib/playerCopy";
import { objectiveCanonicalChapter } from "../data/walkthroughObjectiveLinks";

const itemById = new Map(chocographRewardItems.map((item) => [item.id, item] as const));

function rewardMapNumber(path: (typeof chocographRewardPaths)[number]) {
  const description = `${path.id} ${path.conditions ?? ""}`;
  const number = description.match(/chocograph\s*#?\s*(\d+)/i)?.[1];
  if (number) return Number(number);
  const lowerDescription = description.toLowerCase();
  return chocographMaps.find((map) => lowerDescription.includes(map.slug))?.number;
}

const itemRewardPaths = chocographRewardPaths;

const chocographRewardIndex = new Map(chocographMaps.map((map) => {
  const cards = tetraMasterCards.filter((card) => {
    const pattern = new RegExp(`chocograph\\s*#?\\s*${map.number}\\b`, "i");
    return [card.firstListedOpportunity.summary, ...(card.additionalOpportunities ?? []).map((opportunity) => opportunity.summary)]
      .some((summary) => pattern.test(summary));
  });

  return [map.number, {
    itemRewards: itemRewardPaths
      .filter((path) => rewardMapNumber(path) === map.number)
      .map((path) => ({ item: itemById.get(path.itemId), quantity: path.quantity }))
      .filter((reward): reward is { item: NonNullable<typeof reward.item>; quantity: number } => reward.item !== undefined),
    cards,
  }] as const;
}));

export function ChocographReference({ profile, onToggleObjective, onOpenChapter, isObjectiveComplete, initialQuery, queryNonce }: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
  initialQuery?: string;
  queryNonce?: number;
}) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  if (queryNonce !== undefined && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    setQuery(initialQuery ?? "");
  }
  const profileMaps = useMemo(() => chocographMaps.filter((map) => {
    const objective = objectives.find((entry) => entry.id === chocographMapObjectiveId(map.number));
    return objective ? objectiveAppliesToProfile(objective, profile) : false;
  }), [profile]);
  const completedMaps = profileMaps.filter((map) => isObjectiveComplete(chocographMapObjectiveId(map.number))).length;
  const filteredMaps = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return profileMaps;
    const mapNumberQuery = normalizedQuery.match(/^#\s*(\d+)$/)?.[1];
    return profileMaps.filter((map) => {
      if (mapNumberQuery && Number(mapNumberQuery) === map.number) return true;
      const rewards = chocographRewardIndex.get(map.number);
      const searchText = [
        map.name,
        String(map.number),
        map.digSite,
        map.digAbility,
        map.treasureLocation,
        map.treasureAbility,
        map.mapClue,
        map.meneHint,
        map.rewardAbility ?? "",
        ...(rewards?.itemRewards.map(({ item }) => item.name) ?? []),
        ...(rewards?.cards.map((card) => card.name) ?? []),
      ].join(" ").toLowerCase();
      return searchText.includes(normalizedQuery);
    });
  }, [profileMaps, query]);
  const normalizedQuery = query.trim().toLowerCase();
  const deepLinkQuery = queryNonce !== undefined && normalizedQuery === initialQuery?.trim().toLowerCase() ? normalizedQuery : "";

  return <section className="chocograph-reference" aria-labelledby="chocograph-reference-heading">
    <div className="chocograph-reference-heading">
      <div>
        <div className="eyebrow">CHOCOBO EXPLORATION · 24 MAPS</div>
        <h2 id="chocograph-reference-heading">Chocograph routes and rewards</h2>
        <p>{completedMaps} of {profileMaps.length} maps marked found. After digging up a map, take Choco to the spot it shows to recover the treasure. Check off all 24 treasures in the walkthrough when you have them.</p>
      </div>
    </div>

    <label className="chocograph-search">
      <Search size={15} aria-hidden="true" />
      <span className="sr-only">Search Chocographs by name, number, location, requirement, clue, reward, or card</span>
      <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search maps, locations, abilities, or rewards" />
    </label>
    <p className="chocograph-result-count" role="status">Showing {filteredMaps.length} of {profileMaps.length} Chocographs.</p>

    <ol className="chocograph-list">
      {filteredMaps.map((map) => {
        const objectiveId = chocographMapObjectiveId(map.number);
        const objective = objectives.find((entry) => entry.id === objectiveId);
        const chapterId = objectiveCanonicalChapter[objectiveId] ?? objective?.chapterIds?.[0];
        const chapter = guideAreas.find((entry) => entry.id === chapterId);
        const rewards = chocographRewardIndex.get(map.number);
        const complete = isObjectiveComplete(objectiveId);
        const openOnNavigation = Boolean(deepLinkQuery) && (filteredMaps.length === 1 || map.name.toLowerCase() === deepLinkQuery);
        const treasureRequirement = formatPlayerText(map.treasureAbility);

        return <li className="chocograph-entry" key={map.number}>
          <div
            className="chocograph-entry-heading"
            onClick={(event) => {
              if (event.target instanceof Element && event.target.closest("button, a, input, label, summary, .chocograph-map-details")) return;
              if (window.getSelection()?.toString()) return;
              onToggleObjective(objectiveId);
            }}
          >
            <label className="chocograph-map-toggle">
              <input type="checkbox" checked={complete} onChange={() => onToggleObjective(objectiveId)} aria-label={`${complete ? "Mark map not found" : "Mark map found"}: Chocograph #${map.number}, ${map.name}`} />
              <span className="custom-check"><Check size={12} /></span>
              <span className="chocograph-map-name"><span className="chocograph-map-number">#{String(map.number).padStart(2, "0")}</span><strong>{map.name}</strong></span>
            </label>
            <details className="chocograph-map-details" key={openOnNavigation ? queryNonce : undefined} open={openOnNavigation || undefined}>
              <summary>Route and rewards <ChevronDown size={15} aria-hidden="true" /></summary>
              <div className="chocograph-map-body">
                <dl className="chocograph-route-facts">
                  <div><dt>Dig up at</dt><dd>{map.digSite}</dd></div>
                  <div><dt>Dig requirement</dt><dd>{map.digAbility === "None" ? "No special Choco ability" : map.digAbility}</dd></div>
                  <div><dt>Treasure location</dt><dd>{formatPlayerText(map.treasureLocation)}</dd></div>
                  {treasureRequirement && <div><dt>Treasure requirement</dt><dd>{treasureRequirement}</dd></div>}
                  <div><dt>Map clue</dt><dd>{map.mapClue}</dd></div>
                  <div><dt>Mene hint</dt><dd>{map.meneHint}</dd></div>
                  {map.rewardAbility && <div><dt>Choco ability reward</dt><dd>{map.rewardAbility}</dd></div>}
                </dl>

                <div className="chocograph-reward-groups">
                  <div className="chocograph-reward-group">
                    <h3>Treasure bundle</h3>
                    {rewards?.itemRewards.length ? <ul>{rewards.itemRewards.map(({ item, quantity }) => <li key={item.id}>{quantity > 1 ? `${quantity} × ` : ""}{item.name}</li>)}</ul> : <p>{map.rewardAbility ? `This treasure grants Choco the ${map.rewardAbility} ability; no separate item bundle is listed.` : "No item bundle is listed for this treasure."}</p>}
                  </div>
                  {rewards?.cards.length ? <div className="chocograph-reward-group"><h3>Card reward</h3><ul>{rewards.cards.map((card) => <li key={card.id}>{card.name} card</li>)}</ul><p>Use the Tetra Master tracker for card ownership progress.</p></div> : null}
                </div>

                {chapter && <div className="chocograph-map-actions">
                  <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>Open {chapter.title} checklist</button>
                </div>}
              </div>
            </details>
          </div>
        </li>;
      })}
    </ol>
    {filteredMaps.length === 0 && <p className="empty-state">No Chocographs match that search.</p>}
  </section>;
}
