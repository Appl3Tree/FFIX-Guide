import type { ChapterPreparationGuidance } from "./guide.ts";

export const ralvuimagoPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Ralvuimago's Level 18 is the enemy stat, not a recommended party level. The reviewed normal-route and boss guides do not give a standard party-level target.",
  difficultyAssessment: "Take your time and heal between attacks.",
  optionalGrinding: "No extra grinding is required by the reviewed normal-route guides, and the return ride moves directly into this boss. The earlier outbound Gargan Roo visit has an optional Crawler grind opportunity; it is a separate stop with a different party, not a required level target.",
  setupAdvice: "Use the control handoff after the castle party split to check Zidane, Dagger, and Vivi's equipment and bring Remedies for Mini. Dagger can use group Cure; Vivi's Blizzara exploits Ice weakness, and Slow can create steal turns. While Ralvuimago is compact, steal or heal and avoid damaging actions; sources differ on whether all damage or only physical hits trigger Earth Power, so save Blizzara for the open phase. Prioritize Oak Staff if Vivi still needs Bio.",
  confidence: "partial",
  sourceIds: ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle", "gamerguides-alexandria-castle-2", "elitegrindlab-gargan-roo", "cavesofnarshe-enemies", "rpgclassics-bestiary-n-s", "gamefaqs-boss-guide-31490", "kamigame-ralvuimago", "gamefaqs-treno-71891"],
};

export const garganRooLevelingPreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 12, max: 13 },
  suggestedLevelSubject: "Dagger, Steiner, and Marcus at this checkpoint (basis unspecified)",
  levelRationale: "The current Gargan Roo party may be behind Zidane and the others and calls Lv. 12–13 a good stopping point. The page does not say whether the number is an average or a target for each member.",
  optionalGrinding: "No extra battles are required. If you want the optional EXP, the two-Crawler formation as the area's best experience encounter; stop near the suggested range or skip the grind. Do not add these battles to an Excalibur II or low-EXP route without checking that route's own budget.",
  setupAdvice: "Use Mochos to save and restore the party before grinding. This checkpoint's active group is Dagger, Steiner, and Marcus; equip Antibody on Dagger and Steiner if available before the one-time Ralvurahva encounter.",
  confidence: "partial",
  sourceIds: ["gamerguides-gargan-roo", "gamefaqs-treno-71891", "gamefaqs-perfect-game-41181"],
};

export const meltigeminiPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Meltigemini's Level 42 is the boss's stat, not a party-level target. None is set here.",
  difficultyAssessment: "",
  optionalGrinding: "No consistent numeric grind target is supported. To level in Mount Gulug if the party is below about Level 35. The boss's Level 42 is not the party target.",
  setupAdvice: "Choose the other three party members before the story transition: Vivi leaves and Eiko is forced in. Equip Antibody to block Poison and Venom, and carry Vaccines for Viral Smoke's Virus; Antibody does not prevent Virus, which the PS1 guides say blocks AP from the fight. Keep Eiko ready to heal, or use Quina's White Wind if available; Shell or Regen can help. Devil Killer benefits physical attackers, and Mini may sharply reduce the boss's damage if it lands. Holy or non-elemental attacks are the safe damage advice: Fire is called a weakness by several route references but is listed as absorbed in one PlayStation enemy table. Steal while the party is stable; prioritize Golden Hairpin if desired and do not spend too many turns on the later-recoverable armor.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "elitegrindlab-mount-gulug", "gamefaqs-boss-guide-31490", "gamefaqs-walkthrough-gbness-26505", "kamigame-meltigemini"],
};

export const valiaPiraPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Valia Pira's Level 36 is the boss's stat, not a party-level target. The notes and boss sources do not set a normal-party level recommendation.",
  difficultyAssessment: "",
  optionalGrinding: "No notes gives a party-level target or a grinding quota. Collecting the six bloodstones directly removes the boss's opening enhancements; treat extra leveling as optional if the remaining fight still feels difficult.",
  setupAdvice: "Before lighting the final candle, collect all six bloodstones: each disables one opening enhancement, including the all-element nullification. Use Mogsam's Tent/save checkpoint, equip Body Temp against Heat and Freeze, and consider magic defense or status protection. Valia Pira is a magic-only caster; Reflect or Eiko's Carbuncle can turn its spells back on it. Zidane is at Oeilvert, and the boss has no stealable item. If Quina knows Magic Hammer or Osmose, draining its MP to zero also ends the fight. Wind is supported by the boss tables, while Water weakness; choose Wind, Holy, or other reliable damage instead of depending on Water. Level 36 is the enemy stat, not a party target.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-desert-palace-71891", "jegged-returning-desert-palace", "flactem-desert-palace", "elitegrindlab-desert-palace", "gamefaqs-monster-list-20490", "gamefaqs-boss-guide-31490"],
};

export const arkPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Ark's Level 38 is its enemy stat, not a party-level requirement. Party members around Lv. 30 are enough for a stable fight; an older PlayStation every character at Lv. 30 or higher and reports its own team at Lv. 30–34. 35–40, but its page also reports Ark at enemy Level 40 and recommends Flare/Meteor despite Oeilvert's anti-magic seal; treat its numeric advice as an uncorroborated outlier and exclude it from the benchmark.",
  difficultyAssessment: "",
  optionalGrinding: "Optional leveling inside Oeilvert if the party is below about Lv. 30+ advice is one route's benchmark, not a universal threshold. Optional Forgotten Continent encounters before entering Oeilvert can also provide EXP; preserve the chosen Excalibur II timer and EXP plan rather than adding an unbudgeted grind.",
  setupAdvice: "Before triggering the elevator fight, save and use Mooel's Tent. Equip Clear Headed on every active character if available; Bird Killer and Wind-reducing equipment are optional support. Oeilvert's anti-magic seal prevents ordinary spell healing, so stock Hi-Potions and Phoenix Downs and plan physical attacks; Freya's Reis's Wind or Amarant's Chakra can help if those characters are present. Photon leaves one target at 1 HP, Whirlwind adds Float before Wind damage, and Propeller Wind causes Confuse. Zidane can attempt the one-time steals, but stop if survival is at risk; the Power Vest is also in an Oeilvert chest and Holy Lance has later shop recovery.",
  confidence: "partial",
  sourceIds: ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert", "gamefaqs-enemy-list-71891", "gamefaqs-boss-guide-31490", "gamefaqs-ark-prep-29957", "kamigame-ark", "game-dog-ark-boss", "gamerguides-oeilvert"],
};

