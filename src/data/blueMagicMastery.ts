import { enemyRecords } from "./enemies.ts";

export type BlueMagicTeacher = {
  enemyName: string;
  chapterId: string;
  objectiveIds: string[];
  sourceIds: string[];
};

export type BlueMagicMastery = {
  id: string;
  character: "Quina";
  abilityName: string;
  mpCost: number;
  effect: string;
  teachers: BlueMagicTeacher[];
  sourceIds: string[];
  researchNote?: string;
};

type BlueMagicRow = Omit<BlueMagicMastery, "id" | "character" | "teachers">;

const blueMagicSources = ["gamefaqs-abilities-71891", "rpgclassics-abilities", "icksmehl-ffix-blue-magic"];

const blueMagicRows: BlueMagicRow[] = [
  { abilityName: "Goblin Punch", mpCost: 4, effect: "Deals low non-elemental magic damage to one enemy; damage increases when Quina and the target have the same level.", sourceIds: blueMagicSources },
  { abilityName: "LV5 Death", mpCost: 20, effect: "Attempts to KO every enemy whose level is a multiple of 5.", sourceIds: blueMagicSources },
  { abilityName: "LV4 Holy", mpCost: 22, effect: "Deals Holy damage to enemies whose level is a multiple of 4.", sourceIds: blueMagicSources },
  { abilityName: "LV3 Def-less", mpCost: 12, effect: "Reduces Defense and Magic Defense by a random amount for enemies whose level is a multiple of 3.", sourceIds: blueMagicSources },
  { abilityName: "Doom", mpCost: 12, effect: "Attempts to inflict Doom on one enemy (25% base accuracy).", sourceIds: blueMagicSources },
  { abilityName: "Roulette", mpCost: 18, effect: "Inflicts unblockable KO on one random target, which can be an ally, enemy, or Quina.", sourceIds: blueMagicSources },
  { abilityName: "Aqua Breath", mpCost: 14, effect: "Deals Water damage equal to 25% of each enemy's maximum HP; it fails against bosses.", sourceIds: blueMagicSources },
  { abilityName: "Mighty Guard", mpCost: 64, effect: "Applies Protect and Shell to the entire party.", sourceIds: blueMagicSources },
  { abilityName: "Matra Magic", mpCost: 8, effect: "Attempts to reduce one target's HP to 1 (20% base accuracy).", sourceIds: blueMagicSources },
  { abilityName: "Bad Breath", mpCost: 16, effect: "Attempts to inflict Confuse, Darkness, Poison, Slow, and Mini on one enemy (40% base accuracy).", sourceIds: blueMagicSources },
  { abilityName: "Limit Glove", mpCost: 10, effect: "Misses unless Quina has exactly 1 HP; at 1 HP it deals 9,999 unblockable non-elemental damage to one enemy.", sourceIds: blueMagicSources },
  { abilityName: "1,000 Needles", mpCost: 8, effect: "Deals 1,000 fixed non-elemental damage to one enemy.", sourceIds: blueMagicSources },
  { abilityName: "Pumpkin Head", mpCost: 12, effect: "Deals damage to one enemy equal to Quina's maximum HP minus current HP.", sourceIds: blueMagicSources },
  { abilityName: "Night", mpCost: 14, effect: "Attempts to inflict Sleep on every ally and enemy; targets can resist or evade it.", sourceIds: blueMagicSources },
  { abilityName: "Twister", mpCost: 22, effect: "Deals random Wind damage to all enemies, capped at 55 times Quina's level plus Magic stat before elemental effects.", sourceIds: blueMagicSources },
  { abilityName: "Earth Shake", mpCost: 20, effect: "Deals heavy Earth damage to all enemies.", sourceIds: blueMagicSources },
  { abilityName: "Angel's Snack", mpCost: 4, effect: "Uses Remedy items on party members; if the inventory is short, remaining Remedies are used on random members, and the spell cancels if none are available.", sourceIds: blueMagicSources },
  { abilityName: "Frog Drop", mpCost: 10, effect: "Deals damage to one enemy equal to Quina's level multiplied by the number of frogs caught.", sourceIds: blueMagicSources },
  { abilityName: "White Wind", mpCost: 14, effect: "Restores HP to every party member equal to one third of Quina's maximum HP.", sourceIds: blueMagicSources },
  { abilityName: "Vanish", mpCost: 8, effect: "Applies Vanish to one target.", sourceIds: blueMagicSources },
  { abilityName: "Frost", mpCost: 8, effect: "Attempts to inflict Freeze on one enemy (30% base accuracy).", sourceIds: blueMagicSources },
  { abilityName: "Mustard Bomb", mpCost: 10, effect: "Attempts to inflict Heat on one enemy (30% base accuracy).", sourceIds: blueMagicSources },
  {
    abilityName: "Magic Hammer", mpCost: 2,
    effect: "Damages one enemy's MP by a random amount.", sourceIds: blueMagicSources,
    researchNote: "GameFAQs describes the random MP damage as reaching up to the target's current HP, while icksmehl describes a range up to the target's current MP. The tracker uses the current-MP wording and keeps this source discrepancy visible.",
  },
  { abilityName: "Auto-Life", mpCost: 14, effect: "Applies Auto-Life to one target.", sourceIds: blueMagicSources },
];

const teachersByAbility = new Map<string, BlueMagicTeacher[]>();
for (const enemy of enemyRecords) {
  for (const skill of enemy.blueMagic) {
    if (skill.command !== "Eat") continue;
    const teachers = teachersByAbility.get(skill.name) ?? [];
    const locations = [
      { chapterId: enemy.chapterId, objectiveIds: skill.objectiveIds, sourceIds: skill.sourceIds },
      ...(skill.additionalTeacherLocations ?? []),
    ];
    for (const location of locations) {
      const existing = teachers.find((teacher) => teacher.enemyName === enemy.name && teacher.chapterId === location.chapterId);
      if (existing) {
        existing.objectiveIds = [...new Set([...existing.objectiveIds, ...location.objectiveIds])];
        existing.sourceIds = [...new Set([...existing.sourceIds, ...location.sourceIds])];
      } else {
        teachers.push({
          enemyName: enemy.name,
          chapterId: location.chapterId,
          objectiveIds: [...location.objectiveIds],
          sourceIds: [...new Set(location.sourceIds)],
        });
        teachersByAbility.set(skill.name, teachers);
      }
    }
  }
}

export const blueMagicMastery: BlueMagicMastery[] = blueMagicRows.map((entry) => ({
  ...entry,
  id: `blue-magic-mastery.quina.${entry.abilityName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
  character: "Quina",
  teachers: (teachersByAbility.get(entry.abilityName) ?? []).sort((left, right) =>
    left.enemyName.localeCompare(right.enemyName) || left.chapterId.localeCompare(right.chapterId)),
}));
