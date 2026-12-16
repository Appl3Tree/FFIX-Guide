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
    label: "ATE coverage during the challenge",
    detail: "The PS1 Perfect Game FAQ says powerplaying can fit all ATEs on some stat paths, but not every path; it does not identify which paths. It says the 10th Promist Ring may need to be skipped and that some ATE branches lock out other scenes, so every ATE cannot be viewed in one playthrough. Its Version X notice also says a specialized route combining the 10th Ring, Nero Family quest, and Combined stats is possible, but does not identify that variant's ATE compatibility. Treat Excalibur II plus the selected ATE/collection goals as unverified for each path until their detours are reconciled; the guide's 79-of-80 Movie Critic target remains a separate branch-aware checklist.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
    sourceLinks: [{
      sourceId: "gamefaqs-perfect-game-41181",
      url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/41181",
      label: "GameFAQs PS1 Excalibur II Perfect Game guide",
    }],
  },
  {
    id: "etoh-ate-skip-policy",
    label: "Etoh-21 route's optional-ATE policy",
    detail: "An archived FFSKY publication of Etoh-21's Excalibur II route states that its sole objective is to obtain Excalibur II within 12 hours and directs the player to skip optional ATEs. This establishes that source's route is not a Movie Critic or full-ATE itinerary; it does not prove every Excalibur II route must skip optional ATEs, identify a compatible stat path, or validate a release's timer behavior.",
    sourceIds: ["ffsky-etoh-excalibur-ii"],
    sourceLinks: [{
      sourceId: "ffsky-etoh-excalibur-ii",
      url: "https://web.archive.org/web/20220811195951/http://www.ffsky.com/article/bc5739_a592.aspx",
      label: "FFSKY archive — Etoh-21 Excalibur II route",
    }],
  },
  {
    id: "combined-jump-rope",
    label: "Combined timer budget and Jump Rope",
    detail: "The Combined route reports 7:08 of buffer, while the same FAQ budgets eight minutes for the 1,000-jump Disc I branch: adding it before Excalibur II would put that published margin 0:52 over the cutoff if the other targets are unchanged. The FAQ also budgets 1:30 for the 50-jump letter threshold and lists the King of Jump Rope as an endgame task; GameFAQs' Jump Rope page says the minigame returns on Disc III or later. For a Combined run that wants Kupo's letter, target 51 jumps on Disc I to satisfy the guide's disputed threshold sources, then pursue 1,000 jumps after Excalibur II. This preserves the letter and key item route but not a clean first-attempt 1,000-jump record; the source's alternative ranking plan uses three 1,000-jump results. The 0:52 comparison is arithmetic from published targets, not a live timing result or proof that no time can be recovered elsewhere.",
    sourceIds: ["gamefaqs-perfect-game-41181", "gamefaqs-jump-rope-71891"],
    sourceLinks: [
      {
        sourceId: "gamefaqs-perfect-game-41181",
        url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/41181",
        label: "GameFAQs PS1 Excalibur II Perfect Game guide",
      },
      {
        sourceId: "gamefaqs-jump-rope-71891",
        url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/71891/jump-rope-mini-game",
        label: "GameFAQs Jump Rope Mini-Game page",
      },
    ],
  },
  {
    id: "combined-tenth-promist-ring",
    label: "Combined route and the 10th Promist Ring",
    detail: "The optional auction circuit for Promist Ring #10 is shown after the 07:49:22 Treno target and marked +21:00 and -210,000 Gil. Its separate Path C/Combined box adds +2:00 for the second Chocobo game in that circuit. Applying both callouts to Combined's generic 7:08 buffer leaves a raw -15:52 comparison if the other targets are unchanged; these are published target offsets, not a proof of impossibility. The generic 39:45 Combined detour total is the stat-path budget and does not absorb this later optional Ring circuit. The same Version X FAQ notice explicitly says a Combined route with the 10th Ring and Nero Family quest is possible, but it gives no separate checkpoint schedule for that specialized variant. The ATE section says the 10th Ring may need to be skipped for full ATE coverage but does not name the affected paths. Keep Combined+Ring and full-ATE compatibility unresolved rather than treating the generic arithmetic as a definitive exclusion.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
    sourceLinks: [{
      sourceId: "gamefaqs-perfect-game-41181",
      url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/41181",
      label: "GameFAQs PS1 Excalibur II Perfect Game guide",
    }],
  },
  {
    id: "combined-air-garden-second-rebirth-ring",
    label: "Combined Air Garden timing and the second Rebirth Ring",
    detail: "The Combined path's +26:00 Air Garden detour covers its Fairy Island Chocograph and 10,000-point Robe of Lords goal; the FAQ estimates 8–10 games for the points. The EII FAQ separately excludes the extra Air Garden game and Forgotten Island Chocograph associated with a second Rebirth Ring from its target times. GameFAQs Items lists a PlayStation end-inventory target of #2 Rebirth Rings, which remains in this guide's source-specific completion inventory. The EII FAQ does not quantify the extra time for that second-Ring route, so keep its timing unresolved rather than treating the inventory target as outside the full guide. This is distinct from the earlier 10th Promist Ring circuit and its own +21:00/+2:00 callouts.",
    sourceIds: ["gamefaqs-perfect-game-41181", "gamefaqs-items-71891"],
    sourceLinks: [{
      sourceId: "gamefaqs-perfect-game-41181",
      url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/41181",
      label: "GameFAQs PS1 Excalibur II Perfect Game guide",
    }, {
      sourceId: "gamefaqs-items-71891",
      url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/71891/items",
      label: "GameFAQs Items reference",
    }],
  },
  {
    id: "burmecia-post-deadline-pickups",
    label: "Burmecia pickups after the Excalibur II deadline",
    detail: "At D1-14 the PS1 FAQ lists Ether, Lightning Staff, Mythril Spear, and Germinas Boots, then says to ignore other Burmecia items. Its route prose explains how to collect the listed hidden Ether and also takes the required Protection Bell. The source gives an intermediate 02:42:22 target after Type A and reaches Disc II at 02:51:05, an 8:43 target interval by subtraction; that is not a separately measured budget for a full city sweep. Its post-challenge Leftovers checklist says to open all remaining chests and search field icons, which indicates its perfect-save plan expects deferred cleanup, but does not map every Burmecia room. Its treasure appendix lists the other city pickups, while a first-hand Disc IV run documents Cancer, two Softs, Ether, Phoenix Down, and Tent plus three unopened Mimic fights. Treat complete post-deadline Burmecia access as intended by the PS1 source but not independently traced or verified across releases; keep the full sweep out of the 12-hour segment and do not promise every old pickup on other builds.",
    sourceIds: ["gamefaqs-perfect-game-41181", "megane-kangaroo-disc4-burmecia-recovery"],
    sourceLinks: [{
      sourceId: "gamefaqs-perfect-game-41181",
      url: "https://gamefaqs.gamespot.com/ps/197338-final-fantasy-ix/faqs/41181",
      label: "GameFAQs PS1 Excalibur II Perfect Game guide",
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
    detail: "The PS1 Excalibur II FAQ says pausing stops the game timer and recommends pausing to plan, especially in battle. This is published route guidance, not a check performed in this project.",
    sourceIds: ["gamefaqs-perfect-game-41181", "gamefaqs-speedrun-timer-79143"],
  },
  {
    id: "ps2-specific-shortcuts",
    label: "PS2-only route shortcuts",
    detail: "The FAQ's disc-tray/FMVs delay trick and Fast Disc Speed setting are explicitly described for PS2 hardware. Do not apply those instructions to another platform.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
  },
  {
    id: "pal-timing",
    label: "PAL timing",
    detail: "The FAQ says PAL gameplay runs more slowly at 50 Hz while the timer advances at the same rate. Its successful PAL example used tool-assisted save states, so this project has no verified standard-hardware PAL split schedule.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
  },
  {
    id: "retail-high-speed",
    label: "Retail remaster high-speed mode",
    detail: "The official PC manual describes High Speed Mode as speeding up certain parts of the game, and official listings advertise high-speed boosters. The publisher sources reviewed here do not say how the Excalibur II save clock behaves while that mode is active; keep the PS1 targets unverified on remasters.",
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
    note: "Use the 45 published checkpoint targets directly; the FAQ reports 46:53 before the 12-hour cutoff.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
  },
  {
    id: "path-c",
    label: "Path C",
    extraDetourSeconds: clock(0, 14, 45),
    bufferSeconds: clock(0, 32, 8),
    checkpointSchedule: "baseline-reference-only",
    note: "The FAQ reports a 14:45 detour and 32:08 remaining buffer; it gives no per-checkpoint offsets for this path.",
    sourceIds: ["gamefaqs-perfect-game-41181"],
  },
  {
    id: "combined",
    label: "Combined",
    extraDetourSeconds: clock(0, 39, 45),
    bufferSeconds: clock(0, 7, 8),
    checkpointSchedule: "baseline-reference-only",
    note: "The FAQ reports 39:45 of detours and 7:08 remaining buffer; it gives no per-checkpoint offsets for this path.",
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
