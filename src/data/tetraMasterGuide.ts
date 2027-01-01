export interface TetraMasterWorkedExample {
  readonly cardNumber: number;
  readonly cardName: string;
  readonly code: string;
  readonly summary: string;
}

export interface TetraMasterCodeSlot {
  readonly position: 1 | 2 | 3 | 4;
  readonly id: "attack" | "battle-class" | "physical-defense" | "magic-defense";
  readonly label: string;
  readonly shortLabel: string;
  readonly values: string;
  readonly exampleValue: string;
  readonly explanation: string;
  readonly exampleDetail: string;
}

export type TetraMasterHexDigit =
  | "0"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F";

export interface TetraMasterHexBracket {
  readonly hex: TetraMasterHexDigit;
  readonly decimalIndex: number;
  readonly min: number;
  readonly max: number;
  readonly rangeLabel: string;
}

export type TetraMasterBattleClassCode = "P" | "M" | "X" | "A";

export interface TetraMasterBattleClass {
  readonly code: TetraMasterBattleClassCode;
  readonly name: string;
  readonly attackerStat: string;
  readonly defenderStat: string;
  readonly rule: string;
  readonly upgradePath: string;
  readonly upgradeChance: string;
  readonly collectorBonusPoints: number;
}

export interface TetraMasterStatGrowthRule {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
}

export interface TetraMasterMatchFlowStep {
  readonly stepNumber: number;
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly details: readonly string[];
}

export interface TetraMasterCollectorBreakdownItem {
  readonly id: "unique-cards" | "unique-arrow-layouts" | "class-bonuses";
  readonly label: string;
  readonly maxCount: number;
  readonly pointsEach: number;
  readonly maxPoints: number;
  readonly detail: string;
}

export interface TetraMasterCollectorMilestone {
  readonly minPoints: number;
  readonly maxPoints: number;
  readonly title: string;
  readonly note: string;
}

export interface TetraMasterCollectorRank {
  readonly maxPoints: number;
  readonly ps1SafeCap: number;
  readonly breakdown: readonly TetraMasterCollectorBreakdownItem[];
  readonly milestones: readonly TetraMasterCollectorMilestone[];
  readonly ps1DisplayBugNote: string;
  readonly hdFixNote: string;
  readonly ownershipNote: string;
}

export interface TetraMasterMilestone {
  readonly id: string;
  readonly title: string;
  readonly disc: 1 | 2 | 3 | 4;
  readonly chapterId: string;
  readonly backupChapterId?: string;
  readonly missable: boolean;
  readonly lateGameSpoiler: boolean;
  readonly summary: string;
  readonly tips: readonly string[];
}

export interface MemoriaPhantomCard {
  readonly cardNumber: number;
  readonly cardName: string;
}

export interface MemoriaPhantomPlayer {
  readonly id: string;
  readonly name: string;
  readonly room: string;
  readonly locationHint: string;
  readonly chapterId: "disc-4.memoria";
  readonly disc: 4;
  readonly lateGameSpoiler: true;
  readonly notableCards: readonly MemoriaPhantomCard[];
  readonly note: string;
}

export const TETRA_MASTER_WORKED_EXAMPLE: TetraMasterWorkedExample = {
  cardNumber: 98,
  cardName: "Namingway",
  code: "7M77",
  summary:
    "Namingway (#98) carries the code 7M77: Attack 7 (112–127), Magical battle class (M), Physical Defense 7 (112–127), and Magic Defense 7 (112–127).",
};

