// Generated from walkthrough.ts, walkthroughSectionMap.ts, items.ts, enemies.ts, synthesis.ts, and ates.ts.
// Run npm run generate:reference-data after changing chapter items, enemies, shops, synthesis, ATEs, or section mappings.

export type InlineTreasureEntry = {
  markId: string;
  pathId: string;
  stepId?: string;
  itemId: string;
  itemName: string;
  method: string;
  availability: string;
  quantity?: number;
  location?: string;
  conditions?: string;
};

export type InlineEnemyEntry = {
  enemyId: string;
  markId: string;
  name: string;
  category: string;
  isFirstAppearance: boolean;
  level: string;
  hp: string;
  mp: string;
  ap: string;
  gil: string;
  exp: string;
  weaknesses: string[];
  absorbs: string[];
  immunities: string[];
  steals: { markId: string; slot: string; itemName: string }[];
  drops: { slot: string; itemName: string }[];
  blueMagic: string[];
  tactics?: { title: string; detail: string }[];
};

export type InlineBossEncounter = {
  encounterId: string;
  stepId?: string;
  title: string;
  kind: "boss" | "fixed";
  location?: string;
  enemies: InlineEnemyEntry[];
};

export type InlineAreaEnemyPool = {
  encounterId: string;
  title: string;
  location?: string;
  enemies: InlineEnemyEntry[];
};

export type InlineShopGroup = {
  id: string;
  stepId?: string;
  shopName: string;
  kind: string;
  items: {
    markId: string;
    pathId: string;
    itemId: string;
    itemName: string;
    price: string;
    availability: string;
    isFirstAppearance: boolean;
  }[];
};

export type InlineSynthesisGroup = {
  id: string;
  stepId?: string;
  shopName: string;
  recipes: {
    markId: string;
    recipeId: string;
    resultName: string;
    price: string;
    ingredients: string;
    isFirstAppearance: boolean;
  }[];
};

export type InlineAteEntry = {
  markId: string;
  id: string;
  stepId?: string;
  title: string;
  location: string;
  trigger: string;
  triggerMode: string;
  countsTowardMovieCritic: boolean;
};

export type WalkthroughSectionInlineData = {
  sectionId: string;
  treasures: InlineTreasureEntry[];
  bossEncounters: InlineBossEncounter[];
  areaPools: InlineAreaEnemyPool[];
  shops: InlineShopGroup[];
  synthesis: InlineSynthesisGroup[];
  ates: InlineAteEntry[];
};

export type ChapterInlineBundle = {
  chapterId: string;
  totals: {
    treasures: number;
    bosses: number;
    areaEnemies: number;
    shops: number;
    synthesis: number;
    ates: number;
  };
  sections: Record<string, WalkthroughSectionInlineData>;
};
