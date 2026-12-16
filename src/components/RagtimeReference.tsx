import { Check, ExternalLink, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ragtimeMouseFinalRewardObjectiveId, ragtimeMouseQuestions, ragtimeQuestionSourceIds, type RagtimeQuestionWindow } from "../data/ragtimeMouse";
import { sourceLinks } from "../data/sourceLinks";

const sourceById = new globalThis.Map<string, (typeof sourceLinks)[number]>(sourceLinks.map((source) => [source.id, source] as const));

const windowLabels: Record<RagtimeQuestionWindow, string> = {
  "before-outer-continent": "Disc I+ (first 4 questions)",
  "outer-continent": "Disc II+ (Outer Continent)",
  "after-mount-gulug": "Disc III+ (after Mount Gulug)",
};

export function RagtimeReference({ onToggleObjective, isObjectiveComplete }: {
  onToggleObjective: (id: string) => void;
  isObjectiveComplete: (objectiveId: string) => boolean;
}) {
  const [query, setQuery] = useState("");
  const [windowFilter, setWindowFilter] = useState<"all" | RagtimeQuestionWindow>("all");

  const answeredCount = ragtimeMouseQuestions.filter((question) => isObjectiveComplete(question.objectiveId)).length;
  const finalRewardDone = isObjectiveComplete(ragtimeMouseFinalRewardObjectiveId);

  const filteredQuestions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return ragtimeMouseQuestions.filter((question) => {
      if (windowFilter !== "all" && question.conservativeWindow !== windowFilter) return false;
      if (!normalizedQuery) return true;
      const answerWord = question.answer ? "true o" : "false x";
      return `${question.statement} ${answerWord} ${windowLabels[question.conservativeWindow]}`.toLowerCase().includes(normalizedQuery);
    });
  }, [query, windowFilter]);

  const hasFilters = query.trim().length > 0 || windowFilter !== "all";

  return (
    <section className="synthesis-reference" aria-labelledby="ragtime-reference-heading">
      <div className="synthesis-reference-heading">
        <div>
          <div className="eyebrow">RAGTIME MOUSE · ALL 16 QUIZ STATEMENTS · LIVE TRACKER</div>
          <h2 id="ragtime-reference-heading">Ragtime Mouse quiz answer key</h2>
          <p>{answeredCount} of {ragtimeMouseQuestions.length} statements marked answered in this profile. Attack only the matching symbol: red <strong>O</strong> for True or blue <strong>X</strong> for False. Checkboxes share the same progress IDs as the walkthrough.</p>
        </div>
      </div>

      <div className="synthesis-reference-controls">
        <label className="synthesis-reference-search">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Search Ragtime Mouse quiz statements</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type any keyword from the statement (e.g. Berkmea, Prima Vista, Bobo)"
          />
        </label>
        <label className="synthesis-reference-filter">
          <span className="sr-only">Filter quiz statements by unlock window</span>
          <select value={windowFilter} onChange={(event) => setWindowFilter(event.target.value as typeof windowFilter)}>
            <option value="all">All unlock windows</option>
            <option value="before-outer-continent">{windowLabels["before-outer-continent"]}</option>
            <option value="outer-continent">{windowLabels["outer-continent"]}</option>
            <option value="after-mount-gulug">{windowLabels["after-mount-gulug"]}</option>
          </select>
        </label>
      </div>

      <div className="synthesis-reference-meta">
        <p>Showing {filteredQuestions.length} of {ragtimeMouseQuestions.length} quiz statements.</p>
        {hasFilters && <button type="button" className="inline-link" onClick={() => { setQuery(""); setWindowFilter("all"); }}>Reset filters</button>}
      </div>

      <ol className="ragtime-quiz-list">
        {filteredQuestions.map((question) => {
          const done = isObjectiveComplete(question.objectiveId);
          return (
            <li className={`ragtime-quiz-row ${done ? "is-done" : ""}`} key={question.id}>
              <label className="chapter-objective ragtime-quiz-check">
                <input type="checkbox" checked={done} onChange={() => onToggleObjective(question.objectiveId)} />
                <span className="custom-check" aria-hidden="true"><Check size={13} /></span>
                <span className="ragtime-quiz-copy">
                  <strong>{question.statement}</strong>
                  <small>{windowLabels[question.conservativeWindow]}</small>
                </span>
              </label>
              <span className={`ragtime-answer-badge ${question.answer ? "is-true" : "is-false"}`}>
                {question.answer ? "O · TRUE" : "X · FALSE"}
              </span>
            </li>
          );
        })}
      </ol>

      {filteredQuestions.length === 0 && <div className="empty-state">No Ragtime Mouse statements match that search.</div>}

      <div className="ragtime-final-reward">
        <label className="chapter-objective">
          <input type="checkbox" checked={finalRewardDone} onChange={() => onToggleObjective(ragtimeMouseFinalRewardObjectiveId)} />
          <span className="custom-check" aria-hidden="true"><Check size={13} /></span>
          <span><strong>Final encounter reward claimed</strong> — Protect Ring &amp; bonus Gil (all-correct bonus requires 16/16 right)</span>
        </label>
      </div>

      <div className="synthesis-recipe-sources" aria-label="Ragtime Mouse quiz sources">
        {ragtimeQuestionSourceIds.map((sourceId) => {
          const source = sourceById.get(sourceId);
          return source ? <a key={sourceId} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
        })}
      </div>
    </section>
  );
}