export const trenoGriffinPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 16 is the arena Griffin's enemy stat, not a party target. The reviewedthis first Knight's House stage in Disc II.",
  difficultyAssessment: "Steiner's recommended equipment makes the fight fairly easy, even at lower levels, while Aero/Aera can still win the duel and a loss may take a few tries.",
  optionalGrinding: "No notes establishes a required party level. Do not grind solely to match the enemy's Level 16 stat: the older Steiner 15–16 benchmark is optional, and the recommended setup can win in two or three hits at lower levels. To heal and retry after a loss while Treno is still at this arena stage; leaving the city advances the ladder and permanently closes the Griffin fight.",
  setupAdvice: "Only Steiner or Dagger can enter this Disc II solo duel—choose Steiner and equip Blood Sword for HP drain, Gold Choker to halve Wind damage, and Bird Killer for extra damage. If available, MP Attack or Counter from Power Belt can speed up the fight; Auto-Reflect does not block Aero or Aera. Prepare healing items because one character fights alone; the fixed victory reward is the Tonberry Card.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-weapon-shop-monsters-71891", "gamefaqs-boss-guide-37182", "jegged-treno", "elitegrindlab-treno", "rpgclassics-treno-monsters", "vgr-no-spoiler-walkthrough"],
};

export const earthGuardianPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 54 is the boss's stat. This profile does not infer one. The Earth Shrine encounter pairs Zidane and Quina regardless of the earlier active-party choice.",
  optionalGrinding: "No notes prescribes extra battles or a grind target. Complete any desired optional errands while the full party is available before entering the shrines; Earth Guardian awards 0 EXP, and Excalibur II runs should follow their separate timer and encounter plan.",
  setupAdvice: "After Ipsen, restore normal weapons and equip Quina for support. Before entering Earth Shrine, protect Zidane and Quina with Gaia Gear, Circlet, Feather Boots, or Auto-Float where available; Auto-Reflect can blunt the -ga spells if learned. Equip Insomniac if using Quina's Night, and Devil Killer on Zidane if learned. Bring Quina's White Wind, Mighty Guard, and Bad Breath if learned; Magic Hammer can disrupt the -ga spells when Auto-Reflect is unavailable. In combat, use Bad Breath to try for Darkness, Mini, or Slow, then Night with Insomniac if Sleep control helps, while Zidane attempts the Avenger and Rubber Suit steals. Heal and protect against Earthquake and strong magic; after the selected steals, use Wind or Holy, avoid Earth (absorbed), and let Quina Eat once the boss is weakened if she still needs Earth Shake.",
  confidence: "partial",
  sourceIds: ["gamefaqs-breaking-the-seal-71891", "jegged-four-shrines-terra"],
};

export const blackWaltz2PreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 5, max: 6 },
  levelRationale: "Party Lv. 5–6 or higher as an HP buffer for Black Waltz 2's party-wide Fira. This is one Japanese source with no identified build or platform. The range is optional guidance, not a minimum or cap.",
  difficultyAssessment: "This four-character fight has unusual party targeting: Dagger is ignored while another ally is alive, but if she is left alone Black Waltz 2 can put her to Sleep and end the fight. Fira arrives as a threshold attack, and Vivi's spells can draw stronger counters.",
  optionalGrinding: "No notes requires extra grinding or gives a fixed battle count. The Lv. 5–6+ suggestion is an optional HP benchmark; if following the PlayStation Excalibur II route, keep its encounter and EXP plan instead of adding unbudgeted fights.",
  setupAdvice: "Before leaving Observatory Mountain, equip Steiner with strong available gear and Bird Killer if learned. Use Zidane to attempt the Steepled Hat and Leather Plate steals; the listed success rates vary by source. Have Dagger heal the other three with Cure, keep the male party members healthy before Fira, and use physical attacks or Steiner's Sword Magic if Vivi's Black Magic is drawing the stronger -ara counters. Avoid Fire-weak Silk Shirts on the men if possible.",
  confidence: "partial",
  sourceIds: ["gamefaqs-dali-71891", "jegged-dali", "gamerguides-dali", "kamigame-dali-black-waltz-2", "gamefaqs-optional-route-47344"],
};

export const hadesPreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 60, max: 70 },
  suggestedLevelSubject: "the party",
  levelRationale: "Party Level 60–70; average party Level 60+, and Level 60+ while emphasizing countermeasure equipment over level. It is not a requirement or proven minimum. Abilities can compensate for lower levels. Only qualitative advice for Hades to use a reasonably well-trained party; its nearby Level 60 warning applies to Yadis (Ozma), not Hades.",
  difficultyAssessment: "Hades is optional and can be attempted after the nearby save. Its countdown leads to Curse or Doomsday; Doomsday deals heavy Shadow damage and heals Hades for 9,999 HP.",
  optionalGrinding: "The Level 60–70 range is optional. Grinding in Memoria if below 60; countermeasure equipment matters more than level, and abilities can compensate for lower levels. If desired, raise levels in Memoria before the fight; save and heal at the nearby orb first.",
  setupAdvice: "Use equipment that nullifies or absorbs Shadow. A Japanese status-resistance abilities, the back row against physical attacks, and Holy damage. Body Temp blocks Freeze and Heat. Slow is a listed vulnerability, and status protection helps against Curse. Bring Zidane if you want the Reflect Ring, Running Shoes, Battle Boots, or Robe of Lords steals; finish selected steals before defeating Hades.",
  confidence: "partial",
  sourceIds: ["gamefaqs-master-synthesist-71891", "rpgclassics-memoria", "gamefaqs-final-preparations-71891", "cavesofnarshe-hades", "ffonline-hades-optional-boss", "game8-jp-hades", "kamigame-hades", "game-dog-leveling-guide", "icksmehl-boss-guide-part-4"],
};

