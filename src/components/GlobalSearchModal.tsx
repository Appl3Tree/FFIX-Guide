import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import type { GlobalSearchCategory, GlobalSearchEntry, GlobalSearchTarget } from "../data/globalSearchTypes";
import type { PlatformChoice } from "../data/guide";
import { REFERENCE_COUNTS } from "../data/referenceCounts";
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
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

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
    if (platform === "ps1" || platform === "switch" || platform === "unselected") {
      return baseEntries.filter((entry) => entry.category !== "achievement");
    }
    return [...baseEntries, ...buildAchievementSearchEntries(platform)];
  }, [baseEntries, platform]);

  const { results, countsByCategory, totalMatches } = useMemo(() => {
    if (!allEntries) return { results: [], countsByCategory: {}, totalMatches: 0 };
    return searchGlobalEntries(allEntries, query, category, 45);
  }, [allEntries, query, category]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, category]);

  const selectedIndex = activeIndex < results.length ? activeIndex : 0;
  const activeOptionId = results.length > 0 ? `${listboxId}-option-${selectedIndex}` : undefined;

  useEffect(() => {
    if (open && activeOptionId) document.getElementById(activeOptionId)?.scrollIntoView({ block: "nearest" });
  }, [open, results, activeOptionId]);

  useEffect(() => {
    if (!open) return;
    const onWindowKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape" || event.isComposing) return;
      if (document.querySelector(".qpeek-dialog") || document.querySelector('dialog[open], .auth-dialog[role="dialog"]')) return;
      event.preventDefault();
      event.stopPropagation();
      onClose();
    };
    window.addEventListener("keydown", onWindowKeyDown);
    return () => window.removeEventListener("keydown", onWindowKeyDown);
  }, [open, onClose]);

  function handleSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || results.length === 0) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => ((index < results.length ? index : 0) + direction + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      onSelectTarget(results[selectedIndex].target);
    }
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.nativeEvent.isComposing || document.querySelector(".qpeek-dialog")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = event.currentTarget.querySelectorAll<HTMLElement>('input:not([disabled]), button:not([disabled]):not([tabindex="-1"])');
    const target = event.shiftKey && document.activeElement === focusable[0]
      ? focusable[focusable.length - 1]
      : !event.shiftKey && document.activeElement === focusable[focusable.length - 1] ? focusable[0] : undefined;
    if (target) {
      event.preventDefault();
      target.focus();
    }
  }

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
        className="gsearch-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search the FFIX Guide"
        tabIndex={-1}
        onKeyDown={handleDialogKeyDown}
      >
        <div className="gsearch-input-row">
          <Search size={18} aria-hidden="true" className="gsearch-icon" />
          <input
            ref={inputRef}
            type="search"
            className="gsearch-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search enemies, items, abilities, synthesis, shops, treasures, Ragtime quiz, or walkthrough…"
            aria-label="Search across the entire FFIX guide"
            aria-controls={activeOptionId ? listboxId : undefined}
            aria-activedescendant={activeOptionId}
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

        <div className="gsearch-categories" role="group" aria-label="Filter search results by category">
          {GLOBAL_SEARCH_CATEGORIES.map((cat) => {
            const count = countsByCategory[cat.id] ?? 0;
            const disabled = Boolean(query.trim()) && cat.id !== "all" && count === 0;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={category === cat.id}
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

        <div className="gsearch-body" tabIndex={0} aria-label="Search results panel">
          {!allEntries ? (
            <p className="gsearch-empty" role="status">Loading full guide index…</p>
          ) : !query.trim() ? (
            <div className="gsearch-suggestions">
              <p className="gsearch-suggest-lead">
                Search {REFERENCE_COUNTS.enemies} enemies, {REFERENCE_COUNTS.items} items, {REFERENCE_COUNTS.synthesis} synthesis recipes, and {REFERENCE_COUNTS.treasures} chests and field pickups. Find walkthrough steps, abilities, shops, missables, ATEs, cards, Chocographs, and Ragtime Mouse answers, too.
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
            <>
              <div className="gsearch-results-meta" role="status">
                Showing {results.length} of {totalMatches} match{totalMatches === 1 ? "" : "es"} · In the search box, use ↑↓ and Enter to jump
              </div>
              <div className="gsearch-results" id={listboxId} role="listbox" aria-label="Search results">
                {results.map((entry, idx) => (
                  <button
                    key={`${entry.id}-${idx}`}
                    id={`${listboxId}-option-${idx}`}
                    type="button"
                    role="option"
                    tabIndex={-1}
                    aria-selected={idx === selectedIndex}
                    className={`gsearch-result-row${idx === selectedIndex ? " active" : ""}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onMouseDown={(event) => event.preventDefault()}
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
            </>
          )}
        </div>
      </div>
    </div>
  );
}
