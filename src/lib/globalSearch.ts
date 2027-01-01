import type { GlobalSearchCategory, GlobalSearchEntry } from "../data/globalSearchTypes.ts";
import {
  androidAchievements,
  iosAchievements,
  ps4Trophies,
  steamAchievements,
  xboxAchievements,
  type AchievementRecord,
} from "../data/achievements.ts";
import type { PlatformChoice } from "../data/guide.ts";

let cachedBaseIndex: GlobalSearchEntry[] | null = null;
let loadingPromise: Promise<GlobalSearchEntry[]> | null = null;

// Lazy-loads the four search shards on first search focus/⌘K so the initial bundle stays small and every chunk stays under 500 kB.
export async function loadGlobalSearchIndex(): Promise<GlobalSearchEntry[]> {
  if (cachedBaseIndex) return cachedBaseIndex;
  if (!loadingPromise) {
    loadingPromise = Promise.all([
      import("../data/globalSearchPart1.ts").then((m) => m.globalSearchPart1),
      import("../data/globalSearchPart2.ts").then((m) => m.globalSearchPart2),
      import("../data/globalSearchPart3.ts").then((m) => m.globalSearchPart3),
      import("../data/globalSearchPart4.ts").then((m) => m.globalSearchPart4),
    ]).then(([p1, p2, p3, p4]) => {
      const mechanicsSearchEntries: GlobalSearchEntry[] = [
        {
          id: "gs.ref.tetra-master-rules",
          category: "sidequest",
          badge: "Tetra Master Rules",
          title: "Tetra Master Rules, Card Math & Collector Rank",
          subtitle: "Hex 0-F stats, P/M/X/A classes, arrow clashes, combos, 1,700 Collector Rank, and Treno tournament tips",
          keywords: "tetra master rules card math hex 0-f p m x a arrow clash combo perfect win collector rank 1700 1699 memoria phantoms namingway",
          target: { view: "reference", refSection: "cards", query: "rules" },
        },
        {
          id: "gs.ref.combat-boss-steals",
          category: "ability",
          badge: "Combat Reference",
          title: "Combat Mechanics & Boss Steal Stop-Rules",
          subtitle: "Steal odds, Bandit & Master Thief, Hilgigars Fairy Flute stop-rule, Beatrix, Tantarian, and Ozma steals",
          keywords: "combat mechanics boss steal stop rules bandit master thief mug steal gil hilgigars fairy flute beatrix mythril sword tantarian ozma",
          target: { view: "reference", refSection: "mechanics", query: "steals" },
        },
        {
          id: "gs.ref.fixed-damage-formulas",
          category: "ability",
          badge: "Combat Reference",
          title: "9,999 Fixed-Damage Formulas (Thievery, Dragon's Crest, Frog Drop, Limit Glove)",
          subtitle: "Exact damage scaling, Shock, No Mercy, Doomsday Shadow absorption, Auto-Regen, and Stat Growth",
          keywords: "9999 fixed damage formulas thievery dragon's crest frog drop limit glove shock no mercy charge doomsday shadow auto-regen auto-haste spirit ipsen stat growth",
          target: { view: "reference", refSection: "mechanics", query: "formulas" },
        },
        {
          id: "gs.ref.ps1-hd-boosters",
          category: "sidequest",
          badge: "Version Notes",
          title: "PlayStation vs. Modern HD Boosters & Achievement-Disabling Cheats",
          subtitle: "Which 4 pause boosters keep trophies enabled vs. 3 config cheats that disable trophies, Excalibur II clock, and Nero Family",
          keywords: "ps1 hd pc ps4 switch xbox boosters cheats achievements trophies disable excalibur ii jump rope 1000 bloodlust 10000 nero family",
          target: { view: "reference", refSection: "mechanics", query: "boosters" },
        },
      ];
      cachedBaseIndex = [...mechanicsSearchEntries, ...p1, ...p2, ...p3, ...p4];
      return cachedBaseIndex;
    });
  }
  return loadingPromise;
}

