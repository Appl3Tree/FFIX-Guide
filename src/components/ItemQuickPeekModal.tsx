import { useEffect, useRef, useState } from "react";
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
  const dialogRef = useRef<HTMLDivElement>(null);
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
    const frame = requestAnimationFrame(() => closeButtonRef.current?.focus());
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [
        ...dialogRef.current.querySelectorAll<HTMLElement>(
          "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])",
        ),
      ].filter((el) => {
        const style = getComputedStyle(el);
        return style.display !== "none" && style.visibility !== "hidden";
      });
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocus && previousFocus.isConnected) previousFocus.focus();
    };
  }, [itemName, onClose]);

  if (!itemName) return null;

  return (
    <div
      className="qpeek-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div ref={dialogRef} className="qpeek-dialog" role="dialog" aria-modal="true" aria-labelledby="qpeek-title">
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