export const krakenMemoriaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 72 is Kraken's enemy stat, not a party-level target. 55,536 HP and 59,496 HP; both values.",
  difficultyAssessment: "The body and two tentacles create several attack sources. Water-gun and Waterga pressure the party, while Freeze can shatter a character struck by a physical attack.",
  optionalGrinding: "No notes sets a Kraken party-level target or recommends extra grinding. The route provides a save and Tent before the one-time guardian encounter.",
  setupAdvice: "Equip Water resistance or absorption, Body Temp against Freeze, and Bright Eyes against Ink's Darkness. Zidane can steal Genji Helmet, Wizard Rod, and Glutton's Robe; use Master Thief if learned. Slow is an option, then use Lightning against Kraken's weakness. Avoid Lightning that strikes the body and both tentacles at once because the route warns it can trigger a Waterga counter.",
  confidence: "partial",
  sourceIds: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon", "gamerguides-memoria-kraken"],
};

export const malirisMemoriaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 72 is Maliris's enemy stat, not a party-level target. 56,497 HP and 59,497 HP; both values.",
  difficultyAssessment: "Fire attacks and Mustard Bomb's lethal Heat status demand prevention, and Raining Swords hits the party as Maliris is defeated.",
  optionalGrinding: "No notes sets a Maliris party-level target or recommends extra grinding. Prepare from the preceding Memoria rooms and restore HP at the available save point.",
  setupAdvice: "Equip Fire resistance or absorption and Body Temp. Keep HP high before the final hit because Raining Swords follows the defeat. Zidane can attempt Genji Armor, Ultima Sword, and Masamune while Soul Blade with Ultima Weapon inflicts Sleep. Use Ice to exploit Maliris's weakness; Fire is absorbed.",
  confidence: "partial",
  sourceIds: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon"],
};

export const tiamatMemoriaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 72 is Tiamat's enemy stat, not a party-level target. 56,497 HP and 59,494 HP; both values.",
  difficultyAssessment: "Tiamat can Float the party and remove a floating character with Snort if that character is attacked; Fire and Wind attacks add equipment and status pressure.",
  optionalGrinding: "No notes sets a Tiamat party-level target or recommends extra grinding. Finish party setup before climbing from the nearby save point into this one-time guardian fight.",
  setupAdvice: "Equip Wind and Fire protection, Body Temp for Heat, and Loudmouth if available. Zidane can use Master Thief and steal Blood Sword, Feather Boots, and Grand Helm while the guardian is asleep. Use Sleep or Slow, and do not attack a floating character; wait for Float to end or use Dispel before attacking. Use Ice and avoid Wind because Tiamat absorbs it.",
  confidence: "partial",
  sourceIds: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon"],
};

export const lichMemoriaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 71 is not a party-level target.",
  difficultyAssessment: "LV5 Death threatens characters whose levels are divisible by five, while Death, Doom, Stop, Venom, and Earth attacks add status and survival risks.",
  optionalGrinding: "No notes sets a Lich party-level target or recommends extra grinding. Check current levels and equip the available protections before entering the Gate to Space.",
  setupAdvice: "Avoid bringing a character at a level divisible by five if possible, and equip Locomotion, Antibody, Devil Killer, and Float or Earth protection. Bring Zidane for Genji Gloves, Siren's Flute, and Black Robe. Use Slow and Fire, Wind, or Holy damage; avoid Doomsday because Lich absorbs Earth and halves Shadow damage while hitting unprotected allies.",
  confidence: "partial",
  sourceIds: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon"],
};

export const deathguisePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 74 is not a party-level target.",
  difficultyAssessment: "Deathguise opens with heavy party-wide Meteor, alternates physical and magical attacks by form, and can use LV5 Death on characters whose levels are multiples of five.",
  optionalGrinding: "No notes sets a Deathguise party-level target or recommends extra grinding. Check current levels and complete setup at the Crystal World save point before entering the one-way portal.",
  setupAdvice: "Equip Wind protection and keep HP high after the opening Meteor. Avoid characters at levels divisible by five if practical, or protect against LV5 Death. Bring Zidane for Elixir, Black Belt, and Duel Claws; Sleep and Slow can control the fight. Ice or Wind exploits the weakness, and Devil Killer, Auto-Haste, Auto-Regen, and Auto-Life are optional ability choices.",
  confidence: "partial",
  sourceIds: ["gamefaqs-memoria-71891", "jegged-crystal-world", "rpgclassics-memoria"],
};

export const antlionPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 16 is an enemy stat for Antlion, not a party-level target.",
  difficultyAssessment: "",
  optionalGrinding: "There is no numeric grind target. Use optional Cleyra Trunk encounters for desired Blue Magic or ability AP only if useful. The Excalibur II route has a separate timed and low-EXP plan; follow it instead of applying standard-route grinding advice.",
  setupAdvice: "The active party is Zidane, Freya, Vivi, and Quina; Dagger is absent, so use items or Quina's learned support magic instead of her White Magic. Carry Phoenix Downs, Remedies or Angel's Snack for Sandstorm Darkness, and Annoyntments for Trouble. Remove Counter if equipped, favor Vivi's Ice magic, and avoid Water because Antlion absorbs it. Before the sequence, heal promptly after Sandstorm's party-wide HP reduction and Darkness. Slow or Sleep can help during steals; avoid waking a sleeping Antlion with physical attacks. White Wind helps restore HP if learned. Zidane may try the three one-time steals.",
  confidence: "partial",
  sourceIds: ["gamefaqs-cleyra-71891", "jegged-cleyra", "gamerguides-cleyra", "elitegrindlab-cleyra", "cavesofnarshe-enemies", "gamefaqs-boss-guide-31490", "kamigame-antlion", "gamefaqs-perfect-game-41181"],
};

