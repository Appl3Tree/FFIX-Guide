import { ChevronDown, ExternalLink, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { arcs, guideAreas } from "../data/guide";
import { sourceLinks } from "../data/sourceLinks";
import { synthesisReferenceRecords, type SynthesisReferenceRecord } from "../data/synthesisReferenceIndex";

const sourceById = new globalThis.Map<string, (typeof sourceLinks)[number]>(sourceLinks.map((source) => [source.id, source] as const));
const areaById = new globalThis.Map(guideAreas.map((area) => [area.id, area] as const));
const arcById = new globalThis.Map(arcs.map((arc) => [arc.id, arc] as const));

const availabilityLabels: Record<string, string> = {
  "single-use": "single-use",
  "one-time-encounter": "one-time encounter",
  "limited-window": "limited window",
  conditional: "conditional",
  repeatable: "repeatable",
  "window-unverified": "window unverified",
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
  if (!area) return chapterId;
  const arc = arcById.get(area.arcId);
  return `${arc?.label ?? "Story"} · ${area.title}`;
}

function recipeMatchesHub(record: SynthesisReferenceRecord, hub: ShopHubFilter) {
  if (hub === "all") return true;
  const haystacks = [record.earliestShopName, ...record.windows.map((window) => window.shopName)].join(" ").toLowerCase();
  if (hub === "black-mage-village") return haystacks.includes("black mage village") || haystacks.includes("black cat");
  return haystacks.includes(hub);
}

export function SynthesisReference({ onOpenChapter }: { onOpenChapter: (chapterId: string) => void }) {
  const [query, setQuery] = useState("");
  const [shopHub, setShopHub] = useState<ShopHubFilter>("all");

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

  const hasFilters = query.trim().length > 0 || shopHub !== "all";

  return (
    <section className="synthesis-reference" aria-labelledby="synthesis-reference-heading">
      <div className="synthesis-reference-heading">
        <div>
          <div className="eyebrow">SYNTHESIS · ALL {synthesisReferenceRecords.length} MODELED RECIPES</div>
          <h2 id="synthesis-reference-heading">Synthesis recipe index</h2>
          <p>Search by crafted item, required ingredient, or shop hub to inspect every source-checked formula, Gil fee, and shop window across Discs I–IV.</p>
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
          return (
            <li className="synthesis-recipe-entry" key={record.id}>
              <details>
                <summary>
                  <span className="synthesis-recipe-name">
                    <strong>{record.resultName}</strong>
                    <small>{formula} · {record.cost.amount.toLocaleString()} Gil · {record.windows.length} shop {record.windows.length === 1 ? "window" : "windows"}</small>
                  </span>
                  <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
                </summary>
                <div className="synthesis-recipe-body">
                  <p className="synthesis-recipe-formula"><strong>Formula:</strong> {formula} + {record.cost.amount.toLocaleString()} Gil → <strong>{record.resultName}</strong> ({record.resultCategory})</p>
                  {record.notes && <p className="synthesis-recipe-note">{record.notes}</p>}
                  {record.windows.length > 0 && (
                    <div className="synthesis-recipe-windows">
                      <h3>Shop windows</h3>
                      <ul>
                        {record.windows.map((window) => (
                          <li key={window.pathId}>
                            <div className="synthesis-window-top">
                              <strong>{window.shopName}</strong>
                              <button type="button" className="inline-link" onClick={() => onOpenChapter(window.chapterId)}>
                                Open {chapterScopeLabel(window.chapterId)}
                              </button>
                            </div>
                            <p className="synthesis-window-meta">{availabilityLabels[window.availability] ?? window.availability}{window.cost ? ` · ${window.cost.amount.toLocaleString()} Gil` : ""}</p>
                            {window.conditions && <p>{window.conditions}</p>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="synthesis-recipe-sources" aria-label={`Sources for ${record.resultName} recipe`}>
                    {record.sourceIds.map((sourceId) => {
                      const source = sourceById.get(sourceId);
                      return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
                    })}
                  </div>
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
