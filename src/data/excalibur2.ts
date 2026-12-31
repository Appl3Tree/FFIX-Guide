export type ExcaliburCheckpoint = {
  id: string;
  label: string;
  targetSeconds: number;
  chapterId: string;
};

export type ExcaliburStatPathBudget = {
  id: "paths-a-b-level-1" | "path-c" | "combined";
  label: string;
  extraDetourSeconds: number;
  bufferSeconds: number;
  checkpointSchedule: "published-baseline" | "baseline-reference-only";
  note: string;
  sourceIds: string[];
};

export type ExcaliburTimerEvidence = {
  id: string;
  label: string;
  detail: string;
  sourceIds: string[];
};

export type ExcaliburCollectionCompatibility = {
  id: string;
  label: string;
  detail: string;
  sourceIds: string[];
  sourceLinks: { sourceId: string; url: string; label: string }[];
};

export const excalibur2CollectionCompatibility: ExcaliburCollectionCompatibility[] = [
  {
    id: "ate-coverage",
    label: "Watching optional scenes during a timed run",
    detail: "You can watch up to 79 of the 80 scenes that count toward Movie Critic on one save. A timed run leaves less room for detours, especially if you’re collecting a tenth Promist Ring. If Movie Critic is your priority, use the scene checklist instead of relying on the timed route.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
    sourceLinks: [{
      sourceId: "gamefaqs-perfect-game-41181",
      url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/41181",
      label: "Watching optional scenes during a timed run",
    }],
  },
  {
    id: "etoh-ate-skip-policy",
    label: "A faster route that skips optional scenes",
    detail: "To save time on the way to Excalibur II, skip optional scenes and return to them in a separate playthrough. This faster route is not meant to earn Movie Critic.",
    sourceIds: ["ffsky-etoh-excalibur-ii"],
    sourceLinks: [{
      sourceId: "ffsky-etoh-excalibur-ii",
      url: "https://web.archive.org/web/20220811195951/http://www.ffsky.com/article/bc5739_a592.aspx",
      label: "A faster route that skips optional scenes",
    }],
  },
  {
    id: "combined-jump-rope",
    label: "Combined timer budget and Jump Rope",
    detail: "The Combined route leaves 7:08 to spare. Plan around 1:30 for 50 jumps or 8:00 for 1,000, which would put you 0:52 behind if you keep the same pace elsewhere. Go for 50 consecutive jumps on Disc I to unlock Kupo’s letter (a 51st jump is not required), then come back on Disc III or later for 1,000 jumps after picking up Excalibur II.",
    sourceIds: ["gamefaqs-perfect-game-41181", "gamefaqs-jump-rope-71891"],
    sourceLinks: [
      {
        sourceId: "gamefaqs-perfect-game-41181",
        url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/41181",
        label: "Original PlayStation Excalibur II route",
      },
      {
        sourceId: "gamefaqs-jump-rope-71891",
        url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/71891/jump-rope-mini-game",
        label: "Jump Rope",
      },
    ],
  },
  {
    id: "combined-tenth-promist-ring",
    label: "Combined route and the 10th Promist Ring",
    detail: "After the 07:49:22 Treno target, allow 21 minutes and 210,000 Gil for the tenth Promist Ring. Allow another two minutes for a second Chocobo game on Path C or Combined. Combined’s usual buffer is 7:08, so plan on saving another 15:52 if you want both detours.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
    sourceLinks: [{
      sourceId: "gamefaqs-perfect-game-41181",
      url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/41181",
      label: "Original PlayStation Excalibur II route",
    }],
  },
  {
    id: "combined-air-garden-second-rebirth-ring",
    label: "Combined Air Garden timing and the second Rebirth Ring",
    detail: "Allow 26 minutes for the Fairy Island Chocograph and 10,000 points for the Robe of Lords. Expect about 8–10 games. Leave extra time if you also want the second Rebirth Ring, which takes another game and the Forgotten Island Chocograph.",
    sourceIds: ["gamefaqs-perfect-game-41181", "gamefaqs-items-71891"],
    sourceLinks: [{
      sourceId: "gamefaqs-perfect-game-41181",
      url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/41181",
      label: "Original PlayStation Excalibur II route",
    }, {
      sourceId: "gamefaqs-items-71891",
      url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/71891/items",
      label: "Item list",
    }],
  },
  {
    id: "burmecia-post-deadline-pickups",
    label: "Burmecia pickups after the Excalibur II deadline",
    detail: "During your Disc I visit to Burmecia (aiming for the 02:42:22 post-Type A checkpoint and 02:51:05 Disc II transition), collect only the hidden Ether, Lightning Staff, Mythril Spear, Germinas Boots, and the required Protection Bell, and skip all other pickups. Leave the remaining city treasures—including Cancer, two Softs, an Ether, a Phoenix Down, a Tent, and three Mimic chests—for a cleanup sweep after securing Excalibur II.",
    sourceIds: ["gamefaqs-perfect-game-41181", "megane-kangaroo-disc4-burmecia-recovery"],
    sourceLinks: [{
      sourceId: "gamefaqs-perfect-game-41181",
      url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/41181",
      label: "Original PlayStation Excalibur II route",
    }, {
      sourceId: "megane-kangaroo-disc4-burmecia-recovery",
      url: "https://megane-kangaroo.blog/%E3%83%95%E3%82%A1%E3%82%A4%E3%83%8A%E3%83%AB%E3%83%95%E3%82%A1%E3%83%B3%E3%82%BF%E3%82%B8%E3%83%BC%EF%BC%99%E3%81%AE%E3%82%84%E3%82%8A%E3%81%93%E3%81%BF%E6%94%BB%E7%95%A5%EF%BD%9E%E3%82%B9%E3%83%AB/",
      label: "Disc IV Burmecia item-recovery run",
    }],
  },
];

