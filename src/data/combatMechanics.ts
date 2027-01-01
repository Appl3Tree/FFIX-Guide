export type StealSlotKey = "rare" | "semi-rare" | "uncommon" | "common";

export interface StealSlotRow {
  readonly slot: StealSlotKey;
  readonly slotOrder: 1 | 2 | 3 | 4;
  readonly label: string;
  readonly baseRateLabel: string;
  readonly masterThiefRateLabel: string;
  readonly basePercent: number;
  readonly masterThiefPercent: number;
  readonly guidance: string;
}

export interface StealSupportRule {
  readonly id: string;
  readonly abilityName: string;
  readonly magicStones: number;
  readonly summary: string;
  readonly detail: string;
  readonly recommendation: string;
  readonly firstChapterId: string;
}

export type BossStealVerdict =
  | "stop-early"
  | "grab-quick"
  | "worth-trying"
  | "must-steal";

export interface BossStealEntry {
  readonly slot: "common" | "uncommon" | "semi-rare" | "rare";
  readonly itemName: string;
}

export interface BossStealStopRule {
  readonly disc: 1 | 2 | 3 | 4;
  readonly enemyId: string;
  readonly bossName: string;
  readonly chapterId: string;
  readonly steals: readonly BossStealEntry[];
  readonly verdict: BossStealVerdict;
  readonly stopRule: string;
  readonly laterAlternative: string;
  readonly lateGameSpoiler?: boolean;
}

export interface FixedDamageFormulaCard {
  readonly id: string;
  readonly abilityName: string;
  readonly character: string;
  readonly mpCost: number;
  readonly category: "fixed-9999" | "high-power-combo";
  readonly formulaLabel: string;
  readonly capTarget: string;
  readonly summary: string;
  readonly setupTips: readonly string[];
  readonly chapterId?: string;
}

export interface CombatEssentialTopic {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly keyTakeaway: string;
  readonly bullets: readonly string[];
  readonly chapterId?: string;
}

export interface VersionDifferenceEntry {
  readonly id: string;
  readonly title: string;
  readonly category:
    | "boosters"
    | "cheats"
    | "timers"
    | "achievements"
    | "sidequests"
    | "fixes";
  readonly disablesAchievements: boolean | null;
  readonly ps1Behavior: string;
  readonly modernHdBehavior: string;
  readonly playerAdvice: string;
  readonly chapterId?: string;
}

export const STEAL_SLOT_ROWS: readonly StealSlotRow[] = [
  {
    slot: "rare",
    slotOrder: 1,
    label: "Rare (Slot 4)",
    baseRateLabel: "~0.4%",
    masterThiefRateLabel: "12.5%",
    basePercent: 0.39,
    masterThiefPercent: 12.5,
    guidance:
      "Checked first. Without Master Thief, ~0.4% means hundreds of tries — skip early boss Rare traps when the item is sold soon after. With Master Thief on Discs 3–4, 12.5% makes Rare steals quick and practical.",
  },
  {
    slot: "semi-rare",
    slotOrder: 2,
    label: "Semi-Rare (Slot 3)",
    baseRateLabel: "~6.3%",
    masterThiefRateLabel: "12.5%",
    basePercent: 6.25,
    masterThiefPercent: 12.5,
    guidance:
      "Checked second. Worth a dozen tries on story bosses when your party is healthy, and very fast once Master Thief doubles the roll to 12.5%.",
  },
  {
    slot: "uncommon",
    slotOrder: 3,
    label: "Uncommon (Slot 2)",
    baseRateLabel: "25%",
    masterThiefRateLabel: "25%",
    basePercent: 25,
    masterThiefPercent: 25,
    guidance:
      "Checked third. Usually lands within 2–6 attempts and provides steady free armor and weapon upgrades throughout Discs 1–4.",
  },
  {
    slot: "common",
    slotOrder: 4,
    label: "Common (Slot 1)",
    baseRateLabel: "100%",
    masterThiefRateLabel: "100%",
    basePercent: 100,
    masterThiefPercent: 100,
    guidance:
      "Checked last. Always succeeds whenever the initial accuracy check passes, the rarer slots miss, and the Common slot still holds an item.",
  },
];

export const STEAL_SUPPORT_RULES: readonly StealSupportRule[] = [
  {
    id: "bandit",
    abilityName: "Bandit",
    magicStones: 5,
    summary: "Skips the Step 1 Level + Spirit accuracy check completely.",
    detail:
      "Normally Steal first runs an accuracy roll comparing Zidane's Level + Spirit against the enemy's Level. Bandit bypasses that check so every turn goes straight to the 4-slot loot table.",
    recommendation:
      "Learn Bandit early from Mythril Dagger (stealable from Sealion or sold in Lindblum) and keep it equipped on Zidane for the entire game.",
    firstChapterId: "disc-1.ice-cavern",
  },
  {
    id: "master-thief",
    abilityName: "Master Thief",
    magicStones: 5,
    summary:
      "Boosts both Rare (~0.4%) and Semi-Rare (~6.3%) slots to 12.5% AND skips empty slots.",
    detail:
      "Without Master Thief, landing on an empty or already-stolen slot fails the whole turn. Master Thief skips empty slots and jumps Rare/Semi-Rare to 12.5%, so Bandit + Master Thief guarantees you steal an item every single turn while any item remains.",
    recommendation:
      "Win Thief Gloves at the Treno Auction House once Disc 3 opens up (or synthesize them at Daguerreo) and pair Bandit + Master Thief for every late-game boss.",
    firstChapterId: "disc-3.on-the-high-seas",
  },
  {
    id: "mug",
    abilityName: "Mug",
    magicStones: 3,
    summary:
      "Deals extra physical damage after a successful steal — does NOT improve steal odds.",
    detail:
      "Mug only triggers after a steal already succeeds and never increases Rare or Semi-Rare chances. On bosses with multiple steals, Mug can accidentally knock out the boss before Zidane finishes clearing the loot table.",
    recommendation:
      "Unequip Mug whenever you are farming rare boss steals!",
    firstChapterId: "disc-2.return-to-alexandria",
  },
  {
    id: "steal-gil",
    abilityName: "Steal Gil",
    magicStones: 5,
    summary: "Adds bonus Gil whenever Zidane lands a successful Steal.",
    detail:
      "Steal Gil scales with Zidane's Level and the enemy's Level and never lowers item steal chances — pure extra spending money while building your Thievery count.",
    recommendation:
      "Equip freely whenever you have 5 spare Magic Stones during normal exploration.",
    firstChapterId: "disc-1.lindblum",
  },
];

