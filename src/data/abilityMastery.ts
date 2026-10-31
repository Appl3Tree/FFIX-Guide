export type SupportAbilityMastery = {
  id: string;
  character: string;
  abilityName: string;
  magicStones: number;
  apToMaster: number;
  sourceIds: string[];
};

type MasteryRow = [abilityName: string, magicStones: number, apToMaster: number];

const sourceId = "gamefaqs-characters-71891";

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
      ["Clear Headed", 4, 15], ["Boost", 12, 150],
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
    abilityName: "What's That?!",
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

export const actionAbilityMastery: ActionAbilityMastery[] = zidaneActionAbilityRows.map((entry) => ({
  ...entry,
  id: `action-mastery.zidane.${entry.abilityName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
  character: "Zidane",
}));