export const maskedManPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 1 is the Masked Man's enemy stat, not a party target; the notes make no party-level recommendation for this scripted opening fight.",
  difficultyAssessment: "The fight is fairly easy and Baku does little damage, sometimes tripping and missing a turn. An older Cinna can take a stronger hit.",
  optionalGrinding: "There is no pre-fight battle or required grind before the opening encounter.",
  setupAdvice: "Before lighting the candle, collect 47 Gil and the Potion; naming Zidane starts the fight. Zidane, Blank, Cinna, and Marcus all have Steal, so take Potion, Wrist, and Mage Masher before attacking; prioritize Mage Masher as Zidane's early weapon upgrade. Baku uses weak physical attacks and can trip with Ow, losing his turn. Use the Potion if anyone is in danger. HP: current route tables list 188, while an older 160, so finish by the steals rather than a planned damage count.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-alexandria-71891", "gamefaqs-alexandria-79143", "jegged-prima-vista", "rpgclassics-primavista", "gamefaqs-walkthrough-15690"],
};

export const crashSiteBakuPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 2 is Baku's enemy stat.",
  difficultyAssessment: "The duel as straightforward, with weak physical hits and occasional trips or misses.",
  optionalGrinding: "Baku awards 0 EXP, AP, and Gil, so this victory does not level the party; keep low-level and timed-route rules separate.",
  setupAdvice: "Before speaking to Baku, take the Potion from the chest in his room and equip Mage Masher if Zidane still has the copy from the opening fight. Only Zidane fights. Try the Hi-Potion and Iron Sword steals before attacking; the sword is useful for Steiner. Baku's physical attacks deal about 25–35 damage, but he may trip and lose a turn. Use a Potion before Zidane falls below roughly 60 HP. Fire is listed as a weakness, but the solo route has no Fire caster.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-evil-forest-71891", "jegged-evil-forest", "rpgclassics-bestiary-a-c", "vgkami-evil-forest", "gamefaqs-walkthrough-15690"],
};

export const prisonCageSequencePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Both Prison Cage forms are Level 2 enemy entries, not party-level recommendations. Notes set no player-level target, and the second fight begins immediately after the first.",
  optionalGrinding: "No notes recommends grinding for this scripted rescue sequence. The second form follows without a preparation pause; preserve healing items and watch each captive's HP.",
  setupAdvice: "First fight: Zidane enters Trance, so use Free Energy rather than Tidal Flame, which also hits Garnet. Heal Garnet with a Potion after two Absorbs before another drain can KO her; Trance does not carry to the next fight. The second capture starts immediately with no setup pause. Vivi automatically casts Fire while captive; have Zidane try the Common Broadsword and Uncommon Leather Wrist steals while Vivi is safe, but heal after two Absorbs or stop stealing if Vivi is in danger. Either captive's KO causes a Game Over.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-evil-forest-71891", "jegged-evil-forest"],
};

export const iceCavernBossPreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 4, max: 5 },
  suggestedLevelSubject: "Zidane only",
  levelRationale: "The Lv. 4–5 range is optional comfort guidance for Zidane in this solo fight, not a minimum or a shared-party target. 5 or higher. 4 Zidane and Lv. 3 support characters, while saying lower levels can still win.",
  difficultyAssessment: "Zidane fights alone against both bosses. Black Waltz 1 can heal or resummon Sealion if left alive; Sealion's changing orb signals stronger attacks. The exact spell timing within its phases differs between route sources.",
  optionalGrinding: "No reviewed completion route requires extra battles before the waterfall. In the standard route, any extra encounter is optional. The PlayStation Excalibur II route allows two or three quick Ice Cavern encounters, says this is not a grinding challenge, and has its own timer and EXP plan; follow that plan if selected.",
  setupAdvice: "Save with Mois, use a Tent if needed, restore Zidane, equip his best available weapon and armor, and bring Potions. Before ending this one-time fight, steal Black Waltz 1's Remedy and Silk Shirt, then Sealion's Ether and Mythril Dagger; prioritize the dagger if Zidane still needs Bandit. Defeat Black Waltz 1 first because it can heal or resummon Sealion, then finish Sealion with Fire or Slow. Keep Zidane healed and use Tidal Flame after the important steals if Trance activates. A Silk Shirt can reduce Sealion's Wing damage but makes Zidane weak to Black Waltz 1's Fire.",
  confidence: "partial",
  sourceIds: ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern", "rpgclassics-ice-cavern", "gamefaqs-ice-cavern-79143", "kamigame-ice-cavern-boss"],
};

export const plantBrainPreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 3, max: 5 },
  levelRationale: "The 4–5 suggestion is specific to that challenge route.",
  optionalGrinding: "Monty's spring restores HP and MP for free, so a short grind is available if the fight feels risky. It is not needed for story progress. The original PlayStation Excalibur II route targets zero random encounters and has its own EXP plan; follow that route instead of adding unbudgeted fights.",
  setupAdvice: "Use the last spring to heal fully and save, then equip the party: Zidane, Steiner, and Vivi start the fight, and Blank joins during it. Use Vivi's Fire and Steiner's Fire Sword against Plant Brain's weakness. Keep Eye Drops ready for Pollen's Darkness and consider Silk Shirts or Rubber Helm against Thunder. Zidane can attempt the one-time Eye Drops and Iron Helm steals; no exact Blank join threshold is established.",
  confidence: "partial",
  sourceIds: ["gamefaqs-evil-forest-71891", "jegged-evil-forest", "vgkami-evil-forest", "gamefaqs-no-equipment-29826", "gamefaqs-perfect-game-41181"],
};

