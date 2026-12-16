// Generated from items.ts, enemies.ts, synthesis.ts, ates.ts, and progression.ts. Run npm run generate:reference-data after changing chapter items, enemies, shops, synthesis, or ATEs.
export type FieldKitTreasure = {
  markId: string;
  itemId: string;
  itemName: string;
  method: string;
  availability: string;
  quantity?: number;
  location?: string;
  conditions?: string;
};

export type FieldKitEnemy = {
  enemyId: string;
  markId: string;
  name: string;
  category: string;
  isFirstAppearance: boolean;
  level: string;
  hp: string;
  ap: string;
  gil: string;
  exp: string;
  weaknesses: string[];
  steals: { markId: string; slot: string; itemName: string }[];
  drops: { slot: string; itemName: string }[];
  blueMagic: string[];
  tactics: { title: string; detail: string }[];
};

export type FieldKitShopItem = {
  markId: string;
  pathId: string;
  itemId: string;
  itemName: string;
  price: string;
  availability: string;
  isFirstAppearance: boolean;
};

export type FieldKitShop = {
  id: string;
  shopName: string;
  kind: "shop" | "mogshop" | "auction";
  items: FieldKitShopItem[];
};

export type FieldKitSynthesis = {
  markId: string;
  recipeId: string;
  resultName: string;
  shopName: string;
  price: string;
  ingredients: string;
  isFirstAppearance: boolean;
};

export type FieldKitAte = {
  markId: string;
  id: string;
  title: string;
  location: string;
  trigger: string;
  triggerMode: string;
  countsTowardMovieCritic: boolean;
};

export type ChapterFieldKit = {
  chapterId: string;
  treasures: FieldKitTreasure[];
  enemies: FieldKitEnemy[];
  shops: FieldKitShop[];
  synthesis: FieldKitSynthesis[];
  ates: FieldKitAte[];
};
