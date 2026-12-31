// Generated from walkthrough.ts, walkthroughSectionMap.ts, items.ts, enemies.ts, synthesis.ts, and ates.ts.
// Run npm run generate:reference-data after changing chapter items, enemies, shops, synthesis, ATEs, or section mappings.

export type InlineRecoveryStatus = "permanent" | "recoverable";

export type InlineTreasureEntry = {
  markId: string;
  pathId: string;
  stepId?: string;
  itemId: string;
  itemName: string;
  method: string;
  availability: string;
  recoveryStatus?: InlineRecoveryStatus;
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
  disputedStats?: ("level" | "HP" | "MP" | "AP" | "Gil" | "EXP")[];
  weaknesses: string[];
  absorbs: string[];
  immunities: string[];
  steals: { markId: string; slot: string; itemName: string }[];
  drops: { slot: string; itemName: string }[];
  blueMagic: { abilityName: string; markId: string }[];
  statusVulnerabilities?: string[];
  killMoves?: { name: string; note?: string }[];
  tactics?: { title: string; detail: string }[];
};

export type InlineBossEncounter = {
  encounterId: string;
  stepId?: string;
  title: string;
  kind: "boss" | "fixed";
  /** True when the player can skip or avoid this encounter. */
  optional?: boolean;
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
    isFinalShop?: boolean;
    cutoffLabel?: string;
    teachesUnique?: string[];
    synthUsedIn?: string[];
    recoveryStatus?: InlineRecoveryStatus;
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
    isSynthLocked?: boolean;
    synthLockNote?: string;
    recoveryStatus?: InlineRecoveryStatus;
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

export type InlinePlatformAchievementInfo = {
  objectiveId: string;
  name: string;
  criteria: string;
};

export type InlineChapterAchievement = {
  parityId: string;
  stepId?: string;
  name: string;
  criteria: string;
  byPlatform: Partial<Record<"steam" | "ps4" | "xbox" | "ios" | "android", InlinePlatformAchievementInfo>>;
};

export type WalkthroughSectionInlineData = {
  sectionId: string;
  treasures: InlineTreasureEntry[];
  bossEncounters: InlineBossEncounter[];
  areaPools: InlineAreaEnemyPool[];
  shops: InlineShopGroup[];
  synthesis: InlineSynthesisGroup[];
  ates: InlineAteEntry[];
  achievements: InlineChapterAchievement[];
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
  chapterAchievements: InlineChapterAchievement[];
  sections: Record<string, WalkthroughSectionInlineData>;
};