export const burmeciaBeatrixPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Beatrix's enemy stats: Level 14, 3,630 HP, and 3,467 MP, while Level 16, 3,360 HP, and 3,367 MP. These are not party-level targets.",
  difficultyAssessment: "Beatrix is tough. The other reviewed normal routes do not provide a comparable difficulty rating.",
  optionalGrinding: "The reviewed normal-route sources do not prescribe a party-level target or grinding quota. This is a short scripted survival-and-steal encounter, so optional leveling is only for players who want extra room to recover from her attacks.",
  setupAdvice: "Rest and save through Atla before approaching the palace. Start in the back row; if already owned, Coral Ring absorbs Thunder Slash and Silk Shirt halves lightning damage. Bring Potions or Hi-Potions and Phoenix Downs, since Shock can knock out a character. Have Vivi try Slow early if he knows it. Use Zidane's turns for the Common Phoenix Down and Uncommon Chain Plate steals first; the Rare Mythril Sword is optional and can be bought later. Heal or revive with the other characters and stop stealing if the party is in danger. The fight ends after Beatrix's tenth turn or at 0 HP, then her finisher leaves the party at 1 HP.",
  confidence: "partial",
  sourceIds: ["gamefaqs-burmecia-71891", "jegged-burmecia", "gamerguides-burmecia", "elitegrindlab-burmecia", "cavesofnarshe-enemies"],
};

export const cargoShipBlackWaltz3PreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "No numeric party target is published here.",
  optionalGrinding: "The Cargo Ship has no random encounters, shop, inn, or save moogle, so any optional leveling or supply check must happen in Dali before boarding. The notes do not require extra encounters or a fixed grind quota.",
  setupAdvice: "Before boarding, check Zidane, Vivi, and Steiner's gear, learned abilities, and healing items; Dagger is not in the battle party. The notes say Vivi starts in Trance and Black Waltz 3 does not counter his magic, so use his spells while Zidane attempts the three steals. Heal through party-wide Thundara when the boss is airborne; physical attacks miss until it lands. The level advice is limited to the boss's Level 7 stat, not a recommended party level.",
  confidence: "partial",
  sourceIds: ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship", "cavesofnarshe-cargo-ship", "elitegrindlab-cargo-ship"],
};

export const gizamalukePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Gizamaluke's Level 16 is the boss stat, not a party target. The PlayStation Single Character Challenge suggests Lv. 15 only for that challenge route.",
  optionalGrinding: "Quina can join before the Grotto, but is optional and can also be recruited after the Disc II Cleyra sequence. The separate PlayStation Excalibur II route uses Quina's Limit Glove while targeting zero random encounters; follow that route's EXP plan instead of applying optional standard-route grinding advice.",
  setupAdvice: "The active party is Zidane, Vivi, and Freya, with Quina only if recruited earlier; Dagger is absent, so plan to heal with Potions or Hi-Potions. Use available Glass Armlets against Water and keep Echo Screens ready for Silent Voice. Vivi's Thunder hits the weakness but can draw a Silence counter; Freya can Jump out of danger while Zidane attempts the one-time steals. The optional Tent tactic may inflict Darkness or Silence, but can fully heal the boss if it fails, so save first and treat it as a gamble.",
  confidence: "partial",
  sourceIds: ["gamefaqs-journey-to-burmecia-71891", "jegged-gizamaluke", "gamefaqs-grotto-south-gate-79143", "gamefaqs-single-character-27398", "gamefaqs-enemy-list-71891", "gamefaqs-abilities-71891", "rpgclassics-gizamaluke", "vgr-no-spoiler-walkthrough", "gamefaqs-perfect-game-41181", "cavesofnarshe-gizamaluke", "ffonline-gizamaluke-boss"],
};

export const necronPreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 60, max: 65 },
  suggestedLevelSubject: "the party",
  levelRationale: "Level 69 and 54,100 HP are Necron's enemy stats, not a party target. Every party member at Level 60–65; an average party level of 60+; and an older PlayStation Level 60+ should suffice. These reports overlap at 60, while only the upper end of 65. Retain it as a scope difference, not a universal minimum.",
  difficultyAssessment: "Necron is one of the game's most difficult fights and identifies Grand Cross as the main danger. It can leave characters near death and inflict many statuses; the immediately following Neutron Ring makes fast recovery important.",
  optionalGrinding: "The Level 60–65 range is optional. Range for every party member; leveling in Memoria if the average is below 60, and the older PlayStation 60+ should suffice. 55–60 without defining the party basis. No notes requires grinding or a fixed party-level target. If you want the extra buffer, level before approaching Kuja; once that sequence begins, there is no return to a save point.",
  setupAdvice: "At the post-Kuja party menu, equip status protection and Fire, Ice, Lightning, and Holy resistance. Choose a party that can heal and recover status; Freya, Eiko, Amarant, and Quina if their abilities are ready, while Dagger or Eiko as the healer. Bring Angel's Snack if Quina knows it and a Magic Tag for Zombie (Magic Tag cures Zombie); Remedies and Angel's Snack do not. After Grand Cross, heal and clear statuses before Neutron Ring. Wind or Holy attacks and Slow can help.",
  confidence: "partial",
  sourceIds: ["gamefaqs-necron-walkthrough-9496", "gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown", "rpgclassics-memoria", "game8-jp-necron", "kamigame-necron", "game-dog-leveling-guide"],
};

export const tranceKujaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 76 is Trance Kuja's enemy stat, not a party-level target.",
  difficultyAssessment: "This is the final one-time sequence. Trance Kuja uses powerful magic and can counter Reflect with Flare Star; published HP reports differ by one point.",
  optionalGrinding: "No notes sets a Trance Kuja party-level target. The story fight can be attempted without completing Final Preparations, though optional side quests may make later battles easier.",
  setupAdvice: "Save and finish party, equipment, and ability setup at the Crystal World orb before approaching Kuja. Include Zidane if you want Ether, White Robe, and Rebirth Ring; these steals close when the sequence advances. Equip the strongest available abilities and elemental protection, keep the party healed near the end, and remove Auto-Reflect to avoid provoking Flare Star. Darkness and Slow are listed vulnerabilities.",
  confidence: "partial",
  sourceIds: ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown", "rpgclassics-memoria"],
};

