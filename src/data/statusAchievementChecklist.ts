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
const statusIndexSourceId = "gamefaqs-status-effects-71891";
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
  { status: "Darkness", group: "detrimental", method: "Cast Blind with Dagger or Eiko.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Silence", group: "detrimental", method: "Cast Silence with Dagger or Eiko.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Poison", group: "detrimental", method: "Cast Poison or Bio with Vivi.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Trouble", group: "detrimental", method: "Use Zidane's Annoy skill; Gladius and Sargatanas teach it.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Sleep", group: "detrimental", method: "Cast Sleep with Vivi.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Slow", group: "detrimental", method: "Cast Slow with Vivi.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Mini", group: "detrimental", method: "Cast Mini with Dagger or Eiko.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Virus", group: "detrimental", method: "Let a Virus attack land from Meltigemini or Chimera.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Zombie", group: "detrimental", method: "Let a Zombie attack, such as Whale Zombie's Zombie Powder, land.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Berserk", group: "detrimental", method: "Cast Berserk with Dagger or use Freya's Luna.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Confuse", group: "detrimental", method: "Cast Confuse with Dagger or Eiko.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Heat", group: "detrimental", method: "Let Mustard Bomb or another Heat attack land from Soulcage or Maliris.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Freeze", group: "detrimental", method: "If you are tracking Steiner or Marcus, let Black Waltz 3 cast Freeze during the Disc II Summit Station rematch. Later options include Kraken, Chimera in Memoria, and Wraith in Mount Gulug.", confidence: "sourced-route", note: "Freeze prevents the affected character from acting, and any physical hit while it remains active instantly KOs them. Avoid attacking the frozen ally and keep a recovery option ready.", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId, "gamefaqs-journey-to-treno-71891", "jegged-summit-station"] },
  { status: "Gradual Petrify", group: "detrimental", method: "Let a Basilisk's Gradual Petrify attack connect in Burmecia, then allow the counter to finish if you also need Petrify.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Petrify", group: "detrimental", method: "Cast Break with Vivi or let a Petrify attack connect.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Stop", group: "detrimental", method: "Cast Stop with Vivi.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Venom", group: "detrimental", method: "Let a Venom attack land from Whale Zombie, Grand Dragon, or Chimera.", confidence: "sourced-route", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId] },
  { status: "Doom / Death Sentence", group: "detrimental", method: "Let Ash's Doom attack land in Memoria, or take Doom from Tantarian.", confidence: "sourced-route", note: "This status is also labeled Death Sentence in some versions.", sourceIds: [trophyRoute, xboxRoute, statusIndexSourceId, pcManual] },
  { status: "Critical HP", group: "detrimental", method: "Lower the tracked character's HP until the in-game status display shows Critical HP.", confidence: "candidate-status", note: "Derived HP state rather than an independently stackable status flag — do not rely on it alone for the achievement.", sourceIds: [statusIndexSourceId, pcManual] },
  { status: "KO", group: "detrimental", method: "Allow the tracked character to reach 0 HP, then revive them before leaving battle.", confidence: "candidate-status", note: "Derived HP state rather than an independently stackable status flag — do not rely on it alone for the achievement.", sourceIds: [statusIndexSourceId, pcManual] },
];

export const aCleanBillStatusChecklist: AchievementStatusChecklistItem[] = entries.map((entry) => ({
  ...entry,
  id: `achievement.status.a-clean-bill-of-health.${entry.status.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
}));
