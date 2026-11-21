import { Suspense, lazy, useState } from "react";
import { AlertTriangle, Archive, ArrowDownToLine, ArrowUpFromLine, ChevronDown, ExternalLink, Search } from "lucide-react";
import { PageHeading } from "./PageHeading";
import { characterCommandReference } from "../data/characterCommands";
import { tetraMasterCards } from "../data/tetraMasterCards";
import { missables, objectives, referenceInventory, sideContentInventory } from "../data/guide";
import { sourceLinks } from "../data/sourceLinks";
import { objectiveAppliesToProfile, type PlaythroughProfile } from "../domain/progress";
import type { AppView } from "../domain/navigation";

const LazyItemAbilityReference = lazy(() => import("./ItemAbilityReference"));
const LazyChocographReference = lazy(() => import("./ChocographReference").then((module) => ({ default: module.ChocographReference })));
const LazySummonReference = lazy(() => import("./SummonReference").then((module) => ({ default: module.SummonReference })));
const LazyFrogCatchReference = lazy(() => import("./FrogCatchReference").then((module) => ({ default: module.FrogCatchReference })));
const LazyEnemyReference = lazy(() => import("./EnemyReference").then((module) => ({ default: module.EnemyReference })));

const partialReferenceSections = new Set([
  "Enemies and variants",
  "Bosses",
  "Items and equipment",
  "Abilities and equipment sources",
  "Blue Magic",
  "Summons",
  "Frog Catching",
  "Synthesis",
  "Treasures and field pickups",
  "ATEs",
  "Achievements",
  "Locations and encounters",
]);

