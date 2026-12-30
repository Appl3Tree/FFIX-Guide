import { Check, ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { arcs, guideAreas } from "../data/guide";
import { treasureReferenceGroups } from "../data/treasureReferenceIndex";
import { formatPlayerText } from "../lib/playerCopy";
const areaById = new globalThis.Map(guideAreas.map((area) => [area.id, area] as const));
const arcById = new globalThis.Map(arcs.map((arc) => [arc.id, arc] as const));

const methodLabels: Record<string, string> = {
  chest: "Chest",
  "fixed-pickup": "Fixed pickup",
  "hidden-pickup": "Hidden pickup (!)",
};

const availabilityLabels: Record<string, string> = {
  "single-use": "single-use",
  "limited-window": "limited window",
  conditional: "conditional",
  repeatable: "repeatable",
  "one-time-encounter": "one-time",
  "window-unverified": "timing may vary",
};

function chapterScopeLabel(chapterId: string) {
  const area = areaById.get(chapterId);
  if (!area) return "World Map / Multiple";
  const arc = arcById.get(area.arcId);
  return `${arc?.label ?? "Story"} · ${area.title}`;
}

export function TreasureReference({ onOpenChapter, isMarked, onToggleMark, initialQuery, queryNonce }: {
  onOpenChapter: (chapterId: string) => void;
  isMarked?: (id: string) => boolean;
  onToggleMark?: (id: string) => void;
  initialQuery?: string;
  queryNonce?: number;
}) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  const [discFilter, setDiscFilter] = useState<string>("all");
  const [methodFilter, setMethodFilter] = useState<"all" | "chest" | "fixed-pickup" | "hidden-pickup">("all");
  if (queryNonce !== undefined && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    setQuery(initialQuery ?? "");
    setDiscFilter("all");
    setMethodFilter("all");
  }

  const totalPickups = useMemo(() => treasureReferenceGroups.reduce((sum, group) => sum + group.entries.length, 0), []);

  const filteredGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return treasureReferenceGroups
      .filter((group) => discFilter === "all" || areaById.get(group.chapterId)?.arcId === discFilter)
      .map((group) => {
        const methodMatched = methodFilter === "all"
          ? group.entries
          : group.entries.filter((entry) => entry.method === methodFilter);
        if (!normalizedQuery) return { ...group, entries: methodMatched };
        const chapterHay = chapterScopeLabel(group.chapterId).toLowerCase();
        if (chapterHay.includes(normalizedQuery)) return { ...group, entries: methodMatched };
        const matched = methodMatched.filter((entry) =>
          `${entry.itemName} ${entry.itemCategory} ${entry.location ?? ""} ${entry.conditions ?? ""} ${entry.notes ?? ""}`.toLowerCase().includes(normalizedQuery),
        );
        return { ...group, entries: matched };
      })
      .filter((group) => group.entries.length > 0);
  }, [discFilter, methodFilter, query]);

  const visiblePickups = useMemo(() => filteredGroups.reduce((sum, group) => sum + group.entries.length, 0), [filteredGroups]);
  const normalizedQuery = query.trim().toLowerCase();
  const deepLinkQuery = queryNonce !== undefined && normalizedQuery === initialQuery?.trim().toLowerCase() ? normalizedQuery : "";
  const hasFilters = Boolean(normalizedQuery) || discFilter !== "all" || methodFilter !== "all";

  return (
    <section className="synthesis-reference" aria-labelledby="treasure-reference-heading">
      <div className="synthesis-reference-heading">
        <div>
          <div className="eyebrow">TREASURES &amp; PICKUPS · {treasureReferenceGroups.length} CHAPTERS · {totalPickups} FIELD ITEMS</div>
          <h2 id="treasure-reference-heading">Chests &amp; field pickups by chapter</h2>
          <p>Review every treasure chest, visible pickup, and hidden exclamation-mark field item in story order across Discs I–IV. World-map Chocograph treasures are tracked separately in the Chocograph index.</p>
        </div>
      </div>

      <div className="directory-controls">
        <label className="synthesis-reference-search">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Search chests and field pickups by item, location, or chapter</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search item, room, or chapter (e.g. Excalibur, Cleyra, Memoria)"
          />
        </label>
        <label className="synthesis-reference-filter">
          <span className="sr-only">Filter treasures by story disc</span>
          <select value={discFilter} onChange={(event) => setDiscFilter(event.target.value)}>
            <option value="all">All discs</option>
            {arcs.map((arc) => <option key={arc.id} value={arc.id}>{arc.label}</option>)}
          </select>
        </label>
        <label className="synthesis-reference-filter">
          <span className="sr-only">Filter by pickup type</span>
          <select value={methodFilter} onChange={(event) => setMethodFilter(event.target.value as typeof methodFilter)}>
            <option value="all">All pickup types</option>
            <option value="chest">Chests</option>
            <option value="fixed-pickup">Fixed pickups</option>
            <option value="hidden-pickup">Hidden pickups (!)</option>
          </select>
        </label>
      </div>

      <div className="synthesis-reference-meta">
        <p>Showing {filteredGroups.length} chapters ({visiblePickups} of {totalPickups} pickups).</p>
        {hasFilters && <button type="button" className="inline-link" onClick={() => { setQuery(""); setDiscFilter("all"); setMethodFilter("all"); }}>Reset filters</button>}
      </div>

      <ol className="directory-group-list">
        {filteredGroups.map((group) => {
          const openOnNavigation = Boolean(deepLinkQuery) && (filteredGroups.length === 1
            || areaById.get(group.chapterId)?.title.toLowerCase() === deepLinkQuery
            || chapterScopeLabel(group.chapterId).toLowerCase() === deepLinkQuery
            || group.entries.some((entry) => entry.itemName.toLowerCase() === deepLinkQuery));
          return <li className="synthesis-recipe-entry" key={group.chapterId}>
            <details key={openOnNavigation ? queryNonce : undefined} open={openOnNavigation || undefined}>
              <summary>
                <span className="synthesis-recipe-name">
                  <strong>{chapterScopeLabel(group.chapterId)}</strong>
                  <small>{group.entries.length} {group.entries.length === 1 ? "pickup" : "pickups"}</small>
                </span>
                <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
              </summary>
              <div className="synthesis-recipe-body">
                <div className="directory-group-actions">
                  <button type="button" className="inline-link" onClick={() => onOpenChapter(group.chapterId)}>
                    Open {chapterScopeLabel(group.chapterId)}
                  </button>
                </div>
                <ul className="directory-stock-list">
                  {group.entries.map((entry) => {
                    const locationText = formatPlayerText(entry.location);
                    const conditionText = formatPlayerText(entry.conditions);
                    const markId = "markId" in entry && typeof entry.markId === "string" ? entry.markId : `kit.treasure:${entry.pathId}`;
                    return (
                      <li key={entry.pathId}>
                        <div className="synthesis-window-top">
                          <strong>{entry.quantity && entry.quantity > 1 ? `${entry.quantity}× ` : ""}{entry.itemName}</strong>
                          <span className="directory-price">{methodLabels[entry.method] ?? entry.method}</span>
                        </div>
                        <p className="synthesis-window-meta">{entry.itemCategory} · {availabilityLabels[entry.availability] ?? entry.availability}</p>
                        {locationText && <p>{locationText}</p>}
                        {conditionText && <p>{conditionText}</p>}
                        {onToggleMark && <label className="chapter-objective ref-progress-check">
                          <input type="checkbox" aria-label={`Collected ${entry.itemName}${locationText ? ` at ${locationText}` : ""}`} checked={isMarked?.(markId) ?? false} onChange={() => onToggleMark(markId)} />
                          <span className="custom-check" aria-hidden="true"><Check size={12} /></span>
                          <span>Collected</span>
                        </label>}
                      </li>
                    );

                  })}
                </ul>
              </div>
            </details>
          </li>;
        })}
      </ol>

      {filteredGroups.length === 0 && <div className="empty-state">No treasure chests or pickups match those filters.</div>}
    </section>
  );
}
