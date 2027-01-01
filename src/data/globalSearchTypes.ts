export type ReferenceSectionKey =
  | "enemies"
  | "items"
  | "synthesis"
  | "shops"
  | "treasures"
  | "ragtime"
  | "chocographs"
  | "summons"
  | "frogs"
  | "abilities"
  | "commands"
  | "mechanics"
  | "cards"
  | "sidecontent";

export type GlobalSearchCategory =
  | "walkthrough"
  | "enemy"
  | "item"
  | "ability"
  | "shop"
  | "treasure"
  | "missable"
  | "ate"
  | "achievement"
  | "sidequest";

export type GlobalSearchTarget =
  | { view: "walkthrough"; chapterId: string; sectionId?: string; stepId?: string }
  | { view: "reference"; refSection: ReferenceSectionKey; query?: string }
  | { view: "missables"; query?: string }
  | { view: "ates"; query?: string }
  | { view: "achievements"; query?: string };

export type GlobalSearchEntry = {
  id: string;
  category: GlobalSearchCategory;
  badge: string;
  title: string;
  subtitle: string;
  keywords: string;
  target: GlobalSearchTarget;
};