export const soulcagePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "A level adjustment when more than one active character has such a level; checking levels beforehand. Neither provides a general party target. Level 26 is Soulcage's enemy stat in the notes.",
  difficultyAssessment: "The fight can range from very easy to very difficult depending on strategy.",
  optionalGrinding: "Raise/Life or Phoenix Down provides another way to recover after LV5 Death. The Excalibur II Perfect Game route calls for one specified Dracozombie battle before the platform and runs from other random encounters; keep that route's encounter and EXP budget.",
  setupAdvice: "After the elevator sequence, take the Elixir and Brigandine chests before using the far-left trigger. Check the active party for levels divisible by five and prepare recovery for LV5 Death. Equip Body Temp where learned to prevent Mustard Bomb's Heat; a heated character is KO'd if they act. Zidane can attempt Oak Staff, Magician Cloak, and Brigandine before using Life. Avoid Fire attacks and party Reflect, which can reflect Fira back into the Fire Blades counter; Ice damage returns Soulcage to its normal phase. Sleep, Slow, and Darkness can reduce pressure while Zidane steals.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-enemy-list-71891", "gamefaqs-iifa-tree-71891", "jegged-iifa-tree", "elitegrindlab-iifa-tree", "gamefaqs-boss-guide-31490", "kamigame-soulcage", "gamefaqs-perfect-game-41181"],
};

export const scarletHairPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "None is inferred.",
  difficultyAssessment: "The duel as straightforward.",
  optionalGrinding: "Use the available healing and equipment preparation; treat additional encounters as optional rather than a requirement.",
  setupAdvice: "Before choosing to save Eiko, take Morrison's free healing and equip Zidane with Man Eater and Counter if learned; add Auto-Haste only if it fits the abilities available. Use his best available defensive gear and keep Hi-Potions ready because he fights alone against physical attacks and Counter. If pursuing the one-fight loot, try the Common Ether and Uncommon Poison Knuckles steals before winning; both attempts are chance-based, and both item types have other acquisition routes. Jumping raises evasion but says the fight remains manageable with its recommended setup. Treat the cue as a useful opening, not a guaranteed hit window. Enemy Level 22 is not a party-level recommendation.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-return-to-madain-sari-71891", "jegged-return-to-madain-sari", "gamerguides-revisiting-madain-sari", "rpgclassics-bounty-hunters", "elitegrindlab-madain-sari-eidolon-wall"],
};

export const battleIifaTreePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "The reviewed return-route guides give no numeric party-level target. Mistodon's Level 19 is an enemy stat, not a recommendation for the party.",
  difficultyAssessment: "They emphasize Sleep prevention and Mistodon's undead weakness. Their reports differ on the number and repeatability of the downhill fights, so the full sequence remains only partially established.",
  optionalGrinding: "No mandatory standard-route grind is documented. Leaving the upper root and returning to find more Mistodons, but the scripted story waves cannot be refought or farmed; the Excalibur II route describes a separate downhill random-encounter pool. Direct repeatability, so do not depend on that loop. Follow the separate PlayStation Excalibur II route's encounter and timer plan instead of applying standard-route grinding advice.",
  setupAdvice: "Zidane, Vivi, Eiko, and Amarant as an optional party, not a required lineup (Quina is absent during this Disc II finale). Review the party at Iifa Tree entry, then make the final choice at the upper perch because Dagger leaves during the sequence. Equip Insomniac on active party members who have learned it to prevent Sleep. Attempt desired Hi-Potion and Ore steals before using Life or another fast undead-kill tactic.",
  confidence: "partial",
  sourceIds: ["gamefaqs-battle-iifa-tree-71891", "gamefaqs-wrapping-up-disc-2-79143", "jegged-iifa-tree-revisited", "gamerguides-iifa-tree-2", "elitegrindlab-iifa-tree-revisited"],
};

export const tantarianPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 41 is Tantarian's enemy stat, not a party-level target. The reviewed normal-route sources do not publish a recommended party range; the boss guide instead emphasizes abilities, formation, healing, and waiting for the open-book damage window. No universal level target is inferred.",
  difficultyAssessment: "",
  optionalGrinding: "Do not grind to match the boss's Level 41. If you want the lowest-pressure story opportunity, skip the Disc II library fight while the 30-minute rescue timer is active and use the final Disc III library window after normal progression. The guide sources do not establish a required party level.",
  setupAdvice: "Before the Disc III library fight, save with Mosh and review Zidane, Freya, Vivi, and Amarant. Equip Antibody, Devil Killer, and Counter if available; the boss guide also recommends the back row to reduce physical damage. While CLOSED, Tantarian has high physical defense and attacks with deadly Paper Storm, Edge, and Doom; deal 150–200 total damage to pop the book open, where it only uses harmless Poison (easily blocked by Antibody). Once opened, avoid physical hits (which slam the book shut) while Zidane grabs steals, Freya maintains Reis's Wind, and Vivi burns Tantarian down with magic.",
  confidence: "partial",
  sourceIds: ["gamefaqs-return-to-alexandria-71891", "gamefaqs-trouble-on-home-front-71891", "jegged-return-to-alexandria-castle", "jegged-trouble-on-home-front", "gamerguides-alexandria-castle-2", "rpgclassics-bestiary-t-z", "cavesofnarshe-tantarian", "gamefaqs-boss-guide-31490", "neoseeker-ffix-walkthrough-1816852", "squareenix-tantarian"],
};

