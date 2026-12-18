export type SupportAbilityMastery = {
  id: string;
  character: string;
  abilityName: string;
  magicStones: number;
  apToMaster: number;
  effect: string;
  sourceIds: string[];
};

type MasteryRow = [abilityName: string, magicStones: number, apToMaster: number];

const sourceId = "gamefaqs-characters-71891";

export const supportAbilityEffects: Record<string, string> = {
  "Ability Up": "Doubles AP earned after battle, speeding up equipment ability mastery.",
  "Absorb MP": "Restores MP when an enemy spell consumes MP to target this character.",
  "Accuracy+": "Raises the hit rate of the Attack command.",
  "Add Status": "Allows the Attack command to inflict the status carried by the equipped weapon.",
  "Alert": "Prevents back attacks against the party.",
  "Antibody": "Prevents Poison and Venom.",
  "Auto-Float": "Keeps the character under Float throughout battle.",
  "Auto-Haste": "Keeps the character under Haste throughout battle.",
  "Auto-Life": "Automatically revives the character once after they are KO'd.",
  "Auto-Potion": "Automatically uses a restorative potion when the character takes damage.",
  "Auto-Reflect": "Keeps the character under Reflect throughout battle.",
  "Auto-Regen": "Keeps the character under Regen throughout battle.",
  "Bandit": "Improves Zidane's chance of stealing an item.",
  "Beast Killer": "Raises physical damage against Beast enemies.",
  "Bird Killer": "Raises physical damage against Flying enemies.",
  "Body Temp": "Prevents Heat and Freeze.",
  "Boost": "Boosts summon power by using the Eidolon's full animation.",
  "Bright Eyes": "Prevents Darkness.",
  "Bug Killer": "Raises physical damage against Insect enemies.",
  "Chemist": "Doubles the HP and MP restored by recovery items.",
  "Clear Headed": "Prevents Confuse.",
  "Concentrate": "Raises the power of magic spells.",
  "Counter": "May answer a physical enemy attack with the Attack command.",
  "Cover": "Takes physical attacks in place of allies at low HP.",
  "Devil Killer": "Raises physical damage against Demon enemies.",
  "Distract": "Reduces enemies' chance to hit this character with physical attacks.",
  "Dragon Killer": "Raises physical damage against Dragon enemies.",
  "Eye 4 Eye": "Raises the activation rate of Counter.",
  "Flee-Gil": "Awards Gil when the party successfully escapes battle.",
  "Gamble Defense": "Randomly varies Defense each time the character is attacked.",
  "Guardian Mog": "Lets Mog remove status ailments from Eiko after battle.",
  "HP+10%": "Raises maximum HP by 10%.",
  "HP+20%": "Raises maximum HP by 20%.",
  "Half MP": "Halves the MP cost of spells and abilities.",
  "Healer": "Makes the Attack command restore HP instead of dealing damage.",
  "High Jump": "Increases the damage of Freya's Jump command.",
  "High Tide": "Fills the Trance gauge faster when taking damage.",
  "Initiative": "Improves the chance of beginning battle with a preemptive attack.",
  "Insomniac": "Prevents Sleep.",
  "Jelly": "Prevents Petrify and Gradual Petrify.",
  "Level Up": "Increases EXP earned after battle by 50%.",
  "Locomotion": "Prevents Stop.",
  "Long Reach": "Removes the back-row damage penalty from physical attacks.",
  "Loudmouth": "Prevents Silence.",
  "MP Attack": "Consumes MP to increase the power of the Attack command.",
  "MP+10%": "Raises maximum MP by 10%.",
  "MP+20%": "Raises maximum MP by 20%.",
  "Mag Elem Null": "Removes elemental properties from the character's magic attacks.",
  "Man Eater": "Raises physical damage against Human enemies.",
  "Master Thief": "Improves the quality of items Zidane steals.",
  "Millionaire": "Increases Gil earned after battle by 50%.",
  "Mug": "Adds physical damage to Zidane's Steal command.",
  "Odin's Sword": "Allows Odin to deal damage when Zantetsuken does not instantly defeat its target.",
  "Power Throw": "Increases the damage of Amarant's Throw command.",
  "Power Up": "Increases the HP and MP restored by Amarant's Chakra.",
  "Protect Girls": "Makes Zidane take physical attacks in place of female allies at low HP.",
  "Reflect-Null": "Allows the character's spells to pass through Reflect.",
  "Reflectx2": "Doubles the damage of magic reflected onto an enemy.",
  "Restore HP": "Restores HP when the character survives an enemy attack at low health.",
  "Return Magic": "Automatically answers enemy magic with the same spell when possible.",
  "Steal Gil": "Adds a Gil reward to successful Steal attempts.",
  "Stone Killer": "Raises physical damage against Stone enemies.",
  "Undead Killer": "Raises physical damage against Undead enemies.",
};

