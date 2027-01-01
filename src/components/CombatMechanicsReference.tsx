import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Search } from "lucide-react";
import {
  BOSS_STEAL_STOP_RULES,
  COMBAT_ESSENTIALS,
  FIXED_DAMAGE_FORMULAS,
  STEAL_SLOT_ROWS,
  STEAL_SUPPORT_RULES,
  VERSION_DIFFERENCES,
  type BossStealVerdict,
} from "../data/combatMechanics";

type DiscFilter = 1 | 2 | 3 | 4;
type VerdictFilter = "all" | "stop-early" | "must-steal";

const VERDICT_META: Record<BossStealVerdict, { label: string; className: string }> = {
  "stop-early": { label: "Stop / Skip Trap", className: "is-stop" },
  "grab-quick": { label: "Quick Tries", className: "is-quick" },
  "worth-trying": { label: "Worth Trying", className: "is-worth" },
  "must-steal": { label: "Must Steal", className: "is-must" },
};

const SLOT_LABELS: Record<"common" | "uncommon" | "semi-rare" | "rare", string> = {
  common: "Common (100%)",
  uncommon: "Uncommon (25%)",
  "semi-rare": "Semi-Rare (~6.3%)",
  rare: "Rare (~0.4%)",
};

function initialDiscFromQuery(query?: string): DiscFilter {
  const q = (query ?? "").trim().toLowerCase();
  if (!q) return 1;
  const match = BOSS_STEAL_STOP_RULES.find(
    (b) => b.bossName.toLowerCase().includes(q) || b.steals.some((s) => s.itemName.toLowerCase().includes(q)),
  );
  return match ? match.disc : 1;
}