export function buildAchievementSearchEntries(platform: PlatformChoice): GlobalSearchEntry[] {
  const catalog: { id: string; label: string; records: AchievementRecord[] } =
    platform === "ps4"
      ? { id: "ps4", label: "PS4", records: ps4Trophies }
      : platform === "xbox"
        ? { id: "xbox", label: "Xbox", records: xboxAchievements }
        : platform === "ios"
          ? { id: "ios", label: "iOS", records: iosAchievements }
          : platform === "android"
            ? { id: "android", label: "Android", records: androidAchievements }
            : { id: "steam", label: "Steam", records: steamAchievements };
  return catalog.records.map((achievement) => ({
    id: `gs.ach.${catalog.id}.${achievement.id}`,
    category: "achievement",
    badge: `Achievement · ${catalog.label}`,
    title: achievement.name,
    subtitle: achievement.criteria,
    keywords: `${achievement.guideNote ?? ""}`.toLowerCase(),
    target: { view: "achievements", query: achievement.name },
  }));
}

export const GLOBAL_SEARCH_CATEGORIES: { id: "all" | GlobalSearchCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "walkthrough", label: "Walkthrough" },
  { id: "enemy", label: "Enemies" },
  { id: "item", label: "Items" },
  { id: "ability", label: "Abilities" },
  { id: "shop", label: "Shops & Synth" },
  { id: "treasure", label: "Treasures" },
  { id: "missable", label: "Missables" },
  { id: "ate", label: "ATEs" },
  { id: "achievement", label: "Achievements" },
  { id: "sidequest", label: "Cards & Quests" },
];

export const QUICK_SEARCH_SUGGESTIONS = [
  "Ozma",
  "Cotton Robe",
  "LV5 Death",
  "Auto-Regen",
  "Excalibur II",
  "Ragtime",
  "Stiltzkin",
  "Tantarian",
];

function scoreEntry(entry: GlobalSearchEntry, queryLower: string, terms: string[]): number {
  const titleLower = entry.title.toLowerCase();
  const subtitleLower = entry.subtitle.toLowerCase();
  const combined = `${titleLower} ${subtitleLower} ${entry.keywords}`;
  for (const term of terms) {
    if (!combined.includes(term)) return 0;
  }
  let score = 10;
  if (titleLower === queryLower) score += 120;
  else if (titleLower.startsWith(queryLower)) score += 75;
  else if (titleLower.includes(queryLower)) score += 45;
  else if (terms.every((term) => titleLower.includes(term))) score += 35;
  else if (subtitleLower.includes(queryLower)) score += 18;

  // Favor direct entity hits (Bosses, Items, Abilities, Chapters, Sections, Ragtime) over raw step prose
  if (entry.badge === "Chapter" || entry.badge === "Boss" || entry.badge === "Ragtime Quiz") score += 16;
  else if (entry.category === "enemy" || entry.category === "item" || entry.category === "ability") score += 12;
  else if (entry.badge === "Section" || entry.category === "missable" || entry.category === "ate" || entry.category === "shop") score += 8;
  else if (entry.badge === "Step") score -= 6;
  return score;
}

export function searchGlobalEntries(
  entries: GlobalSearchEntry[],
  rawQuery: string,
  category: "all" | GlobalSearchCategory = "all",
  limit = 40,
): { results: GlobalSearchEntry[]; countsByCategory: Record<string, number>; totalMatches: number } {
  const trimmed = rawQuery.trim().toLowerCase();
  if (!trimmed) {
    return { results: [], countsByCategory: {}, totalMatches: 0 };
  }
  const terms = trimmed.split(/\s+/).filter(Boolean);
  const scored: { entry: GlobalSearchEntry; score: number }[] = [];
  const countsByCategory: Record<string, number> = { all: 0 };

  for (const entry of entries) {
    const score = scoreEntry(entry, trimmed, terms);
    if (score <= 0) continue;
    countsByCategory.all = (countsByCategory.all ?? 0) + 1;
    countsByCategory[entry.category] = (countsByCategory[entry.category] ?? 0) + 1;
    if (category === "all" || entry.category === category) {
      scored.push({ entry, score });
    }
  }

  scored.sort((left, right) => {
    if (right.score !== left.score) return right.score - left.score;
    return left.entry.title.localeCompare(right.entry.title);
  });

  return {
    results: scored.slice(0, limit).map((item) => item.entry),
    countsByCategory,
    totalMatches: scored.length,
  };
}