export function ReferenceView({ profile, profileCount, profileMessage, onExport, onImport, onToggleObjective, onOpenChapter, onNavigate, isObjectiveComplete }: {
  profile: PlaythroughProfile;
  profileCount: number;
  profileMessage: string;
  onExport: () => void;
  onImport: () => void;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  onNavigate: (view: AppView) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
}) {
  const [cardQuery, setCardQuery] = useState("");
  const [enemyReferenceLoaded, setEnemyReferenceLoaded] = useState(false);
  const [itemReferenceLoaded, setItemReferenceLoaded] = useState(false);
  const [chocographReferenceLoaded, setChocographReferenceLoaded] = useState(false);
  const [summonReferenceLoaded, setSummonReferenceLoaded] = useState(false);
  const [frogCatchReferenceLoaded, setFrogCatchReferenceLoaded] = useState(false);
  const [abilityReferenceLoaded, setAbilityReferenceLoaded] = useState(false);
  const tetraMasterCardsForProfile = tetraMasterCards.filter((card) => {
    const objective = objectives.find((entry) => entry.id === card.objectiveId);
    return objective ? objectiveAppliesToProfile(objective, profile) : false;
  });
  const tetraMasterCardAlerts = tetraMasterCards.flatMap((card) => (card.missableIds ?? []).flatMap((missableId) => {
    const record = missables.find((entry) => entry.id === missableId);
    return record && !isObjectiveComplete(card.objectiveId) ? [{ card, record }] : [];
  }));
  const filteredTetraMasterCards = tetraMasterCardsForProfile.filter((card) => {
    const query = cardQuery.trim().toLowerCase();
    const routeText = [
      card.firstListedOpportunity.summary,
      card.firstListedOpportunity.availability,
      ...(card.additionalOpportunities ?? []).flatMap((opportunity) => [opportunity.summary, opportunity.availability]),
      ...(card.sourceAliases ?? []).map((alias) => alias.name),
    ].join(" ").toLowerCase();
    return !query || card.name.toLowerCase().includes(query) || String(card.number).includes(query) || routeText.includes(query);
  });
  const heldTetraMasterCards = tetraMasterCardsForProfile.filter((card) => isObjectiveComplete(card.objectiveId)).length;
  return (
    <>
      <PageHeading eyebrow="SYSTEMS & DATA" title="Reference" lead="Browse the source-linked combat and collection records now available." />
      <details className="enemy-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setEnemyReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="enemy-reference-index-heading">
            <div className="eyebrow">BESTIARY · PARTIAL COVERAGE</div>
            <h2 id="enemy-reference-index-heading">Bestiary</h2>
            <p>Open to load source-linked enemy, boss, friendly encounter, loot, and preparation records.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {enemyReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading enemy and encounter records…</p>}>
          <LazyEnemyReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} onNavigate={onNavigate} isObjectiveComplete={isObjectiveComplete} />
        </Suspense>}
      </details>
      <details className="item-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setItemReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="item-reference-index-heading">
            <div className="eyebrow">ITEM CATALOG · ACQUISITION ROUTES · SOURCE-SPECIFIC TARGETS</div>
            <h2 id="item-reference-index-heading">Items and equipment</h2>
            <p>Open to load the searchable item catalog, acquisition routes, and source-specific inventory targets.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {itemReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading item catalog…</p>}>
          <LazyItemAbilityReference section="items" profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} />
        </Suspense>}
      </details>
      <details className="chocograph-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setChocographReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="chocograph-reference-index-heading">
            <div className="eyebrow">CHOCOBO EXPLORATION · MAPS · TREASURE ROUTES</div>
            <h2 id="chocograph-reference-index-heading">Chocographs</h2>
            <p>Open to search all 24 maps, their Choco requirements, treasure locations, reward bundles, and shared walkthrough progress.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {chocographReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading Chocograph routes…</p>}>
          <LazyChocographReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} isObjectiveComplete={isObjectiveComplete} />
        </Suspense>}
      </details>
      <details className="summon-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setSummonReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="summon-reference-index-heading">
            <div className="eyebrow">DAGGER · EIKO · EIDOLON MASTERY</div>
            <h2 id="summon-reference-index-heading">Summons</h2>
            <p>Open to search the 12 indexed Eidolons, their learning items, AP and MP requirements, effects, acquisition routes, and citations.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {summonReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading summon index…</p>}>
          <LazySummonReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} />
        </Suspense>}
      </details>
      <details className="frog-catching-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setFrogCatchReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="frog-catching-reference-index-heading">
            <div className="eyebrow">QU'S MARSH · FROG REWARDS · QUALE CHECKPOINT</div>
            <h2 id="frog-catching-reference-index-heading">Frog Catching</h2>
            <p>Track cumulative reward milestones and the separate Gastro Fork reward for defeating Quale.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {frogCatchReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading Frog Catching rewards…</p>}>
          <LazyFrogCatchReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} isObjectiveComplete={isObjectiveComplete} />
        </Suspense>}
      </details>
      <details className="equipment-ability-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setAbilityReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="equipment-ability-index-heading">
            <div className="eyebrow">CHARACTER MASTERY · EQUIPMENT SOURCES · PARTIAL COVERAGE</div>
            <h2 id="equipment-ability-index-heading">Ability reference</h2>
            <p>Open to load character mastery, equipment learning sources, route suggestions, and Quina’s Blue Magic.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {abilityReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading ability reference…</p>}>
          <LazyItemAbilityReference section="abilities" profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} />
        </Suspense>}
      </details>
      <section className="character-command-index" aria-labelledby="character-command-index-heading">
        <div className="character-command-index-heading">
          <div className="eyebrow">CHARACTER COMMANDS · TRANCE · PLAYSTATION REFERENCE</div>
          <h2 id="character-command-index-heading">Character commands and Trance</h2>
          <p>{characterCommandReference.length} playable characters have their command sets and Trance behavior indexed. Zidane’s eight Dyne techniques also show their paired Skill, MP cost, and damage multiplier.</p>
        </div>
        <div className="character-command-index-list">
          {characterCommandReference.map((entry) => (
            <details className="character-command-entry" key={entry.id}>
              <summary>
                <span className="character-command-name"><strong>{entry.character}</strong><small>{entry.commands.join(" · ")} · Trance: {entry.trance.name}</small></span>
                <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
              </summary>
              <div className="character-command-detail">
                <p><strong>Commands</strong><span>{entry.commands.join(" · ")}</span></p>
                {entry.commandConditions && Object.entries(entry.commandConditions).map(([command, condition]) => (
                  <p key={command}><strong>{command} condition</strong><span>{condition}</span></p>
                ))}
                {entry.additionalCommandUsers && Object.entries(entry.additionalCommandUsers).map(([command, characters]) => (
                  <p key={command}><strong>{command}</strong><span>Also available to temporary characters: {characters.join(", ")}.</span></p>
                ))}
                <p><strong>Trance · {entry.trance.name}{entry.trance.replacesCommand ? ` replaces ${entry.trance.replacesCommand}` : ""}</strong><span>{entry.trance.effect}</span></p>
                {entry.trance.techniques && <div className="character-trance-table-wrap"><table className="character-trance-table">
                  <caption className="sr-only">Zidane's Dyne techniques, paired Skill abilities, MP costs, and effects</caption>
                  <thead><tr><th scope="col">Dyne</th><th scope="col">Skill needed</th><th scope="col">MP</th><th scope="col">Effect</th></tr></thead>
                  <tbody>{entry.trance.techniques.map((technique) => <tr key={technique.name}>
                    <th scope="row">{technique.name}</th><td>{technique.requiresSkill}</td><td>{technique.mpCost}</td><td>{technique.effect}</td>
                  </tr>)}</tbody>
                </table></div>}
                <div className="character-command-sources">
                  {entry.sourceIds.map((sourceId) => {
                    const source = sourceLinks.find((item) => item.id === sourceId);
                    return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                  })}
                </div>
              </div>
            </details>
          ))}
        </div>
        <p className="equipment-ability-index-note">This index documents command assignment and Trance behavior from the original PlayStation guide. The detailed action abilities, learned-from equipment, AP requirements, and version-specific behavior remain incomplete; the Steal note also preserves the guide’s three temporary users.</p>
      </section>
      {tetraMasterCardsForProfile.length > 0 && <section className="tetra-master-card-index" aria-labelledby="tetra-master-card-index-heading">
        <div className="tetra-master-card-heading">
          <div>
            <div className="eyebrow">TETRA MASTER · COLLECTION TRACKER</div>
            <h2 id="tetra-master-card-index-heading">Tetra Master card collection</h2>
            <p>{heldTetraMasterCards} of 100 card types marked as currently held in this profile. The index follows card-menu order; rows show each card's first FAQ entry and all other entries where crosswalked. The PlayStation FAQ marks Save the Queen's Tot entry “[no cards]”; it is preserved for context, not as a card source.</p>
          </div>
          <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-4.final-preparations")}>Open final collection checkpoint</button>
        </div>
        <div className="tetra-master-card-sources" aria-label="Tetra Master sources">
          {["gamefaqs-card-locations-24067", "rpgclassics-tetra-master", "gamefaqs-tetra-master-71891"].map((sourceId) => {
            const source = sourceLinks.find((item) => item.id === sourceId);
            return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
          })}
        </div>
        {tetraMasterCardAlerts.map(({ card, record }) => <aside className="tetra-master-card-alert" key={record.id} aria-labelledby={`tetra-master-card-alert-${card.number}`}>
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
          <summary><span>Show or update the 100 card types</span><small>{heldTetraMasterCards}/100 held</small></summary>
          <label className="tetra-master-card-search">
            <Search size={15} aria-hidden="true" />
            <span className="sr-only">Search Tetra Master card names, source spellings, numbers, routes, or opponents</span>
            <input type="search" value={cardQuery} onChange={(event) => setCardQuery(event.target.value)} placeholder="Search card, alias, opponent, or area" />
          </label>
          <ul className="tetra-master-card-list">
            {filteredTetraMasterCards.map((card) => {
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
          {filteredTetraMasterCards.length === 0 && <p className="empty-state">No Tetra Master card types match that search.</p>}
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
          <p className="tetra-master-card-note">Mark a type only while you hold at least one copy. Cards can change owners in matches, so clear a mark if you lose the card. The first route listed is not always the earliest by disc; separately highlighted routes correct known ordering gaps, but the index is not yet an exhaustive route list and does not verify live opponent availability. This tracker covers card types, not randomized stats, arrow layouts, lifetime pickups, or Collector’s Rank. Modern-release behavior still needs review, and card-match achievements are tracked separately from this 100-type collection.</p>
        </details>
      </section>}
      <section className="reference-coverage" aria-label="Reference database inventory">
        {referenceInventory.map((item, index) => {
          const partial = partialReferenceSections.has(item);
          return <div key={item} className="reference-row"><span className="reference-index">{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong><span className="status-label"><span className={`state-dot ${partial ? "partial" : "planned"}`} />{partial ? "Partial" : "Planned"}</span></div>;
        })}
      </section>
      <section className="data-principles">
        <div><div className="eyebrow">CONTENT RELATIONSHIPS</div><h2>One objective, one progress ID.</h2><p>Walkthrough checklists and global reference trackers will point to the same stable objective IDs. Updating chapter text will not reset saved progress.</p></div>
        <div className="profile-backup-panel"><div className="backup-heading"><Archive size={17} /><div><strong>Progress backup</strong><span>{profileCount} profile{profileCount === 1 ? "" : "s"} · local export available</span></div></div><div className="backup-actions"><button className="secondary-button" onClick={onExport}><ArrowDownToLine size={15} /> Export all</button><button className="secondary-button" onClick={onImport}><ArrowUpFromLine size={15} /> Restore backup</button></div><span className="sr-only" aria-live="polite">{profileMessage}</span></div>
      </section>
      <div className="inventory-strip"><strong>Side-content inventory seed</strong><span>{sideContentInventory.length} activity headings identified for later verification.</span></div>
    </>
  );
}
