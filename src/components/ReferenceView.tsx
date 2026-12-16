import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Archive, ArrowDownToLine, ArrowUpFromLine, ChevronDown } from "lucide-react";
import { PageHeading } from "./PageHeading";
import { characterCommandReference } from "../data/characterCommands";
import type { ReferenceSectionKey } from "../data/globalSearchTypes";
import { sideContentInventory } from "../data/guide";
import type { PlaythroughProfile } from "../domain/progress";
import type { AppView } from "../domain/navigation";

export type ReferenceDeepLink = {
  section: ReferenceSectionKey;
  query?: string;
  nonce: number;
};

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

export function ReferenceView({ profile, profileCount, profileMessage, deepLink, onExport, onImport, onToggleObjective, onOpenChapter, onNavigate, isObjectiveComplete }: {
  profile: PlaythroughProfile;
  profileCount: number;
  profileMessage: string;
  deepLink?: ReferenceDeepLink | null;
  onExport: () => void;
  onImport: () => void;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  onNavigate: (view: AppView) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
}) {
  const [enemyReferenceLoaded, setEnemyReferenceLoaded] = useState(deepLink?.section === "enemies");
  const [itemReferenceLoaded, setItemReferenceLoaded] = useState(deepLink?.section === "items");
  const [chocographReferenceLoaded, setChocographReferenceLoaded] = useState(deepLink?.section === "chocographs");
  const [summonReferenceLoaded, setSummonReferenceLoaded] = useState(deepLink?.section === "summons");
  const [frogCatchReferenceLoaded, setFrogCatchReferenceLoaded] = useState(deepLink?.section === "frogs");
  const [abilityReferenceLoaded, setAbilityReferenceLoaded] = useState(deepLink?.section === "abilities");
  const [tetraMasterReferenceLoaded, setTetraMasterReferenceLoaded] = useState(deepLink?.section === "cards");
  const [sideContentReferenceLoaded, setSideContentReferenceLoaded] = useState(deepLink?.section === "sidecontent");
  const [synthesisReferenceLoaded, setSynthesisReferenceLoaded] = useState(deepLink?.section === "synthesis");
  const [shopReferenceLoaded, setShopReferenceLoaded] = useState(deepLink?.section === "shops");
  const [treasureReferenceLoaded, setTreasureReferenceLoaded] = useState(deepLink?.section === "treasures");
  const [ragtimeReferenceLoaded, setRagtimeReferenceLoaded] = useState(deepLink?.section === "ragtime");
  const sectionRefs = useRef<Partial<Record<ReferenceSectionKey, HTMLElement | null>>>({});

  useEffect(() => {
    if (!deepLink) return;
    const { section } = deepLink;
    if (section === "enemies") setEnemyReferenceLoaded(true);
    else if (section === "items") setItemReferenceLoaded(true);
    else if (section === "synthesis") setSynthesisReferenceLoaded(true);
    else if (section === "shops") setShopReferenceLoaded(true);
    else if (section === "treasures") setTreasureReferenceLoaded(true);
    else if (section === "ragtime") setRagtimeReferenceLoaded(true);
    else if (section === "chocographs") setChocographReferenceLoaded(true);
    else if (section === "summons") setSummonReferenceLoaded(true);
    else if (section === "frogs") setFrogCatchReferenceLoaded(true);
    else if (section === "abilities") setAbilityReferenceLoaded(true);
    else if (section === "cards") setTetraMasterReferenceLoaded(true);
    else if (section === "sidecontent") setSideContentReferenceLoaded(true);

    const frame = requestAnimationFrame(() => {
      const el = sectionRefs.current[section];
      if (!el) return;
      if (el instanceof HTMLDetailsElement) el.open = true;
      const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [deepLink]);

  const queryFor = (key: ReferenceSectionKey) => (deepLink?.section === key ? deepLink.query : undefined);
  const nonceFor = (key: ReferenceSectionKey) => (deepLink?.section === key ? deepLink.nonce : undefined);

  return (
    <>
      <PageHeading eyebrow="SYSTEMS & DATA" title="Reference" lead="Browse combat, equipment, synthesis, shop, treasure, ability, and side-content databases." />
      <details ref={(el) => { sectionRefs.current.enemies = el; }} open={deepLink?.section === "enemies" ? true : undefined} className="enemy-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setEnemyReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="enemy-reference-index-heading">
            <div className="eyebrow">BESTIARY · 199 ENEMIES · 256 ENCOUNTERS</div>
            <h2 id="enemy-reference-index-heading">Bestiary</h2>
            <p>Stats, weaknesses, steals, drops, Blue Magic teachers, and boss strategies across Discs I–IV.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {enemyReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading enemy and encounter records…</p>}>
          <LazyEnemyReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} onNavigate={onNavigate} isObjectiveComplete={isObjectiveComplete} initialQuery={queryFor("enemies")} queryNonce={nonceFor("enemies")} />
        </Suspense>}
      </details>
      <details ref={(el) => { sectionRefs.current.items = el; }} open={deepLink?.section === "items" ? true : undefined} className="item-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setItemReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="item-reference-index-heading">
            <div className="eyebrow">ITEM CATALOG · 341 ITEMS · 2,495 ROUTES</div>
            <h2 id="item-reference-index-heading">Items and equipment</h2>
            <p>Search every weapon, armor, add-on, and consumable with acquisition routes, taught abilities, and recommended quantities.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {itemReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading item catalog…</p>}>
          <LazyItemAbilityReference onOpenChapter={onOpenChapter} initialQuery={queryFor("items")} queryNonce={nonceFor("items")} />
        </Suspense>}
      </details>
      <details ref={(el) => { sectionRefs.current.synthesis = el; }} open={deepLink?.section === "synthesis" ? true : undefined} className="synthesis-reference-index reference-lazy-section" onToggle={(event) => {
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
          <LazySynthesisReference onOpenChapter={onOpenChapter} initialQuery={queryFor("synthesis")} queryNonce={nonceFor("synthesis")} />
        </Suspense>}
      </details>
      <details ref={(el) => { sectionRefs.current.shops = el; }} open={deepLink?.section === "shops" ? true : undefined} className="shop-reference-index reference-lazy-section" onToggle={(event) => {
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
          <LazyShopReference onOpenChapter={onOpenChapter} initialQuery={queryFor("shops")} queryNonce={nonceFor("shops")} />
        </Suspense>}
      </details>
      <details ref={(el) => { sectionRefs.current.treasures = el; }} open={deepLink?.section === "treasures" ? true : undefined} className="treasure-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setTreasureReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="synthesis-reference-index-heading">
            <div className="eyebrow">TREASURES &amp; PICKUPS · STORY ORDER</div>
            <h2 id="treasure-reference-index-heading">Chests &amp; field pickups</h2>
            <p>Browse every treasure chest, visible pickup, and hidden exclamation-mark field item by chapter and disc.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {treasureReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading treasure &amp; pickup directory…</p>}>
          <LazyTreasureReference onOpenChapter={onOpenChapter} initialQuery={queryFor("treasures")} queryNonce={nonceFor("treasures")} />
        </Suspense>}
      </details>
      <details ref={(el) => { sectionRefs.current.ragtime = el; }} open={deepLink?.section === "ragtime" ? true : undefined} className="ragtime-reference-index reference-lazy-section" onToggle={(event) => {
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
          <LazyRagtimeReference onToggleObjective={onToggleObjective} isObjectiveComplete={isObjectiveComplete} initialQuery={queryFor("ragtime")} queryNonce={nonceFor("ragtime")} />
        </Suspense>}
      </details>
      <details ref={(el) => { sectionRefs.current.chocographs = el; }} open={deepLink?.section === "chocographs" ? true : undefined} className="chocograph-reference-index reference-lazy-section" onToggle={(event) => {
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
          <LazyChocographReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} isObjectiveComplete={isObjectiveComplete} initialQuery={queryFor("chocographs")} queryNonce={nonceFor("chocographs")} />
        </Suspense>}
      </details>
      <details ref={(el) => { sectionRefs.current.summons = el; }} open={deepLink?.section === "summons" ? true : undefined} className="summon-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setSummonReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="summon-reference-index-heading">
            <div className="eyebrow">DAGGER · EIKO · EIDOLON MASTERY</div>
            <h2 id="summon-reference-index-heading">Summons</h2>
            <p>Search all 12 Eidolons, learning gems and equipment, AP and MP costs, effects, and where to find each item.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {summonReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading summon index…</p>}>
          <LazySummonReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} initialQuery={queryFor("summons")} queryNonce={nonceFor("summons")} />
        </Suspense>}
      </details>
      <details ref={(el) => { sectionRefs.current.frogs = el; }} open={deepLink?.section === "frogs" ? true : undefined} className="frog-catching-reference-index reference-lazy-section" onToggle={(event) => {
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
      <details ref={(el) => { sectionRefs.current.abilities = el; }} open={deepLink?.section === "abilities" ? true : undefined} className="equipment-ability-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setAbilityReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="equipment-ability-index-heading">
            <div className="eyebrow">CHARACTER MASTERY · SUPPORT, ACTION &amp; BLUE MAGIC</div>
            <h2 id="equipment-ability-index-heading">Ability reference</h2>
            <p>Track learned Support, Action, and Blue Magic abilities with AP costs, learning equipment, and upcoming routes.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {abilityReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading ability reference…</p>}>
          <LazyAbilityReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} initialQuery={queryFor("abilities")} queryNonce={nonceFor("abilities")} />
        </Suspense>}
      </details>
      <section ref={(el) => { sectionRefs.current.commands = el; }} className="character-command-index" aria-labelledby="character-command-index-heading">
        <div className="character-command-index-heading">
          <div className="eyebrow">PARTY COMMANDS · TRANCE &amp; DYNE</div>
          <h2 id="character-command-index-heading">Character commands and Trance</h2>
          <p>Battle commands and Trance effects for all {characterCommandReference.length} permanent party members, including Zidane’s eight Dyne techniques.</p>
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
              </div>
            </details>
          ))}
        </div>
      </section>
      <details ref={(el) => { sectionRefs.current.cards = el; }} open={deepLink?.section === "cards" ? true : undefined} className="tetra-master-card-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setTetraMasterReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="tetra-master-card-heading">
            <div className="eyebrow">TETRA MASTER · 100 CARD TYPES</div>
            <h2 id="tetra-master-card-index-heading">Tetra Master card collection</h2>
            <p>Track all 100 card types with pickup locations, key opponents, and missable alerts.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {tetraMasterReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading Tetra Master card routes…</p>}>
          <LazyTetraMasterReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} isObjectiveComplete={isObjectiveComplete} initialQuery={queryFor("cards")} queryNonce={nonceFor("cards")} />
        </Suspense>}
      </details>
      <details ref={(el) => { sectionRefs.current.sidecontent = el; }} open={deepLink?.section === "sidecontent" ? true : undefined} className="side-content-reference-index reference-lazy-section" onToggle={(event) => {
        if (event.currentTarget.open) setSideContentReferenceLoaded(true);
      }}>
        <summary className="reference-lazy-summary">
          <div className="side-content-reference-index-heading">
            <div className="eyebrow">SIDEQUESTS · MINIGAMES · OPTIONAL BOSSES</div>
            <h2 id="side-content-reference-index-heading">Side-content index</h2>
            <p>Browse all {sideContentInventory.length} sidequests, minigames, and optional bosses with live progress, chapter links, and cutoff warnings.</p>
          </div>
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        {sideContentReferenceLoaded && <Suspense fallback={<p className="reference-loading" role="status">Loading side-content index…</p>}>
          <LazySideContentReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} onNavigate={onNavigate} isObjectiveComplete={isObjectiveComplete} initialQuery={queryFor("sidecontent")} queryNonce={nonceFor("sidecontent")} />
        </Suspense>}
      </details>
      <section className="data-principles">
        <div><div className="eyebrow">SAVE DATA</div><h2>Back up or move your progress.</h2><p>Walkthrough checklists and reference trackers share the same saved progress. Export a backup file any time to move saves between devices.</p></div>
        <div className="profile-backup-panel"><div className="backup-heading"><Archive size={17} /><div><strong>Progress backup</strong><span>{profileCount} profile{profileCount === 1 ? "" : "s"} · local export available</span></div></div><div className="backup-actions"><button className="secondary-button" onClick={onExport}><ArrowDownToLine size={15} /> Export all</button><button className="secondary-button" onClick={onImport}><ArrowUpFromLine size={15} /> Restore backup</button></div><span className="sr-only" aria-live="polite">{profileMessage}</span></div>
      </section>
    </>
  );
}
