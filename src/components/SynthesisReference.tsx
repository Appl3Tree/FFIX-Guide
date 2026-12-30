import { Check, ChevronDown, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { arcs, guideAreas } from "../data/guide";
import { synthesisReferenceRecords, type SynthesisReferenceRecord } from "../data/synthesisReferenceIndex";
import { formatPlayerLabel, formatPlayerText } from "../lib/playerCopy";

const PLAYER_SYNTHESIS_TIPS: Record<string, string> = {
  "game-item.pumice": "Teaches Dagger her ultimate summon, Ark.",
  "game-item.pumice-piece": "Warning: consumes Queen Stella's unique Hammer and Pumice — mutually exclusive with keeping Hammer for the bonus ending scene and Pumice for teaching Dagger Ark.",
  "game-item.save-the-queen": "Crafts a collector's inventory copy of Beatrix's signature sword (requires retaining a Disc I Javelin and Disc I/II Silver Gloves; cannot be equipped by permanent party members, can only be Thrown, and does not affect the ending).",
};
const areaById = new globalThis.Map(guideAreas.map((area) => [area.id, area] as const));
const arcById = new globalThis.Map(arcs.map((arc) => [arc.id, arc] as const));

const availabilityLabels: Record<string, string> = {
  "single-use": "single-use",
  "one-time-encounter": "one-time encounter",
  "limited-window": "limited window",
  conditional: "conditional",
  repeatable: "repeatable",
  "window-unverified": "stock may vary",
};

const shopHubOptions = [
  { id: "all", label: "All synthesis shops" },
  { id: "lindblum", label: "Lindblum" },
  { id: "treno", label: "Treno" },
  { id: "black-mage-village", label: "Black Mage Village" },
  { id: "alexandria", label: "Alexandria" },
  { id: "daguerreo", label: "Daguerreo" },
  { id: "hades", label: "Hades (Memoria)" },
] as const;

type ShopHubFilter = (typeof shopHubOptions)[number]["id"];

function chapterScopeLabel(chapterId: string) {
  const area = areaById.get(chapterId);
  if (!area) return "World Map / Multiple";
  const arc = arcById.get(area.arcId);
  return `${arc?.label ?? "Story"} · ${area.title}`;
}

function recipeMatchesHub(record: SynthesisReferenceRecord, hub: ShopHubFilter) {
  if (hub === "all") return true;
  const haystacks = [record.earliestShopName, ...record.windows.map((window) => window.shopName)].join(" ").toLowerCase();
  if (hub === "black-mage-village") return haystacks.includes("black mage village") || haystacks.includes("black cat");
  return haystacks.includes(hub);
}

export function SynthesisReference({ onOpenChapter, isMarked, onToggleMark, initialQuery, queryNonce }: {
  onOpenChapter: (chapterId: string) => void;
  isMarked?: (id: string) => boolean;
  onToggleMark?: (id: string) => void;
  initialQuery?: string;
  queryNonce?: number;
}) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  const [shopHub, setShopHub] = useState<ShopHubFilter>("all");
  if (queryNonce !== undefined && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    setQuery(initialQuery ?? "");
    setShopHub("all");
  }

  const filteredRecipes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return synthesisReferenceRecords.filter((record) => {
      if (!recipeMatchesHub(record, shopHub)) return false;
      if (!normalizedQuery) return true;
      const searchText = [
        record.resultName,
        record.resultCategory,
        record.earliestShopName,
        chapterScopeLabel(record.earliestChapterId),
        ...record.ingredients.map((ingredient) => ingredient.name),
        ...record.windows.flatMap((window) => [window.shopName, chapterScopeLabel(window.chapterId), window.conditions ?? "", window.notes ?? ""]),
        record.notes ?? "",
      ].join(" ").toLowerCase();
      return searchText.includes(normalizedQuery);
    });
  }, [query, shopHub]);

  const normalizedQuery = query.trim().toLowerCase();
  const deepLinkQuery = queryNonce !== undefined && normalizedQuery === initialQuery?.trim().toLowerCase() ? normalizedQuery : "";
  const hasFilters = Boolean(normalizedQuery) || shopHub !== "all";

  return (
    <section className="synthesis-reference" aria-labelledby="synthesis-reference-heading">
      <div className="synthesis-reference-heading">
        <div>
          <div className="eyebrow">SYNTHESIS · {synthesisReferenceRecords.length} RECIPES</div>
          <h2 id="synthesis-reference-heading">Synthesis recipe index</h2>
          <p>Search by crafted item, ingredient, or shop hub to check every formula, Gil fee, and shop window across Discs I–IV.</p>
        </div>
      </div>

      <div className="synthesis-reference-controls">
        <label className="synthesis-reference-search">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Search synthesis recipes by output item, ingredient, or shop</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search output, ingredient, or shop (e.g. Cotton Robe, Wrist, Hades)"
          />
        </label>
        <label className="synthesis-reference-filter">
          <span className="sr-only">Filter synthesis recipes by shop hub</span>
          <select value={shopHub} onChange={(event) => setShopHub(event.target.value as ShopHubFilter)}>
            {shopHubOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
          </select>
        </label>
      </div>

      <div className="synthesis-reference-meta">
        <p>Showing {filteredRecipes.length} of {synthesisReferenceRecords.length} recipes.</p>
        {hasFilters && <button type="button" className="inline-link" onClick={() => { setQuery(""); setShopHub("all"); }}>Reset filters</button>}
      </div>

      <ol className="synthesis-reference-list">
        {filteredRecipes.map((record) => {
          const formula = record.ingredients.map((ingredient) => `${ingredient.quantity > 1 ? `${ingredient.quantity}× ` : ""}${ingredient.name}`).join(" + ");
          const openOnNavigation = Boolean(deepLinkQuery) && (filteredRecipes.length === 1 || record.resultName.toLowerCase() === deepLinkQuery);
          const markId = `kit.synth:${record.id}`;
          return (
            <li className="synthesis-recipe-entry" key={record.id}>
              <details key={openOnNavigation ? queryNonce : undefined} open={openOnNavigation || undefined}>
                <summary>
                  <span className="synthesis-recipe-name">
                    <strong>{record.resultName}</strong>
                    <small>{formula} · {record.cost.amount.toLocaleString()} Gil · {record.windows.length} shop {record.windows.length === 1 ? "window" : "windows"}</small>
                  </span>
                  <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
                </summary>
                <div className="synthesis-recipe-body">
                  {onToggleMark && <label className="chapter-objective ref-progress-check">
                    <input type="checkbox" aria-label={`Crafted ${record.resultName}`} checked={isMarked?.(markId) ?? false} onChange={() => onToggleMark(markId)} />
                    <span className="custom-check" aria-hidden="true"><Check size={12} /></span>
                    <span>Crafted</span>
                  </label>}
                  <p className="synthesis-recipe-formula"><strong>Formula:</strong> {formula} + {record.cost.amount.toLocaleString()} Gil → <strong>{record.resultName}</strong> ({record.resultCategory})</p>
                  {PLAYER_SYNTHESIS_TIPS[record.resultItemId] && <p className="synthesis-recipe-note">{PLAYER_SYNTHESIS_TIPS[record.resultItemId]}</p>}
                  {record.windows.length > 0 && (
                    <div className="synthesis-recipe-windows">
                      <h3>Shop windows</h3>
                      <ul>
                        {record.windows.map((window) => {
                          const conditionText = formatPlayerText(window.conditions);
                          return (
                            <li key={window.pathId}>
                              <div className="synthesis-window-top">
                                <strong>{formatPlayerLabel(window.shopName)}</strong>
                                <button type="button" className="inline-link" onClick={() => onOpenChapter(window.chapterId)}>
                                  Open {chapterScopeLabel(window.chapterId)}
                                </button>
                              </div>
                              <p className="synthesis-window-meta">{availabilityLabels[window.availability] ?? window.availability}{window.cost ? ` · ${window.cost.amount.toLocaleString()} Gil` : ""}</p>
                              {conditionText && <p>{conditionText}</p>}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              </details>
            </li>
          );
        })}
      </ol>

      {filteredRecipes.length === 0 && <div className="empty-state">No synthesis recipes match that search and shop filter.</div>}
    </section>
  );
}