export const TETRA_MASTER_CODE_SLOTS: readonly TetraMasterCodeSlot[] = [
  {
    position: 1,
    id: "attack",
    label: "Attack",
    shortLabel: "ATK",
    values: "0–F (hex)",
    exampleValue: "7",
    explanation:
      "Your card's offensive power bracket when you initiate a battle clash (and one of the three stats checked by A-class cards).",
    exampleDetail: "7 means Namingway's hidden Attack power sits between 112 and 127.",
  },
  {
    position: 2,
    id: "battle-class",
    label: "Battle Class",
    shortLabel: "CLASS",
    values: "P, M, X, or A",
    exampleValue: "M",
    explanation:
      "Determines which stats are compared whenever two opposing arrows trigger a card battle.",
    exampleDetail: "M (Magical) pits Namingway's Attack against the defender's Magic Defense.",
  },
  {
    position: 3,
    id: "physical-defense",
    label: "Physical Defense",
    shortLabel: "PDEF",
    values: "0–F (hex)",
    exampleValue: "7",
    explanation:
      "Your card's defense bracket against incoming P (Physical) attacks, and checked by X and A clashes.",
    exampleDetail: "7 means Namingway's hidden Physical Defense sits between 112 and 127.",
  },
  {
    position: 4,
    id: "magic-defense",
    label: "Magic Defense",
    shortLabel: "MDEF",
    values: "0–F (hex)",
    exampleValue: "7",
    explanation:
      "Your card's defense bracket against incoming M (Magical) attacks, and checked by X and A clashes.",
    exampleDetail: "7 means Namingway's hidden Magic Defense sits between 112 and 127.",
  },
];

export const TETRA_MASTER_HEX_BRACKETS: readonly TetraMasterHexBracket[] = [
  { hex: "0", decimalIndex: 0, min: 0, max: 15, rangeLabel: "0–15" },
  { hex: "1", decimalIndex: 1, min: 16, max: 31, rangeLabel: "16–31" },
  { hex: "2", decimalIndex: 2, min: 32, max: 47, rangeLabel: "32–47" },
  { hex: "3", decimalIndex: 3, min: 48, max: 63, rangeLabel: "48–63" },
  { hex: "4", decimalIndex: 4, min: 64, max: 79, rangeLabel: "64–79" },
  { hex: "5", decimalIndex: 5, min: 80, max: 95, rangeLabel: "80–95" },
  { hex: "6", decimalIndex: 6, min: 96, max: 111, rangeLabel: "96–111" },
  { hex: "7", decimalIndex: 7, min: 112, max: 127, rangeLabel: "112–127" },
  { hex: "8", decimalIndex: 8, min: 128, max: 143, rangeLabel: "128–143" },
  { hex: "9", decimalIndex: 9, min: 144, max: 159, rangeLabel: "144–159" },
  { hex: "A", decimalIndex: 10, min: 160, max: 175, rangeLabel: "160–175" },
  { hex: "B", decimalIndex: 11, min: 176, max: 191, rangeLabel: "176–191" },
  { hex: "C", decimalIndex: 12, min: 192, max: 207, rangeLabel: "192–207" },
  { hex: "D", decimalIndex: 13, min: 208, max: 223, rangeLabel: "208–223" },
  { hex: "E", decimalIndex: 14, min: 224, max: 239, rangeLabel: "224–239" },
  { hex: "F", decimalIndex: 15, min: 240, max: 255, rangeLabel: "240–255" },
];

export const TETRA_MASTER_BATTLE_CLASSES: readonly TetraMasterBattleClass[] = [
  {
    code: "P",
    name: "Physical",
    attackerStat: "Attack",
    defenderStat: "Physical Defense",
    rule: "Compares your card's Attack against the defending card's Physical Defense.",
    upgradePath: "P → X",
    upgradeChance: "~1.6% chance each time this card wins a direct arrow-clash battle.",
    collectorBonusPoints: 0,
  },
  {
    code: "M",
    name: "Magical",
    attackerStat: "Attack",
    defenderStat: "Magic Defense",
    rule: "Compares your card's Attack against the defending card's Magic Defense.",
    upgradePath: "M → X",
    upgradeChance: "~1.6% chance each time this card wins a direct arrow-clash battle.",
    collectorBonusPoints: 0,
  },
  {
    code: "X",
    name: "Flexible",
    attackerStat: "Attack",
    defenderStat: "Lower of Physical Defense or Magic Defense",
    rule: "Compares your card's Attack against whichever defense (Physical or Magic) is lower on the target.",
    upgradePath: "X → A",
    upgradeChance: "~0.8% chance each time this card wins a direct arrow-clash battle.",
    collectorBonusPoints: 1,
  },
  {
    code: "A",
    name: "Assault",
    attackerStat: "Highest of Attack, Physical Defense, or Magic Defense",
    defenderStat: "Lowest of Attack, Physical Defense, or Magic Defense",
    rule: "Pits your card's single highest stat against the target's single lowest stat across Attack, Physical Defense, and Magic Defense.",
    upgradePath: "Max class",
    upgradeChance: "Top battle class — never downgrades and grants +2 Collector Rank points.",
    collectorBonusPoints: 2,
  },
];