export const excalibur2TimerEvidence: ExcaliburTimerEvidence[] = [
  {
    id: "ps1-pause",
    label: "Original PlayStation pause",
    detail: "Pausing the game stops the in-game timer; pause whenever you need to plan your next move, especially during battles.",
    sourceIds: ["gamefaqs-perfect-game-41181", "gamefaqs-speedrun-timer-79143"],
  },
  {
    id: "ps2-specific-shortcuts",
    label: "PS2-only route shortcuts",
    detail: "Do not apply those instructions to another platform.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
  },
  {
    id: "pal-timing",
    label: "PAL timing",
    detail: "On PAL systems (50 Hz), gameplay runs more slowly while the in-game timer advances at the normal rate, leaving less real-world slack before 12:00:00.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
  },
  {
    id: "retail-high-speed",
    label: "Retail remaster high-speed mode",
    detail: "In modern Remastered releases, High Speed Mode speeds up gameplay without speeding up the in-game clock, saving real-world time without burning your under-12-hour Excalibur II budget. Always track your save-file clock rather than a real-world stopwatch.",
    sourceIds: ["steam-pc-manual", "nintendo-switch-store", "squareenix-ps4-faq"],
  },
  {
    id: "memoria-mod",
    label: "Memoria mod settings (separate from retail)",
    detail: "A PC/Steam Deck modding guide documents Speed Mode with its timers left at normal speed, plus separate settings that scale minigame timers or remove Excalibur II's time limit. Those are mod-specific options, not evidence about the retail booster.",
    sourceIds: ["steamcommunity-memoria-modding-3068861646"],
  },
];

const clock = (hours: number, minutes: number, seconds = 0) => hours * 3600 + minutes * 60 + seconds;

