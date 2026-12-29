import { useState, type MouseEvent } from "react";
import { Award, Search } from "lucide-react";
import type {
  InlineAreaEnemyPool,
  InlineAteEntry,
  InlineBossEncounter,
  InlineChapterAchievement,
  InlineShopGroup,
  InlineSynthesisGroup,
  InlineTreasureEntry,
} from "../data/chapterInlineTypes";
import { formatPlayerLabel, formatPlayerText } from "../lib/playerCopy";
import {
  consolidateStepBossEncounters,
  isBossTacticRedundantWithStep,
} from "../lib/walkthroughChecklistSync";

export type ActiveAchievementPlatform = "steam" | "ps4" | "xbox" | "ios" | "android";

const platformDisplayNames: Record<ActiveAchievementPlatform, string> = {
  steam: "Steam",
  ps4: "PS4",
  xbox: "Xbox",
  ios: "iOS",
  android: "Android",
};

const treasureMethodLabels: Record<string, string> = {
  chest: "Chest",
  "fixed-pickup": "Pickup",
  "hidden-pickup": "Hidden (!)",
  gil: "Gil",
  card: "Card",
  reward: "Reward",
};

const stealSlotRates: Record<string, { label: string; rate: string; masterThiefRate?: string }> = {
  common: { label: "Common", rate: "100%" },
  uncommon: { label: "Uncommon", rate: "25%" },
  "semi-rare": { label: "Semi-rare", rate: "6.25%", masterThiefRate: "12.5%" },
  rare: { label: "Rare", rate: "0.39%", masterThiefRate: "12.5%" },
};

const SUPPLEMENTAL_BOSS_KILL_MOVES: Record<string, readonly { name: string; note?: string }[]> = {
  "enemy.beatrix-alexandria": [
    { name: "Shock", note: "Heavy single-target sword art; keep HP topped up." },
    { name: "Thunder Slash", note: "Lightning-elemental hit; Silk Shirt or Coral Ring mitigates." },
    { name: "Climhazzard", note: "Scripted 1-HP finisher ending the fight at 0 HP or turn 10." },
  ],
};

const shopKindLabels: Record<string, string> = {
  shop: "Shop",
  mogshop: "Mogshop",
  auction: "Auction",
};

function handleChecklistCardClick(
  event: MouseEvent<HTMLElement>,
  markId: string,
  onToggleMark: (id: string) => void,
) {
  if (event.target instanceof Element && event.target.closest("input, button, a, label, summary")) return;
  if (window.getSelection()?.toString()) return;
  onToggleMark(markId);
}

function ItemNameTrigger({ name, suffix, onPeekItem }: { name: string; suffix?: string; onPeekItem?: (itemName: string) => void }) {
  if (!onPeekItem) {
    return <span className="wt-item-label">{name}{suffix ?? ""}</span>;
  }
  return (
    <button
      type="button"
      className="wt-item-peek-btn"
      onClick={() => onPeekItem(name)}
      title={`Quick-peek ${name}`}
    >
      {name}{suffix ?? ""}
    </button>
  );
}

const FRIENDLY_GIFT_HINTS: Record<string, string> = {
  "enemy.friendly-mu": "Give 1 Ore → 10 AP + Potion",
  "enemy.friendly-ghost": "Give 1 Ore → 10 AP + Hi-Potion",
  "enemy.friendly-ladybird": "Give 2 Ore → 20 AP + Ether",
  "enemy.friendly-yeti": "Give 2 Ore → 20 AP + Elixir",
  "enemy.friendly-nymph": "Give 3 Ore → 30 AP + Emerald",
  "enemy.friendly-jabberwock": "Give 1 Emerald → 40 AP + Moonstone",
  "enemy.friendly-feather-circle": "Give 1 Moonstone → 30 AP + Lapis Lazuli",
  "enemy.friendly-garuda": "Give 1 Lapis Lazuli → 40 AP + Diamond",
  "enemy.friendly-yan": "Give 1 Diamond → 50 AP + Rosetta Ring",
};

function deduplicatePoolEnemies(entries: InlineAreaEnemyPool["enemies"]) {
  const seenIds = new Set<string>();
  const unique: InlineAreaEnemyPool["enemies"] = [];
  for (const enemy of entries) {
    if (seenIds.has(enemy.enemyId)) continue;
    seenIds.add(enemy.enemyId);
    unique.push(enemy);
  }
  return unique;
}

export type CoalescedEnemyPool = {
  key: string;
  title: string;
  location?: string;
  enemies: InlineAreaEnemyPool["enemies"];
};

const WORLD_MAP_ENCOUNTERS_SUFFIX_RE = / world-map encounters(?: \((?:Disc [^)]+)\))?$/;