export const TETRA_MASTER_STAT_GROWTH: readonly TetraMasterStatGrowthRule[] = [
  {
    id: "hidden-stat-growth",
    title: "Hidden Stat Growth (+1 per winning hand)",
    detail:
      "Every card in your 5-card hand gains +1 hidden stat point when you win a match (up to that card type's built-in cap). Every 16 hidden points raises the displayed hex digit by +1.",
  },
  {
    id: "class-promotions",
    title: "Class Upgrades (P/M → X → A)",
    detail:
      "Class promotions roll only when a card wins a direct arrow-clash battle — unopposed auto-captures do not upgrade class. P or M cards have about a ~1.6% chance to become X, and X cards have about a ~0.8% chance to become A.",
  },
];

export const TETRA_MASTER_MATCH_FLOW: readonly TetraMasterMatchFlowStep[] = [
  {
    stepNumber: 1,
    id: "board-setup",
    title: "4×4 Board, Blocked Squares & 100-Card Cap",
    summary:
      "Matches run on a 4×4 grid with up to 6 randomly placed blocked squares. Each player brings 5 cards, and a coin toss decides who moves first.",
    details: [
      "You can hold at most 100 cards in your deck at once — discard extra duplicates so new pickups and Chocograph cards are never lost.",
      "Blocked squares cannot hold cards and shield any arrow pointing into them, making corners and edges great defensive anchors.",
    ],
  },
  {
    stepNumber: 2,
    id: "unopposed-arrows",
    title: "Unopposed Arrows (Safe Auto-Capture)",
    summary:
      "Placing a card so its arrow points at an adjacent enemy card with no arrow pointing back captures that card automatically.",
    details: [
      "Unopposed captures skip battle rolls completely — even a weak 0P00 card safely flips an F-stat boss card from an open side.",
      "Because no battle occurs, unopposed captures never trigger combo flips and cannot promote a card's battle class.",
    ],
  },
  {
    stepNumber: 3,
    id: "arrow-clashes",
    title: "Opposing Arrow Clashes & Battle Rolls",
    summary:
      "When your placed arrow points directly into an enemy card's arrow, a card battle begins. If multiple arrows clash at once, you choose which enemy card to fight first.",
    details: [
      "Each card picks a hidden number inside its hex bracket (for example, 7 picks from 112–127) and then subtracts a random roll from 0 up to that hidden number.",
      "Whoever has the higher leftover number wins the clash. Because the random roll can subtract nearly all of a card's starting value, even an F (240–255) card can rarely lose to a 0 (0–15) card!",
      "Smart play favors unopposed captures and high-stat A/X cards over risky head-to-head clashes when protecting rare cards.",
    ],
  },
  {
    stepNumber: 4,
    id: "combo-flips",
    title: "1-Step Combo Flips (Works Both Ways!)",
    summary:
      "Winning a clash flips the defeated enemy card AND triggers a 1-step combo that flips every enemy card the defeated card's arrows point toward.",
    details: [
      "Combos only travel one step — cards flipped by a combo do not chain into additional flips.",
      "Watch your own flanks: if you lose a clash, your attacking card flips to the opponent AND triggers a combo against you, flipping every one of your own cards that your attacking card points at!",
      "When clashing with two enemy cards at once, picking the weaker defender first can flip the stronger neighbor via combo without ever having to fight it.",
    ],
  },
  {
    stepNumber: 5,
    id: "win-conditions",
    title: "Normal Win vs. Perfect Win (10–0)",
    summary:
      "After all 10 cards are placed, the player holding more cards in their color wins the match.",
    details: [
      "Normal Win: Choose 1 opponent card that ended the match in your color to keep.",
      "Perfect Win (10–0): Turning all 5 of the opponent's cards to your color lets you claim ALL 5 opponent cards at once (and losing 0–10 hands all 5 of your cards away).",
      "A 5–5 tie immediately starts a sudden-death rematch using the same 5-card hands.",
    ],
  },
];

