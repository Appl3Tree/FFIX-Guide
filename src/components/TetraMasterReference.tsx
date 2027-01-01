import { Suspense, lazy, useState, type KeyboardEvent } from "react";
import { AlertTriangle, Search } from "lucide-react";
import { missables, objectives } from "../data/guide";

const LazyTetraMasterGuidePanel = lazy(() =>
  import("./TetraMasterGuidePanel").then((module) => ({ default: module.TetraMasterGuidePanel })),
);
import { tetraMasterCards } from "../data/tetraMasterCards";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";
import { formatPlayerText, isInternalProvenanceNote } from "../lib/playerCopy";

export function TetraMasterReference({ profile, onToggleObjective, onOpenChapter, isObjectiveComplete, initialQuery, queryNonce }: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
  initialQuery?: string;
  queryNonce?: number;
}) {
  const isRulesQuery = (initialQuery ?? "").trim().toLowerCase() === "rules";
  const [subView, setSubView] = useState<"collection" | "rules">(() => (isRulesQuery ? "rules" : "collection"));
  const [query, setQuery] = useState(() => (isRulesQuery ? "" : (initialQuery ?? "")));
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  const [cardsOpen, setCardsOpen] = useState(() => !isRulesQuery && (queryNonce !== undefined || Boolean(initialQuery?.trim())));
  if (queryNonce !== undefined && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    if ((initialQuery ?? "").trim().toLowerCase() === "rules") {
      setSubView("rules");
      setQuery("");
    } else {
      setSubView("collection");
      setQuery(initialQuery ?? "");
      setCardsOpen(true);
    }
  }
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
        <p>{heldCards} of 100 card types marked as currently held in this profile. Listed in card-menu order with pickup locations and key opponents.</p>
      </div>
      <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-4.final-preparations")}>Open final collection checkpoint</button>
    </div>
    <div
      className="tetra-master-view-switch"
      role="tablist"
      aria-label="Tetra Master views"
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        const tabs: readonly ("collection" | "rules")[] = ["collection", "rules"];
        const idx = tabs.indexOf(subView);
        const nextIdx =
          event.key === "ArrowRight" || event.key === "ArrowDown"
            ? (idx + 1) % tabs.length
            : event.key === "ArrowLeft" || event.key === "ArrowUp"
              ? (idx - 1 + tabs.length) % tabs.length
              : event.key === "Home"
                ? 0
                : event.key === "End"
                  ? tabs.length - 1
                  : null;
        if (nextIdx === null) return;
        event.preventDefault();
        setSubView(tabs[nextIdx]);
        const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
        buttons[nextIdx]?.focus();
      }}
    >
      <button
        id="tm-subtab-collection"
        type="button"
        role="tab"
        aria-selected={subView === "collection"}
        tabIndex={subView === "collection" ? 0 : -1}
        className={`ffix-mech-filter-btn${subView === "collection" ? " is-active" : ""}`}
        onClick={() => setSubView("collection")}
      >
        Card Collection ({heldCards}/100)
      </button>
      <button
        id="tm-subtab-rules"
        type="button"
        role="tab"
        aria-selected={subView === "rules"}
        tabIndex={subView === "rules" ? 0 : -1}
        className={`ffix-mech-filter-btn${subView === "rules" ? " is-active" : ""}`}
        onClick={() => setSubView("rules")}
      >
        Rules, Card Math &amp; Collector Rank
      </button>
    </div>
    {subView === "rules" ? (
      <Suspense fallback={<p className="reference-loading" role="status">Loading Tetra Master rules &amp; math…</p>}>
        <LazyTetraMasterGuidePanel onOpenChapter={onOpenChapter} />
      </Suspense>
    ) : (
      <>
    {alerts.map(({ card, record }) => {
      const noteText = record.note && !isInternalProvenanceNote(record.note) ? formatPlayerText(record.note) : "";
      return <aside className="tetra-master-card-alert" key={record.id} aria-labelledby={`tetra-master-card-alert-${card.number}`}>
        <div className="tetra-master-card-alert-heading">
          <AlertTriangle size={16} aria-hidden="true" />
          <div><div className="eyebrow">CARD AVAILABILITY</div><h3 id={`tetra-master-card-alert-${card.number}`}>{record.title}</h3></div>
        </div>
        <p>{formatPlayerText(record.consequence)}</p>
        <p className="tetra-master-card-alert-deadline"><strong>Deadline:</strong> {formatPlayerText(record.deadline)}</p>
        <div className="tetra-master-card-alert-actions">
          <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-3.card-tournament")}>Open Treno tournament</button>
          <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-3.desert-palace")}>Find it in Desert Palace</button>
        </div>
        <details>
          <summary>Show recovery details</summary>
          <p>{formatPlayerText(record.action)}</p>
          <p>{formatPlayerText(record.recovery)}</p>
          {noteText && <p className="tetra-master-card-alert-note">{noteText}</p>}
        </details>
      </aside>;
    })}
    <details className="tetra-master-card-disclosure" open={cardsOpen} onToggle={(event) => setCardsOpen(event.currentTarget.open)}>
      <summary><span>Show or update the 100 card types</span><small>{heldCards}/100 held</small></summary>
      <label className="tetra-master-card-search">
        <Search size={15} aria-hidden="true" />
        <span className="sr-only">Search Tetra Master card names, alternate names, numbers, routes, or opponents</span>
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
                {card.sourceAliases && <span className="tetra-master-card-alias">Also known as: {card.sourceAliases.map((alias) => alias.name).join(" · ")}</span>}
                <span className="tetra-master-card-route">{formatPlayerText(card.firstListedOpportunity.summary)} · {card.firstListedOpportunity.availability}</span>
                {(card.additionalOpportunities ?? []).map((opportunity, routeIndex) => <span className="tetra-master-card-route" key={`${card.id}:${opportunity.sourceId}:${opportunity.summary}:${routeIndex}`}>Alternate route: {formatPlayerText(opportunity.summary)} · {opportunity.availability}</span>)}
              </span>
            </label>
          </li>;
        })}
      </ul>
      {filteredCards.length === 0 && <p className="empty-state">No Tetra Master card types match that search.</p>}
      <details className="tetra-master-card-rules">
        <summary>How card ownership and Collector’s Rank work</summary>
        <ul>
          <li>You can hold up to 100 cards at once and bring 5 into any match. Losing a match can cost you a card, so clear a mark if you lose your only copy.</li>
          <li>Collector’s Rank depends on unique card types, unique arrow layouts, and cards reaching X or A power classes.</li>
          <li>For extra copies of airship and transport cards, play the Four-Armed Man at Daguerreo before revealing his identity.</li>
          <li>On original PlayStation hardware, reaching 1,700 Collector’s Rank points can trigger a rank display glitch; stopping at 1,699 avoids it.</li>
          <li>Tetra Master is optional except for the Treno Card Tournament on Disc III — keep a strong five-card hand ready before entering.</li>
        </ul>
      </details>
      <p className="tetra-master-card-note">Mark a card type while you hold at least one copy. Match-win achievements are tracked separately under Achievements.</p>
    </details>
      </>
    )}
  </section>;
}