function coalesceIdenticalPools(pools: InlineAreaEnemyPool[]): CoalescedEnemyPool[] {
  type PoolGroup = {
    pools: { pool: InlineAreaEnemyPool; enemies: InlineAreaEnemyPool["enemies"] }[];
  };

  const groups = new Map<string, PoolGroup>();
  for (const pool of pools) {
    const dedupedEnemies = deduplicatePoolEnemies(pool.enemies);
    if (dedupedEnemies.length === 0) continue;
    const rosterKey = [...new Set(dedupedEnemies.map((enemy) => enemy.enemyId))].sort().join("|");
    let group = groups.get(rosterKey);
    if (!group) {
      group = { pools: [] };
      groups.set(rosterKey, group);
    }
    group.pools.push({ pool, enemies: dedupedEnemies });
  }

  const result: CoalescedEnemyPool[] = [];
  for (const group of groups.values()) {
    if (group.pools.length === 1) {
      const { pool, enemies } = group.pools[0];
      result.push({
        key: pool.encounterId,
        title: pool.title,
        location: pool.location,
        enemies,
      });
      continue;
    }

    const dedupedTitles: string[] = [];
    for (const { pool } of group.pools) {
      const title = pool.title.trim();
      if (title && !dedupedTitles.includes(title)) {
        dedupedTitles.push(title);
      }
    }

    const allWorldMap = group.pools.every(({ pool }) =>
      WORLD_MAP_ENCOUNTERS_SUFFIX_RE.test(pool.title.trim()),
    );

    let mergedTitle: string;
    if (allWorldMap) {
      const uniqueZones: string[] = [];
      for (const { pool } of group.pools) {
        const zone = pool.title.trim().replace(WORLD_MAP_ENCOUNTERS_SUFFIX_RE, "").trim();
        if (zone && !uniqueZones.includes(zone)) {
          uniqueZones.push(zone);
        }
      }
      mergedTitle = uniqueZones.length > 0
        ? `${uniqueZones.join(" · ")} — world-map encounters`
        : dedupedTitles.join(" · ");
    } else {
      mergedTitle = dedupedTitles.join(" · ");
    }

    const uniqueLocations: string[] = [];
    for (const { pool } of group.pools) {
      const loc = pool.location?.trim();
      if (loc && !uniqueLocations.includes(loc)) {
        uniqueLocations.push(loc);
      }
    }

    const mergedEnemiesById = new Map<string, InlineAreaEnemyPool["enemies"][number]>();
    for (const { enemies } of group.pools) {
      for (const enemy of enemies) {
        if (!mergedEnemiesById.has(enemy.enemyId)) {
          mergedEnemiesById.set(enemy.enemyId, enemy);
        }
      }
    }

    result.push({
      key: group.pools.map(({ pool }) => pool.encounterId).join("|"),
      title: mergedTitle,
      location: uniqueLocations.length > 0 ? uniqueLocations.join(" · ") : undefined,
      enemies: [...mergedEnemiesById.values()],
    });
  }

  return result;
}