export const TETRA_MASTER_COLLECTOR_RANK: TetraMasterCollectorRank = {
  maxPoints: 1700,
  ps1SafeCap: 1699,
  breakdown: [
    {
      id: "unique-cards",
      label: "Unique card types held",
      maxCount: 100,
      pointsEach: 10,
      maxPoints: 1000,
      detail: "10 points for each distinct card type (#1 Goblin through #100 Airship) currently in your 100-card inventory.",
    },
    {
      id: "unique-arrow-layouts",
      label: "Unique arrow layouts held",
      maxCount: 100,
      pointsEach: 5,
      maxPoints: 500,
      detail: "5 points for each distinct 8-direction arrow pattern across your held cards (no two held cards sharing the same arrow layout).",
    },
    {
      id: "class-bonuses",
      label: "X-class and A-class upgrades",
      maxCount: 100,
      pointsEach: 2,
      maxPoints: 200,
      detail: "+2 points for each held A-class card (or +1 point for each held X-class card). Upgrading all 100 unique cards to A reaches the full 200 points.",
    },
  ],
  milestones: [
    {
      minPoints: 0,
      maxPoints: 299,
      title: "Beginner",
      note: "Starting Collector Rank when you pick up your first cards in Alexandria.",
    },
    {
      minPoints: 300,
      maxPoints: 399,
      title: "Novice",
      note: "Early milestone after gathering a couple dozen distinct cards and arrow layouts.",
    },
    {
      minPoints: 1000,
      maxPoints: 1099,
      title: "Director",
      note: "Holding all 100 unique card types alone scores 1,000 points before arrow or class bonuses.",
    },
    {
      minPoints: 1300,
      maxPoints: 1319,
      title: "Doctor",
      note: "Typical rank for a complete 100-card collection with roughly 60 distinct arrow layouts.",
    },
    {
      minPoints: 1500,
      maxPoints: 1549,
      title: "Maestro",
      note: "Holding all 100 unique card types with 100 distinct arrow layouts (before X/A class upgrades).",
    },
    {
      minPoints: 1600,
      maxPoints: 1649,
      title: "Wizard",
      note: "All 100 unique cards, 100 distinct arrow layouts, and every card promoted to X class.",
    },
    {
      minPoints: 1698,
      maxPoints: 1699,
      title: "Master",
      note: "Safe stopping ceiling on original PS1 hardware — stop at 1,699 points (99 A-class + 1 X-class) to avoid the 1,700 text glitch.",
    },
    {
      minPoints: 1700,
      maxPoints: 1700,
      title: "The Collector",
      note: "True maximum score (100 unique cards, 100 unique arrow layouts, and 100 A-class cards). Displays cleanly on HD/PC/PS4/Switch/Xbox/Mobile.",
    },
  ],
  ps1DisplayBugNote:
    "Original PS1 hardware has a display bug at 1,700 points that shows a glitched discard prompt instead of a rank title — stop at 1,699 points (Master) if you play on original PlayStation.",
  hdFixNote:
    "Modern HD releases (PC, PS4, Switch, Xbox, Mobile) fix the 1,700-point overflow bug and cleanly display \"The Collector\" at max rank.",
  ownershipNote:
    "Collector Rank scores only the cards you currently hold in your 100-card deck, not cards you previously owned and lost or discarded.",
};

