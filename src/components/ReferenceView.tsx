import { Suspense, lazy, useEffect, useState, type KeyboardEvent } from "react";
import { Archive, ArrowDownToLine, ArrowUpFromLine, ChevronDown } from "lucide-react";
import { PageHeading } from "./PageHeading";
import { COLLECTION_TAB_COUNT, CollectionsTracker } from "./CollectionsTracker";
import { characterCommandReference } from "../data/characterCommands";
import type { ReferenceSectionKey } from "../data/globalSearchTypes";
import { sideContentInventory } from "../data/guide";
import { REFERENCE_COUNTS } from "../data/referenceCounts";
import type { PlaythroughProfile } from "../domain/progress";
import type { AppView } from "../domain/navigation";

export type ReferenceDeepLink = {
  section: ReferenceSectionKey;
  query?: string;
  nonce: number;
};

type ReferenceTabId =
  | "enemies"
  | "items"
  | "abilities"
  | "shops"
  | "treasures"
  | "collections"
  | "minigames";

type AbilitiesSubTab = "abilities" | "summons" | "commands" | "mechanics";
type ShopsSubTab = "shops" | "synthesis";
type CollectionsSubTab = "trackers" | "sidecontent";
type MinigamesSubTab = "ragtime" | "chocographs" | "frogs" | "cards";

const REFERENCE_TABS: Array<{ id: ReferenceTabId; label: string; count: string }> = [
  { id: "collections", label: "Quests & Collections", count: String(COLLECTION_TAB_COUNT) },
  { id: "enemies", label: "Bestiary", count: String(REFERENCE_COUNTS.enemies) },
  { id: "items", label: "Items & Gear", count: String(REFERENCE_COUNTS.items) },
  { id: "abilities", label: "Abilities", count: "99+" },
  { id: "shops", label: "Shops & Synth", count: "100+" },
  { id: "treasures", label: "Treasures", count: String(REFERENCE_COUNTS.treasures) },
  { id: "minigames", label: "Minigames & Cards", count: "4" },
];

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
const LazyCombatMechanicsReference = lazy(() =>
  import("./CombatMechanicsReference").then((module) => ({ default: module.CombatMechanicsReference })),
);

function tabForDeepLink(section?: ReferenceSectionKey): ReferenceTabId {
  switch (section) {
    case "enemies": return "enemies";
    case "items": return "items";
    case "abilities":
    case "summons":
    case "commands":
    case "mechanics": return "abilities";
    case "shops":
    case "synthesis": return "shops";
    case "treasures": return "treasures";
    case "sidecontent": return "collections";
    case "ragtime":
    case "chocographs":
    case "frogs":
    case "cards": return "minigames";
    default: return "collections";
  }
}