export function InlineAreaEnemiesBlock({ pools, isMarked, onToggleMark, onPeekItem }: {
  pools: InlineAreaEnemyPool[];
  isMarked: (markId: string) => boolean;
  onToggleMark: (markId: string) => void;
  onPeekItem?: (itemName: string) => void;
}) {
  const activePools = pools
    .map((pool) => ({ ...pool, enemies: deduplicatePoolEnemies(pool.enemies) }))
    .filter((pool) => pool.enemies.length > 0);
  const uniqueById = new Map<string, InlineAreaEnemyPool["enemies"][number]>();
  for (const pool of activePools) {
    for (const enemy of pool.enemies) {
      if (!uniqueById.has(enemy.enemyId)) uniqueById.set(enemy.enemyId, enemy);
    }
  }
  const uniqueEnemies = [...uniqueById.values()];
  // Open by default for focused dungeon/route enemy lists so players immediately see what they'll fight
  // upon entering a new map; keep massive multi-region world-map rosters (>12 enemies) collapsible.
  const [isOpen, setIsOpen] = useState(() => uniqueEnemies.length <= 12);
  const [poolQuery, setPoolQuery] = useState("");
  if (uniqueEnemies.length === 0) return null;

  const coalescedAllPools = coalesceIdenticalPools(activePools);
  const previewNames = uniqueEnemies.slice(0, 6).map((enemy) => enemy.name).join(", ");
  const extraCount = uniqueEnemies.length > 6 ? ` +${uniqueEnemies.length - 6} more` : "";
  const markedCount = uniqueEnemies.filter((enemy) => isMarked(enemy.markId)).length;
  const normalizedQuery = poolQuery.trim().toLowerCase();

  const filteredPools = activePools.length > 1 && normalizedQuery
    ? activePools.filter((pool) => {
        if (pool.title.toLowerCase().includes(normalizedQuery)) return true;
        if (pool.location?.toLowerCase().includes(normalizedQuery)) return true;
        return pool.enemies.some((enemy) => {
          if (enemy.name.toLowerCase().includes(normalizedQuery)) return true;
          if (enemy.blueMagic.some((spell) => spell.toLowerCase().includes(normalizedQuery))) return true;
          if (enemy.weaknesses.some((weak) => weak.toLowerCase().includes(normalizedQuery))) return true;
          return enemy.steals.some((steal) => steal.itemName.toLowerCase().includes(normalizedQuery));
        });
      })
    : activePools;
  const coalescedPools = activePools.length > 1 && normalizedQuery
    ? coalesceIdenticalPools(filteredPools)
    : coalescedAllPools;

  const renderEnemyRow = (enemy: InlineAreaEnemyPool["enemies"][number], keyPrefix: string) => {
    const seen = isMarked(enemy.markId);
    const isFriendly = enemy.enemyId.startsWith("enemy.friendly-") || enemy.enemyId in FRIENDLY_GIFT_HINTS;
    return (
      <div
        className={seen ? "wt-enemy-row done" : "wt-enemy-row"}
        key={`${keyPrefix}:${enemy.enemyId}`}
        role="listitem"
        onClick={(event) => handleChecklistCardClick(event, enemy.markId, onToggleMark)}
      >
        <div className="wt-enemy-row-main">
          <label className="wt-inline-check-label">
            <input type="checkbox" checked={seen} onChange={() => onToggleMark(enemy.markId)} />
            <span className="wt-enemy-name">{enemy.name}</span>
          </label>
          <div className="wt-enemy-badges">
            {isFriendly ? (
              <span className="wt-badge wt-badge-friendly">
                Friendly · {FRIENDLY_GIFT_HINTS[enemy.enemyId] ?? "Non-hostile"}
              </span>
            ) : null}
            {enemy.isFirstAppearance ? <span className="wt-badge wt-badge-new">First seen</span> : null}
            {enemy.level ? <span className="wt-stat-chip">Lv {enemy.level}</span> : null}
            {enemy.hp ? <span className="wt-stat-chip">HP {enemy.hp}</span> : null}
            {enemy.ap ? <span className="wt-stat-chip">AP {enemy.ap}</span> : null}
            {enemy.weaknesses.length > 0 ? <span className="wt-stat-chip wt-stat-weak">Weak: {enemy.weaknesses.slice(0, 3).join(", ")}</span> : null}
            {enemy.absorbs && enemy.absorbs.length > 0 ? <span className="wt-stat-chip wt-stat-absorb">Absorbs: {enemy.absorbs.join(", ")}</span> : null}
            {enemy.immunities && enemy.immunities.length > 0 ? <span className="wt-stat-chip wt-stat-absorb">Null: {enemy.immunities.join(", ")}</span> : null}
            {enemy.blueMagic.length > 0 ? <span className="wt-stat-chip wt-stat-blue">Eat: {enemy.blueMagic.join(", ")}</span> : null}
          </div>
        </div>
        {enemy.steals.length > 0 || enemy.drops.length > 0 ? (
          <div className="wt-enemy-row-loot">
            {enemy.steals.length > 0 ? (
              <div className="wt-inline-steals">
                <span className="wt-loot-label">Steal:</span>
                {enemy.steals.map((steal) => {
                  const stolen = isMarked(steal.markId);
                  return (
                    <div
                      className={stolen ? "wt-steal-pill done" : "wt-steal-pill"}
                      key={steal.markId}
                      onClick={(event) => handleChecklistCardClick(event, steal.markId, onToggleMark)}
                    >
                      <input
                        type="checkbox"
                        checked={stolen}
                        aria-label={`Mark ${steal.itemName} stolen from ${enemy.name}`}
                        onChange={() => onToggleMark(steal.markId)}
                      />
                      <ItemNameTrigger name={steal.itemName} onPeekItem={onPeekItem} />
                    </div>
                  );
                })}
              </div>
            ) : null}
            {enemy.drops.length > 0 ? (
              <span className="wt-drop-line">
                <span className="wt-loot-label">Drop:</span>{" "}
                {enemy.drops.map((drop, idx) => (
                  <span key={`${drop.itemName}-${idx}`}>
                    {idx > 0 ? ", " : ""}
                    <ItemNameTrigger name={drop.itemName} onPeekItem={onPeekItem} />
                  </span>
                ))}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <details
      className="wt-inline-collapsible wt-inline-enemies"
      open={isOpen}
      onToggle={(event) => setIsOpen(event.currentTarget.open)}
    >
      <summary className="wt-inline-collapsible-summary">
        <span className="wt-inline-kicker">Area Enemies</span>
        {coalescedAllPools.length > 2 ? (
          <span className="wt-inline-preview">{activePools.length} zones · {uniqueEnemies.length} unique enemies</span>
        ) : (
          <span className="wt-inline-preview">{previewNames}{extraCount}</span>
        )}
        <span className="wt-inline-count">{markedCount}/{uniqueEnemies.length} seen</span>
      </summary>
      {coalescedPools.length === 1 && activePools.length === 1 ? (
        <div className="wt-inline-enemy-table" role="list" aria-label="Area random enemies">
          {coalescedPools[0].enemies.map((enemy) => renderEnemyRow(enemy, coalescedPools[0].key))}
        </div>
      ) : (
        <div className="wt-enemy-pool-list">
          {activePools.length >= 4 ? (
            <label className="wt-enemy-pool-filter">
              <Search size={14} aria-hidden="true" />
              <span className="sr-only">Filter by zone or enemy name</span>
              <input
                type="search"
                value={poolQuery}
                onChange={(event) => setPoolQuery(event.target.value)}
                placeholder="Filter by zone or enemy name…"
              />
            </label>
          ) : null}
          {coalescedPools.length === 0 ? (
            <p className="wt-enemy-pool-empty">No matching zones or enemies.</p>
          ) : (
            coalescedPools.map((pool) => (
              <div className="wt-enemy-pool-group" key={pool.key}>
                <div className="wt-enemy-pool-head">
                  <strong>{pool.title}</strong>
                  {pool.location ? <small>{pool.location}</small> : null}
                </div>
                <div className="wt-inline-enemy-table" role="list" aria-label={pool.title}>
                  {pool.enemies.map((enemy) => renderEnemyRow(enemy, pool.key))}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </details>
  );
}

export function InlineTreasuresBlock({ treasures, isMarked, onToggleMark, onPeekItem, compact = false }: {
  treasures: InlineTreasureEntry[];
  isMarked: (markId: string) => boolean;
  onToggleMark: (markId: string) => void;
  onPeekItem?: (itemName: string) => void;
  compact?: boolean;
}) {
  const [collapsed, setCollapsed] = useState(false);
  if (treasures.length === 0) return null;
  const doneCount = treasures.filter((entry) => isMarked(entry.markId)).length;
  const allDone = doneCount === treasures.length;
  const isSingleOrPair = compact && treasures.length <= 2;

  return (
    <div className={`${allDone ? "wt-inline-box wt-inline-treasures all-done" : "wt-inline-box wt-inline-treasures"}${compact ? " wt-step-attached" : ""}${isSingleOrPair ? " wt-step-bare" : ""}`}>
      {!isSingleOrPair ? (
        <div className="wt-inline-box-head">
          <div className="wt-inline-box-title">
            <span className="wt-inline-kicker">{compact ? "Pickups here" : "Treasures & Pickups"}</span>
            <span className={allDone ? "wt-inline-count complete" : "wt-inline-count"}>
              {allDone ? `All ${treasures.length} collected` : `${doneCount} / ${treasures.length}`}
            </span>
          </div>
          <button className="wt-inline-toggle" type="button" onClick={() => setCollapsed((open) => !open)} aria-expanded={!collapsed}>
            {collapsed ? "Show list" : "Collapse"}
          </button>
        </div>
      ) : null}
      {!collapsed ? (
        <div className={treasures.length === 1 ? "wt-treasure-grid wt-treasure-single" : "wt-treasure-grid"}>
          {treasures.map((entry) => {
            const done = isMarked(entry.markId);
            const locationText = formatPlayerText(entry.location ?? entry.conditions);
            const qtySuffix = entry.quantity && entry.quantity > 1 ? ` ×${entry.quantity}` : "";
            return (
              <div
                className={done ? "wt-treasure-item done" : "wt-treasure-item"}
                key={entry.markId}
                onClick={(event) => handleChecklistCardClick(event, entry.markId, onToggleMark)}
              >
                <input
                  type="checkbox"
                  checked={done}
                  aria-label={`Mark ${entry.itemName}${qtySuffix} collected`}
                  onChange={() => onToggleMark(entry.markId)}
                />
                <span className="wt-treasure-copy">
                  <span className="wt-treasure-top">
                    <strong className="wt-treasure-name">
                      <ItemNameTrigger name={entry.itemName} suffix={qtySuffix} onPeekItem={entry.itemId ? onPeekItem : undefined} />
                    </strong>
                    <span className="wt-badge">{treasureMethodLabels[entry.method] ?? entry.method}</span>
                    {entry.availability === "one-time" || entry.availability === "limited-window" ? (
                      <span className={`wt-badge ${entry.recoveryStatus === "recoverable" ? "wt-badge-recoverable" : "wt-badge-permanent"}`}>
                        {entry.recoveryStatus === "recoverable" ? "Disc 4 / Recoverable Later" : "Permanent — Gone Forever"}
                      </span>
                    ) : null}
                  </span>
                  {locationText ? <span className="wt-treasure-loc">{locationText}</span> : null}
                </span>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export function InlineAtesBlock({ ates, isMarked, onToggleMark, compact = false }: {
  ates: InlineAteEntry[];
  isMarked: (markId: string) => boolean;
  onToggleMark: (markId: string) => void;
  compact?: boolean;
}) {
  const [collapsed, setCollapsed] = useState(false);
  if (ates.length === 0) return null;
  const trackableAtes = ates.filter((entry) => !(entry.triggerMode === "automatic" && !entry.countsTowardMovieCritic));
  const doneCount = trackableAtes.filter((entry) => isMarked(entry.markId)).length;
  const allDone = trackableAtes.length > 0 && doneCount === trackableAtes.length;
  const isSingle = compact && ates.length === 1;

  return (
    <div className={`${allDone ? "wt-inline-box wt-inline-ates all-done" : "wt-inline-box wt-inline-ates"}${compact ? " wt-step-attached" : ""}${isSingle ? " wt-step-bare" : ""}`}>
      {!isSingle ? (
        <div className="wt-inline-box-head">
          <div className="wt-inline-box-title">
            <span className="wt-inline-kicker">{compact ? "ATEs here" : "Active Time Events"}</span>
            {trackableAtes.length > 0 ? (
              <span className={allDone ? "wt-inline-count complete" : "wt-inline-count"}>
                {allDone ? `All ${trackableAtes.length} watched` : `${doneCount} / ${trackableAtes.length}`}
              </span>
            ) : null}
          </div>
          <button className="wt-inline-toggle" type="button" onClick={() => setCollapsed((open) => !open)} aria-expanded={!collapsed}>
            {collapsed ? "Show ATEs" : "Collapse"}
          </button>
        </div>
      ) : null}
      {!collapsed ? (
        <div className="wt-ate-list">
          {ates.map((ate) => {
            const forcedTutorial = ate.triggerMode === "automatic" && !ate.countsTowardMovieCritic;
            const done = !forcedTutorial && isMarked(ate.markId);
            const triggerText = formatPlayerText(ate.trigger);
            const content = (
              <span className="wt-ate-copy">
                <span className="wt-ate-top">
                  {isSingle ? <span className="wt-inline-kicker">ATE</span> : null}
                  <strong>{ate.title}</strong>
                  <span className="wt-badge">{forcedTutorial ? "Automatic tutorial" : ate.triggerMode === "automatic" ? "Automatic" : ate.triggerMode === "context-dependent" ? "Auto if skipped" : "Optional"}</span>
                  {ate.countsTowardMovieCritic ? <span className="wt-badge wt-badge-teal">Movie Critic</span> : null}
                </span>
                {triggerText ? <span className="wt-ate-trigger">{triggerText}</span> : null}
              </span>
            );
            if (forcedTutorial) {
              return <div className="wt-ate-row wt-ate-info" key={ate.id}>{content}</div>;
            }
            return (
              <label className={done ? "wt-ate-row done" : "wt-ate-row"} key={ate.id}>
                <input type="checkbox" checked={done} onChange={() => onToggleMark(ate.markId)} />
                {content}
              </label>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export function InlineBossBlock({ encounters, stepProse = "", isMarked, onToggleMark, onPeekItem }: {
  encounters: InlineBossEncounter[];
  stepProse?: string;
  isMarked: (markId: string) => boolean;
  onToggleMark: (markId: string) => void;
  onPeekItem?: (itemName: string) => void;
}) {
  if (encounters.length === 0) return null;
  const consolidated = consolidateStepBossEncounters(encounters);
  return (
    <div className="wt-boss-stack">
      {consolidated.map((encounter) => {
        const isOptionalEncounter = encounter.optional === true;
        const isCaptiveAlly = (name: string) => /\(Prison Cage captive\)/i.test(name);
        const defeatableEnemies = encounter.enemies.filter((enemy) => !isCaptiveAlly(enemy.name));
        const allEnemiesDone = isOptionalEncounter
          && defeatableEnemies.length > 0
          && defeatableEnemies.every((enemy) => isMarked(enemy.markId));
        return (
          <div className={allEnemiesDone ? "wt-inline-box wt-boss-card all-done" : "wt-inline-box wt-boss-card"} key={encounter.encounterId}>
            <div className="wt-boss-card-head">
              <div className="wt-inline-box-title">
                <span className={encounter.kind === "boss" ? "wt-boss-tag" : "wt-fixed-tag"}>
                  {encounter.kind === "boss" ? (isOptionalEncounter ? "Optional Boss" : "Boss Battle") : (isOptionalEncounter ? "Optional Battle" : "Fixed Battle")}
                </span>
                <h4 className="wt-boss-title">{formatPlayerLabel(encounter.title)}</h4>
                {encounter.waveCount && encounter.waveCount > 1 ? (
                  <span className="wt-badge">{encounter.waveCount} {encounter.waveUnit ?? "waves"}</span>
                ) : null}
              </div>
              {isOptionalEncounter && defeatableEnemies.length === 1 && encounter.enemies.length === 1 ? (
                <label className="wt-boss-done-toggle">
                  <input
                    type="checkbox"
                    checked={isMarked(defeatableEnemies[0].markId)}
                    onChange={() => onToggleMark(defeatableEnemies[0].markId)}
                  />
                  <span>Defeated</span>
                </label>
              ) : null}
            </div>
            <div className="wt-boss-enemies">
              {encounter.enemies.map((enemy) => {
                const captive = isCaptiveAlly(enemy.name);
                const defeated = isOptionalEncounter && !captive && isMarked(enemy.markId);
                const stealsDone = enemy.steals.filter((steal) => isMarked(steal.markId)).length;
                const killMoves = (enemy.killMoves && enemy.killMoves.length > 0)
                  ? enemy.killMoves
                  : (SUPPLEMENTAL_BOSS_KILL_MOVES[enemy.enemyId] ?? []);
                const statusVulns = enemy.statusVulnerabilities ?? [];
                const hasRareSteal = enemy.steals.some((steal) => steal.slot === "semi-rare" || steal.slot === "rare");
                const showQuickCard = !captive && (
                  encounter.kind === "boss"
                  || statusVulns.length > 0
                  || killMoves.length > 0
                  || enemy.weaknesses.length > 0
                  || enemy.absorbs.length > 0
                  || enemy.immunities.length > 0
                );
                return (
                  <div className={defeated ? "wt-boss-enemy done" : "wt-boss-enemy"} key={enemy.enemyId}>
                    {encounter.enemies.length > 1 ? (
                      <div className="wt-boss-subhead">
                        {captive ? (
                          <span className="wt-inline-check-label">
                            <strong>{enemy.name}</strong>
                            <span className="wt-badge">Captive ally</span>
                          </span>
                        ) : isOptionalEncounter ? (
                          <label className="wt-inline-check-label">
                            <input type="checkbox" checked={defeated} onChange={() => onToggleMark(enemy.markId)} />
                            <strong>{enemy.name}</strong>
                          </label>
                        ) : (
                          <span className="wt-inline-check-label">
                            <strong>{enemy.name}</strong>
                          </span>
                        )}
                      </div>
                    ) : null}
                    <div className="wt-boss-stats">
                      {enemy.level ? <span className="wt-stat-chip">Lv {enemy.level}</span> : null}
                      {enemy.hp ? <span className="wt-stat-chip">HP {enemy.hp}</span> : null}
                      {enemy.mp ? <span className="wt-stat-chip">MP {enemy.mp}</span> : null}
                      {enemy.ap ? <span className="wt-stat-chip">AP {enemy.ap}</span> : null}
                      {enemy.gil ? <span className="wt-stat-chip">Gil {enemy.gil}</span> : null}
                      {enemy.exp ? <span className="wt-stat-chip">EXP {enemy.exp}</span> : null}
                      {enemy.blueMagic.length > 0 ? <span className="wt-stat-chip wt-stat-blue">Quina Eat: {enemy.blueMagic.join(", ")}</span> : null}
                    </div>
                    {showQuickCard ? (
                      <div className="wt-boss-quickcard" aria-label={`${enemy.name} mid-combat quick-card`}>
                        <div className="wt-boss-qc-row">
                          <span className="wt-boss-qc-label">Elements</span>
                          <div className="wt-boss-qc-chips">
                            {enemy.weaknesses.length > 0 ? (
                              <span className="wt-stat-chip wt-stat-weak">Weak: {enemy.weaknesses.join(", ")}</span>
                            ) : (
                              <span className="wt-stat-chip">No weakness</span>
                            )}
                            {enemy.absorbs.length > 0 ? <span className="wt-stat-chip wt-stat-absorb">Absorbs: {enemy.absorbs.join(", ")}</span> : null}
                            {enemy.immunities.length > 0 ? <span className="wt-stat-chip wt-stat-immune">Immune: {enemy.immunities.join(", ")}</span> : null}
                          </div>
                        </div>
                        {statusVulns.length > 0 ? (
                          <div className="wt-boss-qc-row">
                            <span className="wt-boss-qc-label">Status</span>
                            <span className="wt-boss-qc-text">{statusVulns.join(" · ")}</span>
                          </div>
                        ) : null}
                        {killMoves.length > 0 ? (
                          <div className="wt-boss-qc-row wt-boss-qc-threats">
                            <span className="wt-boss-qc-label">Threats</span>
                            <ul className="wt-boss-qc-threat-list">
                              {killMoves.map((move) => (
                                <li key={move.name}>
                                  <strong>{move.name}</strong>
                                  {move.note ? <span> — {move.note}</span> : null}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                    {enemy.steals.length > 0 ? (
                      <div className="wt-boss-steals">
                        <div className="wt-boss-steals-head">
                          <span className="wt-loot-label">Must-Steal ({stealsDone}/{enemy.steals.length}):</span>
                          {hasRareSteal ? (
                            <span className="wt-master-thief-note">
                              Master Thief → 12.5% (32/256) on Semi-Rare/Rare · Bandit = 100% hit
                            </span>
                          ) : null}
                        </div>
                        <div className="wt-boss-steal-pills">
                          {enemy.steals.map((steal) => {
                            const stolen = isMarked(steal.markId);
                            const slotMeta = stealSlotRates[steal.slot];
                            const slotBadge = slotMeta
                              ? `${slotMeta.label} ${slotMeta.rate}${slotMeta.masterThiefRate ? ` · MT ${slotMeta.masterThiefRate}` : ""}`
                              : steal.slot;
                            return (
                              <div
                                className={stolen ? "wt-steal-pill done" : "wt-steal-pill"}
                                key={steal.markId}
                                onClick={(event) => handleChecklistCardClick(event, steal.markId, onToggleMark)}
                              >
                                <input
                                  type="checkbox"
                                  checked={stolen}
                                  aria-label={`Mark ${steal.itemName} stolen from ${enemy.name}`}
                                  onChange={() => onToggleMark(steal.markId)}
                                />
                                <ItemNameTrigger name={steal.itemName} onPeekItem={onPeekItem} />
                                <small>{slotBadge}</small>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}
                    {enemy.drops.length > 0 ? (
                      <div className="wt-boss-drops">
                        <span className="wt-loot-label">Drops:</span>{" "}
                        {enemy.drops.map((drop, idx) => (
                          <span key={`${drop.itemName}-${idx}`}>
                            {idx > 0 ? ", " : ""}
                            <ItemNameTrigger name={drop.itemName} onPeekItem={onPeekItem} />
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {(() => {
                      const stealNames = enemy.steals.map((s) => s.itemName);
                      const visibleTactics = (enemy.tactics ?? [])
                        .map((tactic) => ({
                          title: tactic.title,
                          detail: formatPlayerText(tactic.detail),
                        }))
                        .filter(
                          (tactic) =>
                            tactic.detail.length > 0 &&
                            !isBossTacticRedundantWithStep(tactic.title, tactic.detail, stepProse, stealNames),
                        );
                      if (visibleTactics.length === 0) return null;
                      return (
                        <div className="wt-boss-tactics">
                          {visibleTactics.map((tactic) => (
                            <p key={tactic.title}>
                              <strong>{formatPlayerLabel(tactic.title)}:</strong> {tactic.detail}
                            </p>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function InlineShopsAndSynthesisBlock({ shops, synthesis, isMarked, onToggleMark, onPeekItem }: {
  shops: InlineShopGroup[];
  synthesis: InlineSynthesisGroup[];
  isMarked: (markId: string) => boolean;
  onToggleMark: (markId: string) => void;
  onPeekItem?: (itemName: string) => void;
}) {
  if (shops.length === 0 && synthesis.length === 0) return null;
  return (
    <div className="wt-shop-stack">
      {shops.map((shop) => {
        const newCount = shop.items.filter((item) => item.isFirstAppearance).length;
        const cutoffCount = shop.items.filter((item) => item.isFinalShop).length;
        const checkedCount = shop.items.filter((item) => isMarked(item.markId)).length;
        return (
          <details className="wt-inline-collapsible wt-inline-shop" key={shop.id}>
            <summary className="wt-inline-collapsible-summary">
              <span className="wt-inline-kicker">{shopKindLabels[shop.kind] ?? "Shop"}</span>
              <span className="wt-inline-preview">{formatPlayerLabel(shop.shopName)}</span>
              <span className="wt-inline-count">
                {shop.items.length} item{shop.items.length === 1 ? "" : "s"}
                {cutoffCount > 0 ? ` · ${cutoffCount} final cutoff` : ""}
                {newCount > 0 ? ` · ${newCount} new` : ""}
                {checkedCount > 0 ? ` · ${checkedCount} checked` : ""}
              </span>
            </summary>
            <div className="wt-shop-grid">
              {shop.items.map((item) => {
                const done = isMarked(item.markId);
                return (
                  <div
                    className={`${done ? "wt-shop-item done" : "wt-shop-item"}${item.isFinalShop ? " is-cutoff" : ""}`}
                    key={item.pathId}
                    onClick={(event) => handleChecklistCardClick(event, item.markId, onToggleMark)}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      aria-label={`Mark ${item.itemName} purchased`}
                      onChange={() => onToggleMark(item.markId)}
                    />
                    <span className="wt-shop-item-copy">
                      <span className="wt-shop-item-top">
                        <span className="wt-shop-item-name">
                          <ItemNameTrigger name={item.itemName} onPeekItem={onPeekItem} />
                        </span>
                        {item.price ? <span className="wt-shop-price">{item.price}</span> : null}
                      </span>
                      {(item.isFinalShop || item.isFirstAppearance || item.teachesUnique?.length || item.synthUsedIn?.length || item.recoveryStatus) ? (
                        <span className="wt-shop-badges">
                          {item.isFinalShop ? (
                            <span className="wt-badge wt-badge-cutoff">
                              Final Shop{item.cutoffLabel ? ` · ${item.cutoffLabel}` : ""}
                            </span>
                          ) : null}
                          {item.recoveryStatus && (item.isFinalShop || item.recoveryStatus === "permanent") ? (
                            <span className={`wt-badge ${item.recoveryStatus === "permanent" ? "wt-badge-permanent" : "wt-badge-recoverable"}`}>
                              {item.recoveryStatus === "permanent" ? "Permanent — Gone Forever" : "Disc 4 / Recoverable Later"}
                            </span>
                          ) : null}
                          {item.teachesUnique && item.teachesUnique.length > 0 ? (
                            <span className="wt-badge wt-badge-unique">Unique: {item.teachesUnique.join(", ")}</span>
                          ) : null}
                          {item.synthUsedIn && item.synthUsedIn.length > 0 ? (
                            <span className="wt-badge wt-badge-synth-lock">Synth Base → {item.synthUsedIn.join(", ")}</span>
                          ) : null}
                          {item.isFirstAppearance ? <span className="wt-badge wt-badge-new">New</span> : null}
                        </span>
                      ) : null}
                    </span>
                  </div>
                );
              })}
            </div>
          </details>
        );
      })}
      {synthesis.map((hub) => {
        const newCount = hub.recipes.filter((recipe) => recipe.isFirstAppearance).length;
        const synthLockedCount = hub.recipes.filter((recipe) => recipe.isSynthLocked).length;
        const checkedCount = hub.recipes.filter((recipe) => isMarked(recipe.markId)).length;
        return (
          <details className="wt-inline-collapsible wt-inline-synth" key={hub.id}>
            <summary className="wt-inline-collapsible-summary">
              <span className="wt-inline-kicker">Synthesis</span>
              <span className="wt-inline-preview">{formatPlayerLabel(hub.shopName)}</span>
              <span className="wt-inline-count">
                {hub.recipes.length} recipe{hub.recipes.length === 1 ? "" : "s"}
                {synthLockedCount > 0 ? ` · ${synthLockedCount} synth-locked` : ""}
                {newCount > 0 ? ` · ${newCount} new` : ""}
                {checkedCount > 0 ? ` · ${checkedCount} crafted` : ""}
              </span>
            </summary>
            <div className="wt-synth-grid">
              {hub.recipes.map((recipe) => {
                const done = isMarked(recipe.markId);
                return (
                  <div
                    className={`${done ? "wt-synth-item done" : "wt-synth-item"}${recipe.isSynthLocked ? " is-synth-locked" : ""}`}
                    key={recipe.recipeId}
                    onClick={(event) => handleChecklistCardClick(event, recipe.markId, onToggleMark)}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      aria-label={`Mark ${recipe.resultName} synthesized`}
                      onChange={() => onToggleMark(recipe.markId)}
                    />
                    <span className="wt-synth-copy">
                      <span className="wt-synth-top">
                        <strong>
                          <ItemNameTrigger name={recipe.resultName} onPeekItem={onPeekItem} />
                        </strong>
                        {recipe.isSynthLocked ? (
                          <span className="wt-badge wt-badge-synth-lock">
                            Synth-Locked{recipe.synthLockNote && recipe.synthLockNote !== "Synth-exclusive" ? ` · ${recipe.synthLockNote}` : ""}
                          </span>
                        ) : null}
                        {recipe.recoveryStatus ? (
                          <span className={`wt-badge ${recipe.recoveryStatus === "permanent" ? "wt-badge-permanent" : "wt-badge-recoverable"}`}>
                            {recipe.recoveryStatus === "permanent" ? "Permanent — Gone Forever" : "Disc 4 / Recoverable Later"}
                          </span>
                        ) : null}
                        {recipe.isFirstAppearance ? <span className="wt-badge wt-badge-new">New</span> : null}
                        {recipe.price ? <span className="wt-shop-price">{recipe.price}</span> : null}
                      </span>
                      <span className="wt-synth-ing">{recipe.ingredients}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </details>
        );
      })}
    </div>
  );
}

export function InlineAchievementsBlock({
  achievements,
  platform,
  isMarked,
  onToggleMark,
  compact = false,
}: {
  achievements: InlineChapterAchievement[];
  platform: ActiveAchievementPlatform | null;
  isMarked: (markId: string) => boolean;
  onToggleMark: (markId: string) => void;
  compact?: boolean;
}) {
  if (!platform || achievements.length === 0) return null;
  const resolved = achievements
    .map((entry) => {
      const info = entry.byPlatform[platform];
      return info ? { parityId: entry.parityId, ...info } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  if (resolved.length === 0) return null;

  const isTrophy = platform === "ps4";
  const nounSingular = isTrophy ? "Trophy" : "Achievement";
  const nounPlural = isTrophy ? "Trophies" : "Achievements";
  const doneCount = resolved.filter((entry) => isMarked(entry.objectiveId)).length;
  const allDone = doneCount === resolved.length;

  return (
    <div className={`wt-inline-box wt-inline-achievements${allDone ? " all-done" : ""}${compact ? " wt-step-attached" : ""}`}>
      {!compact && (
        <div className="wt-inline-header">
          <div className="wt-inline-heading-group">
            <span className="wt-inline-kicker">
              <Award size={12} aria-hidden="true" /> {platformDisplayNames[platform]} {resolved.length === 1 ? nounSingular : nounPlural}
            </span>
            <span className={`wt-inline-count${allDone ? " complete" : ""}`}>{doneCount}/{resolved.length}</span>
          </div>
        </div>
      )}
      <div className="wt-achievement-list" role="list" aria-label={`Step ${nounPlural.toLowerCase()}`}>
        {resolved.map((entry) => {
          const unlocked = isMarked(entry.objectiveId);
          return (
            <label className={`wt-achievement-row${unlocked ? " done" : ""}`} key={entry.objectiveId} role="listitem">
              <input type="checkbox" checked={unlocked} onChange={() => onToggleMark(entry.objectiveId)} />
              <span className="wt-achievement-copy">
                <span className="wt-achievement-top">
                  <span className="wt-badge wt-badge-gold">
                    <Award size={10} aria-hidden="true" /> {platformDisplayNames[platform]} {nounSingular}
                  </span>
                  <strong>{entry.name}</strong>
                </span>
                <span className="wt-achievement-criteria">{entry.criteria}</span>
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export function InlineChapterAchievementsBlock({
  achievements,
  platform,
  isMarked,
  onToggleMark,
}: {
  achievements: InlineChapterAchievement[];
  platform: ActiveAchievementPlatform | null;
  isMarked: (markId: string) => boolean;
  onToggleMark: (markId: string) => void;
}) {
  if (!platform || achievements.length === 0) return null;
  const resolved = achievements
    .map((entry) => {
      const info = entry.byPlatform[platform];
      return info ? { parityId: entry.parityId, ...info } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  if (resolved.length === 0) return null;

  const isTrophy = platform === "ps4";
  const nounPlural = isTrophy ? "Trophies" : "Achievements";
  const doneCount = resolved.filter((entry) => isMarked(entry.objectiveId)).length;
  const allDone = doneCount === resolved.length;
  const previewNames = resolved.slice(0, 4).map((entry) => entry.name).join(", ");
  const extraCount = resolved.length > 4 ? ` +${resolved.length - 4} more` : "";

  return (
    <details className={`wt-inline-collapsible wt-inline-chapter-achievements${allDone ? " all-done" : ""}`}>
      <summary className="wt-inline-collapsible-summary">
        <span className="wt-inline-kicker">
          <Award size={12} aria-hidden="true" /> Chapter {platformDisplayNames[platform]} {nounPlural}
        </span>
        <span className="wt-inline-preview">{previewNames}{extraCount}</span>
        <span className={`wt-inline-count${allDone ? " complete" : ""}`}>{doneCount}/{resolved.length}</span>
      </summary>
      <div className="wt-achievement-list wt-chapter-achievement-body" role="list" aria-label={`Chapter ${nounPlural.toLowerCase()}`}>
        {resolved.map((entry) => {
          const unlocked = isMarked(entry.objectiveId);
          return (
            <label className={`wt-achievement-row${unlocked ? " done" : ""}`} key={entry.objectiveId} role="listitem">
              <input type="checkbox" checked={unlocked} onChange={() => onToggleMark(entry.objectiveId)} />
              <span className="wt-achievement-copy">
                <span className="wt-achievement-top">
                  <strong>{entry.name}</strong>
                </span>
                <span className="wt-achievement-criteria">{entry.criteria}</span>
              </span>
            </label>
          );
        })}
      </div>
    </details>
  );
}

export function WalkthroughStepAttachments({
  treasures,
  ates,
  bossEncounters,
  shops,
  synthesis,
  achievements,
  achievementPlatform,
  stepProse = "",
  isMarked,
  onToggleMark,
  onPeekItem,
}: {
  treasures: InlineTreasureEntry[];
  ates: InlineAteEntry[];
  bossEncounters: InlineBossEncounter[];
  shops: InlineShopGroup[];
  synthesis: InlineSynthesisGroup[];
  achievements?: InlineChapterAchievement[];
  achievementPlatform?: ActiveAchievementPlatform | null;
  stepProse?: string;
  isMarked: (markId: string) => boolean;
  onToggleMark: (markId: string) => void;
  onPeekItem?: (itemName: string) => void;
}) {
  const hasVisibleAchievements = Boolean(
    achievementPlatform
    && achievements?.some((entry) => Boolean(entry.byPlatform[achievementPlatform])),
  );
  if (
    treasures.length === 0
    && ates.length === 0
    && bossEncounters.length === 0
    && shops.length === 0
    && synthesis.length === 0
    && !hasVisibleAchievements
  ) {
    return null;
  }
  return (
    <div className="wt-step-attachments">
      <InlineAtesBlock ates={ates} isMarked={isMarked} onToggleMark={onToggleMark} compact />
      <InlineTreasuresBlock treasures={treasures} isMarked={isMarked} onToggleMark={onToggleMark} onPeekItem={onPeekItem} compact />
      <InlineBossBlock encounters={bossEncounters} stepProse={stepProse} isMarked={isMarked} onToggleMark={onToggleMark} onPeekItem={onPeekItem} />
      <InlineShopsAndSynthesisBlock shops={shops} synthesis={synthesis} isMarked={isMarked} onToggleMark={onToggleMark} onPeekItem={onPeekItem} />
      <InlineAchievementsBlock achievements={achievements ?? []} platform={achievementPlatform ?? null} isMarked={isMarked} onToggleMark={onToggleMark} compact />
    </div>
  );
}
