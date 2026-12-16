import { useEffect, useMemo, useRef, useState } from "react";
import type { ChapterFieldKit, FieldKitEnemy } from "../data/chapterFieldKitTypes";
import { getFieldKitCounts, type FieldKitTab } from "../lib/chapterFieldKit";
import { formatPlayerLabel, formatPlayerText } from "../lib/playerCopy";

type ChapterFieldKitDrawerProps = {
  kit: ChapterFieldKit;
  chapterTitle: string;
  discLabel: string;
  activeTab: FieldKitTab;
  focusEnemyId?: string | null;
  onSelectTab: (tab: FieldKitTab) => void;
  onClose: () => void;
  isMarked: (markId: string) => boolean;
  onToggleMark: (markId: string) => void;
};

const treasureMethodLabel: Record<string, string> = {
  chest: "Chest",
  "fixed-pickup": "Pickup",
  "hidden-pickup": "Hidden (!)",
};

const enemyCategoryLabel: Record<string, string> = {
  boss: "Boss",
  friendly: "Friendly",
  "event-battle": "Event",
  ordinary: "Enemy",
};

const lootSlotLabel: Record<string, string> = {
  common: "Common",
  uncommon: "Uncommon",
  "semi-rare": "Semi-rare",
  rare: "Rare",
};