export const TETRA_MASTER_KEY_MILESTONES: readonly TetraMasterMilestone[] = [
  {
    id: "treno-card-tournament",
    title: "Treno Card Tournament (Save Before Round 3!)",
    disc: 3,
    chapterId: "disc-3.card-tournament",
    missable: true,
    lateGameSpoiler: false,
    summary:
      "The mandatory Disc 3 Card Tournament runs three rounds. Rounds 1 and 2 can be retried freely if you lose, but Round 3 against Sailor Erin is a one-shot match for the Rebirth Ring prize.",
    tips: [
      "Always save at Treno's Inn or Mogrich before starting Round 3 against Sailor Erin.",
      "Winning Round 3 awards a Rebirth Ring (teaches Auto-Life early). If you lose Round 3, the story continues and you can still synthesize a Rebirth Ring later at Daguerreo for 7,000 Gil or dig one from a Chocograph.",
      "Bring 5 cards with strong Attack/Defense brackets and varied arrow directions so you can snag safe unopposed flips against Erin's Oglop-heavy deck.",
    ],
  },
  {
    id: "namingway-card",
    title: "Namingway Card (#98, 7M77) — Only Permanently Missable Card",
    disc: 3,
    chapterId: "disc-3.card-tournament",
    backupChapterId: "disc-3.desert-palace",
    missable: true,
    lateGameSpoiler: false,
    summary:
      "Namingway (#98, code 7M77) is the ONLY permanently missable Tetra Master card type in Final Fantasy IX. Both chances occur on Disc 3 and close permanently once you fly to Shimmering Island.",
    tips: [
      "Chance 1 (Treno Tournament): Choose to let Vivi stay in Treno during the \"How He Ended Up Here\" ATE, watch the \"Hippo's Prize\" ATE immediately afterward, then win Namingway from Mario in Round 2.",
      "Chance 2 (Desert Palace backup): Pick up the guaranteed copy lying on the table in Kuja's quarters (Desert Palace Sanctum) after returning from Oeilvert — if you leave without it, you can re-enter through the mountain hole near the sandpits before the end of Disc 3.",
      "Bonus secret: Showing the Namingway Card to the hidden scholar in Daguerreo unlocks character renaming on the original PlayStation release.",
    ],
  },
  {
    id: "four-armed-man-transport-cards",
    title: "Four-Armed Man at Daguerreo (Extra Transport Cards)",
    disc: 3,
    chapterId: "disc-3.aerial-exploration",
    missable: false,
    lateGameSpoiler: false,
    summary:
      "Before revealing the Four-Armed Man's true identity in Daguerreo's Right Hall (for Treasure Hunter Rank S), you can play him repeatedly for extra copies of rare transport cards.",
    tips: [
      "He plays Blue Narciss (#81), Hilda Garde 3 (#82), Invincible (#83), Cargo Ship (#84), Hilda Garde 1 (#85), Red Rose (#86), Theater Ship (#87), and Viltgance (#88).",
      "Once you reach Treasure Hunter Rank S and trigger his identity reveal, he stops playing Tetra Master — farm any spare transport-card arrow layouts before talking to him at Rank S!",
    ],
  },
  {
    id: "fat-chocobo-recovery",
    title: "Fat Chocobo at Chocobo's Paradise (Card Recovery)",
    disc: 3,
    chapterId: "disc-3.aerial-exploration",
    missable: false,
    lateGameSpoiler: false,
    summary:
      "Fat Chocobo at Chocobo's Paradise plays Chocobo (#89), Fat Chocobo (#90), and Boco (#99), awards Fat Chocobo upon completing Chocobo Hot & Cold, and restores lost Chocograph cards.",
    tips: [
      "If your 100-card deck was full when opening a Chocograph treasure and a card went missing, talk to Fat Chocobo after clearing space to recover lost Chocograph cards.",
      "Fat Chocobo also provides a reliable place to farm clean arrow layouts for Chocobo and Boco cards.",
    ],
  },
  {
    id: "no-vivi-card-clarification",
    title: "No Vivi Card in Tetra Master",
    disc: 1,
    chapterId: "disc-1.alexandria",
    missable: false,
    lateGameSpoiler: false,
    summary:
      "There is no Vivi card among the 100 Tetra Master cards — none of the playable party members have cards in FFIX.",
    tips: [
      "The 100-card roster covers monsters (#1–#56), spells and Eidolons (#57–#70), weapons and items (#71–#80), airships (#81–#88), and world mascots/landmarks (#89–#100).",
    ],
  },
];

