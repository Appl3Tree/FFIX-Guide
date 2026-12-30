import type { KeyboardEvent } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Focus,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type { PlaystyleMode } from "../lib/companionStore.ts";
import {
  CHAPTER_CUTOFF_HEADLINES,
  PLAYSTYLE_OPTIONS,
  type ChapterCutoffGate,
  type CutoffGateItemKind,
  type NextMissableCutoffInfo,
  type PlaystyleProgressSummary,
} from "../domain/companion.ts";
import type { WakeLockResult } from "../hooks/useWakeLock.ts";
import { formatPlayerText } from "../lib/playerCopy.ts";

const GATE_KIND_LABELS: Record<CutoffGateItemKind, string> = {
  cutoff: "Cutoff",
  treasure: "Pickup",
  ate: "ATE",
  objective: "Objective",
  achievement: "Achievement",
};

export function PlaystyleModeBar({
  playstyle,
  progress,
  onSelectPlaystyle,
  compact = false,
}: {
  playstyle: PlaystyleMode;
  progress: PlaystyleProgressSummary;
  onSelectPlaystyle: (mode: PlaystyleMode) => void;
  compact?: boolean;
}) {
  const activeMeta = PLAYSTYLE_OPTIONS.find((option) => option.id === playstyle) ?? PLAYSTYLE_OPTIONS[2];
  const handleRadioKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const idx = PLAYSTYLE_OPTIONS.findIndex((option) => option.id === playstyle);
    const nextIdx = event.key === "ArrowRight" || event.key === "ArrowDown"
      ? (idx + 1) % PLAYSTYLE_OPTIONS.length
      : event.key === "ArrowLeft" || event.key === "ArrowUp"
        ? (idx - 1 + PLAYSTYLE_OPTIONS.length) % PLAYSTYLE_OPTIONS.length
        : event.key === "Home" ? 0
          : event.key === "End" ? PLAYSTYLE_OPTIONS.length - 1
            : null;
    if (nextIdx === null) return;
    event.preventDefault();
    onSelectPlaystyle(PLAYSTYLE_OPTIONS[nextIdx].id);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]')[nextIdx]?.focus();
  };
  return (
    <div className={`companion-playstyle-bar${compact ? " is-compact" : ""}`} role="region" aria-label="Playstyle mode selector">
      <div className="companion-playstyle-head">
        <span className="companion-kicker">
          <Compass size={13} aria-hidden="true" /> PLAYSTYLE MODE
        </span>
        <span className="companion-playstyle-stat" aria-live="polite">
          <strong>{progress.percent}%</strong>
          <span>
            ({progress.completed}/{progress.total} · {progress.permanentMissablesCompleted}/{progress.permanentMissablesTotal} cutoffs)
          </span>
        </span>
      </div>
      <div className="companion-playstyle-pills" role="radiogroup" aria-label="Choose completion playstyle" onKeyDown={handleRadioKeyDown}>
        {PLAYSTYLE_OPTIONS.map((option) => {
          const selected = playstyle === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              className={`companion-playstyle-pill${selected ? " is-active" : ""}`}
              title={option.description}
              onClick={() => onSelectPlaystyle(option.id)}
            >
              {compact ? option.shortLabel : option.label}
            </button>
          );
        })}
      </div>
      {!compact && <p className="companion-playstyle-desc">{activeMeta.description}</p>}
    </div>
  );
}