const characterSupportTables: { character: string; rows: MasteryRow[] }[] = [
  {
    character: "Zidane",
    rows: [
      ["Auto-Reflect", 15, 95], ["Auto-Float", 6, 20],
      ["Auto-Haste", 9, 55], ["Auto-Regen", 10, 25],
      ["Auto-Life", 12, 130], ["HP+20%", 8, 40],
      ["Accuracy+", 2, 30], ["Distract", 5, 30],
      ["Long Reach", 16, 170], ["MP Attack", 5, 45],
      ["Bird Killer", 3, 25], ["Bug Killer", 2, 35],
      ["Stone Killer", 4, 35], ["Undead Killer", 2, 45],
      ["Devil Killer", 2, 25], ["Beast Killer", 4, 30],
      ["Man Eater", 2, 25], ["Master Thief", 5, 50],
      ["Steal Gil", 5, 40], ["Add Status", 3, 35],
      ["Gamble Defense", 1, 20], ["High Tide", 8, 35],
      ["Counter", 8, 70], ["Protect Girls", 4, 35],
      ["Eye 4 Eye", 5, 60], ["Body Temp", 4, 25],
      ["Alert", 4, 40], ["Level Up", 7, 75],
      ["Ability Up", 3, 95], ["Flee-Gil", 3, 45],
      ["Insomniac", 5, 30], ["Antibody", 4, 20],
      ["Bright Eyes", 4, 35], ["Restore HP", 8, 85],
      ["Jelly", 4, 35], ["Auto-Potion", 3, 30],
      ["Locomotion", 4, 30], ["Clear Headed", 5, 25],
      ["Mug", 3, 65], ["Bandit", 5, 40],
    ],
  },
  {
    character: "Vivi",
    rows: [
      ["Auto-Reflect", 15, 70], ["Auto-Float", 6, 20],
      ["Auto-Haste", 9, 55], ["Auto-Regen", 10, 30],
      ["Auto-Life", 12, 70], ["MP+20%", 8, 30],
      ["Healer", 2, 20], ["Add Status", 3, 25],
      ["Reflect-Null", 7, 30], ["Reflectx2", 17, 110],
      ["Mag Elem Null", 13, 85], ["Half MP", 11, 140],
      ["High Tide", 8, 25], ["Body Temp", 4, 15],
      ["Level Up", 7, 75], ["Ability Up", 3, 55],
      ["Insomniac", 5, 25], ["Antibody", 4, 30],
      ["Loudmouth", 4, 40], ["Jelly", 4, 25],
      ["Return Magic", 9, 90], ["Auto-Potion", 3, 10],
      ["Locomotion", 4, 35], ["Clear Headed", 5, 15],
    ],
  },
  {
    character: "Steiner",
    rows: [
      ["Auto-Reflect", 15, 95], ["Auto-Float", 6, 20],
      ["Auto-Haste", 9, 65], ["Auto-Regen", 10, 75],
      ["Auto-Life", 12, 155], ["HP+10%", 4, 20],
      ["HP+20%", 8, 60], ["Accuracy+", 2, 40],
      ["Distract", 5, 30], ["Long Reach", 16, 200],
      ["MP Attack", 5, 50], ["Bird Killer", 3, 25],
      ["Bug Killer", 2, 50], ["Stone Killer", 4, 20],
      ["Undead Killer", 2, 30], ["Devil Killer", 2, 30],
      ["Beast Killer", 4, 55], ["Man Eater", 2, 20],
      ["Add Status", 3, 50], ["Chemist", 4, 20],
      ["High Tide", 8, 35], ["Counter", 8, 65],
      ["Cover", 6, 20], ["Eye 4 Eye", 5, 35],
      ["Body Temp", 4, 35], ["Alert", 4, 50],
      ["Level Up", 7, 75], ["Ability Up", 3, 70],
      ["Insomniac", 5, 25], ["Antibody", 4, 35],
      ["Bright Eyes", 4, 25], ["Restore HP", 8, 100],
      ["Jelly", 4, 30], ["Auto-Potion", 3, 20],
      ["Locomotion", 4, 35], ["Clear Headed", 5, 30],
    ],
  },
  {
    character: "Dagger",
    rows: [
      ["Auto-Reflect", 15, 75], ["Auto-Float", 6, 20],
      ["Auto-Haste", 9, 55], ["Auto-Regen", 10, 35],
      ["Auto-Life", 12, 105], ["MP+20%", 8, 45],
      ["Healer", 2, 30], ["Chemist", 4, 15],
      ["Reflect-Null", 7, 45], ["Concentrate", 10, 55],
      ["Half MP", 11, 125], ["High Tide", 8, 30],
      ["Body Temp", 4, 25], ["Level Up", 7, 75],
      ["Ability Up", 3, 60], ["Insomniac", 5, 25],
      ["Antibody", 4, 15], ["Loudmouth", 4, 20],
      ["Jelly", 4, 40], ["Auto-Potion", 3, 20],
      ["Locomotion", 4, 30], ["Clear Headed", 5, 25],
      ["Boost", 12, 190], ["Odin's Sword", 5, 50],
    ],
  },
  {
    character: "Freya",
    rows: [
      ["Auto-Reflect", 15, 95], ["Auto-Float", 6, 20],
      ["Auto-Haste", 9, 75], ["Auto-Regen", 10, 25],
      ["Auto-Life", 12, 125], ["HP+10%", 4, 30],
      ["HP+20%", 8, 75], ["MP+10%", 4, 35],
      ["Accuracy+", 2, 30], ["Distract", 5, 25],
      ["Long Reach", 16, 210], ["MP Attack", 5, 20],
      ["Bird Killer", 3, 30], ["Bug Killer", 2, 25],
      ["Stone Killer", 4, 20], ["Undead Killer", 2, 20],
      ["Dragon Killer", 3, 70], ["Devil Killer", 2, 30],
      ["Beast Killer", 4, 25], ["Man Eater", 2, 20],
      ["High Jump", 4, 75], ["Add Status", 3, 25],
      ["Gamble Defense", 1, 25], ["Chemist", 4, 35],
      ["High Tide", 8, 20], ["Counter", 8, 85],
      ["Cover", 6, 30], ["Eye 4 Eye", 5, 35],
      ["Body Temp", 4, 20], ["Initiative", 5, 95],
      ["Level Up", 7, 75], ["Ability Up", 3, 65],
      ["Insomniac", 5, 30], ["Antibody", 4, 15],
      ["Bright Eyes", 4, 10], ["Restore HP", 8, 85],
      ["Jelly", 4, 30], ["Auto-Potion", 3, 30],
      ["Locomotion", 4, 25], ["Clear Headed", 5, 35],
    ],
  },
  {
    character: "Quina",
    rows: [
      ["Auto-Reflect", 15, 75], ["Auto-Float", 6, 40],
      ["Auto-Haste", 9, 70], ["Auto-Regen", 10, 30],
      ["Auto-Life", 12, 165], ["MP+10%", 4, 50],
      ["Healer", 2, 60], ["Add Status", 3, 35],
      ["Gamble Defense", 1, 40], ["Half MP", 11, 90],
      ["High Tide", 8, 250], ["Counter", 8, 50],
      ["Body Temp", 4, 20], ["Level Up", 7, 75],
      ["Ability Up", 3, 40], ["Millionaire", 5, 100],
      ["Insomniac", 5, 40], ["Antibody", 4, 20],
      ["Loudmouth", 4, 30], ["Jelly", 4, 35],
      ["Absorb MP", 6, 80], ["Auto-Potion", 3, 30],
      ["Locomotion", 4, 20], ["Clear Headed", 5, 25],
    ],
  },
  {
    character: "Eiko",
    rows: [
      ["Auto-Reflect", 15, 70], ["Auto-Float", 6, 25],
      ["Auto-Haste", 9, 65], ["Auto-Regen", 10, 35],
      ["Auto-Life", 12, 100], ["MP+10%", 4, 15],
      ["MP+20%", 8, 50], ["Healer", 2, 20],
      ["Reflect-Null", 7, 55], ["Concentrate", 10, 35],
      ["Half MP", 11, 120], ["High Tide", 8, 30],
      ["Body Temp", 4, 20], ["Level Up", 7, 65],
      ["Ability Up", 3, 55], ["Guardian Mog", 3, 30],
      ["Insomniac", 5, 25], ["Antibody", 4, 20],
      ["Loudmouth", 4, 15], ["Jelly", 4, 35],
      ["Auto-Potion", 3, 30], ["Locomotion", 4, 15],
      ["Clear Headed", 5, 15], ["Boost", 12, 150],
    ],
  },
  {
    character: "Amarant",
    rows: [
      ["Auto-Reflect", 15, 85], ["Auto-Float", 6, 35],
      ["Auto-Haste", 9, 70], ["Auto-Regen", 10, 35],
      ["Auto-Life", 12, 140], ["HP+10%", 4, 10],
      ["HP+20%", 8, 40], ["Accuracy+", 2, 30],
      ["Long Reach", 16, 210], ["MP Attack", 5, 60],
      ["Bird Killer", 3, 10], ["Bug Killer", 2, 10],
      ["Stone Killer", 4, 10], ["Undead Killer", 2, 10],
      ["Devil Killer", 2, 10], ["Beast Killer", 4, 10],
      ["Man Eater", 2, 10], ["Healer", 2, 40],
      ["Add Status", 3, 20], ["Gamble Defense", 1, 35],
      ["Power Throw", 19, 50], ["Power Up", 3, 30],
      ["High Tide", 8, 60], ["Counter", 8, 240],
      ["Cover", 6, 90], ["Eye 4 Eye", 5, 50],
      ["Body Temp", 4, 30], ["Alert", 4, 30],
      ["Level Up", 7, 50], ["Ability Up", 3, 80],
      ["Flee-Gil", 3, 30], ["Insomniac", 5, 20],
      ["Antibody", 4, 25], ["Bright Eyes", 4, 25],
      ["Restore HP", 8, 75], ["Jelly", 4, 15],
      ["Return Magic", 9, 170], ["Auto-Potion", 3, 30],
      ["Locomotion", 4, 20], ["Clear Headed", 5, 30],
    ],
  },
];

