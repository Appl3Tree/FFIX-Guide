import { useState } from "react";
import { AlertTriangle, ExternalLink, Search } from "lucide-react";
import { missables, objectives } from "../data/guide";
import { sourceLinks } from "../data/sourceLinks";
import { tetraMasterCards } from "../data/tetraMasterCards";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";

export function TetraMasterReference({ profile, onToggleObjective, onOpenChapter, isObjectiveComplete }: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
}) {
  const [query, setQuery] = useState("");
  const cardsForProfile = tetraMasterCards.filter((card) => {
    const objective = objectives.find((entry) => entry.id === card.objectiveId);
    return objective ? objectiveAppliesToProfile(objective, profile) : false;
  });
  const alerts = tetraMasterCards.flatMap((card) => (card.missableIds ?? []).flatMap((missableId) => {
    const record = missables.find((entry) => entry.id === missableId);
    return record && !isObjectiveComplete(card.objectiveId) ? [{ card, record }] : [];
  }));
  const normalizedQuery = query.trim().toLowerCase();
  const filteredCards = cardsForProfile.filter((card) => {
    const routeText = [
      card.firstListedOpportunity.summary,
      card.firstListedOpportunity.availability,
      ...(card.additionalOpportunities ?? []).flatMap((opportunity) => [opportunity.summary, opportunity.availability]),
      ...(card.sourceAliases ?? []).map((alias) => alias.name),
    ].join(" ").toLowerCase();
    return !normalizedQuery || card.name.toLowerCase().includes(normalizedQuery) || String(card.number).includes(normalizedQuery) || routeText.includes(normalizedQuery);
  });
  const heldCards = cardsForProfile.filter((card) => isObjectiveComplete(card.objectiveId)).length;

  return <section className="tetra-master-card-index" aria-labelledby="tetra-master-card-index-heading">
    <div className="tetra-master-card-heading">
      <div>
        <div className="eyebrow">TETRA MASTER · COLLECTION TRACKER</div>
        <h2 id="tetra-master-card-index-heading">Tetra Master card collection</h2>
        <p>{heldCards} of 100 card types marked as currently held in this profile. The index follows card-menu order; rows show each card's first FAQ entry and all other entries where crosswalked. The PlayStation FAQ marks Save the Queen's Tot entry “[no cards]”; it is preserved for context, not as a card source.</p>
      </div>
      <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-4.final-preparations")}>Open final collection checkpoint</button>
    </div>
    <div className="tetra-master-card-sources" aria-label="Tetra Master sources">
      {["gamefaqs-card-locations-24067", "rpgclassics-tetra-master", "gamefaqs-tetra-master-71891"].map((sourceId) => {
        const source = sourceLinks.find((item) => item.id === sourceId);
        return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
      })}
    </div>
    {alerts.map(({ card, record }) => <aside className="tetra-master-card-alert" key={record.id} aria-labelledby={`tetra-master-card-alert-${card.number}`}>
      <div className="tetra-master-card-alert-heading">
        <AlertTriangle size={16} aria-hidden="true" />
        <div><div className="eyebrow">CARD AVAILABILITY</div><h3 id={`tetra-master-card-alert-${card.number}`}>{record.title}</h3></div>
      </div>
      <p>{record.consequence}</p>
      <p className="tetra-master-card-alert-deadline"><strong>Last documented window:</strong> {record.deadline}</p>
      <div className="tetra-master-card-alert-actions">
        <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-3.card-tournament")}>Open Treno tournament</button>
        <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-3.desert-palace")}>Open Desert Palace fallback</button>
      </div>
      <details>
        <summary>Show recovery details and sources</summary>
        <p>{record.action}</p>
        <p>{record.recovery}</p>
        {record.note && <p className="tetra-master-card-alert-note">{record.note}</p>}
        <div className="tetra-master-card-alert-sources">
          {record.sourceIds.map((sourceId) => {
            const source = sourceLinks.find((item) => item.id === sourceId);
            return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
          })}
        </div>
      </details>
    </aside>)}
    <details className="tetra-master-card-disclosure">
      <summary><span>Show or update the 100 card types</span><small>{heldCards}/100 held</small></summary>
      <label className="tetra-master-card-search">
        <Search size={15} aria-hidden="true" />
        <span className="sr-only">Search Tetra Master card names, source spellings, numbers, routes, or opponents</span>
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search card, alias, opponent, or area" />
      </label>
      <ul className="tetra-master-card-list">
        {filteredCards.map((card) => {
          const held = isObjectiveComplete(card.objectiveId);
          return <li className="tetra-master-card-row" key={card.id}>
            <label>
              <input type="checkbox" checked={held} onChange={() => onToggleObjective(card.objectiveId)} aria-label={`${held ? "Mark as not held" : "Mark as currently held"}: ${card.name}`} />
              <span className="tetra-master-card-number">{String(card.number).padStart(3, "0")}</span>
              <span className="tetra-master-card-entry">
                <span className="tetra-master-card-name">{card.name}</span>
                {card.sourceAliases && <span className="tetra-master-card-alias">Source spellings: {card.sourceAliases.map((alias) => alias.name).join(" · ")}</span>}
                <span className="tetra-master-card-route">{card.firstListedOpportunity.summary} · {card.firstListedOpportunity.availability}</span>
                {(card.additionalOpportunities ?? []).map((opportunity, routeIndex) => <span className="tetra-master-card-route" key={`${card.id}:${opportunity.sourceId}:${opportunity.summary}:${routeIndex}`}>Other source-listed route: {opportunity.summary} · {opportunity.availability}</span>)}
              </span>
            </label>
          </li>;
        })}
      </ul>
      {filteredCards.length === 0 && <p className="empty-state">No Tetra Master card types match that search.</p>}
      <details className="tetra-master-card-rules">
        <summary>How card ownership and collection rank work</summary>
        <ul>
          <li>Players carry up to 100 cards, but only five are taken into a match. Winning can transfer an opposing card, so a won card is not guaranteed to remain yours.</li>
          <li>Card types are only one part of Collector’s Rank. Unique arrow layouts and cards that reach X or A power classes add separate rank points; those randomized or usage-based properties are outside this checklist.</li>
          <li>For advanced duplicate-card collecting, the original PlayStation guide says transport cards can be found through Hot &amp; Cold, while the Four-Armed Man at Daguerreo is the repeat source for extra copies of most of them. Challenge him for any needed copies before revealing his identity; the guide lists Invincible and Viltgance as exceptions. This route is not needed to collect one of each type.</li>
          <li>The same PlayStation guide warns that a 1,700-point Collector’s Rank triggers a display glitch and recommends stopping at 1,699. That behavior has not been checked on modern releases.</li>
          <li>Tetra Master is optional except for one story progression match. Keep a usable five-card hand before that section; the linked rules guides explain the board, battle order, and combo risk.</li>
        </ul>
      </details>
      <p className="tetra-master-card-note">Mark a type only while you hold at least one copy. Cards can change owners in matches, so clear a mark if you lose the card. The first route listed is not always the earliest by disc; separately highlighted routes correct known ordering gaps and cover key pickups and opponents across all 100 card types without enumerating every random player match or verifying live opponent availability. This tracker covers card types, not randomized stats, arrow layouts, lifetime pickups, or Collector’s Rank. Modern-release Collector’s Rank behavior has not been directly gameplay-tested, and card-match achievements are tracked separately from this 100-type collection.</p>
    </details>
  </section>;
}