export function WalkthroughCompanionStrip({
  playstyle,
  progress,
  focusMode,
  wakeLockEnabled,
  wakeLock,
  nextCutoff,
  onSelectPlaystyle,
  onToggleFocusMode,
  onToggleWakeLock,
  onJumpToCutoff,
}: {
  playstyle: PlaystyleMode;
  progress: PlaystyleProgressSummary;
  focusMode: boolean;
  wakeLockEnabled: boolean;
  wakeLock: WakeLockResult;
  nextCutoff: NextMissableCutoffInfo | null;
  onSelectPlaystyle: (mode: PlaystyleMode) => void;
  onToggleFocusMode: () => void;
  onToggleWakeLock: () => void;
  onJumpToCutoff: (chapterId: string) => void;
}) {
  const wakeLabel = !wakeLock.supported
    ? "Wake Lock N/A"
    : wakeLockEnabled
      ? wakeLock.status === "active"
        ? "Screen Awake"
        : wakeLock.status === "pending"
          ? "Waking…"
          : "Awake Blocked"
      : "Keep Screen Awake";

  return (
    <section className="wt-companion-panel" aria-label="Companion controls and next cutoff tracker">
      <div className="wt-companion-top">
        <PlaystyleModeBar
          playstyle={playstyle}
          progress={progress}
          onSelectPlaystyle={onSelectPlaystyle}
          compact
        />
        <div className="wt-companion-toggles">
          <button
            type="button"
            className={`wt-companion-btn${focusMode ? " is-active" : ""}`}
            aria-pressed={focusMode}
            onClick={onToggleFocusMode}
            title="Show one step at a time with thumb-friendly couch/phone navigation"
          >
            <Focus size={15} aria-hidden="true" />
            <span>{focusMode ? "Focus: Current Step" : "Focus / Current Step"}</span>
          </button>
          <button
            type="button"
            className={`wt-companion-btn${wakeLockEnabled && wakeLock.status === "active" ? " is-active" : ""}`}
            aria-pressed={wakeLockEnabled}
            disabled={!wakeLock.supported}
            onClick={onToggleWakeLock}
            title={
              wakeLock.supported
                ? "Prevent your phone or tablet screen from dimming while playing"
                : "Screen Wake Lock is not supported in this browser"
            }
          >
            <Smartphone size={15} aria-hidden="true" />
            <span>{wakeLabel}</span>
          </button>
        </div>
      </div>

      {nextCutoff ? (
        <div
          className={`wt-next-cutoff-banner${nextCutoff.isCurrentChapter ? " is-here" : ""}${nextCutoff.record.severity === "critical" ? " is-critical" : ""}`}
          role="region"
          aria-label="Next missable cutoff warning"
        >
          <div className="wt-next-cutoff-copy">
            <div className="wt-next-cutoff-topline">
              <span className="wt-next-cutoff-kicker">
                <ShieldAlert size={14} aria-hidden="true" />
                {nextCutoff.isCurrentChapter ? "ACTIVE CUTOFF IN THIS CHAPTER" : "NEXT MISSABLE CUTOFF"}
              </span>
              <span className={`wt-badge ${nextCutoff.recoveryStatus === "permanent" ? "wt-badge-permanent" : "wt-badge-recoverable"}`}>
                {nextCutoff.recoveryStatus === "permanent" ? "Permanent — Gone Forever" : "Disc 4 / Recoverable Later"}
              </span>
              <span className="wt-next-cutoff-where">{nextCutoff.discLabel} · {nextCutoff.chapterTitle}</span>
            </div>
            <strong className="wt-next-cutoff-title">{formatPlayerText(nextCutoff.record.title)}</strong>
            <p className="wt-next-cutoff-deadline">{nextCutoff.deadlineSummary}</p>
          </div>
          <button
            type="button"
            className="wt-next-cutoff-jump"
            onClick={() => onJumpToCutoff(nextCutoff.chapterId)}
          >
            <span>{nextCutoff.isCurrentChapter ? "Review Gate" : "Jump to Cutoff"}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="wt-next-cutoff-banner is-clear" role="status">
          <div className="wt-next-cutoff-copy">
            <span className="wt-next-cutoff-kicker">
              <ShieldCheck size={14} aria-hidden="true" /> ALL TRACKED CUTOFFS RESOLVED
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

export function PreCutoffGateBanner({
  gate,
  playstyle,
  onToggleItem,
  onJumpToStep,
  onOpenReference,
}: {
  gate: ChapterCutoffGate;
  playstyle: PlaystyleMode;
  onToggleItem: (id: string) => void;
  onJumpToStep: (stepId: string) => void;
  onOpenReference?: (section: "cards") => void;
}) {
  if (gate.totalCount === 0) return null;
  const headline = CHAPTER_CUTOFF_HEADLINES[gate.chapterId];
  const playstyleLabel = PLAYSTYLE_OPTIONS.find((option) => option.id === playstyle)?.shortLabel ?? "True 100%";

  return (
    <section
      id={`chapter-cutoff-gate-${gate.chapterId}`}
      className={`wt-precutoff-gate${gate.safeToAdvance ? " is-safe" : gate.hasHardCutoff ? " is-danger" : " is-open"}`}
      aria-labelledby={`gate-heading-${gate.chapterId}`}
    >
      <div className="wt-precutoff-head">
        <div className="wt-precutoff-title-wrap">
          <span className="wt-precutoff-kicker">
            {gate.safeToAdvance ? <CheckCircle2 size={15} aria-hidden="true" /> : <AlertTriangle size={15} aria-hidden="true" />}
            BEFORE YOU LEAVE · SAFE TO ADVANCE?
          </span>
          <h3 id={`gate-heading-${gate.chapterId}`}>
            {headline ?? `Checklist before leaving ${gate.chapterTitle}`}
          </h3>
        </div>
        <div className="wt-precutoff-status-wrap">
          <span className="wt-badge">{playstyleLabel}</span>
          <span
            className={`wt-precutoff-pill${gate.safeToAdvance ? " is-safe" : " is-hold"}`}
            role="status"
            aria-live="polite"
          >
            {gate.safeToAdvance
              ? "Safe to Advance · 0 Remaining"
              : `${gate.remainingItems.length} Remaining`}
          </span>
        </div>
      </div>

      {gate.remainingItems.length > 0 ? (
        <ul className="wt-precutoff-list" aria-label="Remaining unchecked items before leaving this chapter">
          {gate.remainingItems.map((item) => {
            const refSection = "reference" in item && item.reference === "cards" ? "cards" : null;
            return (
              <li className="wt-precutoff-row" key={item.id}>
                {refSection ? (
                  <div className="wt-precutoff-summary">
                    <span className="wt-precutoff-copy">
                      <span className="wt-precutoff-row-top">
                        <strong>{item.label}</strong>
                        <span className="wt-badge">{GATE_KIND_LABELS[item.kind]}</span>
                        <span className={`wt-badge ${item.recoveryStatus === "permanent" ? "wt-badge-permanent" : "wt-badge-recoverable"}`}>
                          {item.recoveryStatus === "permanent" ? "Permanent — Gone Forever" : "Disc 4 / Recoverable Later"}
                        </span>
                      </span>
                      {item.detail ? <small>{item.detail}</small> : null}
                    </span>
                  </div>
                ) : (
                  <label className="wt-precutoff-check">
                    <input
                      type="checkbox"
                      checked={false}
                      onChange={() => onToggleItem(item.id)}
                    />
                    <span className="custom-check" aria-hidden="true"><Check size={12} /></span>
                    <span className="wt-precutoff-copy">
                      <span className="wt-precutoff-row-top">
                        <strong>{item.label}</strong>
                        <span className="wt-badge">{GATE_KIND_LABELS[item.kind]}</span>
                        <span className={`wt-badge ${item.recoveryStatus === "permanent" ? "wt-badge-permanent" : "wt-badge-recoverable"}`}>
                          {item.recoveryStatus === "permanent" ? "Permanent — Gone Forever" : "Disc 4 / Recoverable Later"}
                        </span>
                      </span>
                      {item.detail ? <small>{item.detail}</small> : null}
                    </span>
                  </label>
                )}
                {refSection ? (
                  onOpenReference ? (
                    <button
                      type="button"
                      className="wt-precutoff-jump"
                      onClick={() => onOpenReference(refSection)}
                    >
                      Reference → Cards
                    </button>
                  ) : null
                ) : item.stepId ? (
                  <button
                    type="button"
                    className="wt-precutoff-jump"
                    onClick={() => onJumpToStep(item.stepId!)}
                  >
                    Step
                  </button>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="wt-precutoff-clear-note">
          Every {playstyle === "100%" ? "pickup, ATE, objective, and cutoff" : "tracked cutoff and requirement"} for {gate.chapterTitle} is checked off. You are safe to advance!
        </p>
      )}

      {gate.completedItems.length > 0 ? (
        <details className="wt-gate-done-disclosure">
          <summary>Already checked ({gate.completedItems.length})</summary>
          <ul className="wt-precutoff-list is-done">
            {gate.completedItems.map((item) => {
              const refSection = "reference" in item && item.reference === "cards" ? "cards" : null;
              return (
                <li className="wt-precutoff-row is-done" key={item.id}>
                  {refSection ? (
                    <div className="wt-precutoff-summary">
                      <span className="wt-precutoff-copy">
                        <span className="wt-precutoff-row-top">
                          <strong>{item.label}</strong>
                          <span className="wt-badge">{GATE_KIND_LABELS[item.kind]}</span>
                        </span>
                      </span>
                    </div>
                  ) : (
                    <label className="wt-precutoff-check">
                      <input
                        type="checkbox"
                        checked={true}
                        onChange={() => onToggleItem(item.id)}
                      />
                      <span className="custom-check" aria-hidden="true"><Check size={12} /></span>
                      <span className="wt-precutoff-copy">
                        <span className="wt-precutoff-row-top">
                          <strong>{item.label}</strong>
                          <span className="wt-badge">{GATE_KIND_LABELS[item.kind]}</span>
                        </span>
                      </span>
                    </label>
                  )}
                  {refSection ? (
                    onOpenReference ? (
                      <button
                        type="button"
                        className="wt-precutoff-jump"
                        onClick={() => onOpenReference(refSection)}
                      >
                        Reference → Cards
                      </button>
                    ) : null
                  ) : item.stepId ? (
                    <button
                      type="button"
                      className="wt-precutoff-jump"
                      onClick={() => onJumpToStep(item.stepId!)}
                    >
                      Step
                    </button>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </details>
      ) : null}
    </section>
  );
}