export const supportAbilityMastery: SupportAbilityMastery[] = characterSupportTables.flatMap(({ character, rows }) =>
  rows.map(([abilityName, magicStones, apToMaster]) => ({
    id: `support-mastery.${character.toLowerCase()}.${abilityName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
    character,
    abilityName,
    magicStones,
    apToMaster,
    effect: supportAbilityEffects[abilityName],
    sourceIds: [sourceId],
  })),
);

export type ActionAbilityMastery = {
  id: string;
  character: string;
  abilityName: string;
  apToMaster: number;
  mpCost: number | null;
  effect: string;
  equipmentNames: string[];
  apSourceIds: string[];
  detailSourceIds: string[];
  researchNote?: string;
};

const zidaneActionAbilityRows: Omit<ActionAbilityMastery, "id" | "character">[] = [
  {
    abilityName: "Flee",
    apToMaster: 40,
    mpCost: null,
    effect: "Escapes from battle and costs a small amount of Gil; it succeeds unless the battle cannot be escaped.",
    equipmentNames: ["Dagger", "Mage Masher", "Zorlin Shape", "Ultima Weapon", "Germinas Boots"],
    apSourceIds: ["piggyback-ffix-sample-pages", "rpgclassics-abilities"],
    detailSourceIds: ["gamefaqs-abilities-71891", "rpgclassics-abilities"],
  },
  {
    abilityName: "Detect",
    apToMaster: 40,
    mpCost: null,
    effect: "Shows the enemy's remaining stealable items.",
    equipmentNames: ["Mage Masher", "Orichalcon"],
    apSourceIds: ["piggyback-ffix-sample-pages", "rpgclassics-abilities"],
    detailSourceIds: ["gamefaqs-abilities-71891", "rpgclassics-abilities"],
  },
  {
    abilityName: "What's That!?",
    apToMaster: 40,
    mpCost: 2,
    effect: "On success, gives the party a back attack against the enemy party.",
    equipmentNames: ["Butterfly Sword"],
    apSourceIds: ["piggyback-ffix-sample-pages", "rpgclassics-abilities"],
    detailSourceIds: ["gamefaqs-abilities-71891", "rpgclassics-abilities"],
  },
  {
    abilityName: "Soul Blade",
    apToMaster: 35,
    mpCost: 6,
    effect: "Attempts to apply the equipped thief sword's Add Status effect to one enemy with perfect accuracy; it fails against immune targets and while Zidane has a dagger equipped.",
    equipmentNames: ["The Ogre"],
    apSourceIds: ["piggyback-ffix-sample-pages", "rpgclassics-abilities"],
    detailSourceIds: ["gamefaqs-abilities-71891", "rpgclassics-abilities"],
  },
  {
    abilityName: "Annoy",
    apToMaster: 50,
    mpCost: 4,
    effect: "Attempts to inflict Trouble on one enemy.",
    equipmentNames: ["Gladius", "Sargatanas"],
    apSourceIds: ["piggyback-ffix-sample-pages", "rpgclassics-abilities"],
    detailSourceIds: ["rpgclassics-abilities", "cavesofnarshe-ff9-thief-skills", "gamefaqs-abilities-71891"],
    researchNote: "MP cost differs by source: RPGClassics and Caves of Narshe list 4 MP; GameFAQs lists 6 MP. This reference shows 4 MP, pending direct game verification.",
  },
  {
    abilityName: "Sacrifice",
    apToMaster: 55,
    mpCost: 32,
    effect: "Knocks Zidane out to restore HP and MP to the other party members.",
    equipmentNames: ["Exploda", "Masamune"],
    apSourceIds: ["piggyback-ffix-sample-pages", "rpgclassics-abilities"],
    detailSourceIds: ["gamefaqs-abilities-71891", "rpgclassics-abilities"],
  },
  {
    abilityName: "Lucky Seven",
    apToMaster: 85,
    mpCost: 6,
    effect: "When Zidane's HP ends in 7, deals a randomly selected 7, 77, 777, or 7,777 damage to one enemy.",
    equipmentNames: ["Gladius", "Exploda", "Rune Tooth", "The Tower", "Thief Hat"],
    apSourceIds: ["piggyback-ffix-sample-pages", "rpgclassics-abilities", "almar-ffix-abilities"],
    detailSourceIds: ["gamefaqs-abilities-71891", "rpgclassics-abilities"],
    researchNote: "AP differs by source: Piggyback's official guide sample and RPGClassics list 85 AP; Almar's Guide lists 55 AP. This reference shows 85 AP, pending direct game verification.",
  },
  {
    abilityName: "Thievery",
    apToMaster: 100,
    mpCost: 8,
    effect: "Deals 1 physical damage per successful Steal across the save file, including steals made as Marcus, Blank, or Cinna; damage caps at 9,999.",
    equipmentNames: ["Angel Bless", "The Tower"],
    apSourceIds: ["piggyback-ffix-sample-pages", "rpgclassics-abilities"],
    detailSourceIds: ["gamefaqs-abilities-71891", "rpgclassics-abilities"],
  },
];

const daggerSummonCostNote = "GameFAQs lists these Summon MP costs at the end of the game and notes that Dagger's costs differ earlier. Offensive Summon power scales with the associated jewel count; Odin's KO chance depends on Ore and Dagger's stats, while Ark's power scales with Lapis Lazuli.";
const daggerActionApSources = ["piggyback-ffix-sample-pages", "rpgclassics-abilities"];
const daggerActionDetailSources = ["gamefaqs-abilities-71891", "rpgclassics-abilities"];

const daggerActionAbilityRows: Omit<ActionAbilityMastery, "id" | "character">[] = [
  {
    abilityName: "Shiva", apToMaster: 20, mpCost: 24,
    effect: "Deals Ice damage to all enemies.",
    equipmentNames: ["Opal"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
    researchNote: daggerSummonCostNote,
  },
  {
    abilityName: "Ifrit", apToMaster: 35, mpCost: 26,
    effect: "Deals Fire damage to all enemies.",
    equipmentNames: ["Topaz"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
    researchNote: daggerSummonCostNote,
  },
  {
    abilityName: "Ramuh", apToMaster: 30, mpCost: 22,
    effect: "Deals Thunder damage to all enemies.",
    equipmentNames: ["Peridot"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
    researchNote: daggerSummonCostNote,
  },
  {
    abilityName: "Atomos", apToMaster: 30, mpCost: 32,
    effect: "Deals 30% of each target's maximum HP, plus 1% per Amethyst in inventory; fails against bosses.",
    equipmentNames: ["Amethyst"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
    researchNote: daggerSummonCostNote,
  },
  {
    abilityName: "Odin", apToMaster: 30, mpCost: 28,
    effect: "Attempts to inflict KO on all enemies; the chance depends on Ore and Dagger's stats. Odin's Sword can add damage to targets that survive.",
    equipmentNames: ["Dark Matter"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
    researchNote: daggerSummonCostNote,
  },
  {
    abilityName: "Leviathan", apToMaster: 40, mpCost: 42,
    effect: "Deals Water damage to all enemies.",
    equipmentNames: ["Aquamarine"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
    researchNote: daggerSummonCostNote,
  },
  {
    abilityName: "Bahamut", apToMaster: 80, mpCost: 56,
    effect: "Deals non-elemental damage to all enemies.",
    equipmentNames: ["Garnet"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
    researchNote: daggerSummonCostNote,
  },
  {
    abilityName: "Ark", apToMaster: 100, mpCost: 80,
    effect: "Deals Shadow damage to all enemies.",
    equipmentNames: ["Pumice"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
    researchNote: daggerSummonCostNote,
  },
  {
    abilityName: "Cure", apToMaster: 30, mpCost: 6,
    effect: "Restores a small amount of HP to one or more targets and damages Undead targets.",
    equipmentNames: ["Rod", "Magic Racket", "Silk Shirt"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Cura", apToMaster: 50, mpCost: 10,
    effect: "Restores a moderate amount of HP to one or more targets and damages Undead targets.",
    equipmentNames: ["Healing Rod", "Golem's Flute", "Barette"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Curaga", apToMaster: 155, mpCost: 22,
    effect: "Restores a large amount of HP to one or more targets and damages Undead targets.",
    equipmentNames: ["Wizard Rod", "Whale Whisker", "Hamelin", "Angel's Flute"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Life", apToMaster: 30, mpCost: 8,
    effect: "Revives one KO'd target; against Undead targets it reduces HP to single digits.",
    equipmentNames: ["Mythril Rod", "Healing Rod", "Whale Whisker", "Golem's Flute", "Cachusha", "Rebirth Ring"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Scan", apToMaster: 25, mpCost: 4,
    effect: "Shows one target's HP, MP, and elemental weaknesses; it fails on many bosses.",
    equipmentNames: ["Air Racket", "Desert Boots"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Panacea", apToMaster: 15, mpCost: 4,
    effect: "Removes Poison and Venom from one target.",
    equipmentNames: ["Rod", "Air Racket"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Stona", apToMaster: 25, mpCost: 8,
    effect: "Removes Petrify and Gradual Petrify from one target.",
    equipmentNames: ["Multina Racket", "Lamia's Flute"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Shell", apToMaster: 35, mpCost: 6,
    effect: "Applies Shell to one target, reducing damage from magic attacks.",
    equipmentNames: ["Mythril Rod", "Multina Racket", "Mythril Racket", "Wizard Rod", "Cotton Robe", "Moonstone", "Gold Choker"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Protect", apToMaster: 30, mpCost: 6,
    effect: "Applies Protect to one target, reducing damage from physical attacks.",
    equipmentNames: ["Rod", "Mythril Racket", "Wizard Rod", "Steepled Hat", "Desert Boots"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Silence", apToMaster: 30, mpCost: 8,
    effect: "Attempts to inflict Silence on one target with 50% base accuracy, preventing magic use.",
    equipmentNames: ["Mythril Rod", "Asura's Rod", "Priest's Racket", "Lamia's Flute", "Magic Armlet"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Mini", apToMaster: 40, mpCost: 8,
    effect: "Attempts to inflict Mini on one target with 50% base accuracy.",
    equipmentNames: ["Magic Racket", "Asura's Rod", "Feather Boots"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Reflect", apToMaster: 20, mpCost: 6,
    effect: "Applies Reflect to one target, sending magic attacks back at their caster.",
    equipmentNames: ["Stardust Rod", "Mythril Racket", "Ruby", "Reflect Ring"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Confuse", apToMaster: 35, mpCost: 8,
    effect: "Attempts to inflict Confuse on one target with 50% base accuracy.",
    equipmentNames: ["Asura's Rod", "Lamia's Tiara"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Berserk", apToMaster: 30, mpCost: 6,
    effect: "Attempts to inflict Berserk on one target with 50% base accuracy, making it attack uncontrollably.",
    equipmentNames: ["Magic Racket"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Blind", apToMaster: 40, mpCost: 6,
    effect: "Attempts to inflict Darkness on one target with 75% base accuracy, reducing physical attack accuracy.",
    equipmentNames: ["Multina Racket", "Magician Shoes"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
  },
  {
    abilityName: "Float", apToMaster: 20, mpCost: 6,
    effect: "Applies Float status to one target.",
    equipmentNames: ["Stardust Rod", "Lamia's Flute", "Lamia's Tiara", "Feather Boots"],
    apSourceIds: daggerActionApSources, detailSourceIds: daggerActionDetailSources,
    researchNote: "GameFAQs lists Lamia's Flute for Float, while RPGClassics lists Lamia's Tiara; both source-listed entries remain visible pending direct verification.",
  },
];

const eikoActionApSources = ["rpgclassics-abilities", "icksmehl-ffix-action-abilities"];
const eikoActionDetailSources = ["gamefaqs-abilities-71891", "rpgclassics-abilities"];
const eikoApVarianceNote = "RPGClassics and the German-language icksmehl Eiko table agree on this character-specific AP value. Gamer Guides lists a different AP figure for this spell on its Eiko page; the source disagreement remains visible, and direct game/release verification is open.";

const eikoActionAbilityRows: Omit<ActionAbilityMastery, "id" | "character">[] = [
  {
    abilityName: "Carbuncle", apToMaster: 35, mpCost: 24,
    effect: "Summons Carbuncle to give the party Reflect by default; Emerald changes it to Haste, Moonstone to Shell, and Diamond to Vanish. A long animation also adds Protect.",
    equipmentNames: ["Ruby"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Fenrir", apToMaster: 55, mpCost: 30,
    effect: "Deals Earth damage to all enemies; equipping Maiden's Prayer changes the attack to Wind damage.",
    equipmentNames: ["Sapphire"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Phoenix", apToMaster: 40, mpCost: 32,
    effect: "Deals Fire damage to all enemies and revives KO'd allies. If the whole party is KO'd while Eiko is present, Phoenix may trigger as a free final attack; the chance increases with Phoenix Pinions in inventory.",
    equipmentNames: ["Phoenix Pinion"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Madeen", apToMaster: 120, mpCost: 54,
    effect: "Deals Holy damage to all enemies.",
    equipmentNames: ["Ribbon"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Cure", apToMaster: 20, mpCost: 6,
    effect: "Restores a small amount of HP to one or more targets and damages Undead targets.",
    equipmentNames: ["Rod", "Magic Racket", "Silk Shirt"],
    apSourceIds: [...eikoActionApSources, "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
    researchNote: eikoApVarianceNote,
  },
  {
    abilityName: "Cura", apToMaster: 40, mpCost: 10,
    effect: "Restores a moderate amount of HP to one or more targets and damages Undead targets.",
    equipmentNames: ["Healing Rod", "Golem's Flute", "Barette"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428", "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
    researchNote: eikoApVarianceNote,
  },
  {
    abilityName: "Curaga", apToMaster: 80, mpCost: 22,
    effect: "Restores a very large amount of HP to one or more targets and damages Undead targets.",
    equipmentNames: ["Wizard Rod", "Whale Whisker", "Hamelin", "Angel's Flute"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428", "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
    researchNote: eikoApVarianceNote,
  },
  {
    abilityName: "Regen", apToMaster: 25, mpCost: 14,
    effect: "Applies Regen to one target, gradually restoring HP.",
    equipmentNames: ["Fairy Flute", "Fairy Earrings"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Life", apToMaster: 35, mpCost: 8,
    effect: "Revives one KO'd target; against Undead targets it reduces HP to single digits.",
    equipmentNames: ["Mythril Rod", "Healing Rod", "Whale Whisker", "Golem's Flute", "Rebirth Ring", "Cachusha"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428", "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
    researchNote: eikoApVarianceNote,
  },
  {
    abilityName: "Full-Life", apToMaster: 90, mpCost: 24,
    effect: "Revives one KO'd target with full HP; it instantly KOs Undead targets.",
    equipmentNames: ["Siren's Flute", "Light Robe"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Panacea", apToMaster: 15, mpCost: 4,
    effect: "Removes Poison and Venom from one target.",
    equipmentNames: ["Rod", "Air Racket"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Stona", apToMaster: 25, mpCost: 8,
    effect: "Removes Petrify and Gradual Petrify from one target.",
    equipmentNames: ["Multina Racket", "Lamia's Flute"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Esuna", apToMaster: 80, mpCost: 6,
    effect: "Removes most status ailments from one target, except KO, Doom, and Zombie.",
    equipmentNames: ["Fairy Flute", "Siren's Flute", "Angel's Flute", "Rubber Suit"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Shell", apToMaster: 20, mpCost: 6,
    effect: "Applies Shell to one target, reducing damage from magic attacks.",
    equipmentNames: ["Multina Racket", "Mythril Racket", "Mythril Rod", "Wizard Rod", "Cotton Robe", "Gold Choker", "Moonstone"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428", "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
    researchNote: eikoApVarianceNote,
  },
  {
    abilityName: "Protect", apToMaster: 20, mpCost: 6,
    effect: "Applies Protect to one target, reducing damage from physical attacks.",
    equipmentNames: ["Mythril Racket", "Rod", "Wizard Rod", "Steepled Hat", "Desert Boots"],
    apSourceIds: [...eikoActionApSources, "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
    researchNote: eikoApVarianceNote,
  },
  {
    abilityName: "Haste", apToMaster: 30, mpCost: 8,
    effect: "Applies Haste to one target, speeding up its ATB gauge.",
    equipmentNames: ["Fairy Flute", "Running Shoes", "Emerald"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Silence", apToMaster: 25, mpCost: 8,
    effect: "Attempts to inflict Silence on one target with 50% base accuracy, preventing magic use.",
    equipmentNames: ["Priest's Racket", "Mythril Rod", "Asura's Rod", "Lamia's Flute", "Magic Armlet"],
    apSourceIds: [...eikoActionApSources, "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
    researchNote: eikoApVarianceNote,
  },
  {
    abilityName: "Mini", apToMaster: 35, mpCost: 8,
    effect: "Attempts to inflict Mini on one target with 50% base accuracy.",
    equipmentNames: ["Magic Racket", "Asura's Rod", "Feather Boots"],
    apSourceIds: [...eikoActionApSources, "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
    researchNote: eikoApVarianceNote,
  },
  {
    abilityName: "Reflect", apToMaster: 25, mpCost: 6,
    effect: "Applies Reflect to one target, sending magic attacks back at their caster.",
    equipmentNames: ["Mythril Racket", "Stardust Rod", "Reflect Ring", "Ruby"],
    apSourceIds: [...eikoActionApSources, "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
    researchNote: eikoApVarianceNote,
  },
  {
    abilityName: "Float", apToMaster: 25, mpCost: 6,
    effect: "Applies Float to one target, protecting it from Earth-element attacks and increasing its Wind vulnerability.",
    equipmentNames: ["Stardust Rod", "Lamia's Flute", "Lamia's Tiara", "Feather Boots"],
    apSourceIds: [...eikoActionApSources, "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
    researchNote: eikoApVarianceNote,
  },
  {
    abilityName: "Dispel", apToMaster: 35, mpCost: 16,
    effect: "Removes positive status effects from one target, including Shell, Protect, Haste, Reflect, Regen, Float, Vanish, and Auto-Life.",
    equipmentNames: ["Tiger Racket", "Siren's Flute"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Might", apToMaster: 25, mpCost: 14,
    effect: "Raises one target's Strength by 25% for the battle, stacking up to the Strength cap.",
    equipmentNames: ["Priest's Racket", "Hamelin"],
    apSourceIds: [...eikoActionApSources, "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Jewel", apToMaster: 50, mpCost: 4,
    effect: "Attempts to extract one Ore from an enemy; it has 50% base accuracy and can be used repeatedly on the same enemy.",
    equipmentNames: ["Hamelin"],
    apSourceIds: [...eikoActionApSources, "gamerguides-eiko"], detailSourceIds: eikoActionDetailSources,
  },
  {
    abilityName: "Holy", apToMaster: 110, mpCost: 36,
    effect: "Deals heavy Holy-elemental damage to one target.",
    equipmentNames: ["Angel's Flute", "White Robe"],
    apSourceIds: [...eikoActionApSources, "gamefaqs-eiko-abilities-9428"], detailSourceIds: eikoActionDetailSources,
  },
];

const steinerActionApSources = ["rpgclassics-abilities", "icksmehl-ffix-action-abilities"];
const steinerActionDetailSources = ["gamefaqs-abilities-71891", "rpgclassics-abilities", "gamefaqs-steiner-abilities-9401", "icksmehl-ffix-action-abilities"];

const steinerActionAbilityRows: Omit<ActionAbilityMastery, "id" | "character">[] = [
  {
    abilityName: "Darkside", apToMaster: 30, mpCost: null,
    effect: "Deals Shadow-elemental damage without MP cost and consumes one eighth of Steiner's maximum HP.",
    equipmentNames: ["Blood Sword"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
  },
  {
    abilityName: "Minus Strike", apToMaster: 35, mpCost: 8,
    effect: "Deals damage equal to Steiner's maximum HP minus his current HP.",
    equipmentNames: ["Iron Sword", "Excalibur II", "Rubber Helm"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
  },
  {
    abilityName: "Iai Strike", apToMaster: 40, mpCost: 16,
    effect: "Attempts to inflict KO on one target with 30% base accuracy.",
    equipmentNames: ["Rune Blade"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
  },
  {
    abilityName: "Power Break", apToMaster: 40, mpCost: 8,
    effect: "Attempts to reduce one enemy's Strength by 25% with 50% base accuracy; the effect can stack.",
    equipmentNames: ["Diamond Sword"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
  },
  {
    abilityName: "Armor Break", apToMaster: 30, mpCost: 4,
    effect: "Attempts to halve one enemy's Defense with 50% base accuracy; the effect can stack.",
    equipmentNames: ["Mythril Sword"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
  },
  {
    abilityName: "Mental Break", apToMaster: 45, mpCost: 8,
    effect: "Attempts to halve one enemy's Magic Defense with 50% base accuracy; the effect can stack.",
    equipmentNames: ["Ice Brand", "Gold Helm"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
  },
  {
    abilityName: "Magic Break", apToMaster: 25, mpCost: 4,
    effect: "Attempts to reduce one enemy's Magic by 25% with 50% base accuracy; the effect can stack.",
    equipmentNames: ["Flame Saber"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
  },
  {
    abilityName: "Charge!", apToMaster: 30, mpCost: 10,
    effect: "Makes all party members in critical HP use a standard physical attack.",
    equipmentNames: ["Coral Sword", "Aegis Gloves"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
  },
  {
    abilityName: "Thunder Slash", apToMaster: 30, mpCost: 24,
    effect: "Intended to deal heavy Thunder-elemental damage to one enemy.",
    equipmentNames: ["Defender", "Ragnarok"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
    researchNote: "GameFAQs reports a PlayStation Thunder Slash bug that usually causes a miss and deals 19% of the target's maximum HP. Release-specific behavior has not been verified.",
  },
  {
    abilityName: "Stock Break", apToMaster: 35, mpCost: 26,
    effect: "Deals 1.5× weapon damage to all enemies and takes the equipped weapon's element.",
    equipmentNames: ["Ultima Sword", "Excalibur II"],
    apSourceIds: [...steinerActionApSources, "gamefaqs-steiner-abilities-9401"], detailSourceIds: steinerActionDetailSources,
    researchNote: "RPGClassics and icksmehl list 35 AP; Red_Scarlet's Japanese-to-English translation lists 25. RPGClassics calls the attack non-elemental, while GameFAQs says it takes the equipped weapon's element. The tracker follows the matching AP tables and GameFAQs's detailed mechanic pending direct verification.",
  },
  {
    abilityName: "Climhazzard", apToMaster: 70, mpCost: 32,
    effect: "Deals 2× weapon power as magical non-elemental damage to all enemies; Shell and Mini halve the damage.",
    equipmentNames: ["Excalibur", "Excalibur II"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
  },
  {
    abilityName: "Shock", apToMaster: 60, mpCost: 46,
    effect: "Deals extreme physical damage to one enemy using the equipped weapon's element.",
    equipmentNames: ["Ragnarok"],
    apSourceIds: steinerActionApSources, detailSourceIds: steinerActionDetailSources,
    researchNote: "RPGClassics and Red_Scarlet's Japanese-to-English translation list a 46 MP cost; the current English GameFAQs ability table lists 32 MP. The tracker follows the two matching PlayStation ability tables pending direct verification.",
  },
];

const freyaActionApSources = ["rpgclassics-abilities", "icksmehl-ffix-action-abilities", "jegged-abilities-dragon", "drslice-freya-abilities"];
const freyaActionDetailSources = ["gamefaqs-abilities-71891", "rpgclassics-abilities", "icksmehl-ffix-action-abilities", "jegged-abilities-dragon", "drslice-freya-abilities"];

const freyaActionAbilityRows: Omit<ActionAbilityMastery, "id" | "character">[] = [
  {
    abilityName: "Lancer", apToMaster: 20, mpCost: 10,
    effect: "Deals 120% normal weapon damage to one enemy and restores one sixth of the damage dealt as Freya's MP.",
    equipmentNames: ["Partisan", "Dragon Wrist", "Coral Ring"],
    apSourceIds: freyaActionApSources, detailSourceIds: freyaActionDetailSources,
  },
  {
    abilityName: "Reis's Wind", apToMaster: 40, mpCost: 12,
    effect: "Applies Regen to all party members.",
    equipmentNames: ["Mythril Spear", "Holy Lance", "Gold Helm", "Angel Earrings"],
    apSourceIds: freyaActionApSources, detailSourceIds: freyaActionDetailSources,
    researchNote: "RPGClassics, icksmehl, and Jegged list 40 AP; DrSlice lists 25. The tracker follows the three matching tables pending direct verification.",
  },
  {
    abilityName: "Dragon Breath", apToMaster: 205, mpCost: 78,
    effect: "Deals damage to all enemies equal to each target's maximum HP minus its current HP.",
    equipmentNames: ["Dragon's Hair"],
    apSourceIds: freyaActionApSources, detailSourceIds: freyaActionDetailSources,
    researchNote: "GameFAQs describes damage as each target's missing HP. icksmehl's German reference instead describes a difference between the lowest and highest enemy HP values; the tracker follows GameFAQs pending direct verification.",
  },
  {
    abilityName: "White Draw", apToMaster: 90, mpCost: 36,
    effect: "Damages one enemy's MP and restores a small amount of MP to each party member.",
    equipmentNames: ["Ice Lance", "Kain's Lance", "Emerald"],
    apSourceIds: freyaActionApSources, detailSourceIds: freyaActionDetailSources,
    researchNote: "RPGClassics, icksmehl, and Jegged list 90 AP; DrSlice lists 65. The tracker follows the three matching tables pending direct verification.",
  },
  {
    abilityName: "Luna", apToMaster: 30, mpCost: 12,
    effect: "Attempts to inflict Berserk on every target, including allies.",
    equipmentNames: ["Trident"],
    apSourceIds: freyaActionApSources, detailSourceIds: freyaActionDetailSources,
  },
  {
    abilityName: "Six Dragons", apToMaster: 25, mpCost: 28,
    effect: "Randomly restores or reduces each ally's HP and/or MP; outcomes can leave a gauge full or at 1.",
    equipmentNames: ["Heavy Lance"],
    apSourceIds: freyaActionApSources, detailSourceIds: freyaActionDetailSources,
    researchNote: "Jegged lists Trident as a learning weapon; GameFAQs, RPGClassics, icksmehl, and DrSlice list Heavy Lance. The tracker follows the four matching tables and preserves Jegged's separate item claim.",
  },
  {
    abilityName: "Cherry Blossom", apToMaster: 40, mpCost: 46,
    effect: "Deals 150% normal weapon damage to one enemy.",
    equipmentNames: ["Obelisk", "Kain's Lance"],
    apSourceIds: freyaActionApSources, detailSourceIds: freyaActionDetailSources,
    researchNote: "GameFAQs describes a 150% single-target weapon attack; RPGClassics and icksmehl describe non-elemental damage to all enemies. The tracker follows GameFAQs's detailed effect pending direct verification.",
  },
  {
    abilityName: "Dragon's Crest", apToMaster: 45, mpCost: 16,
    effect: "Deals damage equal to the square of the number of dragon-type enemies defeated, up to 9,999.",
    equipmentNames: ["Holy Lance", "Kain's Lance"],
    apSourceIds: freyaActionApSources, detailSourceIds: freyaActionDetailSources,
    researchNote: "icksmehl states that dragon kills count even when Freya is not in battle; GameFAQs notes that 100 or more dragon kills can reach the 9,999 damage cap.",
  },
];

const viviActionApSources = ["rpgclassics-abilities", "icksmehl-ffix-action-abilities"];
const viviActionDetailSources = ["gamefaqs-abilities-71891", "rpgclassics-abilities", "jegged-abilities-blk-mag"];

const viviActionAbilityRows: Omit<ActionAbilityMastery, "id" | "character">[] = [
  {
    abilityName: "Fire", apToMaster: 25, mpCost: 6,
    effect: "Deals Fire damage to one or multiple targets (14 base power).",
    equipmentNames: ["Mage Staff", "Leather Hat"],
    apSourceIds: [...viviActionApSources, "jegged-abilities-blk-mag"], detailSourceIds: viviActionDetailSources,
    researchNote: "RPGClassics and icksmehl list 25 AP; Jegged lists 20 AP. The tracker keeps the two matching character-specific tables and preserves the disagreement pending direct verification.",
  },
  {
    abilityName: "Fira", apToMaster: 50, mpCost: 12,
    effect: "Deals Fire damage to one or multiple targets (29 base power).",
    equipmentNames: ["Flame Staff", "Mage's Hat", "Power Belt", "Topaz"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Firaga", apToMaster: 75, mpCost: 24,
    effect: "Deals Fire damage to one or multiple targets (72 base power).",
    equipmentNames: ["Octagon Rod"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Sleep", apToMaster: 20, mpCost: 10,
    effect: "Attempts to inflict Sleep on one or multiple targets with 50% base accuracy.",
    equipmentNames: ["Flame Staff"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Blizzard", apToMaster: 25, mpCost: 6,
    effect: "Deals Ice damage to one or multiple targets (14 base power).",
    equipmentNames: ["Leather Wrist"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Blizzara", apToMaster: 50, mpCost: 12,
    effect: "Deals Ice damage to one or multiple targets (29 base power).",
    equipmentNames: ["Ice Staff", "Opal"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Blizzaga", apToMaster: 85, mpCost: 24,
    effect: "Deals Ice damage to one or multiple targets (72 base power).",
    equipmentNames: ["Octagon Rod"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Slow", apToMaster: 20, mpCost: 6,
    effect: "Attempts to inflict Slow on one target with 60% base accuracy.",
    equipmentNames: ["Ice Staff", "Magus Hat"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Thunder", apToMaster: 25, mpCost: 6,
    effect: "Deals Thunder damage to one or multiple targets (14 base power).",
    equipmentNames: ["Silk Shirt", "Glass Buckle"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Thundara", apToMaster: 50, mpCost: 12,
    effect: "Deals Thunder damage to one or multiple targets (29 base power).",
    equipmentNames: ["Lightning Staff", "Peridot"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Thundaga", apToMaster: 80, mpCost: 24,
    effect: "Deals Thunder damage to one or multiple targets (72 base power).",
    equipmentNames: ["Octagon Rod"],
    apSourceIds: [...viviActionApSources, "jegged-abilities-blk-mag"], detailSourceIds: viviActionDetailSources,
    researchNote: "RPGClassics and icksmehl list 80 AP; Jegged lists 84 AP. The tracker keeps the two matching character-specific tables and preserves the disagreement pending direct verification.",
  },
  {
    abilityName: "Stop", apToMaster: 25, mpCost: 8,
    effect: "Attempts to inflict Stop on one target with 40% base accuracy.",
    equipmentNames: ["Oak Staff"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
    researchNote: "GameFAQs and RPGClassics list Oak Staff; Jegged lists Octagon Rod. The tracker follows the two matching character-specific tables pending direct verification.",
  },
  {
    abilityName: "Poison", apToMaster: 35, mpCost: 8,
    effect: "Attempts to inflict Poison on one or multiple targets with 60% base accuracy.",
    equipmentNames: ["Lightning Staff"],
    apSourceIds: [...viviActionApSources, "jegged-abilities-blk-mag"], detailSourceIds: viviActionDetailSources,
    researchNote: "RPGClassics and icksmehl list 35 AP; Jegged lists 25 AP. The tracker keeps the two matching character-specific tables and preserves the disagreement pending direct verification.",
  },
  {
    abilityName: "Bio", apToMaster: 40, mpCost: 18,
    effect: "Deals non-elemental damage (42 base power) to one or multiple targets and has 20% base Poison accuracy.",
    equipmentNames: ["Oak Staff"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Osmose", apToMaster: 70, mpCost: 2,
    effect: "Drains MP (15 base power) from one target and transfers it to Vivi; Undead targets reverse the effect.",
    equipmentNames: ["High Mage Staff", "Gaia Gear"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Drain", apToMaster: 60, mpCost: 14,
    effect: "Drains HP (32 base power) from one target and transfers it to Vivi; Undead targets reverse the effect.",
    equipmentNames: ["Oak Staff"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Demi", apToMaster: 30, mpCost: 18,
    effect: "Attempts to reduce a target's HP to one quarter of its maximum with 40% base accuracy; it fails against bosses.",
    equipmentNames: ["Cypress Pile", "Black Belt", "Amethyst"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Comet", apToMaster: 55, mpCost: 16,
    effect: "Deals random, defense-ignoring non-elemental damage to one target; it has 66.4% base accuracy.",
    equipmentNames: ["Cypress Pile"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Death", apToMaster: 45, mpCost: 20,
    effect: "Attempts to inflict KO on one target with 35% base accuracy; it heals Undead targets to full HP.",
    equipmentNames: ["Black Hood"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Break", apToMaster: 30, mpCost: 18,
    effect: "Attempts to inflict Petrify on one target with 40% base accuracy.",
    equipmentNames: ["Cypress Pile"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Water", apToMaster: 55, mpCost: 22,
    effect: "Deals Water damage to one or multiple targets (64 base power).",
    equipmentNames: ["N-Kai Armlet"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Meteor", apToMaster: 95, mpCost: 42,
    effect: "Deals random, defense-ignoring non-elemental damage (88 base power) to all enemies; it sometimes misses, with miss chance rising against higher-Spirit targets.",
    equipmentNames: ["High Mage Staff"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Flare", apToMaster: 95, mpCost: 40,
    effect: "Deals high non-elemental damage (119 base power) to one target.",
    equipmentNames: ["Black Robe"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
  {
    abilityName: "Doomsday", apToMaster: 150, mpCost: 72,
    effect: "Deals Shadow damage (112 base power) to all targets, including allies.",
    equipmentNames: ["Mace of Zeus"],
    apSourceIds: viviActionApSources, detailSourceIds: viviActionDetailSources,
  },
];

const amarantActionApSources = ["rpgclassics-abilities", "icksmehl-ffix-action-abilities", "jegged-abilities-flair"];
const amarantActionDetailSources = ["gamefaqs-abilities-71891", "rpgclassics-abilities", "icksmehl-ffix-action-abilities", "jegged-abilities-flair"];

const amarantActionAbilityRows: Omit<ActionAbilityMastery, "id" | "character">[] = [
  {
    abilityName: "Aura", apToMaster: 25, mpCost: 12,
    effect: "Applies Regen and Auto-Life to one party member.",
    equipmentNames: ["Scissor Fangs", "Duel Claws"],
    apSourceIds: amarantActionApSources, detailSourceIds: amarantActionDetailSources,
  },
  {
    abilityName: "Chakra", apToMaster: 30, mpCost: 4,
    effect: "Restores 20% each of one party member's HP and MP; Power Up doubles both amounts.",
    equipmentNames: ["Cat's Claws", "Leather Plate"],
    apSourceIds: amarantActionApSources, detailSourceIds: amarantActionDetailSources,
  },
  {
    abilityName: "Countdown", apToMaster: 40, mpCost: 16,
    effect: "Attempts to inflict Doom on one enemy with 50% base accuracy.",
    equipmentNames: ["Kaiser Knuckles"],
    apSourceIds: amarantActionApSources, detailSourceIds: amarantActionDetailSources,
  },
  {
    abilityName: "Curse", apToMaster: 20, mpCost: 12,
    effect: "Makes one enemy weak to a random element; it can be used repeatedly.",
    equipmentNames: ["Mythril Claws", "Kaiser Knuckles"],
    apSourceIds: amarantActionApSources, detailSourceIds: amarantActionDetailSources,
  },
  {
    abilityName: "Demi Shock", apToMaster: 50, mpCost: 20,
    effect: "Damages one enemy for 20% of its maximum HP; it fails against bosses.",
    equipmentNames: ["Rune Claws", "Avenger"],
    apSourceIds: amarantActionApSources, detailSourceIds: amarantActionDetailSources,
  },
  {
    abilityName: "No Mercy", apToMaster: 25, mpCost: 12,
    effect: "Inflicts 1.5× normal weapon damage in the element of Amarant's equipped weapon.",
    equipmentNames: ["Dragon's Claws", "Duel Claws"],
    apSourceIds: amarantActionApSources, detailSourceIds: amarantActionDetailSources,
  },
  {
    abilityName: "Revive", apToMaster: 35, mpCost: 20,
    effect: "Revives one target from KO status.",
    equipmentNames: ["Tiger Fangs", "Rune Claws", "Rebirth Ring"],
    apSourceIds: amarantActionApSources, detailSourceIds: amarantActionDetailSources,
  },
  {
    abilityName: "Spare Change", apToMaster: 90, mpCost: null,
    effect: "Throws Gil at one enemy; the damage and Gil spent depend on Amarant's level and Spirit.",
    equipmentNames: ["Poison Knuckles", "Rune Claws"],
    apSourceIds: amarantActionApSources, detailSourceIds: amarantActionDetailSources,
    researchNote: "RPGClassics and icksmehl list 90 AP; Jegged lists 40 AP. The tracker follows the matching 90-AP tables and retains Jegged's conflicting value pending direct verification.",
  },
];

const actionAbilityTables = [
  { character: "Zidane", rows: zidaneActionAbilityRows },
  { character: "Dagger", rows: daggerActionAbilityRows },
  { character: "Eiko", rows: eikoActionAbilityRows },
  { character: "Vivi", rows: viviActionAbilityRows },
  { character: "Steiner", rows: steinerActionAbilityRows },
  { character: "Freya", rows: freyaActionAbilityRows },
  { character: "Amarant", rows: amarantActionAbilityRows },
];

export const actionAbilityMastery: ActionAbilityMastery[] = actionAbilityTables.flatMap(({ character, rows }) =>
  rows.map((entry) => ({
    ...entry,
    id: `action-mastery.${character.toLowerCase()}.${entry.abilityName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
    character,
  })),
);