export const qualePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 76 is Quale's enemy stat. This optional encounter can trigger whenever the shared frog count reaches 99, including before this section's planned Disc IV timing, so no party-level target is inferred.",
  optionalGrinding: "No reviewed completion route prescribes grinding or a party-level threshold. Stop at 98 frogs, heal and equip the party, then choose when to trigger the final catch; the Disc IV placement is route timing, not a game restriction.",
  setupAdvice: "Before catching frog 99, equip Water-resistant gear, put the party in the back row, and equip learned support such as Antibody, Clear Headed, Loudmouth, and Accuracy+ against Darkness. Give Zidane Bandit and Master Thief if learned. Have Quina ready with Magic Hammer, with Bad Breath or Vivi's Slow as optional control. The catch automatically starts the fight. Let Zidane steal Elixir, Ninja Gear, Glutton's Robe, and the rare Robe of Lords while Quina drains MP; have the other characters Defend or heal. After the selected steals, exploit Lightning and avoid Water, which Quale absorbs.",
  confidence: "partial",
  sourceIds: ["gamefaqs-frog-catching-71891", "elitegrindlab-qus-marsh"],
};

export const zaghnolHuntPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 9 is Zaghnol's Hunt enemy stat, not a party-level recommendation. The examined routes do not give a normal party target; this one-time event is driven by the 12-minute timer, steals, and the selected winner route.",
  difficultyAssessment: "Zaghnol may seem tough but is not especially difficult.",
  optionalGrinding: "Avoid unrelated battles during the 12-minute Festival, since they consume time and affect the score; Level 9 is not a party target.",
  setupAdvice: "Save before starting and decide which mutually exclusive prize this save needs. If learned, equip Zidane with Bandit and Beast Killer; keep healing items ready and use Freya's Jump or healing while Zidane steals. Zaghnol appears in the Business District shop plaza with about 4:30 left; if that screen was already loaded, leave and re-enter after the threshold. Try for Mythril Gloves and Needle Fork before ending the fight, while noting no Hunt steals. Zaghnol is weak to Water and halves Lightning; Heave is a strong physical attack, and Electrocute enables Thunder. For Freya's result, weakening Zaghnol, then having Zidane KO himself so Freya can land the final hit; Zidane usually needs to be KO in most versions. For Vivi's achievement route, KO Zidane and Freya before the timer ends. Winner tactics vary across reports and releases.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-hunt-minigame-71891", "gamefaqs-lindblum-71891", "jegged-lindblum", "gamerguides-lindblum", "cavesofnarshe-hunt-enemies", "cavesofnarshe-hunt-walkthrough"],
};

export const blackWaltz3RematchPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 9 is Black Waltz 3's enemy stat.",
  difficultyAssessment: "The rematch fairly easy, and it is not difficult.",
  optionalGrinding: "No reviewed normal-route source prescribes extra grinding or a party-level target. Use Summit Station's save, shop, and healing stop to prepare; the sources emphasize handling Freeze and keeping Dagger available to heal.",
  setupAdvice: "At Summit Station, save and heal before boarding. Check Dagger's learned healing spells; if she has Shell, cast it on Steiner and Marcus to reduce spell damage. The rematch party is Dagger, Steiner, and Marcus, and Black Waltz 3 does not target Dagger, so use her to heal the others. Freeze prevents actions, and a physical hit while it remains active instantly KOs the frozen character; wait for it to clear or use a Remedy if available, and avoid physical attacks on that target. Darkness/Blind is an optional way to reduce the risk from its physical follow-up. Use Marcus to try for Steepled Hat and Lightning Staff, then Flame Staff if the early copy matters; the three chance-based steals can fail, and Flame Staff is sold at Treno after the fight. If only Dagger remains, the boss attacks itself rather than her.",
  confidence: "partial",
  sourceIds: ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station", "strategywiki-summit-station"],
};

export const laniPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "None is inferred.",
  difficultyAssessment: "Their tactical warnings point to her speed, strong spells, and focus on Dagger.",
  optionalGrinding: "Keep optional encounters or skill-learning detours separate from the chosen Excalibur II timer plan.",
  setupAdvice: "Before the automatic fight after the Armodullahan chase, check Dagger's HP and healing options: Chemist and Auto-Potion on her if available, or Reflect to return targeted spells. If Dagger has Reflect, Quina's White Wind can heal through it; otherwise keep Potions/Hi-Potions accessible. Lani focuses Dagger and turns to Vivi if Dagger is KO'd. Slow reduces her speed and Darkness/Blind hinders her physical attacks; Quina can use Magic Hammer to drain MP if that Blue Magic is already learned. Zidane can work on the one-time Ether, Gladius, and Coral Sword steals, but survival takes priority because each attempt can fail. All three item types have later recovery routes.",
  confidence: "partial",
  sourceIds: ["gamefaqs-journey-to-outer-continent-71891", "jegged-fossil-roo", "gamerguides-fossil-roo", "rpgclassics-fossil-roo", "elitegrindlab-fossil-roo", "gamefaqs-boss-guide-31490"],
};

export const hilgigarsPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Party members at Lv. 21 or higher; Lv. No poison attack is listed). Hilgigars's Level 28 is the enemy's stat, not a party target; no universal minimum is inferred.",
  difficultyAssessment: "Be ready to heal the whole party after Earthquake.",
  optionalGrinding: "Published optional benchmarks differ: party Lv. 21+, while Lv. 25–28 but pairs it with an unsupported poison warning. Treat both as advice, not universal minimums. If following an Excalibur II or low-experience route, keep its own timer and EXP plan rather than assuming either benchmark fits.",
  setupAdvice: "Before climbing toward the boss, use Suzuna's Tent/save service to restore HP/MP and save, then check the party's equipment and healing. Silence can prevent Curaga, Slow reduces Hilgigars's turns, and group-cast Float protects the party from Earthquake. Keep healing available for its physical attacks and Earthquake. Zidane can try the one-time steals while Vivi attacks; Dagger and Eiko can heal or use Float. Fairy Flute is in the Rare slot, so stop stealing if survival is at risk.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path", "gamefaqs-boss-guide-31490", "kamigame-hilgigars", "game-dog-leveling-guide"],
};