export const BOSS_STEAL_STOP_RULES: readonly BossStealStopRule[] = [
  // Disc 1
  {
    disc: 1,
    enemyId: "enemy.masked-man-opening",
    bossName: "Masked Man",
    chapterId: "disc-1.alexandria",
    steals: [
      { slot: "common", itemName: "Potion" },
      { slot: "uncommon", itemName: "Wrist" },
      { slot: "semi-rare", itemName: "Mage Masher" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Try for Mage Masher (~6.3%) while Cinna, Marcus, and Blank keep you healed — it is a great opening weapon boost. Stop once you grab Wrist if luck runs cold.",
    laterAlternative: "Mage Masher is sold in Dali and Lindblum on Disc 1 for 500 Gil.",
  },
  {
    disc: 1,
    enemyId: "enemy.prison-cage-vivi",
    bossName: "Prison Cage (Vivi)",
    chapterId: "disc-1.evil-forest",
    steals: [
      { slot: "common", itemName: "Broadsword" },
      { slot: "uncommon", itemName: "Leather Wrist" },
    ],
    verdict: "grab-quick",
    stopRule:
      "Grab Broadsword (100%) and Leather Wrist (25%) in 2–4 turns while keeping Vivi topped up with Potions.",
    laterAlternative: "Broadsword (330 Gil) is sold in Dali on Disc 1, and Leather Wrist is sold in both Dali and Lindblum.",
  },
  {
    disc: 1,
    enemyId: "enemy.plant-brain",
    bossName: "Plant Brain",
    chapterId: "disc-1.evil-forest",
    steals: [
      { slot: "common", itemName: "Eye Drops" },
      { slot: "uncommon", itemName: "Iron Helm" },
    ],
    verdict: "grab-quick",
    stopRule:
      "Steal Iron Helm (25%) for Steiner in a few quick tries, then finish with Vivi's Fire.",
    laterAlternative: "Iron Helm (450 Gil) is sold in Lindblum on Disc 1.",
  },
  {
    disc: 1,
    enemyId: "enemy.baku-crash-site",
    bossName: "Baku",
    chapterId: "disc-1.evil-forest",
    steals: [
      { slot: "common", itemName: "Hi-Potion" },
      { slot: "uncommon", itemName: "Iron Sword" },
    ],
    verdict: "grab-quick",
    stopRule:
      "Take Iron Sword (25%) in a few turns if Zidane's HP holds steady, or finish quickly — no Rare slot.",
    laterAlternative: "Iron Sword (660 Gil) is sold in Dali on Disc 1.",
  },
  {
    disc: 1,
    enemyId: "enemy.black-waltz-1",
    bossName: "Black Waltz 1",
    chapterId: "disc-1.ice-cavern",
    steals: [
      { slot: "common", itemName: "Remedy" },
      { slot: "uncommon", itemName: "Silk Shirt" },
    ],
    verdict: "grab-quick",
    stopRule:
      "Grab Silk Shirt (25%) and Remedy while healing Zidane with Potions, then knock out Black Waltz 1 first so it stops healing Sealion.",
    laterAlternative: "Silk Shirt (400 Gil) is sold in Dali on Disc 1 and in Disc 2 shops (Treno, Lindblum, and Black Mage Village).",
  },
  {
    disc: 1,
    enemyId: "enemy.sealion",
    bossName: "Sealion",
    chapterId: "disc-1.ice-cavern",
    steals: [
      { slot: "common", itemName: "Ether" },
      { slot: "uncommon", itemName: "Mythril Dagger" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Stay in until you grab Mythril Dagger (25%) — it is a huge Attack jump for Zidane and teaches Bandit early!",
    laterAlternative: "Mythril Dagger is sold in Lindblum on Disc 1 for 950 Gil.",
  },
  {
    disc: 1,
    enemyId: "enemy.black-waltz-2",
    bossName: "Black Waltz 2",
    chapterId: "disc-1.village-of-dali",
    steals: [
      { slot: "common", itemName: "Steepled Hat" },
      { slot: "uncommon", itemName: "Leather Plate" },
    ],
    verdict: "grab-quick",
    stopRule:
      "Take Steepled Hat (100%) and Leather Plate (25%) in a few turns, then finish without dragging out his counter spells.",
    laterAlternative: "Steepled Hat is sold in Lindblum on Disc 1; Leather Plate (530 Gil) is in a Disc 1 Lindblum Industrial District chest and sold in Disc 2 shops (Treno, post-Cleyra Lindblum, and Black Mage Village).",
  },
  {
    disc: 1,
    enemyId: "enemy.black-waltz-3-cargo-ship",
    bossName: "Black Waltz 3 (Cargo Ship)",
    chapterId: "disc-1.cargo-ship",
    steals: [
      { slot: "common", itemName: "Steepled Hat" },
      { slot: "uncommon", itemName: "Linen Cuirass" },
      { slot: "semi-rare", itemName: "Silver Gloves" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Grab Linen Cuirass (25%) and take several shots at Silver Gloves (~6.3%) while Vivi handles damage in Trance, then finish before healing runs thin.",
    laterAlternative: "Silver Gloves is sold in Lindblum and Treno.",
  },
  {
    disc: 1,
    enemyId: "enemy.gizamaluke",
    bossName: "Gizamaluke",
    chapterId: "disc-1.journey-to-burmecia",
    steals: [
      { slot: "common", itemName: "Elixir" },
      { slot: "uncommon", itemName: "Magus Hat" },
      { slot: "semi-rare", itemName: "Ice Staff" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Toss a Tent onto Gizamaluke for safe Blind/Silence turns while trying for Magus Hat (25%) and Ice Staff (~6.3%), but stop and finish if party HP gets low.",
    laterAlternative:
      "Magus Hat (400 Gil) is sold at Atla's Burmecia moogle shop starting on Disc 1, and Ice Staff (980 Gil) is sold in Disc 2 shops (Treno, Cleyra, post-Cleyra Lindblum, and Conde Petie).",
  },
  {
    disc: 1,
    enemyId: "enemy.beatrix-burmecia",
    bossName: "Beatrix (Burmecia)",
    chapterId: "disc-1.burmecia",
    steals: [
      { slot: "common", itemName: "Phoenix Down" },
      { slot: "uncommon", itemName: "Chain Plate" },
      { slot: "rare", itemName: "Mythril Sword" },
    ],
    verdict: "stop-early",
    stopRule:
      "STOP after stealing Chain Plate (25%) and skip the ~0.4% Mythril Sword! Beatrix ends the fight with Stock Break after 10 turns or 0 HP, so resetting for Mythril Sword is a time trap.",
    laterAlternative:
      "Mythril Sword is sold in Treno on Disc 2 for 1,300 Gil, and Chain Plate is sold in Treno and Cleyra for 810 Gil.",
  },

  // Disc 2
  {
    disc: 2,
    enemyId: "enemy.black-waltz-3-rematch",
    bossName: "Black Waltz 3 (Summit Station)",
    chapterId: "disc-2.journey-to-treno",
    steals: [
      { slot: "common", itemName: "Steepled Hat" },
      { slot: "uncommon", itemName: "Lightning Staff" },
      { slot: "semi-rare", itemName: "Flame Staff" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Have Marcus grab Lightning Staff (25%) and try briefly for Flame Staff (~6.3%) — Marcus's steals also count toward Zidane's Thievery damage later!",
    laterAlternative: "Lightning Staff is sold in Treno, post-Cleyra Lindblum, Conde Petie, and Black Mage Village; Flame Staff is sold in Treno, Cleyra, and post-Cleyra Lindblum on Disc 2.",
  },
  {
    disc: 2,
    enemyId: "enemy.ralvurahva",
    bossName: "Ralvurahva",
    chapterId: "disc-2.journey-to-cleyra",
    steals: [
      { slot: "common", itemName: "Bone Wrist" },
      { slot: "uncommon", itemName: "Mythril Fork" },
    ],
    verdict: "grab-quick",
    stopRule:
      "Take a few quick turns for Mythril Fork (25%) and Bone Wrist, then wrap up — no Rare slot.",
    laterAlternative: "Mythril Fork (4,700 Gil) is sold in Conde Petie and Black Mage Village on Disc 2 (Cleyra sells Needle Fork).",
  },
  {
    disc: 2,
    enemyId: "enemy.antlion-cleyra",
    bossName: "Antlion",
    chapterId: "disc-2.cleyra",
    steals: [
      { slot: "common", itemName: "Annoyntment" },
      { slot: "uncommon", itemName: "Mythril Vest" },
      { slot: "semi-rare", itemName: "Gold Helm" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Grab Mythril Vest (25%) and give Gold Helm (~6.3%) several tries while healing through Sandstorm — no ~0.4% Rare trap here.",
    laterAlternative: "Gold Helm (1,800 Gil) is sold in Alexandria and Treno on Disc 3.",
  },
  {
    disc: 2,
    enemyId: "enemy.beatrix-cleyra",
    bossName: "Beatrix (Cleyra)",
    chapterId: "disc-2.cleyra",
    steals: [
      { slot: "common", itemName: "Phoenix Down" },
      { slot: "uncommon", itemName: "Thunder Gloves" },
      { slot: "semi-rare", itemName: "Ice Brand" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Neither item is a ~0.4% trap! Grab Thunder Gloves (25%) and try for Ice Brand (~6.3%) before she ends the battle with Stock Break after 10 turns or 0 HP.",
    laterAlternative:
      "Thunder Gloves (1,200 Gil) is sold in Cleyra and Lindblum; Ice Brand is in an Alexandria Castle chest soon after, stealable again at 25% from Beatrix at Alexandria, and sold in Lindblum for 3,780 Gil.",
  },
  {
    disc: 2,
    enemyId: "enemy.zorn",
    bossName: "Zorn",
    chapterId: "disc-2.return-to-alexandria",
    steals: [
      { slot: "common", itemName: "Partisan" },
      { slot: "uncommon", itemName: "Stardust Rod" },
    ],
    verdict: "grab-quick",
    stopRule:
      "Grab Partisan (100%) and Stardust Rod (25%) quickly while tapping whichever twin is charging magic.",
    laterAlternative: "Partisan (1,600 Gil) is sold in Cleyra, Lindblum, and Fossil Roo on Disc 2; Stardust Rod is sold in Lindblum, Fossil Roo, and Outer Continent shops.",
  },
  {
    disc: 2,
    enemyId: "enemy.thorn",
    bossName: "Thorn",
    chapterId: "disc-2.return-to-alexandria",
    steals: [
      { slot: "common", itemName: "Mythril Armor" },
      { slot: "uncommon", itemName: "Mythril Armlet" },
    ],
    verdict: "grab-quick",
    stopRule:
      "Grab Mythril Armor (100%) and Mythril Armlet (25%) in a couple of turns before finishing the twins.",
    laterAlternative: "Mythril Armor (1,830 Gil) is sold in Cleyra, Lindblum, and Fossil Roo on Disc 2; Mythril Armlet is sold in Lindblum, Fossil Roo, and Outer Continent shops.",
  },
  {
    disc: 2,
    enemyId: "enemy.beatrix-alexandria",
    bossName: "Beatrix (Alexandria)",
    chapterId: "disc-2.return-to-alexandria",
    steals: [
      { slot: "common", itemName: "Phoenix Down" },
      { slot: "uncommon", itemName: "Ice Brand" },
      { slot: "semi-rare", itemName: "Survival Vest" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Grab Ice Brand (25%) and try for Survival Vest (~6.3%) before she ends the battle with Climhazzard — no ~0.4% Rare slot.",
    laterAlternative:
      "Ice Brand (3,780 Gil) and Survival Vest (2,900 Gil, plus a Fossil Roo hidden pickup) are both available on Disc 2 right afterward.",
  },
  {
    disc: 2,
    enemyId: "enemy.ralvuimago",
    bossName: "Ralvuimago",
    chapterId: "disc-2.return-to-alexandria",
    steals: [
      { slot: "common", itemName: "Phoenix Down" },
      { slot: "uncommon", itemName: "Adaman Vest" },
      { slot: "semi-rare", itemName: "Oak Staff" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Grab Adaman Vest (25%) and take a few shots at Oak Staff (~6.3%) — avoid hitting it physically while curled up so it doesn't counter with Thundara.",
    laterAlternative: "Both items are sold in Outer Continent shops on Disc 2.",
  },
  {
    disc: 2,
    enemyId: "enemy.tantarian",
    bossName: "Tantarian (Optional, Disc 2–3)",
    chapterId: "disc-2.return-to-alexandria",
    steals: [
      { slot: "common", itemName: "Ether" },
      { slot: "uncommon", itemName: "Elixir" },
      { slot: "semi-rare", itemName: "Silver Fork" },
      { slot: "rare", itemName: "Demon's Mail" },
    ],
    verdict: "stop-early",
    stopRule:
      "Defeat Tantarian for its guaranteed Running Shoes drop, and SKIP the ~0.4% Demon's Mail steal! Grab Silver Fork (~6.3%) only if it lands naturally while opening the book.",
    laterAlternative:
      "Demon's Mail is not unique — find it via Chocograph, a Mount Gulug chest, Ipsen's Castle moogle shop (5,900 Gil), or Daguerreo on Disc 3 (5,900 Gil).",
  },
  {
    disc: 2,
    enemyId: "enemy.lani",
    bossName: "Lani",
    chapterId: "disc-2.journey-to-outer-continent",
    steals: [
      { slot: "common", itemName: "Ether" },
      { slot: "uncommon", itemName: "Gladius" },
      { slot: "semi-rare", itemName: "Coral Sword" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Grab Gladius (25%) and try for Coral Sword (~6.3%) while keeping Dagger healed — Lani prioritizes Dagger.",
    laterAlternative: "Gladius and Coral Sword are sold in Disc 3 shops (Lindblum and Treno).",
  },
  {
    disc: 2,
    enemyId: "enemy.hilgigars",
    bossName: "Hilgigars",
    chapterId: "disc-2.conde-petie-mountain-path",
    steals: [
      { slot: "common", itemName: "Phoenix Down" },
      { slot: "uncommon", itemName: "Mythril Fork" },
      { slot: "rare", itemName: "Fairy Flute" },
    ],
    verdict: "stop-early",
    stopRule:
      "NOTORIOUS ~0.4% TRAP — SKIP Fairy Flute! Grab Phoenix Down and Mythril Fork (25%), then defeat Hilgigars and move on. Do not burn an hour chasing a ~0.4% steal.",
    laterAlternative:
      "Fairy Flute is sold for 4,500 Gil at the Oeilvert and Desert Palace moogle shops on Disc 3.",
  },
  {
    disc: 2,
    enemyId: "enemy.soulcage",
    bossName: "Soulcage",
    chapterId: "disc-2.iifa-tree",
    steals: [
      { slot: "common", itemName: "Oak Staff" },
      { slot: "uncommon", itemName: "Magician Cloak" },
      { slot: "semi-rare", itemName: "Brigandine" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Steal BEFORE using Life or Phoenix Down! Because Soulcage is undead, a revive spell or Phoenix Down ends the fight instantly — grab Magician Cloak (25%) and Brigandine (~6.3%) first if you want them early.",
    laterAlternative: "Magician Cloak (1,850 Gil) is sold in Conde Petie and Madain Sari; Brigandine (4,300 Gil) is in an Iifa Tree chest right before Soulcage and sold on Disc 3 in Alexandria, Treno, Oeilvert, Desert Palace, and Lindblum.",
  },
  {
    disc: 2,
    enemyId: "enemy.scarlet-hair",
    bossName: "Scarlet Hair",
    chapterId: "disc-2.return-to-madain-sari",
    steals: [
      { slot: "common", itemName: "Ether" },
      { slot: "uncommon", itemName: "Poison Knuckles" },
    ],
    verdict: "grab-quick",
    stopRule:
      "Solo Zidane fight — grab Poison Knuckles (25%) in a couple of quick turns while healing with Hi-Potions, then finish.",
    laterAlternative:
      "Poison Knuckles (5,000 Gil) is sold in Conde Petie and Madain Sari on Disc 2.",
  },

  // Disc 3
  {
    disc: 3,
    enemyId: "enemy.ark",
    bossName: "Ark",
    chapterId: "disc-3.forgotten-continent",
    steals: [
      { slot: "common", itemName: "Elixir" },
      { slot: "uncommon", itemName: "Power Vest" },
      { slot: "semi-rare", itemName: "Holy Lance" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Grab Power Vest (25%) and keep trying for Holy Lance (~6.3%) — it teaches Freya's Dragon's Crest early! Ark always drops a Pumice Piece on defeat.",
    laterAlternative:
      "Holy Lance is sold at the Bran Bal / Pandemonium moogle shops and Disc 4 Daguerreo for 11,000 Gil.",
  },
  {
    disc: 3,
    enemyId: "enemy.meltigemini",
    bossName: "Meltigemini",
    chapterId: "disc-3.lost-continent",
    steals: [
      { slot: "common", itemName: "Vaccine" },
      { slot: "uncommon", itemName: "Golden Hairpin" },
      { slot: "semi-rare", itemName: "Demon's Vest" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Equip Antibody against Viral Smoke, then grab Golden Hairpin (25%) and try for Demon's Vest (~6.3%) — both are solid Disc 3 upgrades.",
    laterAlternative:
      "Both appear in Mount Gulug chests; Golden Hairpin (3,700 Gil) is also sold at Daguerreo and Ipsen's Castle, and Demon's Vest (10,250 Gil) is sold at Daguerreo and Bran Bal.",
  },
  {
    disc: 3,
    enemyId: "enemy.taharka",
    bossName: "Taharka",
    chapterId: "disc-3.ipsens-castle",
    steals: [
      { slot: "common", itemName: "Elixir" },
      { slot: "uncommon", itemName: "Mythril Claws" },
      { slot: "semi-rare", itemName: "Orichalcon" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Try for Orichalcon (~6.3%) for a huge Zidane weapon upgrade while keeping healed through Chop. Remember normal Attacks invert weapon power inside Ipsen's Castle — use spells or fixed skills to finish.",
    laterAlternative:
      "Orichalcon is sold at the Bran Bal / Pandemonium moogle shops and Disc 4 Daguerreo for 17,000 Gil.",
  },
  {
    disc: 3,
    enemyId: "enemy.earth-guardian",
    bossName: "Earth Guardian",
    chapterId: "disc-3.breaking-the-seal",
    steals: [
      { slot: "common", itemName: "Avenger" },
      { slot: "uncommon", itemName: "Rubber Suit" },
    ],
    verdict: "grab-quick",
    stopRule:
      "Steal Avenger (100%) and Rubber Suit (25%) BEFORE Quina eats Earth Guardian for Earth Shake! Easy 2–4 turn sweep.",
    laterAlternative:
      "Avenger is sold in Bran Bal and Disc 4 Daguerreo (16,000 Gil); Rubber Suit can be synthesized on Disc 4 for 20,000 Gil.",
  },
  {
    disc: 3,
    enemyId: "enemy.silver-dragon",
    bossName: "Silver Dragon",
    chapterId: "disc-3.portal-to-another-world",
    steals: [
      { slot: "common", itemName: "Elixir" },
      { slot: "uncommon", itemName: "Dragon Mail" },
      { slot: "semi-rare", itemName: "Kaiser Knuckles" },
    ],
    verdict: "worth-trying",
    stopRule:
      "With Bandit + Master Thief equipped, sweeping Dragon Mail (25%) and Kaiser Knuckles (12.5%) is quick and safe while wearing Wind resistance.",
    laterAlternative:
      "Dragon Mail (14,000 Gil) and Kaiser Knuckles (18,000 Gil, plus a Chocograph) are available on Disc 4.",
  },
  {
    disc: 3,
    enemyId: "enemy.garland",
    bossName: "Garland",
    chapterId: "disc-3.portal-to-another-world",
    steals: [
      { slot: "common", itemName: "Battle Boots" },
      { slot: "uncommon", itemName: "Ninja Gear" },
      { slot: "semi-rare", itemName: "Dark Gear" },
    ],
    verdict: "worth-trying",
    stopRule:
      "With Bandit + Master Thief, grab Battle Boots (100%), Ninja Gear (25%), and Dark Gear (12.5%) in a handful of turns.",
    laterAlternative:
      "Ninja Gear (14,000 Gil) and Dark Gear (16,300 Gil) are sold on Disc 4; Battle Boots can be synthesized at Daguerreo.",
  },
  {
    disc: 3,
    enemyId: "enemy.kuja",
    bossName: "Kuja",
    chapterId: "disc-3.portal-to-another-world",
    steals: [
      { slot: "common", itemName: "Ether" },
      { slot: "uncommon", itemName: "Carabini Mail" },
      { slot: "rare", itemName: "Light Robe" },
    ],
    verdict: "stop-early",
    stopRule:
      "Skip the ~0.4% Light Robe if you do NOT have Master Thief! With Bandit + Master Thief (12.5%), grab it in ~8 attempts before pushing Kuja into Trance.",
    laterAlternative:
      "Light Robe comes from a Disc 3 Chocograph and Disc 4 Black Mage Village synthesis (20,000 Gil).",
  },

  // Disc 4 & Optional Superbosses
  {
    disc: 4,
    enemyId: "enemy.nova-dragon",
    bossName: "Nova Dragon",
    chapterId: "disc-4.second-battle-of-iifa-tree",
    steals: [
      { slot: "common", itemName: "Remedy" },
      { slot: "uncommon", itemName: "Dragon Wrist" },
      { slot: "rare", itemName: "Grand Armor" },
    ],
    verdict: "worth-trying",
    stopRule:
      "With Bandit + Master Thief, Grand Armor jumps to 12.5% — well worth ~8 attempts for Steiner's top heavy armor. Without Master Thief, skip the ~0.4% roll.",
    laterAlternative:
      "Grand Armor can be synthesized at Black Mage Village on Disc 4 for 45,000 Gil.",
    lateGameSpoiler: true,
  },
  {
    disc: 4,
    enemyId: "enemy.maliris",
    bossName: "Maliris",
    chapterId: "disc-4.memoria",
    steals: [
      { slot: "common", itemName: "Genji Armor" },
      { slot: "uncommon", itemName: "Ultima Sword" },
      { slot: "semi-rare", itemName: "Masamune" },
    ],
    verdict: "must-steal",
    stopRule:
      "Steal all three (Genji Armor, Ultima Sword, Masamune) with Bandit + Master Thief! Only two Genji Armors exist in the entire game; heal up before delivering the final hit to survive Raining Swords.",
    laterAlternative:
      "Only one other Genji Armor exists (Chocograph); Ultima Sword is sold at Daguerreo (14,000 Gil); Masamune is synthesized at Black Mage Village (16,000 Gil).",
    lateGameSpoiler: true,
  },
  {
    disc: 4,
    enemyId: "enemy.tiamat-memoria",
    bossName: "Tiamat",
    chapterId: "disc-4.memoria",
    steals: [
      { slot: "common", itemName: "Blood Sword" },
      { slot: "uncommon", itemName: "Feather Boots" },
      { slot: "rare", itemName: "Grand Helm" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Grab Blood Sword (100%) and Feather Boots (25%), and use Bandit + Master Thief for a 12.5% shot at Grand Helm. Do not attack while anyone has Float or Tiamat will Snort them out of battle.",
    laterAlternative:
      "Blood Sword is a Stellazzio reward; Feather Boots can be synthesized or auctioned; Grand Helm can be synthesized at Black Mage Village (20,000 Gil).",
    lateGameSpoiler: true,
  },
  {
    disc: 4,
    enemyId: "enemy.hades",
    bossName: "Hades (Optional)",
    chapterId: "disc-4.memoria",
    steals: [
      { slot: "common", itemName: "Reflect Ring" },
      { slot: "uncommon", itemName: "Running Shoes" },
      { slot: "semi-rare", itemName: "Battle Boots" },
      { slot: "rare", itemName: "Robe of Lords" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Bring Bandit + Master Thief and Shadow-absorbing gear to sweep Reflect Ring, Running Shoes, Battle Boots, and Robe of Lords (12.5%) before defeating Hades to open his synthesis shop.",
    laterAlternative:
      "Defeating Hades unlocks Robe of Lords synthesis (30,000 Gil); Running Shoes can be synthesized at Black Mage Village (12,000 Gil).",
    lateGameSpoiler: true,
  },
  {
    disc: 4,
    enemyId: "enemy.kraken-memoria",
    bossName: "Kraken",
    chapterId: "disc-4.memoria",
    steals: [
      { slot: "common", itemName: "Genji Helmet" },
      { slot: "uncommon", itemName: "Wizard Rod" },
      { slot: "rare", itemName: "Glutton's Robe" },
    ],
    verdict: "must-steal",
    stopRule:
      "Steal Genji Helmet (100%) from Kraken's body — only two exist in the game! With Bandit + Master Thief, grab Wizard Rod (25%) and Glutton's Robe (12.5%) too.",
    laterAlternative:
      "The only other Genji Helmet is in the Forgotten Continent Mountain Crack near the airship landing; Wizard Rod is sold at Black Mage Village (3,990 Gil); Glutton's Robe can be stolen from Quale or synthesized at Daguerreo (6,000 Gil).",
    lateGameSpoiler: true,
  },
  {
    disc: 4,
    enemyId: "enemy.lich-memoria",
    bossName: "Lich",
    chapterId: "disc-4.memoria",
    steals: [
      { slot: "common", itemName: "Genji Gloves" },
      { slot: "uncommon", itemName: "Siren's Flute" },
      { slot: "semi-rare", itemName: "Black Robe" },
    ],
    verdict: "must-steal",
    stopRule:
      "Steal Genji Gloves (100%) — only two exist in the game! Grab Siren's Flute (25%) and Black Robe (12.5% with Master Thief) before finishing Lich.",
    laterAlternative:
      "The only other Genji Gloves comes from a Dive Spot; Siren's Flute is sold at Black Mage Village (7,000 Gil); Black Robe is synthesized for 8,000 Gil.",
    lateGameSpoiler: true,
  },
  {
    disc: 4,
    enemyId: "enemy.deathguise",
    bossName: "Deathguise",
    chapterId: "disc-4.memoria",
    steals: [
      { slot: "common", itemName: "Elixir" },
      { slot: "uncommon", itemName: "Black Belt" },
      { slot: "rare", itemName: "Duel Claws" },
    ],
    verdict: "worth-trying",
    stopRule:
      "With Bandit + Master Thief, grab Black Belt (25%) and Duel Claws (12.5%) before entering the final showdown. Skip Duel Claws without Master Thief.",
    laterAlternative:
      "Black Belt is synthesized in Treno, Lindblum, Alexandria, or Black Mage Village (4,000 Gil); Duel Claws is synthesized at Black Mage Village (16,000 Gil).",
    lateGameSpoiler: true,
  },
  {
    disc: 4,
    enemyId: "enemy.trance-kuja",
    bossName: "Trance Kuja",
    chapterId: "disc-4.the-final-battle",
    steals: [
      { slot: "common", itemName: "Ether" },
      { slot: "uncommon", itemName: "White Robe" },
      { slot: "rare", itemName: "Rebirth Ring" },
    ],
    verdict: "stop-early",
    stopRule:
      "Point of no return — SKIP the ~0.4% Rebirth Ring steal! You cannot save after this fight, so focus on winning cleanly instead of stalling for steals.",
    laterAlternative:
      "Rebirth Ring is won from the Treno Card Tournament, dug from a Chocograph, or synthesized at Daguerreo (7,000 Gil) beforehand.",
    lateGameSpoiler: true,
  },
  {
    disc: 4,
    enemyId: "enemy.quale",
    bossName: "Quale (Optional, 99 Frogs)",
    chapterId: "disc-4.return-to-gaia",
    steals: [
      { slot: "common", itemName: "Elixir" },
      { slot: "uncommon", itemName: "Ninja Gear" },
      { slot: "semi-rare", itemName: "Glutton's Robe" },
      { slot: "rare", itemName: "Robe of Lords" },
    ],
    verdict: "worth-trying",
    stopRule:
      "Equip Bandit + Master Thief to sweep Ninja Gear (25%), Glutton's Robe (12.5%), and Robe of Lords (12.5%) before knocking Quale out. Victory awards Quina's ultimate weapon, Gastro Fork.",
    laterAlternative:
      "Ninja Gear is sold at Daguerreo (14,000 Gil); Glutton's Robe is synthesized at Daguerreo (6,000 Gil); Robe of Lords comes from Chocobo Hot & Cold or Hades's shop.",
    lateGameSpoiler: true,
  },
  {
    disc: 4,
    enemyId: "enemy.ozma",
    bossName: "Ozma (Optional Superboss)",
    chapterId: "disc-4.final-preparations",
    steals: [
      { slot: "common", itemName: "Elixir" },
      { slot: "uncommon", itemName: "Robe of Lords" },
      { slot: "semi-rare", itemName: "Dark Matter" },
      { slot: "rare", itemName: "Pumice Piece" },
    ],
    verdict: "must-steal",
    stopRule:
      "MUST STEAL ALL 4 with Bandit + Master Thief! Robe of Lords, Dark Matter, and Pumice Piece are ultra-rare endgame items — lean on Shadow-absorbing armor and Auto-Regen until Zidane clears every slot.",
    laterAlternative:
      "Dark Matter otherwise has only one Treno Auction House copy (plus Ozma's drop); Pumice Piece also comes from Ark's drop, one Chocograph, or crafting at Hades's shop.",
    lateGameSpoiler: true,
  },
];

export const FIXED_DAMAGE_FORMULAS: readonly FixedDamageFormulaCard[] = [
  {
    id: "thievery",
    abilityName: "Thievery",
    character: "Zidane",
    mpCost: 8,
    category: "fixed-9999",
    formulaLabel: "floor(Successful Steals × Zidane's Speed / 2)",
    capTarget: "9,999 damage (about 400 steals at 50 Speed)",
    summary:
      "Unblockable non-elemental damage that ignores enemy Defense and Protect, scaling with every successful steal made across your entire save.",
    setupTips: [
      "Steals made by Blank, Marcus, and Cinna count too, along with every steal Zidane landed before learning Thievery.",
      "Boost Zidane's Speed with Running Shoes, Ninja Gear, or Thief Hat to reach the 9,999 cap with fewer total steals.",
      "Learned from Angel Bless or The Tower; costs only 8 MP and suffers no back-row penalty.",
    ],
  },
  {
    id: "dragons-crest",
    abilityName: "Dragon's Crest",
    character: "Freya",
    mpCost: 16,
    category: "fixed-9999",
    formulaLabel: "(Dragons Killed)²",
    capTarget: "9,999 damage at 100 dragons defeated",
    summary:
      "Non-elemental single-target nuke that ignores Defense and Protect and squares your party's lifetime dragon defeats.",
    setupTips: [
      "Counts every dragon-type enemy defeated across your whole playthrough — even fights where Freya was not in the active party.",
      "Grand Dragons above Gizamaluke's Grotto and Serpions/Drakans all count toward the 100-kill cap.",
      "Learned from Holy Lance (stealable from Ark on Disc 3) or Kain's Lance; works at full power from the back row.",
    ],
  },
  {
    id: "frog-drop",
    abilityName: "Frog Drop",
    character: "Quina",
    mpCost: 10,
    category: "fixed-9999",
    formulaLabel: "Quina's Level × Frogs Caught",
    capTarget: "9,999 damage at Level 99 with 101 frogs caught",
    summary:
      "Non-elemental Blue Magic that ignores Defense and Protect, multiplying Quina's current Level by total frogs caught across all four marshes.",
    setupTips: [
      "Max level is 99, so 99 frogs deals 9,801 damage and catching 101 frogs hits the full 9,999 cap at Level 99.",
      "Always leave one adult male, one adult female, and a golden frog in each Qu's Marsh so frogs repopulate fast.",
      "Learned by eating a Gigan Toad; works at full power from the back row.",
    ],
  },
  {
    id: "limit-glove",
    abilityName: "Limit Glove",
    character: "Quina",
    mpCost: 10,
    category: "fixed-9999",
    formulaLabel: "9,999 damage when Quina has exactly 1 HP (misses otherwise)",
    capTarget: "Instant 9,999 damage from Disc 1 onward",
    summary:
      "Unblockable non-elemental 9,999 strike available as early as Disc 1 — misses completely if Quina has 2 or more HP.",
    setupTips: [
      "Most reliable setup: cast Auto-Life on Quina and let Quina get knocked out — Auto-Life always revives at exactly 1 HP!",
      "You can also target Quina with Matra Magic to drop HP straight to 1.",
      "Fantastic for early Grand Dragon power-leveling above Gizamaluke's Grotto (pair with Coral Ring to absorb Thundaga).",
    ],
  },
  {
    id: "shock",
    abilityName: "Shock",
    character: "Steiner",
    mpCost: 46,
    category: "high-power-combo",
    formulaLabel: "3× normal weapon base power (inherits weapon element)",
    capTarget: "Easy 9,999 with Ragnarok, Excalibur, or Excalibur II",
    summary:
      "Steiner's strongest single-target physical skill, delivering massive damage using his equipped sword's element.",
    setupTips: [
      "Inherits weapon element — do NOT swing a Holy sword like Excalibur into an enemy that absorbs Holy.",
      "Damage is halved by Protect and ruined by Mini (keep Steiner cured of Mini!).",
      "Learned from Ragnarok; Steiner cannot learn Half MP, so keep Ethers or Amarant's Chakra handy during long boss fights.",
    ],
  },
  {
    id: "no-mercy",
    abilityName: "No Mercy",
    character: "Amarant",
    mpCost: 12,
    category: "high-power-combo",
    formulaLabel: "~1.7× weapon base power (~1.6× in Trance; inherits weapon element)",
    capTarget: "Efficient single-target (or multi-target in Trance) burst for 12 MP",
    summary:
      "High-efficiency physical strike using Amarant's equipped claw element — hits every enemy at once during Amarant's Elan Trance.",
    setupTips: [
      "Halved by Protect and ruined by Mini, just like Shock.",
      "Match enemy elemental weaknesses with Kaiser Knuckles (Wind) or Dragon's Claws (Water) from the back row; Add Status, Killer abilities, MP Attack, and element-boosting gear boost standard Attack hits rather than No Mercy.",
      "Learned from Dragon's Claws or Duel Claws.",
    ],
  },
  {
    id: "charge",
    abilityName: "Charge!",
    character: "Steiner",
    mpCost: 10,
    category: "high-power-combo",
    formulaLabel: "Every critical-HP ally immediately executes a free Attack",
    capTarget: "Up to 4 instant physical Attacks for 10 MP",
    summary:
      "Makes every party member sitting in critical HP (below roughly 17% max HP) attack immediately without waiting for their ATB bar.",
    setupTips: [
      "Combines cleanly with Auto-Life (revives allies at 1 HP) or Cover setups where Steiner protects low-HP teammates.",
      "Triggered attacks follow normal row rules, Long Reach, MP Attack, and equipped weapon elements.",
      "Learned from Coral Sword or Aegis Gloves.",
    ],
  },
  {
    id: "doomsday",
    abilityName: "Doomsday",
    character: "Vivi",
    mpCost: 72,
    category: "high-power-combo",
    formulaLabel: "Heavy Shadow spell (112 base power) hitting ALL enemies and ALL allies",
    capTarget: "9,999 Shadow damage to foes + full party heal at the same time",
    summary:
      "Vivi's ultimate Black Magic hits every enemy and every party member with massive Shadow damage — turning into an unbeatable offense + full-heal combo with Shadow-absorbing gear.",
    setupTips: [
      "Equip Shadow-absorbing gear — Demon's Mail, Ninja Gear, or Pumice Piece — so Doomsday heals your party instead of hurting them! (Egoist's Armlet nullifies Shadow for 0 damage without healing and overrides Pumice Piece's absorption, so do not pair them.)",
      "Completing all 9 Friendly Monsters removes Ozma's Shadow absorption and turns Ozma weak to Shadow, making Doomsday devastate Ozma while healing your team.",
      "Learned from Mace of Zeus in Memoria; pair with Half MP and Shadow-boosting gear (such as Black Robe, Light Robe, Mage's Hat, or Gold Choker).",
    ],
    chapterId: "disc-4.memoria",
  },
];

export const COMBAT_ESSENTIALS: readonly CombatEssentialTopic[] = [
  {
    id: "auto-regen-haste-spirit",
    title: "Auto-Regen + Auto-Haste + Spirit",
    subtitle: "The strongest defensive engine in Final Fantasy IX",
    keyTakeaway:
      "Auto-Regen keeps healing your party during long spell and summon animations, Auto-Haste boosts ATB fill by +50% and blocks Slow, and higher Spirit stretches buffs while cutting debuffs short.",
    bullets: [
      "Auto-Regen heals about 6% (one-sixteenth) of max HP every tick — and because ticks continue during long summon, spell, and enemy animations, a single long animation can heal your entire team back to full HP.",
      "Auto-Haste speeds up ATB gauge fill by +50% and grants permanent immunity to Slow.",
      "Higher Spirit extends helpful buffs (Regen, Shell, Vanish), shortens harmful statuses (Poison, Sleep, Slow), boosts Trance fill rate, and improves critical-hit and counter odds.",
    ],
  },
  {
    id: "row-and-long-reach",
    title: "Row Placement & Long Reach",
    subtitle: "Cut incoming physical damage in half without losing output",
    keyTakeaway:
      "Put spellcasters, racket users, and fixed-damage specialists in the back row for half physical damage taken; equip Long Reach on front-line fighters to keep full melee power from the back row too.",
    bullets: [
      "Back-row characters take 50% less damage from most physical enemy attacks, while ordinary melee Attacks from the back row deal 50% less damage.",
      "Spells, summons, Jump, Throw, rackets, and fixed-damage skills (Thievery, Dragon's Crest, Frog Drop, Limit Glove) ignore the back-row penalty completely.",
      "Equipping Long Reach removes the back-row penalty from standard physical Attacks, giving melee fighters full attack power with back-row defense.",
    ],
  },
  {
    id: "elemental-and-killers",
    title: "Elemental Boost, Absorb & Killer Abilities",
    subtitle: "Stack +50% multipliers and turn boss nukes into free heals",
    keyTakeaway:
      "Element-boosting gear and Killer abilities each add +50% damage; defensively, Nullify (Guard) overrides everything including Absorb, while Absorb, Halve, and Weakness combine multiplicatively.",
    bullets: [
      "Equipment that boosts an element adds +50% damage to matching spells and elemental attacks (for example, Black Robe, Light Robe, Mage's Hat, or Gold Choker boosting Shadow, or White Robe boosting Holy).",
      "Nullify (Guard) overrides every other elemental defense state—even Absorb—so never pair a Shadow-nullifying Egoist's Armlet with a Shadow-absorbing Pumice Piece. Without Nullify, Absorb, Halve, and Weakness stack multiplicatively (Absorb + Halve heals 50%; Absorb + Weakness heals 150%; Halve + Weakness takes 75%).",
      "Killer support abilities (Beast, Bird, Bug, Devil, Dragon, Stone, Undead Killer, plus Man Eater) add +50% damage to standard physical Attacks against matching enemy families and stack with elemental weaknesses.",
    ],
  },
  {
    id: "ipsens-castle-inversion",
    title: "Ipsen's Castle Inverted Weapon Power",
    subtitle: "Weakest starter weapons hit hardest inside this Disc 3 dungeon",
    keyTakeaway:
      "Inside Ipsen's Castle, standard weapon Attack power is flipped — equip your weakest starter weapons for melee Attacks, keep your best armor on, and swap back as soon as you leave.",
    bullets: [
      "Normal weapon Attack power is inverted inside Ipsen's Castle (roughly 60 minus the weapon's listed Attack), so starter weapons like Dagger, Broadsword, Javelin, Mage Staff, Fork, and Cat's Claws hit much harder than endgame gear.",
      "Armor Defense, Magic Defense, abilities, spells, summons, and fixed-damage skills (Thievery, Dragon's Crest, Frog Drop) are NOT inverted — keep your strongest armor equipped!",
      "Kumool's Mogshop inside the castle entrance hall sells low-tier weapons if you sold your old gear, chests inside the castle hold starter weapons, and remember to re-equip your best weapons after leaving.",
    ],
    chapterId: "disc-3.ipsens-castle",
  },
  {
    id: "equipment-stat-growth",
    title: "Equipment Stat-Growth Bonuses (Lv. 1 Runs Optional!)",
    subtitle: "How gear stat bonuses build permanent stats on level-up",
    keyTakeaway:
      "Every 32 accumulated equipment stat-bonus points earned across battle level-ups adds +1 permanent stat — neat to know, and 100% players NEVER need a Level 1 run!",
    bullets: [
      "Whenever a character levels up in battle, bonus points on their equipped gear (+Speed, +Strength, +Magic, +Spirit) add to hidden counters; every 32 accumulated points permanently raises that base stat by +1.",
      "Pre-join automatic character levels do not earn equipment bonuses — only actual in-battle level-ups count.",
      "Reassurance for 100% players: Level 1 runs are purely optional challenge runs for extreme min-maxers. Normal leveling easily clears every superboss (including Hades and Ozma) using Auto-Regen, Auto-Haste, elemental armor, and 9,999 fixed-damage skills.",
    ],
  },
];

export const VERSION_DIFFERENCES: readonly VersionDifferenceEntry[] = [
  {
    id: "pause-menu-boosters",
    title: "4 Pause-Menu Boosters (Safe for Achievements & Trophies)",
    category: "boosters",
    disablesAchievements: false,
    ps1Behavior: "Not available on original PlayStation hardware.",
    modernHdBehavior:
      "Battle Assistance (max HP/MP/ATB + permanent Trance), 9,999 (all hits deal 9,999), High-Speed Mode (fast-forward gameplay while clocks stay normal), and Safe Travel (disable random encounters) can all be toggled freely from the pause menu.",
    playerAdvice:
      "These 4 pause-menu boosters do NOT disable achievements or trophies on PC, PS4/PS5, or Xbox — use High-Speed Mode and Safe Travel guilt-free when backtracking or grinding.",
  },
  {
    id: "config-menu-cheats",
    title: "3 Config-Menu Cheats (Permanently Disable Achievements!)",
    category: "cheats",
    disablesAchievements: true,
    ps1Behavior: "Not available on original PlayStation hardware.",
    modernHdBehavior:
      "Master Abilities (instant ability mastery), Level & Magic Stones Max (instant Level 99 + max Magic Stones), and Gil Max (max Gil) live inside the Config menu.",
    playerAdvice:
      "WARNING: Activating any of these 3 Config-menu cheats permanently disables achievements and trophies on that save file. Keep a separate backup save if you want to test them.",
  },
  {
    id: "excalibur-ii-timer",
    title: "12-Hour Excalibur II Timer",
    category: "timers",
    disablesAchievements: null,
    ps1Behavior:
      "Reach Memoria's Gate to Space (after Lich) with under 12:00:00 on the save-file clock — a tight speedrun requiring skipping cutscenes and most sidequests until afterward.",
    modernHdBehavior:
      "Same under-12:00:00 save-file clock rule, but High-Speed Mode speeds up gameplay without speeding up the in-game clock, letting players finish in around 5 hours using pause boosters.",
    playerAdvice:
      "Always check your save-file clock rather than a real-world stopwatch, and remember Excalibur II can be grabbed cleanly on Modern HD with pause boosters enabled.",
    chapterId: "disc-4.memoria",
  },
  {
    id: "hd-only-achievements",
    title: "HD Marathon Trophies (Jump Rope 1,000 & 10,000 Defeats)",
    category: "achievements",
    disablesAchievements: null,
    ps1Behavior:
      "No platform trophy system. Jump Rope 1,000 still awards the King of Jump Rope key item in-game, and there is no 10,000-enemy defeat milestone.",
    modernHdBehavior:
      "PC (Steam), PS4/PS5, and Xbox add platform achievements/trophies including 1,000 consecutive Jump Rope skips (Hail to the King) and 10,000 enemy defeats (Bloodlust on PlayStation/Xbox; Let the Bodies Hit the Floor III on Steam). Nintendo Switch has no trophy list.",
    playerAdvice:
      "For 10,000 defeats, use High-Speed Mode + 9,999 in a fast encounter room like Gizamaluke's Grotto; for Jump Rope, you can return inside Alexandria's Steeple on Disc 3–4 with Vivi or Eiko.",
    chapterId: "disc-1.alexandria",
  },
  {
    id: "nero-family-sidequest",
    title: "Nero Family Disc 4 Sidequest (Present in BOTH PS1 & HD)",
    category: "sidequests",
    disablesAchievements: null,
    ps1Behavior:
      "Included in the original 2000 PlayStation release (it simply remained undiscovered in the West for 13 years!).",
    modernHdBehavior:
      "Works identically across every Modern HD port — visit Tantalus Hideout in Lindblum after 9 separate Disc 4 / Memoria story checkpoints to reunite the family and claim a Protect Ring.",
    playerAdvice:
      "Start early on Disc 4! Quina's drowning scene in Memoria's Birth room (Checkpoint 10 of 18) is the final point of no return to begin and still fit all 9 visits.",
    chapterId: "disc-4.memoria",
  },
  {
    id: "collector-rank-1700-fix",
    title: "Tetra Master Collector Rank 1,700 Display Fix",
    category: "fixes",
    disablesAchievements: null,
    ps1Behavior:
      "Reaching the maximum 1,700 Collector Rank points triggers a text overflow bug that displays a glitched discard prompt instead of a rank name.",
    modernHdBehavior:
      "Fixed across PC, PS4, Switch, Xbox, and Mobile — reaching 1,700 points properly displays \"The Collector\" (plus card-capable NPCs show a handy icon overhead).",
    playerAdvice:
      "Stop at 1,699 points (Master) on original PlayStation hardware; push all the way to 1,700 (The Collector) on Modern HD releases.",
    chapterId: "disc-4.final-preparations",
  },
];
