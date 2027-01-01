import { ChevronDown } from "lucide-react";
import {
  MEMORIA_PHANTOM_PLAYERS,
  TETRA_MASTER_BATTLE_CLASSES,
  TETRA_MASTER_CODE_SLOTS,
  TETRA_MASTER_COLLECTOR_RANK,
  TETRA_MASTER_HEX_BRACKETS,
  TETRA_MASTER_KEY_MILESTONES,
  TETRA_MASTER_MATCH_FLOW,
  TETRA_MASTER_STAT_GROWTH,
  TETRA_MASTER_WORKED_EXAMPLE,
} from "../data/tetraMasterGuide";

export function TetraMasterGuidePanel({
  onOpenChapter,
}: {
  onOpenChapter: (id: string) => void;
}) {
  const earlyMilestones = TETRA_MASTER_KEY_MILESTONES.filter((m) => !m.lateGameSpoiler);
  const lateMilestones = TETRA_MASTER_KEY_MILESTONES.filter((m) => m.lateGameSpoiler);

  return (
    <div className="ffix-mech-stack" aria-label="Tetra Master rules, card math, and Collector Rank">
      {/* 1. Card Code & 0-F Hex Scale */}
      <section className="ffix-mech-card" aria-labelledby="tm-card-code-heading">
        <div className="ffix-mech-head">
          <div>
            <div className="eyebrow">CARD CODE · FOUR CHARACTERS</div>
            <h3 id="tm-card-code-heading">How to read a Tetra Master card</h3>
          </div>
          <span className="ffix-mech-badge">
            Example #{TETRA_MASTER_WORKED_EXAMPLE.cardNumber} {TETRA_MASTER_WORKED_EXAMPLE.cardName}:{" "}
            {TETRA_MASTER_WORKED_EXAMPLE.code}
          </span>
        </div>
        <p>{TETRA_MASTER_WORKED_EXAMPLE.summary}</p>
        <div className="ffix-mech-grid-4">
          {TETRA_MASTER_CODE_SLOTS.map((slot) => (
            <div className="ffix-mech-tile" key={slot.id}>
              <div className="ffix-mech-code">
                Slot {slot.position} · {slot.shortLabel} ({slot.exampleValue})
              </div>
              <strong>{slot.label}</strong>
              <p>{slot.explanation}</p>
              <p>{slot.exampleDetail}</p>
            </div>
          ))}
        </div>

        <details className="ffix-mech-disclosure">
          <summary>
            <span>Hex stat scale (0 through F → 0 to 255 hidden stat brackets)</span>
            <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
          </summary>
          <div className="ffix-mech-disclosure-body">
            <p>
              Each hex digit represents a 16-point hidden number range. Higher digits give a stronger roll ceiling, though random battle rolls still allow upsets.
            </p>
            <div className="ffix-mech-hex-grid" aria-label="Tetra Master hex 0 to F stat ranges">
              {TETRA_MASTER_HEX_BRACKETS.map((bracket) => (
                <div className="ffix-mech-hex-cell" key={bracket.hex}>
                  <strong>{bracket.hex}</strong>
                  <span>{bracket.rangeLabel}</span>
                </div>
              ))}
            </div>
          </div>
        </details>
      </section>

      {/* 2. Battle Classes & Upgrades */}
      <section className="ffix-mech-card" aria-labelledby="tm-battle-classes-heading">
        <div>
          <div className="eyebrow">BATTLE CLASSES · P / M / X / A</div>
          <h3 id="tm-battle-classes-heading">Attack types &amp; card class upgrades</h3>
        </div>
        <div className="ffix-mech-grid-2">
          {TETRA_MASTER_BATTLE_CLASSES.map((cls) => (
            <div className="ffix-mech-tile" key={cls.code}>
              <div className="ffix-mech-head">
                <strong>
                  {cls.code} — {cls.name}
                </strong>
                {cls.collectorBonusPoints > 0 && (
                  <span className="ffix-mech-badge is-worth">
                    +{cls.collectorBonusPoints} Collector pt{cls.collectorBonusPoints === 1 ? "" : "s"}
                  </span>
                )}
              </div>
              <p className="ffix-mech-code">
                {cls.attackerStat} vs. {cls.defenderStat}
              </p>
              <p>{cls.rule}</p>
              <p>
                <strong>Upgrade:</strong> {cls.upgradePath} ({cls.upgradeChance})
              </p>
            </div>
          ))}
        </div>
        <div className="ffix-mech-callout">
          {TETRA_MASTER_STAT_GROWTH.map((item) => (
            <div key={item.id}>
              <strong>{item.title}:</strong> {item.detail}
            </div>
          ))}
        </div>
      </section>

      {/* 3. Board, Arrow Clashes, Battle RNG, Combos & Perfect Wins */}
      <section className="ffix-mech-card" aria-labelledby="tm-match-flow-heading">
        <div>
          <div className="eyebrow">MATCH FLOW · ARROWS, CLASHES &amp; COMBOS</div>
          <h3 id="tm-match-flow-heading">How battles, combos, and Perfect Wins work</h3>
        </div>
        <div className="ffix-mech-grid-2">
          {TETRA_MASTER_MATCH_FLOW.map((step) => (
            <div className="ffix-mech-tile" key={step.id}>
              <div className="ffix-mech-code">Step {step.stepNumber}</div>
              <strong>{step.title}</strong>
              <p>{step.summary}</p>
              <ul className="ffix-mech-list">
                {step.details.map((line, index) => (
                  <li key={`${step.id}-${index}`}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Collector Rank 1,700 Math */}
      <details className="ffix-mech-disclosure">
        <summary>
          <span>
            Collector’s Rank formula (max {TETRA_MASTER_COLLECTOR_RANK.maxPoints.toLocaleString()} pts &amp; PS1{" "}
            {TETRA_MASTER_COLLECTOR_RANK.ps1SafeCap.toLocaleString()} safe cap)
          </span>
          <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
        </summary>
        <div className="ffix-mech-disclosure-body">
          <div className="ffix-mech-table-wrap">
            <table className="ffix-mech-table">
              <caption className="sr-only">Tetra Master Collector Rank point breakdown</caption>
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Points Each</th>
                  <th scope="col">Max Count</th>
                  <th scope="col">Max Points</th>
                  <th scope="col">How It Counts</th>
                </tr>
              </thead>
              <tbody>
                {TETRA_MASTER_COLLECTOR_RANK.breakdown.map((row) => (
                  <tr key={row.id}>
                    <th scope="row">{row.label}</th>
                    <td>+{row.pointsEach}</td>
                    <td>{row.maxCount}</td>
                    <td>{row.maxPoints.toLocaleString()}</td>
                    <td>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="ffix-mech-callout">
            <div>
              <strong>Original PlayStation note:</strong> {TETRA_MASTER_COLLECTOR_RANK.ps1DisplayBugNote}
            </div>
            <div>
              <strong>Modern HD versions:</strong> {TETRA_MASTER_COLLECTOR_RANK.hdFixNote}
            </div>
            <div>
              <strong>Inventory limit:</strong> {TETRA_MASTER_COLLECTOR_RANK.ownershipNote}
            </div>
          </div>
          <div className="ffix-mech-table-wrap">
            <table className="ffix-mech-table">
              <caption className="sr-only">Key Collector Rank milestones</caption>
              <thead>
                <tr>
                  <th scope="col">Points</th>
                  <th scope="col">Rank Title</th>
                  <th scope="col">Milestone Note</th>
                </tr>
              </thead>
              <tbody>
                {TETRA_MASTER_COLLECTOR_RANK.milestones.map((m) => (
                  <tr key={m.title}>
                    <th scope="row">
                      {m.minPoints === m.maxPoints
                        ? m.minPoints.toLocaleString()
                        : `${m.minPoints.toLocaleString()}–${m.maxPoints.toLocaleString()}`}
                    </th>
                    <td>{m.title}</td>
                    <td>{m.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </details>

      {/* 5. Treno Tournament & Key Card Milestones */}
      <details className="ffix-mech-disclosure">
        <summary>
          <span>Treno Card Tournament, Namingway Card &amp; key card rules</span>
          <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
        </summary>
        <div className="ffix-mech-disclosure-body">
          {earlyMilestones.map((item) => (
            <div className="ffix-mech-boss-row" key={item.id}>
              <div className="ffix-mech-boss-top">
                <h4>{item.title}</h4>
                <div className="ffix-mech-filters">
                  <span className={`ffix-mech-badge${item.missable ? " is-stop" : " is-worth"}`}>
                    {item.missable ? "Missable Window" : `Disc ${item.disc}`}
                  </span>
                  <button type="button" className="inline-link" onClick={() => onOpenChapter(item.chapterId)}>
                    Open chapter
                  </button>
                  {item.backupChapterId && (
                    <button
                      type="button"
                      className="inline-link"
                      onClick={() => onOpenChapter(item.backupChapterId!)}
                    >
                      Backup spot
                    </button>
                  )}
                </div>
              </div>
              <p>{item.summary}</p>
              <ul className="ffix-mech-list">
                {item.tips.map((tip, index) => (
                  <li key={`${item.id}-${index}`}>{tip}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>

      {/* 6. Late-Game (Disc 4) Phantoms & Recovery — Collapsed by Default for Spoiler Safety */}
      <details className="ffix-mech-disclosure">
        <summary>
          <span>Late-game (Disc IV) Phantom opponents &amp; rare card recovery</span>
          <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
        </summary>
        <div className="ffix-mech-disclosure-body">
          {lateMilestones.map((item) => (
            <div className="ffix-mech-boss-row" key={item.id}>
              <div className="ffix-mech-boss-top">
                <h4>{item.title}</h4>
                <button type="button" className="inline-link" onClick={() => onOpenChapter(item.chapterId)}>
                  Open chapter
                </button>
              </div>
              <p>{item.summary}</p>
              <ul className="ffix-mech-list">
                {item.tips.map((tip, index) => (
                  <li key={`${item.id}-${index}`}>{tip}</li>
                ))}
              </ul>
            </div>
          ))}

          <div className="ffix-mech-table-wrap">
            <table className="ffix-mech-table">
              <caption className="sr-only">Disc 4 Memoria Phantom card players and rare cards</caption>
              <thead>
                <tr>
                  <th scope="col">Phantom Opponent</th>
                  <th scope="col">Room &amp; Spot</th>
                  <th scope="col">Notable Rare Cards</th>
                </tr>
              </thead>
              <tbody>
                {MEMORIA_PHANTOM_PLAYERS.map((phantom) => (
                  <tr key={phantom.id}>
                    <th scope="row">{phantom.name}</th>
                    <td>
                      <strong>{phantom.room}</strong> — {phantom.locationHint}
                    </td>
                    <td>
                      {phantom.notableCards
                        .map((c) => `#${String(c.cardNumber).padStart(3, "0")} ${c.cardName}`)
                        .join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <button type="button" className="inline-link" onClick={() => onOpenChapter("disc-4.memoria")}>
              Open Disc IV Memoria walkthrough
            </button>
          </p>
        </div>
      </details>
    </div>
  );
}
