import { ChevronDown, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { arcs, guideAreas } from "../data/guide";
import type { ShopReferenceGroup } from "../data/shopReferencePart1";
import { formatPlayerLabel, formatPlayerText } from "../lib/playerCopy";
const areaById = new globalThis.Map(guideAreas.map((area) => [area.id, area] as const));
const arcById = new globalThis.Map(arcs.map((arc) => [arc.id, arc] as const));

const availabilityLabels: Record<string, string> = {
  "single-use": "single-use",
  "one-time-encounter": "one-time",
  "limited-window": "limited window",
  conditional: "conditional",
  repeatable: "repeatable",
  "window-unverified": "stock may vary",
};

const sellerKindLabels: Record<string, string> = {
  shop: "Town shop",
  mogshop: "Mogshop",
  auction: "Treno Auction",
};

function chapterScopeLabel(chapterId: string) {
  const area = areaById.get(chapterId);
  if (!area) return "World Map / Multiple";
  const arc = arcById.get(area.arcId);
  return `${arc?.label ?? "Story"} · ${area.title}`;
}

export function ShopReference({ onOpenChapter, initialQuery, queryNonce }: {
  onOpenChapter: (chapterId: string) => void;
  initialQuery?: string;
  queryNonce?: number;
}) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  const [discFilter, setDiscFilter] = useState<string>("all");
  const [kindFilter, setKindFilter] = useState<"all" | "shop" | "mogshop" | "auction">("all");
  if (queryNonce !== undefined && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    setQuery(initialQuery ?? "");
    setDiscFilter("all");
    setKindFilter("all");
  }
  const [shopReferenceGroups, setShopReferenceGroups] = useState<ShopReferenceGroup[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    void Promise.all([
      import("../data/shopReferencePart1"),
      import("../data/shopReferencePart2"),
    ])
      .then(([part1, part2]) => {
        if (active) {
          setShopReferenceGroups([...part1.shopReferenceGroupsPart1, ...part2.shopReferenceGroupsPart2]);
          setLoadError(false);
        }
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => { active = false; };
  }, [loadAttempt]);

  const loadedGroups = useMemo(() => shopReferenceGroups ?? [], [shopReferenceGroups]);
  const totalListings = useMemo(() => loadedGroups.reduce((sum, group) => sum + group.entries.length, 0), [loadedGroups]);

  const filteredGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return loadedGroups
      .filter((group) => {
        if (discFilter !== "all" && areaById.get(group.chapterId)?.arcId !== discFilter) return false;
        if (kindFilter !== "all" && group.kind !== kindFilter) return false;
        return true;
      })
      .map((group) => {
        if (!normalizedQuery) return group;
        const groupHay = `${formatPlayerLabel(group.shopName)} ${chapterScopeLabel(group.chapterId)}`.toLowerCase();
        if (groupHay.includes(normalizedQuery)) return group;
        const matchingEntries = group.entries.filter((entry) =>
          `${entry.itemName} ${entry.itemCategory} ${entry.conditions ?? ""} ${entry.notes ?? ""}`.toLowerCase().includes(normalizedQuery),
        );
        return { ...group, entries: matchingEntries };
      })
      .filter((group) => group.entries.length > 0);
  }, [discFilter, kindFilter, loadedGroups, query]);

  const visibleListings = useMemo(() => filteredGroups.reduce((sum, group) => sum + group.entries.length, 0), [filteredGroups]);
  const normalizedQuery = query.trim().toLowerCase();
  const deepLinkQuery = queryNonce !== undefined && normalizedQuery === initialQuery?.trim().toLowerCase() ? normalizedQuery : "";
  const hasFilters = Boolean(normalizedQuery) || discFilter !== "all" || kindFilter !== "all";

  return (
    <section className="synthesis-reference" aria-labelledby="shop-reference-heading">
      <div className="synthesis-reference-heading">
        <div>
          <div className="eyebrow">SHOPS &amp; AUCTION · {loadedGroups.length} STOCK TABLES · {totalListings} LISTINGS</div>
          <h2 id="shop-reference-heading">Shops, Mogshops &amp; Treno Auction directory</h2>
          <p>Browse every shop inventory, Moogle stock window, and Treno Auction lot across Discs I–IV by item, seller, or disc.</p>
        </div>
      </div>

      <div className="directory-controls">
        <label className="synthesis-reference-search">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Search shops, auction lots, or items for sale</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search item, shop, or town (e.g. Lindblum, Wrist, Auction)"
          />
        </label>
        <label className="synthesis-reference-filter">
          <span className="sr-only">Filter shops by story disc</span>
          <select value={discFilter} onChange={(event) => setDiscFilter(event.target.value)}>
            <option value="all">All discs</option>
            {arcs.map((arc) => <option key={arc.id} value={arc.id}>{arc.label}</option>)}
          </select>
        </label>
        <label className="synthesis-reference-filter">
          <span className="sr-only">Filter by seller type</span>
          <select value={kindFilter} onChange={(event) => setKindFilter(event.target.value as typeof kindFilter)}>
            <option value="all">All seller types</option>
            <option value="shop">Town shops</option>
            <option value="mogshop">Mogshops &amp; Moogle shops</option>
            <option value="auction">Treno Auction House</option>
          </select>
        </label>
      </div>

      <div className="synthesis-reference-meta">
        <p>
          {loadError
            ? "Could not load shop & auction tables."
            : shopReferenceGroups === null
              ? "Loading shop & auction tables…"
              : `Showing ${filteredGroups.length} of ${loadedGroups.length} shop tables (${visibleListings} listings).`}
        </p>
        {loadError && (
          <button type="button" className="inline-link" onClick={() => { setLoadError(false); setLoadAttempt((n) => n + 1); }}>
            Retry loading
          </button>
        )}
        {hasFilters && <button type="button" className="inline-link" onClick={() => { setQuery(""); setDiscFilter("all"); setKindFilter("all"); }}>Reset filters</button>}
      </div>

      <ol className="directory-group-list">
        {filteredGroups.map((group) => {
          const shopName = formatPlayerLabel(group.shopName);
          const openOnNavigation = Boolean(deepLinkQuery) && (filteredGroups.length === 1
            || shopName.toLowerCase() === deepLinkQuery
            || areaById.get(group.chapterId)?.title.toLowerCase() === deepLinkQuery
            || group.entries.some((entry) => entry.itemName.toLowerCase() === deepLinkQuery));
          return <li className="synthesis-recipe-entry" key={group.id}>
            <details key={openOnNavigation ? queryNonce : undefined} open={openOnNavigation || undefined}>
              <summary>
                <span className="synthesis-recipe-name">
                  <strong>{shopName}</strong>
                  <small>{chapterScopeLabel(group.chapterId)} · {sellerKindLabels[group.kind]} · {group.entries.length} {group.entries.length === 1 ? "item" : "items"}</small>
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
                    const conditionText = formatPlayerText(entry.conditions);
                    return (
                      <li key={entry.pathId}>
                        <div className="synthesis-window-top">
                          <strong>{entry.itemName}</strong>
                          <span className="directory-price">{entry.cost ? `${entry.cost.amount.toLocaleString()} ${entry.cost.currency === "gil" ? "Gil" : entry.cost.currency}` : "Variable bid"}</span>
                        </div>
                        <p className="synthesis-window-meta">{entry.itemCategory} · {availabilityLabels[entry.availability] ?? entry.availability}</p>
                        {conditionText && <p>{conditionText}</p>}
                      </li>
                    );

                  })}
                </ul>
              </div>
            </details>
          </li>;
        })}
      </ol>

      {shopReferenceGroups !== null && filteredGroups.length === 0 && <div className="empty-state">No shop tables or items match those filters.</div>}
    </section>
  );
}