export const novaDragonPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 67 as Nova Dragon's enemy stat, not a party-level target.",
  difficultyAssessment: "The one-time fight combines all-party Wind attacks and Tidal Wave's all-party Water damage while Zidane may spend turns stealing. Wind and Water protection helps keep the party stable through the steal attempts.",
  optionalGrinding: "No notes sets a Nova Dragon party-level target or prescribes extra grinding. Finish party, equipment, and ability setup at the Invincible before entering the purple orb.",
  setupAdvice: "Prioritize Wind reduction, then Water resistance. Ribbons absorb both elements and Protect Rings reduce elemental damage by 50%. Equip Zidane with Master Thief if learned; if Grand Armor is needed and no Mythril Sword was retained for the conditional synthesis route, attempt the one-time steal before defeating the dragon. Sleep is useful during steals, including Soul Blade with Ultima Weapon; Silence, Darkness, and Slow are other listed vulnerabilities. If using Silence, keep Wind protection equipped because it may shift the boss toward Shockwave and Psychokinesis. Ice attacks and Bird Killer are optional damage choices; avoid Earth because it is nullified.",
  confidence: "partial",
  sourceIds: ["gamefaqs-second-battle-iifa-tree-71891", "jegged-memoria-nova-dragon"],
};

export const ozmaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Ozma's Level 99 is its enemy stat, not a party target. 80–90 or higher. No universal range is inferred.",
  difficultyAssessment: "",
  optionalGrinding: "Complete Friendly Creatures and prepare equipment, abilities, and healing before choosing to grind. If you want more experience, the separate Final Preparations route lists Grand Dragons, Memoria, and Yans; equip stat-growth gear before gaining levels, and treat the especially dangerous Yans as a higher-risk option.",
  setupAdvice: "Complete Friendly Creatures first if possible: it enables ordinary physical attacks and changes Ozma's Shadow affinity, though Long Reach or a racket can still hit it without the quest. Save and restore HP/MP before engaging. Bring Zidane with Master Thief and Bandit for the selected steals; use a reliable group healer such as Eiko and Quina's Angel's Snack or Auto-Life if learned. Prioritize Auto-Haste, Auto-Regen, Auto-Life, Clear Headed, and Antibody where available, and carry Remedies and revival items. For Shadow and Holy, choose the linked source's absorb/nullify setup deliberately; the guides trade party safety against keeping elemental moves in Ozma's available attack pool.",
  confidence: "partial",
  sourceIds: ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "gamefaqs-final-preparations-71891", "gamefaqs-boss-guide-31490", "cavesofnarshe-ozma", "rpgclassics-ozma"],
};

export const trenoCatoblepasChallengePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "",
  optionalGrinding: "This is an optional, one-time challenge during the Disc III Treno visit; no notes recommends extra grinding. Use the town's save and shops to prepare before accepting it, and keep any Excalibur II or low-EXP route plan separate.",
  setupAdvice: "Jelly to protect against Petrify and Beast Killer for extra damage. A Coral Ring, Auto-Reflect, or Auto-Float can help against the challenge's Thunder and Earth attacks. Zidane can attempt the listed Soft, Hi-Potion, Phoenix Pinion, and Ether steals, but protect and heal him before spending turns on optional steals. Level 32 and 3,727 HP for this enemy; no party-level target or arena steal rates are established. The shopkeeper pays 15,000 Gil after victory.",
  confidence: "partial",
  sourceIds: ["gamefaqs-card-tournament-71891", "flactem-disc-3-treno", "elitegrindlab-treno", "ffwiki-catoblepas"],
};

export const trenoBehemothChallengePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Do not use another Behemoth form as a stat or party-level substitute.",
  optionalGrinding: "No notes sets a party-level target or recommends grinding for this optional arena reward. The Circlet is a fixed reward; use the existing objective to track the supported Dragon Lady character condition.",
  setupAdvice: "Restore the party and save before entering Treno's Weapon Shop. The Disc IV form replaces the earlier Amdusias arena stage. Level 71 and 24,123 HP; the arena gives no EXP, AP, or Gil beyond the fixed prize, while 53,168 EXP. The fixed Circlet reward is not an item drop.",
  confidence: "partial",
  sourceIds: ["gamefaqs-return-to-gaia-71891", "gamefaqs-weapon-shop-monsters-71891", "elitegrindlab-treno", "ffwiki-behemoth"],
};

export const trenoAmdusiasChallengePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "The Pandemonium story encounter remains a separate form.",
  difficultyAssessment: "",
  optionalGrinding: "No notes gives a party-level target or recommends grinding for this optional arena reward. The Running Shoes item has a separate Quan's Dwelling pickup, so the Amdusias reward is optional; challenge it before the Shimmering Island transition if you want this copy.",
  setupAdvice: "If Sargatanas is already available, equipping it on Zidane and using Soul Blade to Petrify Amdusias. The same guide lists the Tent trick, Dagger's single-target Silence or Blind, and Quina's Bad Breath as status-control alternatives. Heal and save in town before entering the Weapon Shop. No arena steal table is supplied, and the Pandemonium encounter remains distinct.",
  confidence: "partial",
  sourceIds: ["gamefaqs-weapon-shop-monsters-71891", "gamefaqs-aerial-exploration-71891", "gamefaqs-shops-71891", "rpgclassics-synthesis", "gamefaqs-preparing-to-leave-71891", "elitegrindlab-treno", "ffwiki-amdusias"],
};

export const shimmeringIslandDeparturePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "The main PlayStation walkthrough gives no party-level target before Shimmering Island.",
  optionalGrinding: "Keep the no-equipment challenge's optional warning separate from a normal playthrough; the route's preparation is primarily about chosen cutoffs, stock, and equipment.",
  setupAdvice: "After Ipsen's Castle, restore Zidane and Quina's regular equipment and reconsider Auto-Reflect and their Magic Stone allocation. Finish the shop, ability, location, Treasure Hunter, and one-time sidequest checks selected for your profile. Keep a reasonable stock of supplies and some Gil, then save before flying to Shimmering Island.",
  confidence: "partial",
  sourceIds: ["gamefaqs-preparing-to-leave-71891", "gamefaqs-no-equipment-29826"],
};