export function CombatMechanicsReference({
  onOpenChapter,
  initialQuery,
  queryNonce,
}: {
  onOpenChapter: (id: string) => void;
  initialQuery?: string;
  queryNonce?: number;
}) {
  const normalizedInitial = (initialQuery ?? "").trim().toLowerCase();
  const isFormulasJump = normalizedInitial === "formulas" || normalizedInitial === "fixed-damage";
  const isBoostersJump = normalizedInitial === "boosters" || normalizedInitial === "versions";
  const bossInitQuery = isFormulasJump || isBoostersJump || normalizedInitial === "steals" ? "" : (initialQuery ?? "");

  const [prevNonce, setPrevNonce] = useState(queryNonce);
  const [disc, setDisc] = useState<DiscFilter>(() => initialDiscFromQuery(bossInitQuery));
  const [verdictFilter, setVerdictFilter] = useState<VerdictFilter>("all");
  const [bossQuery, setBossQuery] = useState(bossInitQuery);
  const [formulasOpen, setFormulasOpen] = useState(isFormulasJump);
  const [versionsOpen, setVersionsOpen] = useState(isBoostersJump);
  const formulasRef = useRef<HTMLDetailsElement>(null);
  const versionsRef = useRef<HTMLDetailsElement>(null);

  if (queryNonce !== undefined && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    const q = (initialQuery ?? "").trim().toLowerCase();
    setVerdictFilter("all");
    if (q === "formulas" || q === "fixed-damage") {
      setFormulasOpen(true);
      setBossQuery("");
      setDisc(1);
    } else if (q === "boosters" || q === "versions") {
      setVersionsOpen(true);
      setBossQuery("");
      setDisc(1);
    } else if (q === "steals" || !q) {
      setBossQuery("");
      setDisc(1);
    } else {
      setBossQuery(initialQuery ?? "");
      setDisc(initialDiscFromQuery(initialQuery));
    }
  }

  useEffect(() => {
    const q = (initialQuery ?? "").trim().toLowerCase();
    if (q === "formulas" || q === "fixed-damage") {
      formulasRef.current?.scrollIntoView({ block: "start" });
    } else if (q === "boosters" || q === "versions") {
      versionsRef.current?.scrollIntoView({ block: "start" });
    }
  }, [initialQuery, queryNonce]);

  const trimmedQuery = bossQuery.trim().toLowerCase();

  const filteredBosses = useMemo(() => {
    return BOSS_STEAL_STOP_RULES.filter((boss) => {
      if (!trimmedQuery && boss.disc !== disc) return false;
      if (verdictFilter !== "all" && boss.verdict !== verdictFilter) return false;
      if (!trimmedQuery) return true;
      const haystack = [
        boss.bossName,
        boss.stopRule,
        boss.laterAlternative,
        ...boss.steals.map((s) => s.itemName),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }, [disc, verdictFilter, trimmedQuery]);

  return (
    <section className="ffix-mech-stack" aria-labelledby="combat-mechanics-heading">
      <div className="ref-panel-head">
        <div className="eyebrow">BATTLE SYSTEM · STEAL ODDS, BOSS STOP-RULES &amp; 9,999 FORMULAS</div>
        <h2 id="combat-mechanics-heading">Combat &amp; Boss Steal Reference</h2>
        <p>
          Plain-English Steal odds, boss-by-boss stop rules so you never stall on low-odds traps, exact 9,999 damage formulas, and PlayStation vs. modern HD differences.
        </p>
      </div>

      {/* 1. How Stealing Works */}
      <section className="ffix-mech-card" aria-labelledby="steal-mechanics-heading">
        <div>
          <div className="eyebrow">TWO-STEP STEAL CHECK · RAREST SLOT FIRST</div>
          <h3 id="steal-mechanics-heading">How Steal, Bandit, Master Thief, and Mug work</h3>
        </div>
        <p>
          Every Steal attempt first checks whether Zidane’s Level + Spirit beats the enemy’s Level (<strong>Bandit</strong> skips this check for 100% accuracy), then rolls the enemy’s four item slots from <strong>Rare down to Common</strong>. If a winning slot is already empty, the attempt fails unless <strong>Master Thief</strong> is equipped.
        </p>
        <div className="ffix-mech-table-wrap">
          <table className="ffix-mech-table">
            <caption className="sr-only">Final Fantasy IX Steal slot roll order and odds</caption>
            <thead>
              <tr>
                <th scope="col">Roll Order</th>
                <th scope="col">Slot</th>
                <th scope="col">Base Chance</th>
                <th scope="col">With Master Thief</th>
                <th scope="col">Practical Advice</th>
              </tr>
            </thead>
            <tbody>
              {STEAL_SLOT_ROWS.map((row) => (
                <tr key={row.slot}>
                  <td>#{row.slotOrder}</td>
                  <th scope="row">{row.label}</th>
                  <td>{row.baseRateLabel}</td>
                  <td>{row.masterThiefRateLabel}</td>
                  <td>{row.guidance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="ffix-mech-grid-2">
          {STEAL_SUPPORT_RULES.map((rule) => (
            <div className="ffix-mech-tile" key={rule.id}>
              <div className="ffix-mech-head">
                <strong>{rule.abilityName}</strong>
                <span className="ffix-mech-badge">{rule.magicStones} Magic Stones</span>
              </div>
              <p>{rule.summary}</p>
              <p>{rule.recommendation}</p>
              <button type="button" className="inline-link" onClick={() => onOpenChapter(rule.firstChapterId)}>
                Earliest chapter
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Boss Steal Stop-Rules */}
      <section className="ffix-mech-card" aria-labelledby="boss-steal-rules-heading">
        <div className="ffix-mech-head">
          <div>
            <div className="eyebrow">BOSS STEAL STOP-RULES · DISC I–IV ({BOSS_STEAL_STOP_RULES.length} BOSSES)</div>
            <h3 id="boss-steal-rules-heading">When to keep stealing vs. finish the boss</h3>
          </div>
          <div
            className="ffix-mech-filters"
            role="tablist"
            aria-label="Filter bosses by disc"
            onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
              const discs: readonly DiscFilter[] = [1, 2, 3, 4];
              const idx = discs.indexOf(disc);
              const nextIdx =
                event.key === "ArrowRight" || event.key === "ArrowDown"
                  ? (idx + 1) % discs.length
                  : event.key === "ArrowLeft" || event.key === "ArrowUp"
                    ? (idx - 1 + discs.length) % discs.length
                    : event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? discs.length - 1
                        : null;
              if (nextIdx === null) return;
              event.preventDefault();
              setBossQuery("");
              setDisc(discs[nextIdx]);
              event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIdx]?.focus();
            }}
          >
            {([1, 2, 3, 4] as const).map((d) => {
              const selected = !trimmedQuery && disc === d;
              return (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected || (Boolean(trimmedQuery) && d === 1) ? 0 : -1}
                  className={`ffix-mech-filter-btn${selected ? " is-active" : ""}`}
                  onClick={() => {
                    setBossQuery("");
                    setDisc(d);
                  }}
                >
                  {d === 4 ? "Disc 4 & Optional" : `Disc ${d}`}
                </button>
              );
            })}
          </div>
        </div>

        <p>
          Defaults to Disc 1 to keep late-game boss names spoiler-safe. Choose a disc or search any boss or item name to see whether a low-chance Rare steal is worth chasing or sold in a shop soon after.
        </p>

        <div className="ffix-mech-head">
          <label className="tetra-master-card-search">
            <Search size={15} aria-hidden="true" />
            <span className="sr-only">Search boss or steal item name</span>
            <input
              type="search"
              value={bossQuery}
              onChange={(event) => setBossQuery(event.target.value)}
              placeholder="Search boss or steal item (e.g. Hilgigars, Fairy Flute, Beatrix)"
            />
          </label>
          <div
            className="ffix-mech-filters"
            role="tablist"
            aria-label="Filter bosses by recommendation"
            onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
              const verdicts: readonly VerdictFilter[] = ["all", "stop-early", "must-steal"];
              const idx = verdicts.indexOf(verdictFilter);
              const nextIdx =
                event.key === "ArrowRight" || event.key === "ArrowDown"
                  ? (idx + 1) % verdicts.length
                  : event.key === "ArrowLeft" || event.key === "ArrowUp"
                    ? (idx - 1 + verdicts.length) % verdicts.length
                    : event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? verdicts.length - 1
                        : null;
              if (nextIdx === null) return;
              event.preventDefault();
              setVerdictFilter(verdicts[nextIdx]);
              event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIdx]?.focus();
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={verdictFilter === "all"}
              tabIndex={verdictFilter === "all" ? 0 : -1}
              className={`ffix-mech-filter-btn${verdictFilter === "all" ? " is-active" : ""}`}
              onClick={() => setVerdictFilter("all")}
            >
              All
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={verdictFilter === "stop-early"}
              tabIndex={verdictFilter === "stop-early" ? 0 : -1}
              className={`ffix-mech-filter-btn${verdictFilter === "stop-early" ? " is-active" : ""}`}
              onClick={() => setVerdictFilter("stop-early")}
            >
              Skip / Stop Early
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={verdictFilter === "must-steal"}
              tabIndex={verdictFilter === "must-steal" ? 0 : -1}
              className={`ffix-mech-filter-btn${verdictFilter === "must-steal" ? " is-active" : ""}`}
              onClick={() => setVerdictFilter("must-steal")}
            >
              Must Steal
            </button>
          </div>
        </div>

        <div className="ffix-mech-boss-list">
          {filteredBosses.map((boss) => {
            const meta = VERDICT_META[boss.verdict];
            return (
              <article className="ffix-mech-boss-row" key={boss.enemyId}>
                <div className="ffix-mech-boss-top">
                  <h4>
                    {boss.bossName} <small>(Disc {boss.disc})</small>
                  </h4>
                  <div className="ffix-mech-filters">
                    <span className={`ffix-mech-badge ${meta.className}`}>{meta.label}</span>
                    <button
                      type="button"
                      className="inline-link"
                      onClick={() => onOpenChapter(boss.chapterId)}
                    >
                      Open walkthrough
                    </button>
                  </div>
                </div>
                <div className="ffix-mech-steal-pills">
                  {boss.steals.map((entry) => (
                    <span
                      key={`${boss.enemyId}-${entry.slot}-${entry.itemName}`}
                      className={`ffix-mech-badge${entry.slot === "rare" ? " is-stop" : ""}`}
                    >
                      {entry.itemName} · {SLOT_LABELS[entry.slot]}
                    </span>
                  ))}
                </div>
                <p>
                  <strong>Stop rule:</strong> {boss.stopRule}
                </p>
                <p>
                  <strong>Later backup:</strong> {boss.laterAlternative}
                </p>
              </article>
            );
          })}
          {filteredBosses.length === 0 && (
            <p className="empty-state">No boss steal entries match that disc and filter.</p>
          )}
        </div>
      </section>

      {/* 3. Fixed 9,999 Damage & Endgame Combos */}
      <details
        ref={formulasRef}
        className="ffix-mech-disclosure"
        open={formulasOpen}
        onToggle={(event) => setFormulasOpen(event.currentTarget.open)}
      >
        <summary>
          <span>9,999 fixed-damage formulas &amp; endgame combos (Thievery, Dragon’s Crest, Frog Drop, Limit Glove, Doomsday)</span>
          <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
        </summary>
        <div className="ffix-mech-disclosure-body">
          <div className="ffix-mech-grid-2">
            {FIXED_DAMAGE_FORMULAS.map((card) => (
              <article className="ffix-mech-tile" key={card.id}>
                <div className="ffix-mech-head">
                  <strong>
                    {card.abilityName} ({card.character})
                  </strong>
                  <span className="ffix-mech-badge">{card.mpCost} MP</span>
                </div>
                <div className="ffix-mech-formula-box">{card.formulaLabel}</div>
                <p>
                  <strong>Cap / Target:</strong> {card.capTarget}
                </p>
                <p>{card.summary}</p>
                <ul className="ffix-mech-list">
                  {card.setupTips.map((tip, index) => (
                    <li key={`${card.id}-${index}`}>{tip}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </details>

      {/* 4. Combat Essentials & Equipment Stat Growth */}
      <details className="ffix-mech-disclosure">
        <summary>
          <span>Combat essentials: Auto-Regen + Auto-Haste, Spirit, Row, Elements, Ipsen’s Castle &amp; Stat Growth</span>
          <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
        </summary>
        <div className="ffix-mech-disclosure-body">
          {COMBAT_ESSENTIALS.map((topic) => (
            <div className="ffix-mech-boss-row" key={topic.id}>
              <div className="ffix-mech-boss-top">
                <h4>{topic.title}</h4>
                {topic.chapterId && (
                  <button
                    type="button"
                    className="inline-link"
                    onClick={() => onOpenChapter(topic.chapterId!)}
                  >
                    Open chapter
                  </button>
                )}
              </div>
              <p>
                <strong>{topic.subtitle}:</strong> {topic.keyTakeaway}
              </p>
              <ul className="ffix-mech-list">
                {topic.bullets.map((bullet, index) => (
                  <li key={`${topic.id}-${index}`}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>

      {/* 5. PS1 vs. Modern HD Boosters, Cheats & Version Differences */}
      <details
        ref={versionsRef}
        className="ffix-mech-disclosure"
        open={versionsOpen}
        onToggle={(event) => setVersionsOpen(event.currentTarget.open)}
      >
        <summary>
          <span>PlayStation vs. Modern HD (PC / PS4 / Switch / Xbox): Boosters, Achievement-Disabling Cheats &amp; Quality-of-Life Changes</span>
          <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
        </summary>
        <div className="ffix-mech-disclosure-body">
          <div className="ffix-mech-table-wrap">
            <table className="ffix-mech-table">
              <caption className="sr-only">Final Fantasy IX PlayStation vs. Modern HD differences</caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  <th scope="col">Trophies / Achievements</th>
                  <th scope="col">Original PlayStation</th>
                  <th scope="col">Modern HD (PC / PS4 / Switch / Xbox)</th>
                </tr>
              </thead>
              <tbody>
                {VERSION_DIFFERENCES.map((row) => (
                  <tr key={row.id}>
                    <th scope="row">{row.title}</th>
                    <td>
                      {row.disablesAchievements === true ? (
                        <span className="ffix-mech-badge is-stop">Disables Trophies</span>
                      ) : row.disablesAchievements === false ? (
                        <span className="ffix-mech-badge is-worth">Trophy-Safe</span>
                      ) : (
                        <span className="ffix-mech-badge">Both Versions</span>
                      )}
                    </td>
                    <td>{row.ps1Behavior}</td>
                    <td>
                      {row.modernHdBehavior} <strong>Tip:</strong> {row.playerAdvice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </details>
    </section>
  );
}
