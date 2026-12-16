import { Suspense, lazy, useState } from "react";
import { Archive, ArrowDownToLine, ArrowUpFromLine, ChevronDown, ExternalLink } from "lucide-react";
import { PageHeading } from "./PageHeading";
import { characterCommandReference } from "../data/characterCommands";
import { referenceInventory, sideContentInventory } from "../data/guide";
import { sourceLinks } from "../data/sourceLinks";
import type { PlaythroughProfile } from "../domain/progress";
import type { AppView } from "../domain/navigation";

const LazyItemAbilityReference = lazy(() => import("./ItemAbilityReference"));
const LazyAbilityReference = lazy(() => import("./AbilityReference"));
const LazyChocographReference = lazy(() => import("./ChocographReference").then((module) => ({ default: module.ChocographReference })));
const LazySummonReference = lazy(() => import("./SummonReference").then((module) => ({ default: module.SummonReference })));
const LazyFrogCatchReference = lazy(() => import("./FrogCatchReference").then((module) => ({ default: module.FrogCatchReference })));
const LazyEnemyReference = lazy(() => import("./EnemyReference").then((module) => ({ default: module.EnemyReference })));
const LazyTetraMasterReference = lazy(() => import("./TetraMasterReference").then((module) => ({ default: module.TetraMasterReference })));
const LazySideContentReference = lazy(() => import("./SideContentReference").then((module) => ({ default: module.SideContentReference })));
const LazySynthesisReference = lazy(() => import("./SynthesisReference").then((module) => ({ default: module.SynthesisReference })));
const LazyShopReference = lazy(() => import("./ShopReference").then((module) => ({ default: module.ShopReference })));
const LazyTreasureReference = lazy(() => import("./TreasureReference").then((module) => ({ default: module.TreasureReference })));
const LazyRagtimeReference = lazy(() => import("./RagtimeReference").then((module) => ({ default: module.RagtimeReference })));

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
  const [enemyReferenceLoaded, setEnemyReferenceLoaded] = useState(false);
  const [itemReferenceLoaded, setItemReferenceLoaded] = useState(false);
  const [chocographReferenceLoaded, setChocographReferenceLoaded] = useState(false);
  const [summonReferenceLoaded, setSummonReferenceLoaded] = useState(false);
  const [frogCatchReferenceLoaded, setFrogCatchReferenceLoaded] = useState(false);
  const [abilityReferenceLoaded, setAbilityReferenceLoaded] = useState(false);
  const [tetraMasterReferenceLoaded, setTetraMasterReferenceLoaded] = useState(false);
  const [sideContentReferenceLoaded, setSideContentReferenceLoaded] = useState(false);
  const [synthesisReferenceLoaded, setSynthesisReferenceLoaded] = useState(false);
  const [shopReferenceLoaded, setShopReferenceLoaded] = useState(false);
  const [treasureReferenceLoaded, setTreasureReferenceLoaded] = useState(false);
  const [ragtimeReferenceLoaded, setRagtimeReferenceLoaded] = useState(false);
  return (
    <>
      <PageHeading eyebrow="SYSTEMS & DATA" title="Reference" lead="Browse all source-linked combat, equipment, synthesis, ability, and collection databases." />
      <details className="enemy-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setEnemyReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="enemy-reference-index-heading">
            <div className="eyebrow">BESTIARY · 199 RECORDS · 256 ENCOUNTERS</div>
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
            <div className="eyebrow">ITEM CATALOG · 341 ITEMS · 2,495 ROUTES</div>
            <h2 id="item-reference-index-heading">Items and equipment</h2>
            <p>Open to load the searchable item catalog, acquisition routes, and source-specific inventory targets.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {itemReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading item catalog…</p>}>
          <LazyItemAbilityReference onOpenChapter={onOpenChapter} />
        </Suspense>}
      </details>
      <details className="synthesis-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setSynthesisReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="synthesis-reference-index-heading">
            <div className="eyebrow">SYNTHESIS · 64 RECIPES · DISC I–IV SHOPS</div>
            <h2 id="synthesis-reference-index-heading">Synthesis recipes</h2>
            <p>Open to search every synthesis formula by crafted item, ingredient, Gil fee, or shop hub.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {synthesisReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading synthesis recipes…</p>}>
          <LazySynthesisReference onOpenChapter={onOpenChapter} />
        </Suspense>}
      </details>
      <details className="shop-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setShopReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="synthesis-reference-index-heading">
            <div className="eyebrow">SHOPS &amp; AUCTION · DISC I–IV STOCK</div>
            <h2 id="shop-reference-index-heading">Shops, Mogshops &amp; Treno Auction</h2>
            <p>Open to browse every shop inventory, Moogle stock window, and Treno Auction lot with prices and disc cutoffs.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {shopReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading shop &amp; auction directory…</p>}>
          <LazyShopReference onOpenChapter={onOpenChapter} />
        </Suspense>}
      </details>
      <details className="treasure-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setTreasureReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="synthesis-reference-index-heading">
            <div className="eyebrow">TREASURES &amp; PICKUPS · STORY ORDER</div>
            <h2 id="treasure-reference-index-heading">Chests &amp; field pickups</h2>
            <p>Open to browse every modeled chest, fixed pickup, and hidden exclamation-mark field item by chapter and disc.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {treasureReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading treasure &amp; pickup directory…</p>}>
          <LazyTreasureReference onOpenChapter={onOpenChapter} />
        </Suspense>}
      </details>
      <details className="ragtime-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setRagtimeReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="synthesis-reference-index-heading">
            <div className="eyebrow">RAGTIME MOUSE · 16 STATEMENTS · LIVE KEY</div>
            <h2 id="ragtime-reference-index-heading">Ragtime Mouse quiz answer key</h2>
            <p>Open for instant True (O) / False (X) lookup and live profile tracking across all 16 quiz statements.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {ragtimeReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading Ragtime Mouse quiz key…</p>}>
          <LazyRagtimeReference onToggleObjective={onToggleObjective} isObjectiveComplete={isObjectiveComplete} />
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
            <div className="eyebrow">CHARACTER MASTERY · 422 EQUIPMENT CLAIMS · BLUE MAGIC</div>
            <h2 id="equipment-ability-index-heading">Ability reference</h2>
            <p>Open to load character mastery, equipment learning sources, route suggestions, and Quina’s Blue Magic.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {abilityReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading ability reference…</p>}>
          <LazyAbilityReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} />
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
        <p className="equipment-ability-index-note">This index documents command assignment and Trance behavior from the original PlayStation guide; the Steal note preserves the guide’s three temporary users. See the Ability reference above for modeled action abilities, learning equipment, AP requirements, and Blue Magic; current-release and version-specific behavior remain unverified.</p>
      </section>
      <details className="tetra-master-card-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setTetraMasterReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="tetra-master-card-heading">
            <div className="eyebrow">TETRA MASTER · COLLECTION TRACKER</div>
            <h2 id="tetra-master-card-index-heading">Tetra Master card collection</h2>
            <p>Open to load the 100-card source route catalog, profile marks, and availability warnings.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {tetraMasterReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading Tetra Master card routes…</p>}>
          <LazyTetraMasterReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} isObjectiveComplete={isObjectiveComplete} />
        </Suspense>}
      </details>
      <section className="reference-coverage" aria-label="Reference database inventory">
        {referenceInventory.map((item, index) => (
          <div key={item} className="reference-row"><span className="reference-index">{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong><span className="status-label"><span className="state-dot partial" />Source-checked</span></div>
        ))}
      </section>
      <section className="data-principles">
        <div><div className="eyebrow">CONTENT RELATIONSHIPS</div><h2>One objective, one progress ID.</h2><p>Walkthrough checklists and global reference trackers point to the same stable objective IDs. Updating chapter text will not reset saved progress.</p></div>
        <div className="profile-backup-panel"><div className="backup-heading"><Archive size={17} /><div><strong>Progress backup</strong><span>{profileCount} profile{profileCount === 1 ? "" : "s"} · local export available</span></div></div><div className="backup-actions"><button className="secondary-button" onClick={onExport}><ArrowDownToLine size={15} /> Export all</button><button className="secondary-button" onClick={onImport}><ArrowUpFromLine size={15} /> Restore backup</button></div><span className="sr-only" aria-live="polite">{profileMessage}</span></div>
      </section>
      <details className="side-content-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setSideContentReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="side-content-reference-index-heading">
            <div className="eyebrow">SIDEQUESTS · MINIGAMES · OPTIONAL BOSSES</div>
            <h2 id="side-content-reference-index-heading">Side-content index</h2>
            <p>Open to browse all {sideContentInventory.length} source-linked sidequests, minigames, and optional bosses with live profile progress, chapter jumps, and cutoff links.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {sideContentReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading side-content index…</p>}>
          <LazySideContentReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} onNavigate={onNavigate} isObjectiveComplete={isObjectiveComplete} />
        </Suspense>}
      </details>
    </>
  );
}
