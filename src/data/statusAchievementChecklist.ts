export type AchievementStatusChecklistItem = {
  id: string;
  status: string;
  group: "beneficial" | "detrimental";
  method: string;
  confidence: "sourced-route" | "candidate-status";
  note?: string;
  sourceIds: string[];
};

const trophyRoute = "playstationtrophies-a-clean-bill-of-health";
const xboxRoute = "trueachievements-a-clean-bill-of-health";
const statusIndex = "gamefaqs-status-effects-71891";
const pcManual = "steam-pc-manual";

const entries: Omit<AchievementStatusChecklistItem, "id">[] = [
  { status: "Haste", group: "beneficial", method: "Cast Haste with Eiko; Carbuncle with an Emerald is another reported route.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, pcManual] },
  { status: "Regen", group: "beneficial", method: "Cast Regen with Eiko, or use Freya's Reis's Wind.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, pcManual] },
  { status: "Protect", group: "beneficial", method: "Cast Protect with Eiko or Dagger; Quina's Mighty Guard also applies it.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, pcManual] },
  { status: "Shell", group: "beneficial", method: "Cast Shell with Eiko or Dagger; Quina's Mighty Guard also applies it.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, pcManual] },
  { status: "Float", group: "beneficial", method: "Cast Float with Eiko or Dagger.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, pcManual] },
  { status: "Vanish", group: "beneficial", method: "Have Quina cast Vanish after learning it from a Hornet in Gizamaluke's Grotto.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, "gamefaqs-enemy-list-71891", "gamefaqs-abilities-71891"] },
  { status: "Reflect", group: "beneficial", method: "Cast Reflect with Eiko or Dagger; Carbuncle's default summon effect is another route.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, pcManual] },
  { status: "Auto-Life", group: "beneficial", method: "Have Quina cast Auto-Life after learning it, or use Amarant's Aura.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, pcManual] },
  { status: "Darkness", group: "detrimental", method: "Cast Blind with Dagger or Eiko.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Silence", group: "detrimental", method: "Cast Silence with Dagger or Eiko.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Poison", group: "detrimental", method: "Cast Poison or Bio with Vivi.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Trouble", group: "detrimental", method: "Use Zidane's Annoy skill; Gladius and Sargatanas teach it.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Sleep", group: "detrimental", method: "Cast Sleep with Vivi.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Slow", group: "detrimental", method: "Cast Slow with Vivi.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Mini", group: "detrimental", method: "Cast Mini with Dagger or Eiko.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Virus", group: "detrimental", method: "Let a Virus attack connect; Meltigemini and Chimera are reported sources.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Zombie", group: "detrimental", method: "Let Zombie Powder or another Zombie attack connect; Zombie Whale is a reported source.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Berserk", group: "detrimental", method: "Cast Berserk with Dagger or use Freya's Luna.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Confuse", group: "detrimental", method: "Cast Confuse with Dagger or Eiko.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Heat", group: "detrimental", method: "Let a Mustard Bomb or another Heat attack connect; Soulcage and Maliris are reported sources.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Freeze", group: "detrimental", method: "If tracking Steiner or Marcus, an early route is to let Black Waltz 3 apply Freeze during the Disc II Summit Station rematch. TrueAchievements also lists Kraken, Chimera in Memoria, and Wraith in Mt. Gulug as later sources. PlayStationTrophies suggests Steiner's Ice Brand with Add Status, but does not explain how to apply it to an ally.", confidence: "sourced-route", note: "GameFAQs and Jegged confirm Freeze in the rematch; it prevents action, and a physical hit while it remains active instantly KOs the frozen character. Avoid hitting that target and keep a recovery option ready. The achievement methods are secondary source reports, not gameplay-verified; the Ice Brand/Add Status friendly-target method remains unverified.", sourceIds: [trophyRoute, xboxRoute, statusIndex, "gamefaqs-journey-to-treno-71891", "jegged-summit-station"] },
  { status: "Gradual Petrify", group: "detrimental", method: "Let a Basilisk's Gradual Petrify attack connect in Burmecia, then allow the counter to finish if you also need Petrify.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Petrify", group: "detrimental", method: "Cast Break with Vivi or let a Petrify attack connect.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Stop", group: "detrimental", method: "Cast Stop with Vivi.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Venom", group: "detrimental", method: "Let a Venom attack connect; Whale Zombie, Grand Dragon, and Chimera are reported sources.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndex] },
  { status: "Doom / Death Sentence", group: "detrimental", method: "Let Ash's Doom attack connect in Memoria; Tantarian is another reported source.", confidence: "sourced-route", note: "The PC manual calls this status Death Sentence; GameFAQs labels it Doom.", sourceIds: [trophyRoute, xboxRoute, statusIndex, pcManual] },
  { status: "Critical HP", group: "detrimental", method: "Lower the tracked character's HP until the in-game status display shows Critical HP.", confidence: "candidate-status", note: "GameFAQs includes this condition in its status list; it is absent from the PC manual's status table and the reviewed achievement route lists. Achievement-flag inclusion is unverified.", sourceIds: [statusIndex, pcManual] },
  { status: "KO", group: "detrimental", method: "Allow the tracked character to reach 0 HP, then revive them before leaving battle.", confidence: "candidate-status", note: "GameFAQs and the PC manual classify KO as a status effect, but the reviewed achievement route lists do not call it out separately. Achievement-flag inclusion is unverified.", sourceIds: [statusIndex, pcManual] },
];

export const aCleanBillStatusChecklist: AchievementStatusChecklistItem[] = entries.map((entry) => ({
  ...entry,
  id: `achievement.status.a-clean-bill-of-health.${entry.status.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
}));
