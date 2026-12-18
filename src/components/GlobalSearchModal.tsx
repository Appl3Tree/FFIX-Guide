import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import type { GlobalSearchCategory, GlobalSearchEntry, GlobalSearchTarget } from "../data/globalSearchTypes";
import type { PlatformChoice } from "../data/guide";
import {
  buildAchievementSearchEntries,
  GLOBAL_SEARCH_CATEGORIES,
  loadGlobalSearchIndex,
  QUICK_SEARCH_SUGGESTIONS,
  searchGlobalEntries,
} from "../lib/globalSearch";

export function GlobalSearchModal({
  open,
  initialQuery,
  platform,
  onClose,
  onSelectTarget,
}: {
  open: boolean;
  initialQuery: string;
  platform: PlatformChoice;
  onClose: () => void;
  onSelectTarget: (target: GlobalSearchTarget) => void;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<"all" | GlobalSearchCategory>("all");
  const [baseEntries, setBaseEntries] = useState<GlobalSearchEntry[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery(initialQuery);
    setCategory("all");
    setActiveIndex(0);
    let active = true;
    void loadGlobalSearchIndex().then((entries) => {
      if (active) setBaseEntries(entries);
    });
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, [open, initialQuery]);

  const allEntries = useMemo(() => {
    if (!baseEntries) return null;
    return [...baseEntries, ...buildAchievementSearchEntries(platform)];
  }, [baseEntries, platform]);

  const { results, countsByCategory, totalMatches } = useMemo(() => {
    if (!allEntries) return { results: [], countsByCategory: {}, totalMatches: 0 };
    return searchGlobalEntries(allEntries, query, category, 45);
  }, [allEntries, query, category]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, category]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )];
        if (focusable.length > 0) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          const active = document.activeElement;
          if (event.shiftKey && (active === first || !dialogRef.current.contains(active))) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && (active === last || !dialogRef.current.contains(active))) {
            event.preventDefault();
            first.focus();
          }
        }
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((idx) => (results.length === 0 ? 0 : (idx + 1) % results.length));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((idx) => (results.length === 0 ? 0 : (idx - 1 + results.length) % results.length));
      } else if (event.key === "Enter" && results.length > 0) {
        const chosen = results[activeIndex] ?? results[0];
        if (chosen) {
          event.preventDefault();
          onSelectTarget(chosen.target);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, results, activeIndex, onClose, onSelectTarget]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  if (!open) return null;

  return (
    <div
      className="gsearch-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="gsearch-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search the FFIX Guide"
      >
        <div className="gsearch-input-row">
          <Search size={18} aria-hidden="true" className="gsearch-icon" />
          <input
            ref={inputRef}
            type="search"
            className="gsearch-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search enemies, items, abilities, synthesis, shops, treasures, Ragtime quiz, or walkthrough…"
            aria-label="Search across the entire FFIX guide"
          />
          {query && (
            <button
              type="button"
              className="gsearch-clear-btn"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
          <button type="button" className="gsearch-esc-btn" onClick={onClose} aria-label="Close search">
            Esc
          </button>
        </div>

        <div className="gsearch-categories" role="tablist" aria-label="Filter search results by category">
          {GLOBAL_SEARCH_CATEGORIES.map((cat) => {
            const count = countsByCategory[cat.id] ?? 0;
            const disabled = Boolean(query.trim()) && cat.id !== "all" && count === 0;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                className={`gsearch-cat-pill${category === cat.id ? " active" : ""}`}
                disabled={disabled}
                onClick={() => setCategory(cat.id)}
              >
                <span>{cat.label}</span>
                {query.trim() && count > 0 ? <span className="gsearch-cat-count">{count}</span> : null}
              </button>
            );
          })}
        </div>

        <div className="gsearch-body" ref={listRef}>
          {!allEntries ? (
            <p className="gsearch-empty" role="status">Loading full guide index…</p>
          ) : !query.trim() ? (
            <div className="gsearch-suggestions">
              <p className="gsearch-suggest-lead">
                Search all 44 walkthrough chapters, 199 enemies, 341 items, abilities &amp; Blue Magic, 64 synthesis recipes, 65 shops, 269 chests, 144 missables, 83 ATEs, 100 Tetra Master cards, 24 Chocographs, and the Ragtime Mouse quiz.
              </p>
              <div className="gsearch-suggest-label">TRY SEARCHING</div>
              <div className="gsearch-suggest-chips">
                {QUICK_SEARCH_SUGGESTIONS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    className="gsearch-suggest-chip"
                    onClick={() => {
                      setQuery(term);
                      inputRef.current?.focus();
                    }}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p className="gsearch-empty">
              No matches for “{query}”{category !== "all" ? ` in ${GLOBAL_SEARCH_CATEGORIES.find((c) => c.id === category)?.label}` : ""}. Try another term or switch to All categories.
            </p>
          ) : (
            <div className="gsearch-results" role="listbox" aria-label="Search results">
              <div className="gsearch-results-meta">
                Showing {results.length} of {totalMatches} match{totalMatches === 1 ? "" : "es"} · Use ↑↓ and Enter to jump
              </div>
              {results.map((entry, idx) => (
                <button
                  key={entry.id}
                  type="button"
                  role="option"
                  aria-selected={idx === activeIndex}
                  data-active={idx === activeIndex ? "true" : undefined}
                  className={`gsearch-result-row${idx === activeIndex ? " active" : ""}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => onSelectTarget(entry.target)}
                >
                  <span className={`gsearch-badge gsearch-badge-${entry.category}`}>{entry.badge}</span>
                  <span className="gsearch-result-copy">
                    <strong>{entry.title}</strong>
                    {entry.subtitle ? <small>{entry.subtitle}</small> : null}
                  </span>
                  <ArrowRight size={14} aria-hidden="true" className="gsearch-arrow" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