// Source-reported original PlayStation NTSC targets for baseline paths A, B, and Level 1.
// The source route has not been reproduced in-game by this project.
export const excalibur2Checkpoints: ExcaliburCheckpoint[] = [
  { id: "alexandria-steeple", label: "Alexandria Steeple", targetSeconds: clock(0, 8, 25), chapterId: "disc-1.alexandria" },
  { id: "alexandria-guardhouse", label: "Alexandria Guardhouse", targetSeconds: clock(0, 17, 32), chapterId: "disc-1.alexandria" },
  { id: "prima-vista-crash", label: "Prima Vista crash site", targetSeconds: clock(0, 31, 33), chapterId: "disc-1.evil-forest" },
  { id: "evil-forest-spring", label: "Evil Forest spring", targetSeconds: clock(0, 42, 43), chapterId: "disc-1.evil-forest" },
  { id: "gunitas-basin", label: "Gunitas Basin", targetSeconds: clock(0, 50, 33), chapterId: "disc-1.evil-forest" },
  { id: "ice-cavern-exit", label: "Ice Cavern after the boss", targetSeconds: clock(1, 2, 14), chapterId: "disc-1.ice-cavern" },
  { id: "dali-storage", label: "Dali Storage Area", targetSeconds: clock(1, 14, 22), chapterId: "disc-1.village-of-dali" },
  { id: "lindblum-inn", label: "Lindblum Inn", targetSeconds: clock(1, 35, 48), chapterId: "disc-1.cargo-ship" },
  { id: "lindblum-guest-room", label: "Lindblum Castle Guest Room", targetSeconds: clock(1, 51, 20), chapterId: "disc-1.lindblum" },
  { id: "lindblum-dragons-gate", label: "Lindblum Dragon's Gate", targetSeconds: clock(2, 7, 43), chapterId: "disc-1.lindblum" },
  { id: "eunorus-plains-disc-1", label: "Eunorus Plains", targetSeconds: clock(2, 24, 30), chapterId: "disc-1.exploring-lindblum-kingdom" },
  { id: "daines-horse-basin", label: "Daines-Horse Basin", targetSeconds: clock(2, 33, 43), chapterId: "disc-1.journey-to-burmecia" },
  { id: "oak-staff-detour", label: "Oak Staff detour", targetSeconds: clock(2, 39, 43), chapterId: "disc-1.journey-to-burmecia" },
  { id: "disc-2-start", label: "Start of Disc II", targetSeconds: clock(2, 51, 5), chapterId: "disc-1.burmecia" },
  { id: "bentini-heights", label: "Bentini Heights", targetSeconds: clock(3, 0, 5), chapterId: "disc-2.journey-to-treno" },
  { id: "gargan-roo", label: "Gargan Roo", targetSeconds: clock(3, 17, 19), chapterId: "disc-2.treno" },
  { id: "cleyras-trunk", label: "Cleyra's Trunk", targetSeconds: clock(3, 29, 3), chapterId: "disc-2.journey-to-cleyra" },
  { id: "cleyra-inn", label: "Cleyra Inn", targetSeconds: clock(3, 39, 57), chapterId: "disc-2.cleyra" },
  { id: "cleyra-sandpit", label: "Cleyra Sandpit", targetSeconds: clock(3, 46, 7), chapterId: "disc-2.cleyra" },
  { id: "red-rose-cabin", label: "Red Rose Cabin", targetSeconds: clock(4, 0, 48), chapterId: "disc-2.return-to-alexandria" },
  { id: "alexandria-chapel", label: "Alexandria Chapel", targetSeconds: clock(4, 7, 59), chapterId: "disc-2.return-to-alexandria" },
  { id: "alexandria-rescue", label: "Alexandria Rescue", targetSeconds: clock(4, 24, 34), chapterId: "disc-2.return-to-alexandria" },
  { id: "eunorus-plains-disc-2", label: "Eunorus Plains", targetSeconds: clock(4, 43, 21), chapterId: "disc-2.return-to-lindblum" },
  { id: "fossil-roo", label: "Fossil Roo Cavern", targetSeconds: clock(4, 55, 41), chapterId: "disc-2.journey-to-outer-continent" },
  { id: "magdalene-forest", label: "Magdalene Forest", targetSeconds: clock(5, 6, 24), chapterId: "disc-2.outer-continent" },
  { id: "conde-petie", label: "Conde Petie", targetSeconds: clock(5, 15, 44), chapterId: "disc-2.magdalene-forest" },
  { id: "lucid-plains-disc-2", label: "Lucid Plains", targetSeconds: clock(5, 21, 46), chapterId: "disc-2.conde-petie-mountain-path" },
  { id: "iifa-tree-roots", label: "Iifa Tree Roots", targetSeconds: clock(5, 33, 38), chapterId: "disc-2.journey-to-iifa-tree" },
  { id: "lucid-plains-2", label: "Lucid Plains 2", targetSeconds: clock(5, 51, 23), chapterId: "disc-2.iifa-tree" },
  { id: "pualei-plains", label: "Pualei Plains", targetSeconds: clock(6, 5, 10), chapterId: "disc-2.return-to-madain-sari" },
  { id: "disc-3-start", label: "Start of Disc III", targetSeconds: clock(6, 17, 31), chapterId: "disc-2.battle-of-iifa-tree" },
  { id: "treno-knights-house", label: "Treno Knight's House", targetSeconds: clock(7, 47, 47), chapterId: "disc-3.card-tournament" },
  { id: "desert-palace", label: "Desert Palace", targetSeconds: clock(8, 36, 57), chapterId: "disc-3.forgotten-continent" },
  { id: "esto-gaza", label: "Esto Gaza", targetSeconds: clock(8, 52, 28), chapterId: "disc-3.desert-palace" },
  { id: "lindblum-guest-room-disc-3", label: "Lindblum Castle Guest Room", targetSeconds: clock(9, 12, 20), chapterId: "disc-3.lost-continent" },
  { id: "ipsens-castle", label: "Ipsen's Castle", targetSeconds: clock(9, 25, 45), chapterId: "disc-3.aerial-exploration" },
  { id: "blairsurpass-plains", label: "Blairsurpass Plains", targetSeconds: clock(9, 44, 56), chapterId: "disc-3.breaking-the-seal" },
  { id: "bran-bal", label: "Bran Bal", targetSeconds: clock(9, 56, 27), chapterId: "disc-3.portal-to-another-world" },
  { id: "pandemonium", label: "Pandemonium", targetSeconds: clock(10, 10, 47), chapterId: "disc-3.portal-to-another-world" },
  { id: "disc-4-start", label: "Start of Disc IV", targetSeconds: clock(10, 28, 25), chapterId: "disc-3.portal-to-another-world" },
  { id: "memoria-entrance", label: "Memoria entrance", targetSeconds: clock(10, 40, 40), chapterId: "disc-4.second-battle-of-iifa-tree" },
  { id: "memoria-the-past", label: "Memoria — The Past", targetSeconds: clock(11, 1, 10), chapterId: "disc-4.memoria" },
  { id: "memoria-portal", label: "Memoria portal", targetSeconds: clock(11, 6, 12), chapterId: "disc-4.memoria" },
  { id: "memoria-time-warp", label: "Memoria — Time Warp", targetSeconds: clock(11, 10, 59), chapterId: "disc-4.memoria" },
  { id: "excalibur-ii-pickup", label: "Excalibur II after Lich", targetSeconds: clock(11, 13, 7), chapterId: "disc-4.memoria" },
];