export const MEMORIA_PHANTOM_PLAYERS: readonly MemoriaPhantomPlayer[] = [
  {
    id: "phantom-master",
    name: "Master Phantom",
    room: "Stairs of Time",
    locationHint:
      "On the screen immediately past Memoria's entrance, inspect the hidden ! prompt just left of the stairs and press the card-challenge button.",
    chapterId: "disc-4.memoria",
    disc: 4,
    lateGameSpoiler: true,
    notableCards: [
      { cardNumber: 54, cardName: "Nova Dragon" },
      { cardNumber: 56, cardName: "Hades" },
      { cardNumber: 70, cardName: "Alexander" },
      { cardNumber: 83, cardName: "Invincible" },
    ],
    note: "Best late-game opponent for Alexander, Nova Dragon, Hades, and backup Invincible cards.",
  },
  {
    id: "phantom-defense",
    name: "Defense Phantom",
    room: "Recollection",
    locationHint:
      "After Zidane's scene in Recollection, check the lift ledge on the main platform to reveal the hidden card prompt.",
    chapterId: "disc-4.memoria",
    disc: 4,
    lateGameSpoiler: true,
    notableCards: [{ cardNumber: 76, cardName: "Ribbon" }],
    note: "Plays high-defense cards including Ribbon (#76). Bring X-class or A-class cards to break through defensive setups.",
  },
  {
    id: "phantom-strong",
    name: "Strong Phantom",
    room: "Lost Memory",
    locationHint:
      "After passing through Ruins into Lost Memory, search near the pots along the walkway to challenge the hidden phantom.",
    chapterId: "disc-4.memoria",
    disc: 4,
    lateGameSpoiler: true,
    notableCards: [
      { cardNumber: 57, cardName: "Holy" },
      { cardNumber: 58, cardName: "Meteor" },
      { cardNumber: 59, cardName: "Flare" },
      { cardNumber: 61, cardName: "Ifrit" },
      { cardNumber: 63, cardName: "Atomos" },
      { cardNumber: 64, cardName: "Odin" },
      { cardNumber: 65, cardName: "Leviathan" },
      { cardNumber: 69, cardName: "Madeen" },
      { cardNumber: 72, cardName: "Ultima Weapon" },
      { cardNumber: 73, cardName: "Masamune" },
      { cardNumber: 74, cardName: "Elixir" },
      { cardNumber: 79, cardName: "Genji" },
      { cardNumber: 94, cardName: "Alexandria" },
      { cardNumber: 95, cardName: "Lindblum" },
      { cardNumber: 96, cardName: "Two Moons" },
    ],
    note: "Broadest high-tier deck in Memoria — covers top spells, Eidolons, Ultima Weapon, Masamune, Genji, and city cards.",
  },
  {
    id: "phantom-rare",
    name: "Rare Phantom",
    room: "Time Warp",
    locationHint:
      "In Time Warp, use the hidden save point on the lower ledge past the stairs, then challenge the phantom waiting on the stairs.",
    chapterId: "disc-4.memoria",
    disc: 4,
    lateGameSpoiler: true,
    notableCards: [
      { cardNumber: 56, cardName: "Hades" },
      { cardNumber: 64, cardName: "Odin" },
      { cardNumber: 73, cardName: "Masamune" },
      { cardNumber: 74, cardName: "Elixir" },
      { cardNumber: 76, cardName: "Ribbon" },
      { cardNumber: 77, cardName: "Tiger Racket" },
      { cardNumber: 79, cardName: "Genji" },
      { cardNumber: 91, cardName: "Mog" },
      { cardNumber: 92, cardName: "Frog" },
      { cardNumber: 95, cardName: "Lindblum" },
      { cardNumber: 96, cardName: "Two Moons" },
      { cardNumber: 99, cardName: "Boco" },
      { cardNumber: 100, cardName: "Airship" },
    ],
    note: "One-stop cleanup player for rare item, mascot, and landmark cards (including Tiger Racket, Ribbon, Boco, and Airship).",
  },
  {
    id: "phantom-dark",
    name: "Dark Phantom",
    room: "Stairs",
    locationHint:
      "Climb the ladder from Gaia's Birth to Stairs and search the right side of the first platform (opposite Vivi's Mace of Zeus).",
    chapterId: "disc-4.memoria",
    disc: 4,
    lateGameSpoiler: true,
    notableCards: [
      { cardNumber: 55, cardName: "Ozma" },
      { cardNumber: 75, cardName: "Dark Matter" },
    ],
    note: "Plays Ozma (#55) and Dark Matter (#75) — great for farming better arrow layouts or recovering lost copies before the final battle.",
  },
];
