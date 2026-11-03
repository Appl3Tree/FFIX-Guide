import type { ChapterPreparationGuidance } from "./guide.ts";

export const cargoShipBlackWaltz3PreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "The reviewed original PlayStation GameFAQs route lists Black Waltz 3 at Level 7; that is the boss's own stat, not a party target. Jegged and the other reviewed route sources give tactics but do not establish a normal-route party-level recommendation. No numeric party target is published here.",
  optionalGrinding: "The Cargo Ship has no random encounters, shop, inn, or save moogle, so any optional leveling or supply check must happen in Dali before boarding. The reviewed routes do not require extra encounters or a fixed grind quota.",
  setupAdvice: "Before boarding, check Zidane, Vivi, and Steiner's gear, learned abilities, and healing items; Dagger is not in the battle party. The reviewed routes say Vivi starts in Trance and Black Waltz 3 does not counter his magic, so use his spells while Zidane attempts the three steals. Heal through party-wide Thundara when the boss is airborne; physical attacks miss until it lands. The level advice is limited to the boss's Level 7 stat, not a recommended party level.",
  confidence: "partial",
  sourceIds: ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship", "cavesofnarshe-cargo-ship", "elitegrindlab-cargo-ship"],
};

export const necronPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 69 is Necron's enemy stat, not a party-level target. One older PlayStation GameFAQs walkthrough says Lv. 60+ should suffice, but it does not specify which party members that covers; the single-source benchmark is not a verified minimum or cross-build target. The other reviewed route sources do not publish a numeric party target.",
  difficultyAssessment: "GameFAQs describes Necron as one of the game's most difficult fights and identifies Grand Cross as the main danger. It can leave characters near death and inflict many statuses; the immediately following Neutron Ring makes fast recovery important.",
  optionalGrinding: "No reviewed source requires a fixed grind or a required numeric party-level target. The Lv. 60+ suggestion is an optional benchmark from one older PlayStation walkthrough, with no tested minimum or upper target. Any optional leveling belongs before approaching Kuja; after that sequence begins, there is no return to a save point.",
  setupAdvice: "At the post-Kuja party menu, equip status protection and Fire, Ice, Lightning, and Holy resistance. Choose a party that can heal and recover status; GameFAQs suggests Freya, Eiko, Amarant, and Quina if their abilities are ready, while Jegged recommends Dagger or Eiko as the healer. Bring Angel's Snack if Quina knows it and a Magic Tag for Zombie (Magic Tag cures Zombie); Remedies and Angel's Snack do not. After Grand Cross, heal and clear statuses before Neutron Ring. Wind or Holy attacks and Slow can help.",
  confidence: "partial",
  sourceIds: ["gamefaqs-necron-walkthrough-9496", "gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown", "rpgclassics-memoria"],
};
