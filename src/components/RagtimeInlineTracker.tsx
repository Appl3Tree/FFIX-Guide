import { Check, ChevronDown, Search } from "lucide-react";
import { useId, useState } from "react";
import { guideChapterSequence } from "../data/progression";
import { ragtimeMouseFinalRewardObjectiveId, ragtimeMouseQuestions, type RagtimeQuestionWindow } from "../data/ragtimeMouse";

const windows = {
  "before-outer-continent": { order: 0, label: "Disc I", status: "Disc I: 4 unlocked" },
  "outer-continent": { order: 1, label: "Disc II · Outer Continent", status: "Disc II: 10 unlocked" },
  "after-mount-gulug": { order: 2, label: "Disc III · After Mount Gulug", status: "Disc III–IV: All 16 unlocked" },
} satisfies Record<RagtimeQuestionWindow, { order: number; label: string; status: string }>;

const outerContinentIndex = guideChapterSequence.indexOf("disc-2.outer-continent");
const lateQuizIndex = guideChapterSequence.indexOf("disc-3.aerial-exploration");
const filters = [
  { id: "all", label: "All 16" },
  { id: "unanswered", label: "Unanswered" },
  { id: "current", label: "Current Window" },
] as const;
type QuizFilter = (typeof filters)[number]["id"];

function normalizeQuizText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’‘"“”`]/g, "")
    .replace(/\b15th\b/g, "fifteenth")
    .replace(/\b8\b/g, "eight")
    .replace(/\bragtimer\b/g, "ragtime mouse")
    .replace(/[^a-z0-9\s]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export type RagtimeInlineTrackerProps = {
  mode: "inline" | "reference";
  onToggleObjective: (id: string) => void;
  isObjectiveComplete: (id: string) => boolean;
  chapterId?: string;
  windowHint?: RagtimeQuestionWindow | "all";
  initialQuery?: string;
  queryNonce?: number;
};

export function RagtimeInlineTracker({ mode, onToggleObjective, isObjectiveComplete, chapterId, windowHint, initialQuery, queryNonce }: RagtimeInlineTrackerProps) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [selectedFilter, setSelectedFilter] = useState<QuizFilter | null>(null);
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  const headingId = useId();
  if (prevNonce !== queryNonce) {
    setPrevNonce(queryNonce);
    if (queryNonce !== undefined) {
      setQuery(initialQuery ?? "");
      setSelectedFilter(null);
    }
  }

  const inline = mode === "inline";
  const chapterIndex = chapterId ? guideChapterSequence.indexOf(chapterId) : -1;
  const window = windows[windowHint === "all" ? "after-mount-gulug" : windowHint ?? (
    chapterIndex >= lateQuizIndex ? "after-mount-gulug" : chapterIndex >= outerContinentIndex ? "outer-continent" : "before-outer-continent"
  )];
  const normalizedQuery = normalizeQuizText(query);
  const queryTokens = normalizedQuery ? normalizedQuery.split(" ") : [];
  const filter = selectedFilter ?? (inline && !normalizedQuery ? "current" : "all");
  let answeredCount = 0;
  const visibleQuestions = ragtimeMouseQuestions.flatMap((question) => {
    const done = isObjectiveComplete(question.objectiveId);
    if (done) answeredCount += 1;
    if (queryTokens.length > 0) {
      const hay = normalizeQuizText(`${question.statement} ${question.answer ? "true o" : "false x"}`);
      if (!queryTokens.every((token) => hay.includes(token))) return [];
    }
    if (filter === "unanswered" && done) return [];
    if (filter === "current" && windows[question.conservativeWindow].order > window.order) return [];
    return [{ question, done }];
  });
  const title = "Ragtime Mouse · True / False Quiz";
  const badges = (
    <span className="ragtime-tracker-badges">
      <span className="ragtime-tracker-pill is-progress" role="status">{answeredCount} / {ragtimeMouseQuestions.length} correct</span>
      <span className="ragtime-tracker-pill">{window.status}</span>
    </span>
  );
  const body = (
    <div className="ragtime-tracker-body">
      <p className="ragtime-rules">
        Attack <strong>red O (True)</strong> or <strong>blue X (False)</strong>. Hitting Ragtime Mouse (or using a group attack) makes him flee with no Gil or HP penalty; wrong answers or timeouts count as wrong.
        Save before hunting forests! <strong>13+ correct = Protect Ring; 16/16 = Beating the Ragtime Blues + max Gil.</strong>
      </p>
      <label className="synthesis-reference-search ragtime-tracker-search">
        <Search size={15} aria-hidden="true" />
        <input
          type="search"
          aria-label="Search Ragtime Mouse quiz statements"
          value={query}
          onChange={(event) => { setQuery(event.target.value); setSelectedFilter(null); }}
          placeholder="Type a keyword from the statement (e.g. Berkmea, Prima Vista, Bobo)..."
        />
      </label>
      <div className="ragtime-filter-bar" role="group" aria-label="Filter quiz questions">
        {filters.map(({ id, label }) => (
          <button key={id} type="button" className="ragtime-tracker-pill" aria-pressed={filter === id} onClick={() => setSelectedFilter(id)}>{label}</button>
        ))}
      </div>
      {visibleQuestions.length > 0 ? (
        <ol
          className="ragtime-quiz-list"
          aria-label="Ragtime Mouse quiz statements"
          tabIndex={inline && visibleQuestions.length > 3 ? 0 : undefined}
        >
          {visibleQuestions.map(({ question, done }) => (
            <li className={`ragtime-quiz-row${done ? " is-done" : ""}`} key={question.id}>
              <label className="chapter-objective ragtime-quiz-check">
                <input type="checkbox" checked={done} onChange={() => onToggleObjective(question.objectiveId)} />
                <span className="custom-check" aria-hidden="true"><Check size={13} /></span>
                <span className="ragtime-quiz-copy">
                  <strong>{question.statement}</strong>
                  <small>{windows[question.conservativeWindow].label}</small>
                </span>
              </label>
              <span className={`ragtime-answer-badge ${question.answer ? "is-true" : "is-false"}`}>
                {question.answer ? "O · TRUE" : "X · FALSE"}
              </span>
            </li>
          ))}
        </ol>
      ) : <p className="empty-state">{normalizedQuery ? "No statements match that search." : "No unanswered questions in this window."}</p>}
      <div className="ragtime-final-reward">
        <label className="chapter-objective">
          <input type="checkbox" checked={isObjectiveComplete(ragtimeMouseFinalRewardObjectiveId)} onChange={() => onToggleObjective(ragtimeMouseFinalRewardObjectiveId)} />
          <span className="custom-check" aria-hidden="true"><Check size={13} /></span>
          <span><strong>Final (17th) encounter reward claimed</strong> — Protect Ring (13+ right) &amp; all-correct bonus Gil/EXP (16/16)</span>
        </label>
      </div>
    </div>
  );

  return inline ? (
    <details className="ragtime-tracker ragtime-inline-panel" open>
      <summary className="ragtime-tracker-head">
        <span className="ragtime-tracker-title" id={headingId}>{title}</span>
        {badges}
        <ChevronDown className="enemy-record-chevron" size={15} aria-hidden="true" />
      </summary>
      {body}
    </details>
  ) : (
    <section className="ragtime-tracker" aria-labelledby={headingId}>
      <div className="ragtime-tracker-head">
        <h2 className="ragtime-tracker-title" id={headingId}>{title}</h2>
        {badges}
      </div>
      {body}
    </section>
  );
}
