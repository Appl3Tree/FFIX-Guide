import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, X } from "lucide-react";
import { lookupQuickPeekItem, type QuickPeekItem } from "../lib/itemQuickPeek";

export function ItemQuickPeekModal({
  itemName,
  onClose,
  onOpenInGlossary,
}: {
  itemName: string | null;
  onClose: () => void;
  onOpenInGlossary: (itemName: string) => void;
}) {
  const [item, setItem] = useState<QuickPeekItem | null>(null);
  const [loading, setLoading] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!itemName) {
      setItem(null);
      return;
    }
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    let active = true;
    setLoading(true);
    void lookupQuickPeekItem(itemName).then((found) => {
      if (!active) return;
      setItem(found);
      setLoading(false);
    });
    closeButtonRef.current?.focus();
    const onWindowEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape" || document.querySelector('dialog[open], .auth-dialog[role="dialog"]')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      event.stopPropagation();
      onClose();
    };
    window.addEventListener("keydown", onWindowEscape, true);
    return () => {
      active = false;
      window.removeEventListener("keydown", onWindowEscape, true);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [itemName, onClose]);

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
    const target = event.shiftKey && document.activeElement === buttons[0]
      ? buttons[buttons.length - 1]
      : !event.shiftKey && document.activeElement === buttons[buttons.length - 1] ? buttons[0] : undefined;
    if (target) {
      event.preventDefault();
      target.focus();
    }
  }

  if (!itemName) return null;

  return (
    <div
      className="qpeek-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="qpeek-dialog" role="dialog" aria-modal="true" aria-labelledby="qpeek-title" tabIndex={-1} onKeyDown={handleDialogKeyDown}>
        <div className="qpeek-head">
          <div>
            <span className="eyebrow">{item ? `${item.categoryLabel.toUpperCase()}${item.earliestChapter ? ` · FIRST: ${item.earliestChapter.toUpperCase()}` : ""}` : "ITEM QUICK-PEEK"}</span>
            <h2 id="qpeek-title">{item?.name ?? itemName}</h2>
          </div>
          <button ref={closeButtonRef} type="button" className="qpeek-close" onClick={onClose} aria-label="Close item quick-peek">
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="qpeek-body">
          {loading ? (
            <p className="qpeek-loading" role="status">Loading item details…</p>
          ) : !item ? (
            <p className="qpeek-loading">No detailed catalog entry found for “{itemName}”.</p>
          ) : (
            <>
              {item.taughtAbilities.length > 0 ? (
                <section className="qpeek-section">
                  <h3>Abilities taught</h3>
                  <ul className="qpeek-ability-list">
                    {item.taughtAbilities.map((ability) => (
                      <li key={ability.name}>
                        <div className="qpeek-ability-top">
                          <strong>{ability.name}</strong>
                          <span className="wt-badge wt-badge-teal">{ability.kind}</span>
                        </div>
                        {ability.learners.length > 0 ? (
                          <small>{ability.learners.join(" · ")}</small>
                        ) : null}
                        {ability.effect ? <p>{ability.effect}</p> : null}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : (
                <p className="qpeek-muted">Does not teach character abilities.</p>
              )}

              {item.paths.length > 0 ? (
                <section className="qpeek-section">
                  <h3>Where to get it {item.totalPathCount > item.paths.length ? `(showing first ${item.paths.length} of ${item.totalPathCount})` : ""}</h3>
                  <ul className="qpeek-path-list">
                    {item.paths.map((path, index) => (
                      <li key={`${path.chapterTitle}-${path.methodLabel}-${index}`}>
                        <span className="wt-badge">{path.methodLabel}</span>
                        <span className="qpeek-path-copy">
                          <strong>{path.chapterTitle}</strong>
                          {path.detail ? <small>{path.detail}</small> : null}
                        </span>
                        {path.price ? <span className="wt-shop-price">{path.price}</span> : null}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </>
          )}
        </div>

        <div className="qpeek-foot">
          <button
            type="button"
            className="qpeek-glossary-btn"
            onClick={() => onOpenInGlossary(item?.name ?? itemName)}
          >
            <span>Open in Item Glossary</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
          <button type="button" className="secondary-button" onClick={onClose}>
            Keep reading
          </button>
        </div>
      </div>
    </div>
  );
}
