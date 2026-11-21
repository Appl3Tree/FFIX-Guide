import { Check, ChevronDown, ExternalLink, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { chocographCatalogSourceIds, chocographMapObjectiveId, chocographMaps } from "../data/chocobo";
import { guideAreas, objectives } from "../data/guide";
import { gameItems, itemAcquisitionPaths } from "../data/items";
import { sourceLinks } from "../data/sourceLinks";
import { tetraMasterCards } from "../data/tetraMasterCards";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";

const itemById = new Map(gameItems.map((item) => [item.id, item] as const));

function rewardMapNumber(path: (typeof itemAcquisitionPaths)[number]) {
  const description = `${path.id} ${path.conditions ?? ""}`;
  const number = description.match(/chocograph\s*#?\s*(\d+)/i)?.[1];
  if (number) return Number(number);
  const lowerDescription = description.toLowerCase();
  return chocographMaps.find((map) => lowerDescription.includes(map.slug))?.number;
}

const itemRewardPaths = itemAcquisitionPaths.filter((path) =>
  path.method === "chocograph" &&
  path.itemId !== "game-item.chocograph-piece" &&
  !path.itemId.startsWith("game-item.chocograph-"),
);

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

const sourceById = new Map(sourceLinks.map((source) => [source.id, source] as const));

export function ChocographReference({ profile, onToggleObjective, onOpenChapter, isObjectiveComplete }: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
}) {
  const [query, setQuery] = useState("");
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

  return <section className="chocograph-reference" aria-labelledby="chocograph-reference-heading">
    <div className="chocograph-reference-heading">
      <div>
        <div className="eyebrow">CHOCOBO EXPLORATION · 24 MAPS</div>
        <h2 id="chocograph-reference-heading">Chocograph routes and rewards</h2>
        <p>{completedMaps} of {profileMaps.length} maps marked found. The map checkbox shares its progress ID with the walkthrough; collecting its separate world-map treasure is covered by the all-24 checkpoint.</p>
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
        const chapterId = objective?.chapterIds?.[0] ?? map.chapterId;
        const chapter = guideAreas.find((entry) => entry.id === chapterId);
        const rewards = chocographRewardIndex.get(map.number);
        const complete = isObjectiveComplete(objectiveId);

        return <li className="chocograph-entry" key={map.number}>
          <div className="chocograph-entry-heading">
            <label className="chocograph-map-toggle">
              <input type="checkbox" checked={complete} onChange={() => onToggleObjective(objectiveId)} aria-label={`${complete ? "Mark map not found" : "Mark map found"}: Chocograph #${map.number}, ${map.name}`} />
              <span className="custom-check"><Check size={12} /></span>
              <span className="chocograph-map-name"><span className="chocograph-map-number">#{String(map.number).padStart(2, "0")}</span><strong>{map.name}</strong></span>
            </label>
            <details className="chocograph-map-details">
              <summary>Route and rewards <ChevronDown size={15} aria-hidden="true" /></summary>
              <div className="chocograph-map-body">
                <dl className="chocograph-route-facts">
                  <div><dt>Dig up at</dt><dd>{map.digSite}</dd></div>
                  <div><dt>Dig requirement</dt><dd>{map.digAbility === "None" ? "No special Choco ability" : map.digAbility}</dd></div>
                  <div><dt>Treasure location</dt><dd>{map.treasureLocation}</dd></div>
                  <div><dt>Treasure requirement</dt><dd>{map.treasureAbility}</dd></div>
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

                <div className="chocograph-map-actions">
                  {chapter && <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>Open {chapter.title} checklist</button>}
                  <div className="chocograph-map-sources" aria-label={`Sources for Chocograph ${map.number}`}>
                    {chocographCatalogSourceIds.map((sourceId) => {
                      const source = sourceById.get(sourceId);
                      return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                    })}
                  </div>
                </div>
              </div>
            </details>
          </div>
        </li>;
      })}
    </ol>
    {filteredMaps.length === 0 && <p className="empty-state">No Chocographs match that search.</p>}
    <p className="chocograph-reference-note">Location wording follows published route landmarks; none of these records claims exact world-map coordinates or release-by-release menu verification.</p>
  </section>;
}