// GameFAQs FAQ 41181 reports these cumulative detour/buffer totals. Its 45
// checkpoint targets are the baseline schedule for Paths A, B, and Level 1;
// it does not publish per-checkpoint offsets for Path C or Combined.
export const excalibur2StatPathBudgets: ExcaliburStatPathBudget[] = [
  {
    id: "paths-a-b-level-1",
    label: "Paths A, B, and Level 1",
    extraDetourSeconds: 0,
    bufferSeconds: clock(0, 46, 53),
    checkpointSchedule: "published-baseline",
    note: "Use the 45 published checkpoint targets directly.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
  },
  {
    id: "path-c",
    label: "Path C",
    extraDetourSeconds: clock(0, 14, 45),
    bufferSeconds: clock(0, 32, 8),
    checkpointSchedule: "baseline-reference-only",
    note: "It gives no per-checkpoint offsets for this path.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
  },
  {
    id: "combined",
    label: "Combined",
    extraDetourSeconds: clock(0, 39, 45),
    bufferSeconds: clock(0, 7, 8),
    checkpointSchedule: "baseline-reference-only",
    note: "It gives no per-checkpoint offsets for this path.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
  },
];

export function formatClock(seconds: number | null) {
  if (seconds === null) return "";
  const hours = Math.floor(seconds / 3600).toString().padStart(2, "0");
  const minutes = Math.floor(seconds % 3600 / 60).toString().padStart(2, "0");
  const remainder = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${hours}:${minutes}:${remainder}`;
}

export function parseClock(value: string): number | null | undefined {
  if (!value.trim()) return null;
  const match = value.trim().match(/^(\d{1,5}):([0-5]?\d)(?::([0-5]?\d))?$/);
  if (!match) return undefined;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const seconds = Number(match[3] ?? 0);
  return hours * 3600 + minutes * 60 + seconds;
}

export const EXCALIBUR_II_CUTOFF_SECONDS = 12 * 60 * 60;
export const EXCALIBUR_II_SIGNIFICANT_DELAY_SECONDS = 5 * 60;
