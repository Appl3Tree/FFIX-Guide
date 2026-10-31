export type TranceTechnique = {
  name: string;
  requiresSkill: string;
  mpCost: number;
  effect: string;
};

export type CharacterCommandReference = {
  id: string;
  character: string;
  commands: string[];
  commandConditions?: Record<string, string>;
  additionalCommandUsers?: Record<string, string[]>;
  notes?: string;
  trance: {
    name: string;
    replacesCommand?: string;
    effect: string;
    techniques?: TranceTechnique[];
  };
  sourceIds: string[];
};

const sourceIds = ["gamefaqs-characters-71891"];

export const characterCommandReference: CharacterCommandReference[] = [
  {
    id: "character-command.zidane",
    character: "Zidane",
    commands: ["Steal", "Skill"],
    additionalCommandUsers: { Steal: ["Marcus", "Blank", "Cinna"] },
    trance: {
      name: "Dyne",
      replacesCommand: "Skill",
      effect: "Replaces Skill while Zidane is in Trance. Each Dyne move requires its paired Skill to be available from equipped gear or already mastered.",
      techniques: [
        { name: "Free Energy", requiresSkill: "Flee", mpCost: 10, effect: "1.5× normal weapon damage to one enemy." },
        { name: "Tidal Flame", requiresSkill: "Detect", mpCost: 12, effect: "1.5× normal weapon damage to all enemies." },
        { name: "Scoop Art", requiresSkill: "What's That?!", mpCost: 14, effect: "2× normal weapon damage to one enemy." },
        { name: "Shift Break", requiresSkill: "Soul Blade", mpCost: 16, effect: "2× normal weapon damage to all enemies." },
        { name: "Stellar Circle 5", requiresSkill: "Annoy", mpCost: 24, effect: "2.5× normal weapon damage to one enemy." },
        { name: "Meo Twister", requiresSkill: "Sacrifice", mpCost: 32, effect: "2.5× normal weapon damage to all enemies." },
        { name: "Solution 9", requiresSkill: "Lucky Seven", mpCost: 48, effect: "3× normal weapon damage to one enemy." },
        { name: "Grand Lethal", requiresSkill: "Thievery", mpCost: 60, effect: "4× normal weapon damage to all enemies." },
      ],
    },
    sourceIds: [...sourceIds, "gamefaqs-abilities-71891"],
  },
  {
    id: "character-command.vivi",
    character: "Vivi",
    commands: ["Blk Mag", "Focus"],
    trance: {
      name: "Dbl Blk",
      replacesCommand: "Blk Mag",
      effect: "Casts two normally available Black Magic spells in one turn. Each spell costs its usual MP, and Trance does not allow Vivi to cast only one spell.",
    },
    sourceIds: [...sourceIds],
  },
  {
    id: "character-command.steiner",
    character: "Steiner",
    commands: ["Swd Art", "Swd Mag"],
    commandConditions: { "Swd Mag": "Available only while Vivi is in the active party and not KO'd, Silenced, Sleeping, or under Mini." },
    notes: "Sword Magic's available spell commands follow Vivi's mastered Black Magic and the spells on his currently equipped items; they have no separate Steiner AP mastery requirements.",
    trance: {
      name: "Trance Attack",
      effect: "Adds no new command. Attack uses a 3× power multiplier instead of the usual 1.5× Trance multiplier; Blood Sword keeps the 1.5× multiplier.",
    },
    sourceIds: [...sourceIds],
  },
  {
    id: "character-command.dagger",
    character: "Dagger",
    commands: ["Summon", "Wht Mag"],
    trance: {
      name: "Eidolon",
      replacesCommand: "Summon",
      effect: "Works like Summon. After Dagger summons once, her most recently summoned Eidolon may appear randomly again during the battle without MP cost. These extra summons are weaker, use the short animation, and do not drain Trance.",
    },
    sourceIds: [...sourceIds],
  },
  {
    id: "character-command.freya",
    character: "Freya",
    commands: ["Jump", "Dragon"],
    trance: {
      name: "Trance Jump",
      replacesCommand: "Jump",
      effect: "If Freya uses Jump during Trance, she stays airborne and periodically attacks until the Trance gauge empties. She remains untargetable but cannot take another command while airborne.",
    },
    sourceIds: [...sourceIds],
  },
  {
    id: "character-command.quina",
    character: "Quina",
    commands: ["Eat", "Blu Mag"],
    trance: {
      name: "Cook",
      replacesCommand: "Eat",
      effect: "Cook follows Eat's learning rule but can succeed when the enemy is at 50% HP or less; Eat normally requires 25% HP or less.",
    },
    sourceIds: [...sourceIds],
  },
  {
    id: "character-command.eiko",
    character: "Eiko",
    commands: ["Wht Mag", "Summon"],
    trance: {
      name: "Dbl Wht",
      replacesCommand: "Wht Mag",
      effect: "Casts two normally available White Magic spells in one turn. Each spell costs its usual MP, and Trance does not allow Eiko to cast only one spell.",
    },
    sourceIds: [...sourceIds],
  },
  {
    id: "character-command.amarant",
    character: "Amarant",
    commands: ["Flair", "Throw"],
    trance: {
      name: "Elan",
      replacesCommand: "Flair",
      effect: "Elan works like Flair, with its techniques affecting multiple targets instead of their usual single-target form.",
    },
    sourceIds: [...sourceIds],
  },
];