export function ChapterFieldKitBar({
  kit,
  chapterTitle,
  isDrawerOpen,
  activeTab,
  isMarked,
  onOpenTab,
}: {
  kit: ChapterFieldKit | undefined;
  chapterTitle: string;
  isDrawerOpen: boolean;
  activeTab: FieldKitTab;
  isMarked: (markId: string) => boolean;
  onOpenTab: (tab: FieldKitTab) => void;
}) {
  const counts = useMemo(() => getFieldKitCounts(kit, isMarked), [kit, isMarked]);
  if (!kit) return null;

  const tabs: { id: FieldKitTab; label: string; done: number; total: number }[] = [
    ...(counts.treasures.total > 0 ? [{ id: "treasures" as const, label: "Treasures", done: counts.treasures.done, total: counts.treasures.total }] : []),
    ...(counts.enemies.total > 0 ? [{ id: "enemies" as const, label: "Enemies", done: counts.enemies.done, total: counts.enemies.total }] : []),
    ...(counts.shops.total > 0 ? [{ id: "shops" as const, label: "Shops", done: counts.shops.done, total: counts.shops.total }] : []),
    ...(counts.synthesis.total > 0 ? [{ id: "synthesis" as const, label: "Synthesis", done: counts.synthesis.done, total: counts.synthesis.total }] : []),
    ...(counts.ates.total > 0 ? [{ id: "ates" as const, label: "ATEs", done: counts.ates.done, total: counts.ates.total }] : []),
  ];
  if (tabs.length === 0) return null;

  return (
    <div className="field-kit-sticky-bar" role="region" aria-label={`${chapterTitle} chapter checklist bar`}>
      <span className="field-kit-bar-label">Checklist</span>
      <div className="field-kit-pill-row">
        {tabs.map((tab) => {
          const isActive = isDrawerOpen && activeTab === tab.id;
          const isComplete = tab.total > 0 && tab.done === tab.total;
          return (
            <button
              key={tab.id}
              type="button"
              className={`field-kit-pill${isActive ? " is-active" : ""}${isComplete ? " is-complete" : ""}`}
              aria-pressed={isActive}
              onClick={() => onOpenTab(tab.id)}
            >
              <span>{tab.label}</span>
              <span className="field-kit-pill-count">{tab.done}/{tab.total}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function SectionFieldKitPills({
  kit,
  tabs,
  focusEnemyId,
  isMarked,
  onOpen,
}: {
  kit: ChapterFieldKit | undefined;
  tabs: FieldKitTab[];
  focusEnemyId?: string | null;
  isMarked: (markId: string) => boolean;
  onOpen: (tab: FieldKitTab, enemyId?: string | null) => void;
}) {
  const counts = useMemo(() => getFieldKitCounts(kit, isMarked), [kit, isMarked]);
  if (!kit || tabs.length === 0) return null;

  const meta: Record<FieldKitTab, { label: string; done: number; total: number }> = {
    treasures: { label: "Treasures", ...counts.treasures },
    enemies: { label: "Enemies & steals", done: counts.enemies.done, total: counts.enemies.total },
    shops: { label: "Shops", ...counts.shops },
    synthesis: { label: "Synthesis", ...counts.synthesis },
    ates: { label: "ATEs", ...counts.ates },
  };

  const visibleTabs = tabs.filter((tab) => meta[tab].total > 0);
  if (visibleTabs.length === 0) return null;

  return (
    <div className="section-field-kit-row">
      {visibleTabs.map((tab) => {
        const entry = meta[tab];
        const enemyName = tab === "enemies" && focusEnemyId
          ? kit.enemies.find((enemy) => enemy.enemyId === focusEnemyId)?.name
          : undefined;
        return (
          <button
            key={tab}
            type="button"
            className="section-field-kit-chip"
            onClick={() => onOpen(tab, tab === "enemies" ? focusEnemyId : null)}
          >
            <span>{enemyName ? `${enemyName} · stats & steals` : entry.label}</span>
            <span className="section-field-kit-count">{entry.done}/{entry.total}</span>
          </button>
        );
      })}
    </div>
  );
}

function EnemyCompactRow({
  enemy,
  defaultExpanded,
  isMarked,
  onToggleMark,
}: {
  enemy: FieldKitEnemy;
  defaultExpanded: boolean;
  isMarked: (markId: string) => boolean;
  onToggleMark: (markId: string) => void;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  useEffect(() => {
    if (defaultExpanded) setExpanded(true);
  }, [defaultExpanded]);

  const enemyDone = isMarked(enemy.markId);
  const stealsDone = enemy.steals.filter((steal) => isMarked(steal.markId)).length;

  return (
    <div className={`field-kit-enemy-row${enemyDone ? " is-done" : ""}${enemy.category === "boss" ? " is-boss" : ""}`} data-enemy-id={enemy.enemyId}>
      <div className="field-kit-enemy-head">
        <input
          type="checkbox"
          className="field-kit-checkbox"
          checked={enemyDone}
          aria-label={`Mark ${enemy.name} encountered or defeated`}
          onChange={() => onToggleMark(enemy.markId)}
        />
        <button
          type="button"
          className="field-kit-enemy-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          <span className="field-kit-enemy-title">
            <strong>{enemy.name}</strong>
            {enemy.category !== "ordinary" && <span className={`field-kit-role-badge is-${enemy.category}`}>{enemyCategoryLabel[enemy.category] ?? enemy.category}</span>}
            {enemy.isFirstAppearance && <span className="field-kit-new-badge">First seen</span>}
          </span>
          <span className="field-kit-enemy-meta">
            {enemy.level ? `Lv ${enemy.level}` : ""}
            {enemy.hp ? `${enemy.level ? " · " : ""}${enemy.hp} HP` : ""}
            {enemy.steals.length > 0 ? ` · Steals ${stealsDone}/${enemy.steals.length}` : ""}
            {enemy.blueMagic.length > 0 ? ` · Eat: ${enemy.blueMagic.join(", ")}` : ""}
          </span>
        </button>
        <span className="field-kit-chevron" aria-hidden="true">{expanded ? "▾" : "▸"}</span>
      </div>

      {expanded && (
        <div className="field-kit-enemy-body">
          <div className="field-kit-stat-strip">
            {enemy.level && <span>Lv {enemy.level}</span>}
            {enemy.hp && <span>HP {enemy.hp}</span>}
            {enemy.ap && <span>AP {enemy.ap}</span>}
            {enemy.gil && <span>Gil {enemy.gil}</span>}
            {enemy.exp && <span>EXP {enemy.exp}</span>}
          </div>

          {enemy.weaknesses.length > 0 && (
            <div className="field-kit-subblock">
              <span className="field-kit-sublabel">Weaknesses &amp; statuses</span>
              <div className="field-kit-tag-list">
                {enemy.weaknesses.map((weakness) => (
                  <span key={weakness} className="field-kit-tag">{formatPlayerText(weakness).replace(/\.$/, "")}</span>
                ))}
              </div>
            </div>
          )}

          {enemy.blueMagic.length > 0 && (
            <div className="field-kit-subblock">
              <span className="field-kit-sublabel">Quina Blue Magic (Eat)</span>
              <div className="field-kit-tag-list">
                {enemy.blueMagic.map((spell) => <span key={spell} className="field-kit-tag is-blue">{spell}</span>)}
              </div>
            </div>
          )}

          {enemy.steals.length > 0 && (
            <div className="field-kit-subblock">
              <span className="field-kit-sublabel">Steal checklist ({stealsDone}/{enemy.steals.length})</span>
              <div className="field-kit-steal-list">
                {enemy.steals.map((steal) => {
                  const done = isMarked(steal.markId);
                  return (
                    <label key={steal.markId} className={`field-kit-steal-item${done ? " is-done" : ""}`}>
                      <input type="checkbox" checked={done} onChange={() => onToggleMark(steal.markId)} />
                      <span>{steal.itemName}</span>
                      <span className="field-kit-slot-label">{lootSlotLabel[steal.slot] ?? steal.slot}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {enemy.drops.length > 0 && (
            <div className="field-kit-subblock">
              <span className="field-kit-sublabel">Drops</span>
              <p className="field-kit-drops-line">
                {enemy.drops.map((drop) => `${drop.itemName} (${lootSlotLabel[drop.slot] ?? drop.slot})`).join(" · ")}
              </p>
            </div>
          )}

          {enemy.tactics.length > 0 && (
            <div className="field-kit-subblock">
              <span className="field-kit-sublabel">Tactics</span>
              {enemy.tactics.map((tactic) => (
                <p key={tactic.title} className="field-kit-tactic">
                  <strong>{tactic.title}:</strong> {formatPlayerText(tactic.detail)}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function ChapterFieldKitDrawer({
  kit,
  chapterTitle,
  discLabel,
  activeTab,
  focusEnemyId,
  onSelectTab,
  onClose,
  isMarked,
  onToggleMark,
}: ChapterFieldKitDrawerProps) {
  const [filter, setFilter] = useState("");
  const [hideChecked, setHideChecked] = useState(false);
  const [firstTimeOnly, setFirstTimeOnly] = useState(false);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  const counts = useMemo(() => getFieldKitCounts(kit, isMarked), [kit, isMarked]);

  const availableTabs = useMemo(() => {
    const result: { id: FieldKitTab; label: string; done: number; total: number }[] = [];
    if (counts.treasures.total > 0) result.push({ id: "treasures", label: "Treasures", ...counts.treasures });
    if (counts.enemies.total > 0) result.push({ id: "enemies", label: "Enemies", done: counts.enemies.done, total: counts.enemies.total });
    if (counts.shops.total > 0) result.push({ id: "shops", label: "Shops", ...counts.shops });
    if (counts.synthesis.total > 0) result.push({ id: "synthesis", label: "Synthesis", ...counts.synthesis });
    if (counts.ates.total > 0) result.push({ id: "ates", label: "ATEs", ...counts.ates });
    return result;
  }, [counts]);

  const effectiveTab = availableTabs.some((tab) => tab.id === activeTab)
    ? activeTab
    : (availableTabs[0]?.id ?? "treasures");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!focusEnemyId || effectiveTab !== "enemies" || !bodyRef.current) return;
    const target = bodyRef.current.querySelector(`[data-enemy-id="${CSS.escape(focusEnemyId)}"]`);
    if (target instanceof HTMLElement) target.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [focusEnemyId, effectiveTab, kit.chapterId]);

  const query = filter.trim().toLowerCase();

  const filteredTreasures = kit.treasures.filter((entry) => {
    if (hideChecked && isMarked(entry.markId)) return false;
    if (!query) return true;
    return `${entry.itemName} ${entry.location ?? ""} ${entry.method}`.toLowerCase().includes(query);
  });

  const filteredEnemies = kit.enemies.filter((enemy) => {
    if (firstTimeOnly && !enemy.isFirstAppearance) return false;
    if (hideChecked && isMarked(enemy.markId) && enemy.steals.every((steal) => isMarked(steal.markId))) return false;
    if (!query) return true;
    return `${enemy.name} ${enemy.category} ${enemy.steals.map((s) => s.itemName).join(" ")} ${enemy.blueMagic.join(" ")}`.toLowerCase().includes(query);
  });

  const filteredShops = kit.shops.map((shop) => ({
    ...shop,
    items: shop.items.filter((item) => {
      if (firstTimeOnly && !item.isFirstAppearance) return false;
      if (hideChecked && isMarked(item.markId)) return false;
      if (!query) return true;
      return `${item.itemName} ${shop.shopName} ${item.price}`.toLowerCase().includes(query);
    }),
  })).filter((shop) => shop.items.length > 0);

  const filteredSynthesis = kit.synthesis.filter((recipe) => {
    if (firstTimeOnly && !recipe.isFirstAppearance) return false;
    if (hideChecked && isMarked(recipe.markId)) return false;
    if (!query) return true;
    return `${recipe.resultName} ${recipe.ingredients} ${recipe.shopName}`.toLowerCase().includes(query);
  });

  const filteredAtes = kit.ates.filter((event) => {
    if (hideChecked && isMarked(event.markId)) return false;
    if (!query) return true;
    return `${event.title} ${event.location} ${event.trigger}`.toLowerCase().includes(query);
  });

  const supportsFirstTimeFilter = effectiveTab === "enemies" || effectiveTab === "shops" || effectiveTab === "synthesis";

  return (
    <>
      <div className="field-kit-backdrop" aria-hidden="true" onClick={onClose} />
      <section className="field-kit-drawer" aria-label={`${chapterTitle} field kit checklists`}>
        <div className="field-kit-drawer-head">
          <div>
            <div className="eyebrow">{discLabel.toUpperCase()} · CHAPTER CHECKLIST</div>
            <h2>{chapterTitle}</h2>
          </div>
          <button
            type="button"
            className="field-kit-close"
            aria-label="Close chapter checklist drawer"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="field-kit-drawer-tabs" role="tablist" aria-label="Chapter checklist sections">
          {availableTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={effectiveTab === tab.id}
              className={`field-kit-tab${effectiveTab === tab.id ? " is-active" : ""}`}
              onClick={() => onSelectTab(tab.id)}
            >
              <span>{tab.label}</span>
              <span className="field-kit-tab-count">{tab.done}/{tab.total}</span>
            </button>
          ))}
        </div>

        <div className="field-kit-controls">
          <input
            type="search"
            className="field-kit-search"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder={`Filter ${effectiveTab} in ${chapterTitle}`}
            aria-label={`Filter ${effectiveTab} in ${chapterTitle}`}
          />
          <div className="field-kit-toggles">
            <label className="field-kit-toggle">
              <input type="checkbox" checked={hideChecked} onChange={(event) => setHideChecked(event.target.checked)} />
              <span>Hide checked</span>
            </label>
            {supportsFirstTimeFilter && (
              <label className="field-kit-toggle">
                <input type="checkbox" checked={firstTimeOnly} onChange={(event) => setFirstTimeOnly(event.target.checked)} />
                <span>First-time only</span>
              </label>
            )}
          </div>
        </div>

        <div className="field-kit-drawer-body" ref={bodyRef}>
          {effectiveTab === "treasures" && (
            filteredTreasures.length === 0 ? (
              <p className="field-kit-empty">No matching treasures left in this chapter.</p>
            ) : (
              <div className="field-kit-list">
                {filteredTreasures.map((entry) => {
                  const done = isMarked(entry.markId);
                  const locationText = formatPlayerText(entry.location ?? entry.conditions);
                  return (
                    <label key={entry.markId} className={`field-kit-check-row${done ? " is-done" : ""}`}>
                      <input type="checkbox" checked={done} onChange={() => onToggleMark(entry.markId)} />
                      <span className="field-kit-row-copy">
                        <span className="field-kit-row-main">
                          <strong>{entry.itemName}{entry.quantity && entry.quantity > 1 ? ` ×${entry.quantity}` : ""}</strong>
                          <span className="field-kit-kind-tag">{treasureMethodLabel[entry.method] ?? entry.method}</span>
                        </span>
                        {locationText && <span className="field-kit-row-sub">{locationText}</span>}
                      </span>
                    </label>
                  );
                })}
              </div>
            )
          )}

          {effectiveTab === "enemies" && (
            filteredEnemies.length === 0 ? (
              <p className="field-kit-empty">No matching enemies in this chapter.</p>
            ) : (
              <div className="field-kit-list">
                {filteredEnemies.map((enemy) => (
                  <EnemyCompactRow
                    key={enemy.enemyId}
                    enemy={enemy}
                    defaultExpanded={enemy.enemyId === focusEnemyId}
                    isMarked={isMarked}
                    onToggleMark={onToggleMark}
                  />
                ))}
              </div>
            )
          )}

          {effectiveTab === "shops" && (
            filteredShops.length === 0 ? (
              <p className="field-kit-empty">No matching shop items in this chapter.</p>
            ) : (
              <div className="field-kit-shop-groups">
                {filteredShops.map((shop) => (
                  <section key={shop.id} className="field-kit-shop-group">
                    <h3>{formatPlayerLabel(shop.shopName)}</h3>
                    <div className="field-kit-list">
                      {shop.items.map((item) => {
                        const done = isMarked(item.markId);
                        return (
                          <label key={item.pathId} className={`field-kit-check-row${done ? " is-done" : ""}`}>
                            <input type="checkbox" checked={done} onChange={() => onToggleMark(item.markId)} />
                            <span className="field-kit-row-copy">
                              <span className="field-kit-row-main">
                                <strong>{item.itemName}</strong>
                                {item.isFirstAppearance && <span className="field-kit-new-badge">First shop</span>}
                                {item.price && <span className="field-kit-price">{item.price}</span>}
                              </span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            )
          )}

          {effectiveTab === "synthesis" && (
            filteredSynthesis.length === 0 ? (
              <p className="field-kit-empty">No matching synthesis recipes in this chapter.</p>
            ) : (
              <div className="field-kit-list">
                {filteredSynthesis.map((recipe) => {
                  const done = isMarked(recipe.markId);
                  return (
                    <label key={recipe.recipeId} className={`field-kit-check-row${done ? " is-done" : ""}`}>
                      <input type="checkbox" checked={done} onChange={() => onToggleMark(recipe.markId)} />
                      <span className="field-kit-row-copy">
                        <span className="field-kit-row-main">
                          <strong>{recipe.resultName}</strong>
                          {recipe.isFirstAppearance && <span className="field-kit-new-badge">New recipe</span>}
                          {recipe.price && <span className="field-kit-price">{recipe.price}</span>}
                        </span>
                        <span className="field-kit-row-sub">{recipe.ingredients} · {formatPlayerLabel(recipe.shopName)}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            )
          )}

          {effectiveTab === "ates" && (
            filteredAtes.length === 0 ? (
              <p className="field-kit-empty">No matching ATEs in this chapter.</p>
            ) : (
              <div className="field-kit-list">
                {filteredAtes.map((event) => {
                  const done = isMarked(event.markId);
                  return (
                    <label key={event.id} className={`field-kit-check-row${done ? " is-done" : ""}`}>
                      <input type="checkbox" checked={done} onChange={() => onToggleMark(event.markId)} />
                      <span className="field-kit-row-copy">
                        <span className="field-kit-row-main">
                          <strong>{event.title}</strong>
                          {event.triggerMode === "automatic" && <span className="field-kit-kind-tag">Auto</span>}
                        </span>
                        <span className="field-kit-row-sub">{event.location} — {formatPlayerText(event.trigger)}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            )
          )}
        </div>
      </section>
    </>
  );
}