export function ReferenceView({ profile, profileCount, profileMessage, deepLink, onExport, onImport, onToggleObjective, onOpenChapter, onNavigate, isObjectiveComplete, isMarked, onToggleMark }: {
  profile: PlaythroughProfile;
  profileCount: number;
  profileMessage: string;
  deepLink?: ReferenceDeepLink | null;
  onExport: () => void;
  onImport: () => void;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  onNavigate: (view: AppView, query?: string) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
  isMarked?: (id: string) => boolean;
  onToggleMark?: (id: string) => void;
}) {
  const resolveMarked = isMarked ?? ((id: string) => profile.marks[id]?.complete === true);
  const resolveToggleMark = onToggleMark ?? onToggleObjective;
  const [activeTab, setActiveTab] = useState<ReferenceTabId>(() => tabForDeepLink(deepLink?.section));
  const [abilitiesSub, setAbilitiesSub] = useState<AbilitiesSubTab>(() =>
    deepLink?.section === "summons" || deepLink?.section === "commands" || deepLink?.section === "mechanics"
      ? deepLink.section
      : "abilities",
  );
  const [shopsSub, setShopsSub] = useState<ShopsSubTab>(() =>
    deepLink?.section === "synthesis" ? "synthesis" : "shops",
  );
  const [collectionsSub, setCollectionsSub] = useState<CollectionsSubTab>(() =>
    deepLink?.section === "sidecontent" ? "sidecontent" : "trackers",
  );
  const [minigamesSub, setMinigamesSub] = useState<MinigamesSubTab>(() =>
    deepLink?.section === "chocographs" || deepLink?.section === "frogs" || deepLink?.section === "cards"
      ? deepLink.section
      : "ragtime",
  );

  useEffect(() => {
    if (!deepLink) return;
    const { section } = deepLink;
    setActiveTab(tabForDeepLink(section));
    if (section === "abilities" || section === "summons" || section === "commands" || section === "mechanics") setAbilitiesSub(section);
    else if (section === "shops" || section === "synthesis") setShopsSub(section);
    else if (section === "sidecontent") setCollectionsSub("sidecontent");
    else if (section === "ragtime" || section === "chocographs" || section === "frogs" || section === "cards") setMinigamesSub(section);
  }, [deepLink]);

  const queryFor = (key: ReferenceSectionKey) => (deepLink?.section === key ? deepLink.query : undefined);
  const nonceFor = (key: ReferenceSectionKey) => (deepLink?.section === key ? deepLink.nonce : undefined);

  const handleTablistKeyDown = <T extends string>(
    event: KeyboardEvent<HTMLElement>,
    items: readonly T[],
    current: T,
    onSelect: (next: T) => void,
  ) => {
    const idx = items.indexOf(current);
    const nextIdx = event.key === "ArrowRight" || event.key === "ArrowDown"
      ? (idx + 1) % items.length
      : event.key === "ArrowLeft" || event.key === "ArrowUp"
        ? (idx - 1 + items.length) % items.length
        : event.key === "Home" ? 0
          : event.key === "End" ? items.length - 1
            : null;
    if (nextIdx === null) return;
    event.preventDefault();
    onSelect(items[nextIdx]);
    const tabs = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs[nextIdx]?.focus();
  };

  return (
    <>
      <PageHeading eyebrow="GLOSSARY & DATABASES" title="Reference" lead="Searchable bestiary, item glossary, abilities, shops, synthesis, treasures, iconic sidequest trackers, and minigame guides." />

      <div
        className="ref-tab-bar"
        role="tablist"
        aria-label="Reference databases"
        onKeyDown={(event) => handleTablistKeyDown(event, REFERENCE_TABS.map((t) => t.id), activeTab, setActiveTab)}
      >
        {REFERENCE_TABS.map((tab) => (
          <button
            key={tab.id}
            id={`ref-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`ref-panel-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            className={`ref-tab-btn${activeTab === tab.id ? " is-active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.label}</span>
            <span className="ref-tab-count">{tab.count}</span>
          </button>
        ))}
      </div>

      <section
        id={`ref-panel-${activeTab}`}
        className="ref-tab-panel"
        role="tabpanel"
        aria-labelledby={`ref-tab-${activeTab}`}
      >
        {activeTab === "enemies" && (
          <div className="ref-card-shell">
            <Suspense fallback={<p className="reference-loading" role="status">Loading enemy and encounter records…</p>}>
              <LazyEnemyReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} onNavigate={onNavigate} isObjectiveComplete={isObjectiveComplete} isMarked={resolveMarked} onToggleMark={resolveToggleMark} initialQuery={queryFor("enemies")} queryNonce={nonceFor("enemies")} />
            </Suspense>
          </div>
        )}

        {activeTab === "items" && (
          <div className="ref-card-shell">
            <div className="ref-panel-head">
              <div className="eyebrow">ITEM GLOSSARY · {REFERENCE_COUNTS.items.toLocaleString()} ITEMS · {REFERENCE_COUNTS.itemRoutes.toLocaleString()} ROUTES</div>
              <h2 id="item-reference-index-heading">Items &amp; Equipment</h2>
              <p>Search every weapon, armor, accessory, and consumable with acquisition routes, taught abilities, and recommended quantities.</p>
            </div>
            <Suspense fallback={<p className="reference-loading" role="status">Loading item catalog…</p>}>
              <LazyItemAbilityReference onOpenChapter={onOpenChapter} initialQuery={queryFor("items")} queryNonce={nonceFor("items")} />
            </Suspense>
          </div>
        )}

        {activeTab === "abilities" && (
          <div className="ref-card-shell">
            <div
              className="ref-subtab-bar"
              role="tablist"
              aria-label="Ability sub-databases"
              onKeyDown={(event) => handleTablistKeyDown(event, ["abilities", "summons", "commands", "mechanics"] as const, abilitiesSub, setAbilitiesSub)}
            >
              <button type="button" role="tab" aria-selected={abilitiesSub === "abilities"} tabIndex={abilitiesSub === "abilities" ? 0 : -1} className={`ref-subtab-pill${abilitiesSub === "abilities" ? " is-active" : ""}`} onClick={() => setAbilitiesSub("abilities")}>Support, Action &amp; Blue Magic</button>
              <button type="button" role="tab" aria-selected={abilitiesSub === "summons"} tabIndex={abilitiesSub === "summons" ? 0 : -1} className={`ref-subtab-pill${abilitiesSub === "summons" ? " is-active" : ""}`} onClick={() => setAbilitiesSub("summons")}>Summons / Eidolons (12)</button>
              <button type="button" role="tab" aria-selected={abilitiesSub === "commands"} tabIndex={abilitiesSub === "commands" ? 0 : -1} className={`ref-subtab-pill${abilitiesSub === "commands" ? " is-active" : ""}`} onClick={() => setAbilitiesSub("commands")}>Character Commands &amp; Trance (8)</button>
              <button type="button" role="tab" aria-selected={abilitiesSub === "mechanics"} tabIndex={abilitiesSub === "mechanics" ? 0 : -1} className={`ref-subtab-pill${abilitiesSub === "mechanics" ? " is-active" : ""}`} onClick={() => setAbilitiesSub("mechanics")}>Combat &amp; Boss Steals</button>
            </div>

            {abilitiesSub === "abilities" && (
              <>
                <div className="ref-panel-head">
                  <div className="eyebrow">CHARACTER MASTERY · SUPPORT, ACTION &amp; BLUE MAGIC</div>
                  <h2 id="equipment-ability-index-heading">Ability Reference</h2>
                  <p>Track learned Support, Action, and Blue Magic abilities with AP costs, learning equipment, and upcoming routes.</p>
                </div>
                <Suspense fallback={<p className="reference-loading" role="status">Loading ability reference…</p>}>
                  <LazyAbilityReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} initialQuery={queryFor("abilities")} queryNonce={nonceFor("abilities")} />
                </Suspense>
              </>
            )}

            {abilitiesSub === "summons" && (
              <>
                <div className="ref-panel-head">
                  <div className="eyebrow">DAGGER · EIKO · EIDOLON MASTERY</div>
                  <h2 id="summon-reference-index-heading">Summons</h2>
                  <p>Search all 12 Eidolons, learning gems and equipment, AP and MP costs, effects, and where to find each item.</p>
                </div>
                <Suspense fallback={<p className="reference-loading" role="status">Loading summon index…</p>}>
                  <LazySummonReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} initialQuery={queryFor("summons")} queryNonce={nonceFor("summons")} />
                </Suspense>
              </>
            )}

            {abilitiesSub === "commands" && (
              <section className="character-command-index ref-embedded-section" aria-labelledby="character-command-index-heading">
                <div className="ref-panel-head">
                  <div className="eyebrow">PARTY COMMANDS · TRANCE &amp; DYNE</div>
                  <h2 id="character-command-index-heading">Character Commands &amp; Trance</h2>
                  <p>Battle commands and Trance effects for all {characterCommandReference.length} permanent party members, including Zidane’s eight Dyne techniques.</p>
                </div>
                <div className="character-command-index-list">
                  {characterCommandReference.map((entry) => {
                    const commandQuery = queryFor("commands")?.trim().toLowerCase() ?? "";
                    const commandNonce = nonceFor("commands");
                    const openOnNavigation = Boolean(commandQuery) && (
                      entry.character.toLowerCase() === commandQuery
                      || entry.commands.some((cmd) => cmd.toLowerCase() === commandQuery)
                      || entry.trance.name.toLowerCase() === commandQuery
                    );
                    return (
                    <details className="character-command-entry" key={openOnNavigation ? `${entry.id}:${commandNonce}` : entry.id} open={openOnNavigation || undefined}>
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
                    );
                  })}
                </div>
              </section>
            )}

            {abilitiesSub === "mechanics" && (
              <Suspense fallback={<p className="reference-loading" role="status">Loading combat &amp; boss steal reference…</p>}>
                <LazyCombatMechanicsReference
                  onOpenChapter={onOpenChapter}
                  initialQuery={queryFor("mechanics")}
                  queryNonce={nonceFor("mechanics")}
                />
              </Suspense>
            )}
          </div>
        )}

        {activeTab === "shops" && (
          <div className="ref-card-shell">
            <div
              className="ref-subtab-bar"
              role="tablist"
              aria-label="Shop and synthesis sub-databases"
              onKeyDown={(event) => handleTablistKeyDown(event, ["shops", "synthesis"] as const, shopsSub, setShopsSub)}
            >
              <button type="button" role="tab" aria-selected={shopsSub === "shops"} tabIndex={shopsSub === "shops" ? 0 : -1} className={`ref-subtab-pill${shopsSub === "shops" ? " is-active" : ""}`} onClick={() => setShopsSub("shops")}>Shops, Mogshops &amp; Auction</button>
              <button type="button" role="tab" aria-selected={shopsSub === "synthesis"} tabIndex={shopsSub === "synthesis" ? 0 : -1} className={`ref-subtab-pill${shopsSub === "synthesis" ? " is-active" : ""}`} onClick={() => setShopsSub("synthesis")}>Synthesis Recipes (64)</button>
            </div>

            {shopsSub === "shops" && (
              <>
                <div className="ref-panel-head">
                  <div className="eyebrow">SHOPS &amp; AUCTION · DISC I–IV STOCK</div>
                  <h2 id="shop-reference-index-heading">Shops, Mogshops &amp; Treno Auction</h2>
                  <p>Browse every shop inventory, Moogle stock window, and Treno Auction lot with prices and disc cutoffs.</p>
                </div>
                <Suspense fallback={<p className="reference-loading" role="status">Loading shop &amp; auction directory…</p>}>
                  <LazyShopReference onOpenChapter={onOpenChapter} initialQuery={queryFor("shops")} queryNonce={nonceFor("shops")} />
                </Suspense>
              </>
            )}

            {shopsSub === "synthesis" && (
              <>
                <div className="ref-panel-head">
                  <div className="eyebrow">SYNTHESIS · 64 RECIPES · DISC I–IV SHOPS</div>
                  <h2 id="synthesis-reference-index-heading">Synthesis Recipes</h2>
                  <p>Search every synthesis formula by crafted item, ingredient, Gil fee, or shop hub.</p>
                </div>
                <Suspense fallback={<p className="reference-loading" role="status">Loading synthesis recipes…</p>}>
                  <LazySynthesisReference onOpenChapter={onOpenChapter} isMarked={resolveMarked} onToggleMark={resolveToggleMark} initialQuery={queryFor("synthesis")} queryNonce={nonceFor("synthesis")} />
                </Suspense>
              </>
            )}
          </div>
        )}

        {activeTab === "treasures" && (
          <div className="ref-card-shell">
            <div className="ref-panel-head">
              <div className="eyebrow">TREASURES &amp; PICKUPS · STORY ORDER</div>
              <h2 id="treasure-reference-index-heading">Chests &amp; Field Pickups</h2>
              <p>Browse every treasure chest, visible pickup, and hidden exclamation-mark field item by chapter and disc.</p>
            </div>
            <Suspense fallback={<p className="reference-loading" role="status">Loading treasure &amp; pickup directory…</p>}>
              <LazyTreasureReference onOpenChapter={onOpenChapter} isMarked={resolveMarked} onToggleMark={resolveToggleMark} initialQuery={queryFor("treasures")} queryNonce={nonceFor("treasures")} />
            </Suspense>
          </div>
        )}

        {activeTab === "collections" && (
          <div className="ref-card-shell">
            <div
              className="ref-subtab-bar"
              role="tablist"
              aria-label="Quests and collections views"
              onKeyDown={(event) => handleTablistKeyDown(event, ["trackers", "sidecontent"] as const, collectionsSub, setCollectionsSub)}
            >
              <button type="button" role="tab" aria-selected={collectionsSub === "trackers"} tabIndex={collectionsSub === "trackers" ? 0 : -1} className={`ref-subtab-pill${collectionsSub === "trackers" ? " is-active" : ""}`} onClick={() => setCollectionsSub("trackers")}>Iconic Quest Trackers ({COLLECTION_TAB_COUNT})</button>
              <button type="button" role="tab" aria-selected={collectionsSub === "sidecontent"} tabIndex={collectionsSub === "sidecontent" ? 0 : -1} className={`ref-subtab-pill${collectionsSub === "sidecontent" ? " is-active" : ""}`} onClick={() => setCollectionsSub("sidecontent")}>Full Side-Content Index ({sideContentInventory.length})</button>
            </div>

            {collectionsSub === "trackers" && (
              <>
                <div className="ref-panel-head">
                  <div className="eyebrow">LONG-RUNNING QUESTS · SYNCED WITH WALKTHROUGH</div>
                  <h2>Iconic FFIX Collections</h2>
                  <p>Dedicated checklists for Stellazzio Coins, Friendly Creatures, Stiltzkin’s Bundles, Morrid’s Coffees, Mognet Central, Blue Magic, Nero Family, and Chocobo Beaches.</p>
                </div>
                <CollectionsTracker
                  profile={profile}
                  onToggleObjective={onToggleObjective}
                  onOpenChapter={onOpenChapter}
                  isObjectiveComplete={isObjectiveComplete}
                  initialQuery={queryFor("sidecontent")}
                  queryNonce={nonceFor("sidecontent")}
                />
              </>
            )}

            {collectionsSub === "sidecontent" && (
              <>
                <div className="ref-panel-head">
                  <div className="eyebrow">SIDEQUESTS · MINIGAMES · OPTIONAL BOSSES</div>
                  <h2 id="side-content-reference-index-heading">Side-Content Index</h2>
                  <p>Browse all {sideContentInventory.length} sidequests, minigames, and optional bosses with live progress, chapter links, and cutoff warnings.</p>
                </div>
                <Suspense fallback={<p className="reference-loading" role="status">Loading side-content index…</p>}>
                  <LazySideContentReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} onNavigate={onNavigate} isObjectiveComplete={isObjectiveComplete} initialQuery={queryFor("sidecontent")} queryNonce={nonceFor("sidecontent")} />
                </Suspense>
              </>
            )}
          </div>
        )}

        {activeTab === "minigames" && (
          <div className="ref-card-shell">
            <div
              className="ref-subtab-bar"
              role="tablist"
              aria-label="Minigames and card databases"
              onKeyDown={(event) => handleTablistKeyDown(event, ["ragtime", "chocographs", "frogs", "cards"] as const, minigamesSub, setMinigamesSub)}
            >
              <button type="button" role="tab" aria-selected={minigamesSub === "ragtime"} tabIndex={minigamesSub === "ragtime" ? 0 : -1} className={`ref-subtab-pill${minigamesSub === "ragtime" ? " is-active" : ""}`} onClick={() => setMinigamesSub("ragtime")}>Ragtime Quiz (16)</button>
              <button type="button" role="tab" aria-selected={minigamesSub === "chocographs"} tabIndex={minigamesSub === "chocographs" ? 0 : -1} className={`ref-subtab-pill${minigamesSub === "chocographs" ? " is-active" : ""}`} onClick={() => setMinigamesSub("chocographs")}>Chocographs (24)</button>
              <button type="button" role="tab" aria-selected={minigamesSub === "frogs"} tabIndex={minigamesSub === "frogs" ? 0 : -1} className={`ref-subtab-pill${minigamesSub === "frogs" ? " is-active" : ""}`} onClick={() => setMinigamesSub("frogs")}>Frog Catching</button>
              <button type="button" role="tab" aria-selected={minigamesSub === "cards"} tabIndex={minigamesSub === "cards" ? 0 : -1} className={`ref-subtab-pill${minigamesSub === "cards" ? " is-active" : ""}`} onClick={() => setMinigamesSub("cards")}>Tetra Master (100)</button>
            </div>

            {minigamesSub === "ragtime" && (
              <>
                <div className="ref-panel-head">
                  <div className="eyebrow">RAGTIME MOUSE · 16 STATEMENTS · LIVE KEY</div>
                  <h2 id="ragtime-reference-index-heading">Ragtime Mouse Quiz Answer Key</h2>
                  <p>Instant True (O) / False (X) lookup and live profile tracking across all 16 quiz statements.</p>
                </div>
                <Suspense fallback={<p className="reference-loading" role="status">Loading Ragtime Mouse quiz key…</p>}>
                  <LazyRagtimeReference onToggleObjective={onToggleObjective} isObjectiveComplete={isObjectiveComplete} chapterId={profile.currentAreaId ?? undefined} initialQuery={queryFor("ragtime")} queryNonce={nonceFor("ragtime")} />
                </Suspense>
              </>
            )}

            {minigamesSub === "chocographs" && (
              <>
                <div className="ref-panel-head">
                  <div className="eyebrow">CHOCOBO EXPLORATION · MAPS · TREASURE ROUTES</div>
                  <h2 id="chocograph-reference-index-heading">Chocographs</h2>
                  <p>Search all 24 maps, Choco requirements, treasure locations, reward bundles, and shared walkthrough progress.</p>
                </div>
                <Suspense fallback={<p className="reference-loading" role="status">Loading Chocograph routes…</p>}>
                  <LazyChocographReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} isObjectiveComplete={isObjectiveComplete} initialQuery={queryFor("chocographs")} queryNonce={nonceFor("chocographs")} />
                </Suspense>
              </>
            )}

            {minigamesSub === "frogs" && (
              <>
                <div className="ref-panel-head">
                  <div className="eyebrow">QU'S MARSH · FROG REWARDS · QUALE CHECKPOINT</div>
                  <h2 id="frog-catching-reference-index-heading">Frog Catching</h2>
                  <p>Track cumulative reward milestones and the separate Gastro Fork reward for defeating Quale.</p>
                </div>
                <Suspense fallback={<p className="reference-loading" role="status">Loading Frog Catching rewards…</p>}>
                  <LazyFrogCatchReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} isObjectiveComplete={isObjectiveComplete} />
                </Suspense>
              </>
            )}

            {minigamesSub === "cards" && (
              <>
                <div className="ref-panel-head">
                  <div className="eyebrow">TETRA MASTER · 100 CARD TYPES</div>
                  <h2 id="tetra-master-card-index-heading">Tetra Master Card Collection</h2>
                  <p>Track all 100 card types with pickup locations, key opponents, and missable alerts.</p>
                </div>
                <Suspense fallback={<p className="reference-loading" role="status">Loading Tetra Master card routes…</p>}>
                  <LazyTetraMasterReference profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} isObjectiveComplete={isObjectiveComplete} initialQuery={queryFor("cards")} queryNonce={nonceFor("cards")} />
                </Suspense>
              </>
            )}
          </div>
        )}
      </section>

      <section className="data-principles">
        <div><div className="eyebrow">YOUR SAVES</div><h2>Back up or move your progress.</h2><p>Save a backup file to keep a copy of all your profiles, or load that file on another device.</p></div>
        <div className="profile-backup-panel"><div className="backup-heading"><Archive size={17} /><div><strong>Progress backup</strong><span>{profileCount} profile{profileCount === 1 ? "" : "s"} saved on this device</span></div></div><div className="backup-actions"><button className="secondary-button" onClick={onExport}><ArrowDownToLine size={15} /> Save Backup File</button><button className="secondary-button" onClick={onImport}><ArrowUpFromLine size={15} /> Load Backup File</button></div><span className="sr-only" aria-live="polite">{profileMessage}</span></div>
      </section>
    </>
  );
}
