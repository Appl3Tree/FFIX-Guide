import type { ChapterPreparationGuidance } from "./guide.ts";

export const ralvuimagoPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Ralvuimago's Level 18 is the enemy stat, not a recommended party level. HP reports conflict sharply: 3,352 from Jegged, Gamer Guides, EliteGrindLab, and Caves of Narshe versus 5,709 from GameFAQs. The reviewed normal-route and boss guides do not give a standard party-level target; GameFAQs' PS1 boss guide calls the fight Fair but does not tie that rating to a level.",
  difficultyAssessment: "One PS1 boss FAQ rates the fight Fair. This is a subjective, single-source label rather than a cross-source or gameplay-tested difficulty rating.",
  optionalGrinding: "No extra grinding is required by the reviewed normal-route guides, and the return ride moves directly into this boss. The earlier outbound Gargan Roo visit has an optional Crawler grind opportunity; it is a separate stop with a different party, not a required level target.",
  setupAdvice: "Use the control handoff after the castle party split to check Zidane, Dagger, and Vivi's equipment and bring Remedies for Mini. Dagger can use group Cure; Vivi's Blizzara exploits Ice weakness, and Slow can create steal turns. While Ralvuimago is compact, steal or heal and avoid damaging actions; sources differ on whether all damage or only physical hits trigger Earth Power, so save Blizzara for the open phase. Prioritize Oak Staff if Vivi still needs Bio.",
  confidence: "partial",
  sourceIds: ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle", "gamerguides-alexandria-castle-2", "elitegrindlab-gargan-roo", "cavesofnarshe-enemies", "rpgclassics-bestiary-n-s", "gamefaqs-boss-guide-31490", "kamigame-ralvuimago", "gamefaqs-treno-71891"],
};

export const garganRooLevelingPreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 12, max: 13 },
  suggestedLevelSubject: "Dagger, Steiner, and Marcus at this checkpoint (basis unspecified)",
  levelRationale: "Gamer Guides says the current Gargan Roo party may be behind Zidane and the others and calls Lv. 12–13 a good stopping point. This is single-source optional advice for Dagger, Steiner, and Marcus at this checkpoint; the page does not say whether the number is an average or a target for each member. It is not a Ralvurahva requirement or a universal chapter threshold, and the guide does not identify behavior by game build.",
  optionalGrinding: "No extra battles are required. If you want the optional EXP, Gamer Guides identifies the two-Crawler formation as the area's best experience encounter; stop near the suggested range or skip the grind. Do not add these battles to an Excalibur II or low-EXP route without checking that route's own budget.",
  setupAdvice: "Use Mochos to save and restore the party before grinding. This checkpoint's active group is Dagger, Steiner, and Marcus; equip Antibody on Dagger and Steiner if available before the one-time Ralvurahva encounter. Keep the optional Marcus stat-growth detour separate: GameFAQs reports that later stat gains transfer but Marcus's level does not, a claim not tested here or confirmed across releases.",
  confidence: "partial",
  sourceIds: ["gamerguides-gargan-roo", "gamefaqs-treno-71891", "gamefaqs-perfect-game-41181"],
};

export const meltigeminiPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Meltigemini's Level 42 is the boss's stat, not a party-level target. Kamigame recommends around party Level 35 as a safe mark, but this is one Japanese guide; the reviewed route references do not establish a universal target, so none is set here.",
  difficultyAssessment: "Gbness labels the fight Hard and Blackestmage calls it Rough. These are subjective PlayStation-guide ratings that differ, not a tested or objective difficulty result.",
  optionalGrinding: "No consistent numeric grind target is supported. Kamigame says to level in Mount Gulug if the party is below about Level 35; treat that as a single-source comfort suggestion, not a requirement. The boss's Level 42 is not the party target.",
  setupAdvice: "Choose the other three party members before the story transition: Vivi leaves and Eiko is forced in. Equip Antibody to block Poison and Venom, and carry Vaccines for Viral Smoke's Virus; Antibody does not prevent Virus, which the PS1 guides say blocks AP from the fight. Keep Eiko ready to heal, or use Quina's White Wind if available; Shell or Regen can help. Devil Killer benefits physical attackers, and Mini may sharply reduce the boss's damage if it lands. Holy or non-elemental attacks are the safe damage advice: Fire is called a weakness by several route references but is listed as absorbed in one PlayStation enemy table. Steal while the party is stable; prioritize Golden Hairpin if desired and do not spend too many turns on the later-recoverable armor.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "elitegrindlab-mount-gulug", "gamefaqs-boss-guide-31490", "gamefaqs-walkthrough-gbness-26505", "kamigame-meltigemini"],
};

export const valiaPiraPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Valia Pira's Level 36 is the boss's stat, not a party-level target; HP reports differ by one point (12,120 from GameFAQs and the older PAL Monster List versus 12,119 from Jegged). The reviewed route and boss sources do not set a normal-party level recommendation.",
  difficultyAssessment: "One PlayStation boss FAQ calls the battle Medium, a subjective single-source label. GameFAQs' route says the difficulty depends heavily on the party and how many bloodstones were collected.",
  optionalGrinding: "No reviewed route gives a party-level target or a grinding quota. Collecting the six bloodstones directly removes the boss's opening enhancements; treat extra leveling as optional if the remaining fight still feels difficult.",
  setupAdvice: "Before lighting the final candle, collect all six bloodstones: each disables one opening enhancement, including the all-element nullification. Use Mogsam's Tent/save checkpoint, equip Body Temp against Heat and Freeze, and consider magic defense or status protection. Valia Pira is a magic-only caster; Reflect or Eiko's Carbuncle can turn its spells back on it. Zidane is at Oeilvert, and the boss has no stealable item. If Quina knows Magic Hammer or Osmose, draining its MP to zero also ends the fight. Wind is supported by the boss tables, while Water weakness is disputed; choose Wind, Holy, or other reliable damage instead of depending on Water. Level 36 is the enemy stat, not a party target.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-desert-palace-71891", "jegged-returning-desert-palace", "flactem-desert-palace", "elitegrindlab-desert-palace", "gamefaqs-monster-list-20490", "gamefaqs-boss-guide-31490"],
};

export const arkPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Ark's Level 38 is its enemy stat, not a party-level requirement. Kamigame says party members around Lv. 30 are enough for a stable fight; an older PlayStation GameFAQs route recommends every character at Lv. 30 or higher and reports its own team at Lv. 30–34. These sources support an optional around-30 benchmark, not a tested minimum or release-wide target. Game Dog states Lv. 35–40, but its page also reports Ark at enemy Level 40 and recommends Flare/Meteor despite Oeilvert's anti-magic seal; treat its numeric advice as an uncorroborated outlier and exclude it from the benchmark. Kamigame does not identify a platform/build, and the GameFAQs page's Switch catalog listing does not establish its build scope.",
  difficultyAssessment: "Published difficulty descriptions are subjective and setup-dependent: GameFAQs' boss guide says equipment changes the fight substantially, Jegged calls it tough, and Gamer Guides says its recommended preparation should make it manageable. None is gameplay-tested here.",
  optionalGrinding: "The reviewed standard routes do not require extra battles or a party-level target. Kamigame suggests optional leveling inside Oeilvert if the party is below about Lv. 30; GameFAQs' Lv. 30+ advice is one route's benchmark, not a universal threshold. Game Dog's higher Lv. 35–40 figure is excluded because the same page conflicts with the cross-checked enemy level and anti-magic rule. Optional Forgotten Continent encounters before entering Oeilvert can also provide EXP; preserve the chosen Excalibur II timer and EXP plan rather than adding an unbudgeted grind.",
  setupAdvice: "Before triggering the elevator fight, save and use Mooel's Tent. Equip Clear Headed on every active character if available; Bird Killer and Wind-reducing equipment are optional support. Oeilvert's anti-magic seal prevents ordinary spell healing, so stock Hi-Potions and Phoenix Downs and plan physical attacks; Freya's Reis's Wind or Amarant's Chakra can help if those characters are present. Photon leaves one target at 1 HP, Whirlwind adds Float before Wind damage, and Propeller Wind causes Confuse. Zidane can attempt the one-time steals, but stop if survival is at risk; the Power Vest is also in an Oeilvert chest and Holy Lance has later shop recovery.",
  confidence: "partial",
  sourceIds: ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert", "gamefaqs-enemy-list-71891", "gamefaqs-boss-guide-31490", "gamefaqs-ark-prep-29957", "kamigame-ark", "game-dog-ark-boss", "gamerguides-oeilvert"],
};

export const trenoGriffinPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 16 is the arena Griffin's enemy stat, not a party target. An older GameFAQs arena guide says a Level 15–16 Steiner can probably win, but this is one optional PlayStation benchmark and that FAQ labels the fight Disc I; the reviewed route sources place this first Knight's House stage in Disc II.",
  difficultyAssessment: "Jegged says Steiner's recommended equipment makes the fight fairly easy, even at lower levels, while VGR warns Aero/Aera can still win the duel and says a loss may take a few tries. These are subjective route assessments, not a tested level threshold.",
  optionalGrinding: "No reviewed route establishes a required party level. Do not grind solely to match the enemy's Level 16 stat: the older Steiner 15–16 benchmark is optional, and Jegged reports the recommended setup can win in two or three hits at lower levels. VGR says to heal and retry after a loss while Treno is still at this arena stage; leaving the city advances the ladder and permanently closes the Griffin fight.",
  setupAdvice: "Choose Steiner when possible and equip Blood Sword for HP drain, Gold Choker to halve Wind damage, and Bird Killer for extra damage. If available, MP Attack or Counter from Power Belt can speed up the fight; Auto-Reflect does not block Aero or Aera. Quina's Twister is an alternative only if she has already learned it. Prepare healing items because one character fights alone; the fixed victory reward is the Tonberry Card.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-weapon-shop-monsters-71891", "gamefaqs-boss-guide-37182", "jegged-treno", "elitegrindlab-treno", "rpgclassics-treno-monsters", "vgr-no-spoiler-walkthrough"],
};

export const earthGuardianPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 54 is the boss's stat. GameFAQs and Jegged provide no normal-party level target, so this profile does not infer one; the Earth Shrine encounter pairs Zidane and Quina regardless of the earlier active-party choice.",
  optionalGrinding: "No reviewed route prescribes extra battles or a grind target. Complete any desired optional errands while the full party is available before entering the shrines; Earth Guardian awards 0 EXP, and Excalibur II runs should follow their separate timer and encounter plan.",
  setupAdvice: "After Ipsen, restore normal weapons and equip Quina for support. Before entering Earth Shrine, protect Zidane and Quina with Gaia Gear, Circlet, Feather Boots, or Auto-Float where available; Auto-Reflect can blunt the -ga spells if learned. Equip Insomniac if using Quina's Night, and Devil Killer on Zidane if learned. Bring Quina's White Wind, Mighty Guard, and Bad Breath if learned; Magic Hammer can disrupt the -ga spells when Auto-Reflect is unavailable. In combat, use Bad Breath to try for Darkness, Mini, or Slow, then Night with Insomniac if Sleep control helps, while Zidane attempts the Avenger and Rubber Suit steals. Heal and protect against Earthquake and strong magic; after the selected steals, use Wind or Holy, avoid Earth (absorbed), and let Quina Eat once the boss is weakened if she still needs Earth Shake.",
  confidence: "partial",
  sourceIds: ["gamefaqs-breaking-the-seal-71891", "jegged-four-shrines-terra"],
};

export const blackWaltz2PreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 5, max: 6 },
  levelRationale: "Kamigame suggests party Lv. 5–6 or higher as an HP buffer for Black Waltz 2's party-wide Fira. This is one Japanese source with no identified build or platform; reviewed original PlayStation route guides list the boss at Lv. 6 but do not set a standard party-level target. The range is optional guidance, not a minimum or cap.",
  difficultyAssessment: "This four-character fight has unusual party targeting: Dagger is ignored while another ally is alive, but if she is left alone Black Waltz 2 can put her to Sleep and end the fight. Fira arrives as a threshold attack, and Vivi's spells can draw stronger counters.",
  optionalGrinding: "No reviewed route requires extra grinding or gives a fixed battle count. The Lv. 5–6+ suggestion is an optional HP benchmark; if following the PlayStation Excalibur II route, keep its encounter and EXP plan instead of adding unbudgeted fights.",
  setupAdvice: "Before leaving Observatory Mountain, equip Steiner with strong available gear and Bird Killer if learned. Use Zidane to attempt the Steepled Hat and Leather Plate steals; the listed success rates vary by source. Have Dagger heal the other three with Cure, keep the male party members healthy before Fira, and use physical attacks or Steiner's Sword Magic if Vivi's Black Magic is drawing the stronger -ara counters. Avoid Fire-weak Silk Shirts on the men if possible.",
  confidence: "partial",
  sourceIds: ["gamefaqs-dali-71891", "jegged-dali", "gamerguides-dali", "kamigame-dali-black-waltz-2", "gamefaqs-optional-route-47344"],
};

export const hadesPreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 60, max: 70 },
  suggestedLevelSubject: "the party",
  levelRationale: "Level 92 is Hades's corroborated enemy stat across GameFAQs, Caves of Narshe, and Final Fantasy Online, not a party target. HP reports conflict: GameFAQs and Final Fantasy Online list 55,535 HP while Caves of Narshe lists 65,535 HP; preserve both pending direct verification. Game8 Japan recommends party Level 60–70; Kamigame says average party Level 60+, and Game Dog lists Level 60+ while emphasizing countermeasure equipment over level. This optional benchmark has a cross-source lower bound; the upper end of 70 comes from Game8 alone. It is not a requirement or proven minimum. Game8 says abilities can compensate for lower levels. Icksmehl gives only qualitative advice for Hades to use a reasonably well-trained party; its nearby Level 60 warning applies to Yadis (Ozma), not Hades. The cited pages do not establish an applicable platform or build.",
  difficultyAssessment: "Hades is optional and can be attempted after the nearby save. Its countdown leads to Curse or Doomsday; Doomsday deals heavy Shadow damage and heals Hades for 9,999 HP.",
  optionalGrinding: "The Level 60–70 range is optional. Kamigame suggests grinding in Memoria if below 60; Game Dog says countermeasure equipment matters more than level, and Game8 says abilities can compensate for lower levels. The reviewed walkthroughs set no required party-level target or grind requirement. If desired, raise levels in Memoria before the fight; save and heal at the nearby orb first.",
  setupAdvice: "Use equipment that nullifies or absorbs Shadow; GameFAQs cautions that halving Shadow damage is not enough. A Japanese Game8 guide recommends status-resistance abilities, the back row against physical attacks, and Holy damage. Body Temp blocks Freeze and Heat. Slow is a listed vulnerability, and status protection helps against Curse. Bring Zidane if you want the Reflect Ring, Running Shoes, Battle Boots, or Robe of Lords steals; finish selected steals before defeating Hades.",
  confidence: "partial",
  sourceIds: ["gamefaqs-master-synthesist-71891", "rpgclassics-memoria", "gamefaqs-final-preparations-71891", "cavesofnarshe-hades", "ffonline-hades-optional-boss", "game8-jp-hades", "kamigame-hades", "game-dog-leveling-guide", "icksmehl-boss-guide-part-4"],
};

export const krakenMemoriaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 72 is Kraken's enemy stat, not a party-level target. GameFAQs reports 55,536 HP and Jegged reports 59,496 HP; both values remain disputed.",
  difficultyAssessment: "The body and two tentacles create several attack sources. Water-gun and Waterga pressure the party, while Freeze can shatter a character struck by a physical attack.",
  optionalGrinding: "No reviewed route sets a Kraken party-level target or recommends extra grinding. The route provides a save and Tent before the one-time guardian encounter.",
  setupAdvice: "Equip Water resistance or absorption, Body Temp against Freeze, and Bright Eyes against Ink's Darkness. Zidane can steal Genji Helmet, Wizard Rod, and Glutton's Robe; use Master Thief if learned. Slow is an option, then use Lightning against Kraken's weakness. Avoid Lightning that strikes the body and both tentacles at once because the route warns it can trigger a Waterga counter.",
  confidence: "partial",
  sourceIds: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon", "gamerguides-memoria-kraken"],
};

export const malirisMemoriaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 72 is Maliris's enemy stat, not a party-level target. GameFAQs reports 56,497 HP and Jegged reports 59,497 HP; both values remain disputed.",
  difficultyAssessment: "Fire attacks and Mustard Bomb's lethal Heat status demand prevention, and Raining Swords hits the party as Maliris is defeated.",
  optionalGrinding: "No reviewed route sets a Maliris party-level target or recommends extra grinding. Prepare from the preceding Memoria rooms and restore HP at the available save point.",
  setupAdvice: "Equip Fire resistance or absorption and Body Temp. Keep HP high before the final hit because Raining Swords follows the defeat. Zidane can attempt Genji Armor, Ultima Sword, and Masamune while Soul Blade with Ultima Weapon inflicts Sleep. Use Ice to exploit Maliris's weakness; Fire is absorbed.",
  confidence: "partial",
  sourceIds: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon"],
};

export const tiamatMemoriaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 72 is Tiamat's enemy stat, not a party-level target. GameFAQs reports 56,497 HP and Jegged reports 59,494 HP; both values remain disputed.",
  difficultyAssessment: "Tiamat can Float the party and remove a floating character with Snort if that character is attacked; Fire and Wind attacks add equipment and status pressure.",
  optionalGrinding: "No reviewed route sets a Tiamat party-level target or recommends extra grinding. Finish party setup before climbing from the nearby save point into this one-time guardian fight.",
  setupAdvice: "Equip Wind and Fire protection, Body Temp for Heat, and Loudmouth if available. Zidane can use Master Thief and steal Blood Sword, Feather Boots, and Grand Helm while the guardian is asleep. Use Sleep or Slow, and do not attack a floating character; wait for Float to end or use Dispel before attacking. Use Ice and avoid Wind because Tiamat absorbs it.",
  confidence: "partial",
  sourceIds: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon"],
};

export const lichMemoriaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 71 and 58,554 HP are cross-checked Lich enemy stats; Level 71 is not a party-level target.",
  difficultyAssessment: "LV5 Death threatens characters whose levels are divisible by five, while Death, Doom, Stop, Venom, and Earth attacks add status and survival risks.",
  optionalGrinding: "No reviewed route sets a Lich party-level target or recommends extra grinding. Check current levels and equip the available protections before entering the Gate to Space.",
  setupAdvice: "Avoid bringing a character at a level divisible by five if possible, and equip Locomotion, Antibody, Devil Killer, and Float or Earth protection. Bring Zidane for Genji Gloves, Siren's Flute, and Black Robe. Use Slow and Fire, Wind, or Holy damage; do not cast Doomsday because Lich absorbs Earth and resists Shadow.",
  confidence: "partial",
  sourceIds: ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon"],
};

export const deathguisePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 74 and 55,535 HP are cross-checked Deathguise enemy stats; Level 74 is not a party-level target.",
  difficultyAssessment: "Deathguise opens with heavy party-wide Meteor, alternates physical and magical attacks by form, and can use LV5 Death on characters whose levels are multiples of five.",
  optionalGrinding: "No reviewed route sets a Deathguise party-level target or recommends extra grinding. Check current levels and complete setup at the Crystal World save point before entering the one-way portal.",
  setupAdvice: "Equip Wind protection and keep HP high after the opening Meteor. Avoid characters at levels divisible by five if practical, or protect against LV5 Death. Bring Zidane for Elixir, Black Belt, and Duel Claws; Sleep and Slow can control the fight. Ice or Wind exploits the weakness, and Devil Killer, Auto-Haste, Auto-Regen, and Auto-Life are optional ability choices.",
  confidence: "partial",
  sourceIds: ["gamefaqs-memoria-71891", "jegged-crystal-world", "rpgclassics-memoria"],
};

export const antlionPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 16 is an enemy stat for Antlion, not a party-level target. The reviewed standard-route and boss guides do not recommend a normal-party level range, so no numeric target is given.",
  difficultyAssessment: "GameFAQs' PlayStation boss guide labels Antlion Tough. This is a subjective single-source rating, not a gameplay-verified difficulty assessment or party-level recommendation.",
  optionalGrinding: "The reviewed standard-route sources do not prescribe extra grinding; there is no numeric grind target. Use optional Cleyra Trunk encounters for desired Blue Magic or ability AP only if useful. The Excalibur II route has a separate timed and low-EXP plan; follow it instead of applying standard-route grinding advice.",
  setupAdvice: "The active party is Zidane, Freya, Vivi, and Quina; Dagger is absent, so use items or Quina's learned support magic instead of her White Magic. Carry Phoenix Downs, Remedies or Angel's Snack for Sandstorm Darkness, and Annoyntments for Trouble. Remove Counter if equipped, favor Vivi's Ice magic, and avoid Water because Antlion absorbs it. Before the sequence, heal promptly after Sandstorm's party-wide HP reduction and Darkness. Slow or Sleep can help during steals; avoid waking a sleeping Antlion with physical attacks. White Wind helps restore HP if learned. Kamigame's Tent tactic is optional, not a guaranteed setup. Zidane may try the three one-time steals.",
  confidence: "partial",
  sourceIds: ["gamefaqs-cleyra-71891", "jegged-cleyra", "gamerguides-cleyra", "elitegrindlab-cleyra", "cavesofnarshe-enemies", "gamefaqs-boss-guide-31490", "kamigame-antlion", "gamefaqs-perfect-game-41181"],
};

export const maskedManPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 1 is the Masked Man's enemy stat, not a party target; the reviewed routes make no party-level recommendation for this scripted opening fight.",
  difficultyAssessment: "Jegged describes the fight as fairly easy and says Baku does little damage, sometimes tripping and missing a turn. This is a subjective route assessment; an older GameFAQs walkthrough says Cinna can take a stronger hit.",
  optionalGrinding: "There is no pre-fight battle or required grind before the opening encounter. The fight awards no EXP or AP, and the guides give no reason to delay it.",
  setupAdvice: "Before lighting the candle, collect 47 Gil and the Potion; naming Zidane starts the fight. Zidane, Blank, Cinna, and Marcus all have Steal, so take Potion, Wrist, and Mage Masher before attacking; prioritize Mage Masher as Zidane's early weapon upgrade. Baku uses weak physical attacks and can trip with Ow, losing his turn. Use the Potion if anyone is in danger. HP is disputed: current route tables list 188, while an older GameFAQs walkthrough lists 160, so finish by the steals rather than a planned damage count.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-alexandria-71891", "gamefaqs-alexandria-79143", "jegged-prima-vista", "rpgclassics-primavista", "gamefaqs-walkthrough-15690"],
};

export const crashSiteBakuPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 2 is Baku's enemy stat. The reviewed standard-route sources give no party-level recommendation for this solo Zidane fight; Jegged's optional Level 3–4 advice is for the later Plant Brain battle, not Baku.",
  difficultyAssessment: "GameFAQs and Jegged describe the duel as straightforward, with weak physical hits and occasional trips or misses. This is a subjective assessment, not a tested level threshold.",
  optionalGrinding: "No reviewed standard source recommends grinding specifically for Baku, and there are no field encounters before this fixed wreckage fight. Baku awards 0 EXP, AP, and Gil, so this victory does not level the party; keep low-level and timed-route rules separate.",
  setupAdvice: "Before speaking to Baku, take the Potion from the chest in his room and equip Mage Masher if Zidane still has the copy from the opening fight. Only Zidane fights. Try the Hi-Potion and Iron Sword steals before attacking; the sword is useful for Steiner. Baku's physical attacks deal about 25–35 damage, but he may trip and lose a turn. Use a Potion before Zidane falls below roughly 60 HP. Fire is listed as a weakness, but the solo route has no Fire caster. The current route tables list 202 HP while an older FAQ estimates about 160; GameFAQs, RPGClassics, and VGKAMI call Iron Sword Uncommon, while Jegged reports Rare at 6% per connected attempt. Do not plan a fixed damage count or steal-turn budget around these source conflicts.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-evil-forest-71891", "jegged-evil-forest", "rpgclassics-bestiary-a-c", "vgkami-evil-forest", "gamefaqs-walkthrough-15690"],
};

export const prisonCageSequencePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Both Prison Cage forms are Level 2 enemy entries, not party-level recommendations. Reviewed routes set no player-level target, and the second fight begins immediately after the first.",
  optionalGrinding: "No reviewed route recommends grinding for this scripted rescue sequence. The second form follows without a preparation pause; preserve healing items and watch each captive's HP.",
  setupAdvice: "First fight: Zidane enters Trance, so use Free Energy rather than Tidal Flame, which also hits Garnet. Heal Garnet with a Potion after two Absorbs before another drain can KO her; Trance does not carry to the next fight. The second capture starts immediately with no setup pause. Vivi automatically casts Fire while captive; have Zidane try the Common Broadsword and Uncommon Leather Wrist steals while Vivi is safe, but heal after two Absorbs or stop stealing if Vivi is in danger. Either captive's KO causes a Game Over. HP reports for the second cage differ: GameFAQs lists 533 and Jegged 513.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-evil-forest-71891", "jegged-evil-forest"],
};

export const iceCavernBossPreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 4, max: 5 },
  suggestedLevelSubject: "Zidane only",
  levelRationale: "The Lv. 4–5 range is optional comfort guidance for Zidane in this solo fight, not a minimum or a shared-party target. Kamigame recommends Lv. 5 or higher; GameFAQs' original PlayStation Excalibur II route suggests Lv. 4 Zidane and Lv. 3 support characters, while saying lower levels can still win. These route and build contexts do not establish a universal minimum or a required level for inactive party members.",
  difficultyAssessment: "Zidane fights alone against both bosses. Black Waltz 1 can heal or resummon Sealion if left alive; Sealion's changing orb signals stronger attacks. The exact spell timing within its phases differs between route sources.",
  optionalGrinding: "No reviewed completion route requires extra battles before the waterfall. In the standard route, any extra encounter is optional. The PlayStation Excalibur II route allows two or three quick Ice Cavern encounters, says this is not a grinding challenge, and has its own timer and EXP plan; follow that plan if selected.",
  setupAdvice: "Save with Mois, use a Tent if needed, restore Zidane, equip his best available weapon and armor, and bring Potions. Kamigame's optional strategy starts with at least half a Trance gauge and heals before HP falls below 100. Before ending this one-time fight, steal Black Waltz 1's Remedy and Silk Shirt, then Sealion's Ether and Mythril Dagger; prioritize the dagger if Zidane still needs Bandit. Defeat Black Waltz 1 first because it can heal or resummon Sealion, then finish Sealion with Fire or Slow. Keep Zidane healed and use Tidal Flame after the important steals if Trance activates. A Silk Shirt can reduce Sealion's Wing damage but makes Zidane weak to Black Waltz 1's Fire.",
  confidence: "partial",
  sourceIds: ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern", "rpgclassics-ice-cavern", "gamefaqs-ice-cavern-79143", "kamigame-ice-cavern-boss"],
};

export const plantBrainPreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 3, max: 5 },
  levelRationale: "Optional comfort range summarized from secondary recommendations: VGKAMI suggests level 3, Jegged lists level 3–4, and a PlayStation no-equipment challenge guide suggests level 4–5. These are route recommendations, not a tested minimum or requirement; the 4–5 suggestion is specific to that challenge route.",
  optionalGrinding: "Monty's spring restores HP and MP for free, so a short grind is available if the fight feels risky. It is not needed for story progress. The original PlayStation Excalibur II route targets zero random encounters and has its own EXP plan; follow that route instead of adding unbudgeted fights.",
  setupAdvice: "Use the last spring to heal fully and save, then equip the party: Zidane, Steiner, and Vivi start the fight, and Blank joins during it. Use Vivi's Fire and Steiner's Fire Sword against Plant Brain's weakness. Keep Eye Drops ready for Pollen's Darkness and consider Silk Shirts or Rubber Helm against Thunder. Zidane can attempt the one-time Eye Drops and Iron Helm steals; no exact Blank join threshold is established.",
  confidence: "partial",
  sourceIds: ["gamefaqs-evil-forest-71891", "jegged-evil-forest", "vgkami-evil-forest", "gamefaqs-no-equipment-29826", "gamefaqs-perfect-game-41181"],
};

export const burmeciaBeatrixPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Beatrix's enemy stats are disputed: Jegged and Caves of Narshe list Level 14, 3,630 HP, and 3,467 MP, while GameFAQs lists Level 16, 3,360 HP, and 3,367 MP; EliteGrindLab preserves both profiles. These are not party-level targets. The reviewed normal-route sources do not recommend a standard party level.",
  difficultyAssessment: "Gamer Guides describes Beatrix as tough. This is subjective single-source wording, not a level recommendation; the other reviewed normal routes do not provide a comparable difficulty rating.",
  optionalGrinding: "The reviewed normal-route sources do not prescribe a party-level target or grinding quota. This is a short scripted survival-and-steal encounter, so optional leveling is only for players who want extra room to recover from her attacks.",
  setupAdvice: "Rest and save through Atla before approaching the palace. Start in the back row; if already owned, Coral Ring absorbs Thunder Slash and Silk Shirt halves lightning damage. Bring Potions or Hi-Potions and Phoenix Downs, since Shock can knock out a character. Have Vivi try Slow early if he knows it. Use Zidane's turns for the Common Phoenix Down and Uncommon Chain Plate steals first; the Rare Mythril Sword is optional and can be bought later. Heal or revive with the other characters and stop stealing if the party is in danger. The fight ends after Beatrix's tenth turn or at 0 HP, then her finisher leaves the party at 1 HP.",
  confidence: "partial",
  sourceIds: ["gamefaqs-burmecia-71891", "jegged-burmecia", "gamerguides-burmecia", "elitegrindlab-burmecia", "cavesofnarshe-enemies"],
};

export const cargoShipBlackWaltz3PreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "The reviewed original PlayStation GameFAQs route lists Black Waltz 3 at Level 7; that is the boss's own stat, not a party target. Jegged and the other reviewed route sources give tactics but do not establish a normal-route party-level recommendation. No numeric party target is published here.",
  optionalGrinding: "The Cargo Ship has no random encounters, shop, inn, or save moogle, so any optional leveling or supply check must happen in Dali before boarding. The reviewed routes do not require extra encounters or a fixed grind quota.",
  setupAdvice: "Before boarding, check Zidane, Vivi, and Steiner's gear, learned abilities, and healing items; Dagger is not in the battle party. The reviewed routes say Vivi starts in Trance and Black Waltz 3 does not counter his magic, so use his spells while Zidane attempts the three steals. Heal through party-wide Thundara when the boss is airborne; physical attacks miss until it lands. The level advice is limited to the boss's Level 7 stat, not a recommended party level.",
  confidence: "partial",
  sourceIds: ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship", "cavesofnarshe-cargo-ship", "elitegrindlab-cargo-ship"],
};

export const gizamalukePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Gizamaluke's Level 16 is the boss stat, not a party target. The PlayStation Single Character Challenge suggests Lv. 15 only for that challenge route; the reviewed standard-route guides do not set a party-level target.",
  optionalGrinding: "The reviewed standard route gives no numeric grind target. Quina can join before the Grotto, but is optional and can also be recruited after the Disc II Cleyra sequence. The separate PlayStation Excalibur II route uses Quina's Limit Glove while targeting zero random encounters; follow that route's EXP plan instead of applying optional standard-route grinding advice.",
  setupAdvice: "The active party is Zidane, Vivi, and Freya, with Quina only if recruited earlier; Dagger is absent, so plan to heal with Potions or Hi-Potions. Use available Glass Armlets against Water and keep Echo Screens ready for Silent Voice. Vivi's Thunder hits the weakness but can draw a Silence counter; Freya can Jump out of danger while Zidane attempts the one-time steals. The optional Tent tactic may inflict Darkness or Silence, but can fully heal the boss if it fails, so save first and treat it as a gamble.",
  confidence: "partial",
  sourceIds: ["gamefaqs-journey-to-burmecia-71891", "jegged-gizamaluke", "gamefaqs-grotto-south-gate-79143", "gamefaqs-single-character-27398", "gamefaqs-enemy-list-71891", "gamefaqs-abilities-71891", "rpgclassics-gizamaluke", "vgr-no-spoiler-walkthrough", "gamefaqs-perfect-game-41181", "cavesofnarshe-gizamaluke", "ffonline-gizamaluke-boss"],
};

export const necronPreparationGuidance: ChapterPreparationGuidance = {
  suggestedLevelRange: { min: 60, max: 65 },
  suggestedLevelSubject: "the party",
  levelRationale: "Level 69 and 54,100 HP are Necron's enemy stats, not a party target. Game8 recommends every party member at Level 60–65; Kamigame recommends an average party level of 60+; and an older PlayStation GameFAQs walkthrough says Level 60+ should suffice. These reports overlap at 60, while only Game8 gives the upper end of 65. Game Dog's general story table lists Level 55–60 for the final boss but does not say whether that means an average, all members, or the selected party; retain it as a scope difference, not a universal minimum. The 60–65 range is optional, not a tested minimum. The cited recommendations do not establish an applicable platform/build.",
  difficultyAssessment: "GameFAQs describes Necron as one of the game's most difficult fights and identifies Grand Cross as the main danger. It can leave characters near death and inflict many statuses; the immediately following Neutron Ring makes fast recovery important.",
  optionalGrinding: "The Level 60–65 range is optional. Game8 gives that range for every party member; Kamigame suggests leveling in Memoria if the average is below 60, and the older PlayStation GameFAQs walkthrough says 60+ should suffice. Game Dog's story table lists 55–60 without defining the party basis. No reviewed route requires grinding or a fixed party-level target. If you want the extra buffer, level before approaching Kuja; once that sequence begins, there is no return to a save point.",
  setupAdvice: "At the post-Kuja party menu, equip status protection and Fire, Ice, Lightning, and Holy resistance. Choose a party that can heal and recover status; GameFAQs suggests Freya, Eiko, Amarant, and Quina if their abilities are ready, while Jegged recommends Dagger or Eiko as the healer. Bring Angel's Snack if Quina knows it and a Magic Tag for Zombie (Magic Tag cures Zombie); Remedies and Angel's Snack do not. After Grand Cross, heal and clear statuses before Neutron Ring. Wind or Holy attacks and Slow can help.",
  confidence: "partial",
  sourceIds: ["gamefaqs-necron-walkthrough-9496", "gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown", "rpgclassics-memoria", "game8-jp-necron", "kamigame-necron", "game-dog-leveling-guide"],
};

export const tranceKujaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 76 is Trance Kuja's enemy stat, not a party-level target. HP reports differ: 55,536 from GameFAQs and 55,535 from Jegged.",
  difficultyAssessment: "This is the final one-time sequence. Trance Kuja uses powerful magic and can counter Reflect with Flare Star; published HP reports differ by one point.",
  optionalGrinding: "No reviewed source sets a Trance Kuja party-level target. Jegged says the story fight can be attempted without completing Final Preparations, though optional side quests may make later battles easier.",
  setupAdvice: "Save and finish party, equipment, and ability setup at the Crystal World orb before approaching Kuja. Include Zidane if you want Ether, White Robe, and Rebirth Ring; these steals close when the sequence advances. Equip the strongest available abilities and elemental protection, keep the party healed near the end, and remove Auto-Reflect to avoid provoking Flare Star. Darkness and Slow are listed vulnerabilities.",
  confidence: "partial",
  sourceIds: ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown", "rpgclassics-memoria"],
};

export const soulcagePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "GameFAQs and Kamigame flag active party members at levels divisible by five because Soulcage opens with LV5 Death. GameFAQs suggests a level adjustment when more than one active character has such a level; Kamigame also advises checking levels beforehand. Neither provides a general party target. Level 26 is Soulcage's enemy stat in the reviewed tables.",
  difficultyAssessment: "GameFAQs says the fight can range from very easy to very difficult depending on strategy; the older Blackestmage boss guide calls it Tough. These are subjective route impressions shaped by the player's preparation and approach.",
  optionalGrinding: "For standard play, GameFAQs' PlayStation route suggests extra encounters if more than one active character has a level divisible by five; Raise/Life or Phoenix Down provides another way to recover after LV5 Death. No fixed level, upper target, or grind count is published. The Excalibur II Perfect Game route calls for one specified Dracozombie battle before the platform and runs from other random encounters; keep that route's encounter and EXP budget.",
  setupAdvice: "After the elevator sequence, take the Elixir and Brigandine chests before using the far-left trigger. Check the active party for levels divisible by five and prepare recovery for LV5 Death. Equip Body Temp where learned to prevent Mustard Bomb's Heat; a heated character is KO'd if they act. Zidane can attempt Oak Staff, Magician Cloak, and Brigandine before using Life. Avoid Fire attacks and party Reflect, which can reflect Fira back into the Fire Blades counter; Ice damage returns Soulcage to its normal phase. Sleep, Slow, and Darkness can reduce pressure while Zidane steals.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-enemy-list-71891", "gamefaqs-iifa-tree-71891", "jegged-iifa-tree", "elitegrindlab-iifa-tree", "gamefaqs-boss-guide-31490", "kamigame-soulcage", "gamefaqs-perfect-game-41181"],
};

export const scarletHairPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Scarlet Hair's cross-checked Level 22 is an enemy stat, not a Zidane target. HP reports remain disputed: 8,985 from Jegged, RPGClassics, and EliteGrindLab; 8,986 from GameFAQs; and 18,985/6,800 comparison values retained by EliteGrindLab. MP reports also differ (5,865 GameFAQs/EliteGrindLab versus 5,685 RPGClassics). The reviewed standard routes do not establish a required or recommended party-level range, so none is inferred.",
  difficultyAssessment: "GameFAQs and Jegged describe the duel as straightforward; Gamer Guides emphasizes the pace of its physical damage and the need to heal. These are subjective, equipment-dependent assessments, not tested difficulty ratings.",
  optionalGrinding: "No reviewed standard route prescribes extra battles for this duel or sets a party-level target. Use the available healing and equipment preparation; treat additional encounters as optional rather than a requirement.",
  setupAdvice: "Before choosing to save Eiko, take Morrison's free healing and equip Zidane with Man Eater and Counter if learned; add Auto-Haste only if it fits the abilities available. Use his best available defensive gear and keep Hi-Potions ready because he fights alone against physical attacks and Counter. If pursuing the one-fight loot, try the Common Ether and Uncommon Poison Knuckles steals before winning; both attempts are chance-based, and both item types have other acquisition routes. Attack timing is source-disputed: Gamer Guides recommends waiting for the spoken “Here I go” cue, while Jegged says attacks can still hit during the evasive movement; GameFAQs notes that jumping raises evasion but says the fight remains manageable with its recommended setup. Treat the cue as a useful opening, not a guaranteed hit window. Enemy Level 22 is not a party-level recommendation.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-return-to-madain-sari-71891", "jegged-return-to-madain-sari", "gamerguides-revisiting-madain-sari", "rpgclassics-bounty-hunters", "elitegrindlab-madain-sari-eidolon-wall"],
};

export const battleIifaTreePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "The reviewed return-route guides give no numeric party-level target. Mistodon's Level 19 is an enemy stat, not a recommendation for the party.",
  difficultyAssessment: "The sources give no shared difficulty rating; they emphasize Sleep prevention and Mistodon's undead weakness. Their reports differ on the number and repeatability of the downhill fights, so the full sequence remains only partially established.",
  optionalGrinding: "No mandatory standard-route grind is documented. GameFAQs suggests leaving the upper root and returning to find more Mistodons, but EliteGrindLab says the scripted story waves cannot be refought or farmed; the Excalibur II route describes a separate downhill random-encounter pool. Direct repeatability is unverified, so do not depend on that loop. Follow the separate PlayStation Excalibur II route's encounter and timer plan instead of applying standard-route grinding advice.",
  setupAdvice: "GameFAQs and Jegged recommend Zidane, Vivi, Eiko, and Amarant as an optional party, not a required lineup. Review the party at Iifa Tree entry, then make the final choice at the upper perch because Dagger leaves during the sequence. Equip Insomniac on active party members who have learned it to prevent Sleep. If pursuing Angel's Snack, include Quina in the final party and weaken Mistodon [A] for Eat before ending the encounter. Attempt desired Hi-Potion and Ore steals before using Life or another fast undead-kill tactic.",
  confidence: "partial",
  sourceIds: ["gamefaqs-battle-iifa-tree-71891", "gamefaqs-wrapping-up-disc-2-79143", "jegged-iifa-tree-revisited", "gamerguides-iifa-tree-2", "elitegrindlab-iifa-tree-revisited"],
};

export const tantarianPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 41 is Tantarian's enemy stat, not a party-level target. The reviewed normal-route sources do not publish a recommended party range; the boss guide instead emphasizes abilities, formation, healing, and waiting for the open-book damage window. No universal level target is inferred.",
  difficultyAssessment: "GameFAQs' PlayStation boss guide rates Tantarian Tough. This is a subjective, single-source rating rather than a tested difficulty or party-level threshold.",
  optionalGrinding: "Do not grind to match the boss's Level 41. If you want the lowest-pressure story opportunity, skip the Disc II library fight while the 30-minute rescue timer is active and use the final Disc III library window after normal progression. The guide sources do not establish a required party level.",
  setupAdvice: "Before the Disc III library fight, save with Mosh and review Zidane, Freya, Vivi, and Amarant. Equip Antibody, Devil Killer, and Counter if available; the boss guide also recommends the back row to reduce physical damage. Keep healing and revival ready for Paper Storm, Edge, and Doom. Freya can open with Reis's Wind while Amarant supports; use Zidane for selected steals and Vivi's magic to damage the exposed form. Closed-book defense is very high: build 150–200 total damage to reveal Tantarian, then avoid physical hits because they close the book. The Devil Killer, Antibody, and Counter recommendations are source-specific, not required equipment.",
  confidence: "partial",
  sourceIds: ["gamefaqs-return-to-alexandria-71891", "gamefaqs-trouble-on-home-front-71891", "jegged-return-to-alexandria-castle", "jegged-trouble-on-home-front", "gamerguides-alexandria-castle-2", "rpgclassics-bestiary-t-z", "cavesofnarshe-tantarian", "gamefaqs-boss-guide-31490", "neoseeker-ffix-walkthrough-1816852", "squareenix-tantarian"],
};

export const qualePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 76 is Quale's enemy stat; GameFAQs and EliteGrindLab do not set a standard party-level recommendation. This optional encounter can trigger whenever the shared frog count reaches 99, including before the walkthrough's planned Disc IV timing, so no party-level target is inferred.",
  optionalGrinding: "No reviewed completion route prescribes grinding or a party-level threshold. Stop at 98 frogs, heal and equip the party, then choose when to trigger the final catch; the Disc IV placement is route timing, not a game restriction.",
  setupAdvice: "Before catching frog 99, equip Water-resistant gear, put the party in the back row, and equip learned support such as Antibody, Clear Headed, Loudmouth, and Accuracy+ against Darkness. Give Zidane Bandit and Master Thief if learned; EliteGrindLab reports the Rare Robe of Lords table rate as 0.39%, a source-reported rate not tested on modern releases. Have Quina ready with Magic Hammer, with Bad Breath or Vivi's Slow as optional control. The catch automatically starts the fight. Let Zidane steal Elixir, Ninja Gear, Glutton's Robe, and the rare Robe of Lords while Quina drains MP; have the other characters Defend or heal. After the selected steals, exploit Lightning and avoid Water, which Quale absorbs.",
  confidence: "partial",
  sourceIds: ["gamefaqs-frog-catching-71891", "elitegrindlab-qus-marsh"],
};

export const zaghnolHuntPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 9 is Zaghnol's Hunt enemy stat, not a party-level recommendation. The examined routes do not give a normal party target; this one-time event is driven by the 12-minute timer, steals, and the selected winner route.",
  difficultyAssessment: "GameFAQs says Zaghnol may seem tough but is not especially difficult; that is subjective, single-source wording rather than a difficulty guarantee.",
  optionalGrinding: "No examined source recommends grinding for this fight. Avoid unrelated battles during the 12-minute Festival, since they consume time and affect the score; Level 9 is not a party target.",
  setupAdvice: "Save before starting and decide which mutually exclusive prize this save needs. If learned, equip Zidane with Bandit and Beast Killer; keep healing items ready and use Freya's Jump or healing while Zidane steals. Zaghnol appears in the Business District shop plaza with about 4:30 left; if that screen was already loaded, leave and re-enter after the threshold. Try for Mythril Gloves and Needle Fork before ending the fight, while noting Caves of Narshe lists no Hunt steals. Zaghnol is weak to Water and halves Lightning; Heave is a strong physical attack, and Electrocute enables Thunder. For Freya's result, Jegged suggests weakening Zaghnol, then having Zidane KO himself so Freya can land the final hit; GameFAQs says Zidane usually needs to be KO in most versions. For Vivi's achievement route, KO Zidane and Freya before the timer ends. Winner tactics vary across reports and releases.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-hunt-minigame-71891", "gamefaqs-lindblum-71891", "jegged-lindblum", "gamerguides-lindblum", "cavesofnarshe-hunt-enemies", "cavesofnarshe-hunt-walkthrough"],
};

export const blackWaltz3RematchPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 9 is Black Waltz 3's enemy stat; the reviewed normal-route sources do not recommend a party level. Its HP is listed as 1,292 by GameFAQs and Jegged and 1,300 by StrategyWiki.",
  difficultyAssessment: "Jegged calls the rematch fairly easy, and Gamer Guides describes it as not difficult. These are subjective route assessments, not gameplay-tested ratings or party-level recommendations.",
  optionalGrinding: "No reviewed normal-route source prescribes extra grinding or a party-level target. Use Summit Station's save, shop, and healing stop to prepare; the sources emphasize handling Freeze and keeping Dagger available to heal.",
  setupAdvice: "At Summit Station, save and heal before boarding. Check Dagger's learned healing spells; if she has Shell, cast it on Steiner and Marcus to reduce spell damage. The rematch party is Dagger, Steiner, and Marcus, and Black Waltz 3 does not target Dagger, so use her to heal the others. Freeze prevents actions, and a physical hit while it remains active instantly KOs the frozen character; wait for it to clear or use a Remedy if available, and avoid physical attacks on that target. Darkness/Blind is an optional way to reduce the risk from its physical follow-up. Use Marcus to try for Steepled Hat and Lightning Staff, then Flame Staff if the early copy matters; the three chance-based steals can fail, and Flame Staff is sold at Treno after the fight. If only Dagger remains, the boss attacks itself rather than her.",
  confidence: "partial",
  sourceIds: ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station", "strategywiki-summit-station"],
};

export const laniPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Level 19 and 4,802 MP are cross-checked Lani enemy stats, not recommended party levels. HP reports differ by one point: 5,709 from the newer GameFAQs walkthrough and 5,708 from the older GameFAQs Boss Guide. The reviewed GameFAQs, Jegged, Gamer Guides, and boss-guide references provide no standard party-level target, so none is inferred.",
  difficultyAssessment: "Published ratings are subjective and differ: the GameFAQs boss guide calls Lani Medium, while Gamer Guides describes her as tough. Their tactical warnings point to her speed, strong spells, and focus on Dagger; these are source reports, not gameplay-tested difficulty claims.",
  optionalGrinding: "No reviewed normal-route source requires extra battles or gives a party-level target. Lani is part of the mandatory Fossil Roo route and awards no EXP or AP in the GameFAQs table. Keep optional encounters or skill-learning detours separate from the chosen Excalibur II timer plan.",
  setupAdvice: "Before the automatic fight after the Armodullahan chase, check Dagger's HP and healing options: Gamer Guides recommends Chemist and Auto-Potion on her if available, or Reflect to return targeted spells. If Dagger has Reflect, Quina's White Wind can heal through it; otherwise keep Potions/Hi-Potions accessible. Lani focuses Dagger and turns to Vivi if Dagger is KO'd. Slow reduces her speed and Darkness/Blind hinders her physical attacks; Quina can use Magic Hammer to drain MP if that Blue Magic is already learned. Zidane can work on the one-time Ether, Gladius, and Coral Sword steals, but survival takes priority because each attempt can fail. All three item types have later recovery routes.",
  confidence: "partial",
  sourceIds: ["gamefaqs-journey-to-outer-continent-71891", "jegged-fossil-roo", "gamerguides-fossil-roo", "rpgclassics-fossil-roo", "elitegrindlab-fossil-roo", "gamefaqs-boss-guide-31490"],
};

export const hilgigarsPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Kamigame recommends party members at Lv. 21 or higher; Game Dog lists Lv. 25–28, but its accompanying poison warning conflicts with the reviewed GameFAQs/Jegged move lists (Hiphop/Knockdown, Earthquake, and Curaga; no poison attack is listed). Neither Japanese guide identifies its platform or build, and Game Dog's higher range is uncorroborated. The reviewed PlayStation route sources provide no standard-party level target. Hilgigars's Level 28 is the enemy's stat, not a party target; no universal minimum is inferred.",
  difficultyAssessment: "A PlayStation boss FAQ rates Hilgigars Medium. This is a subjective, single-source label, not a gameplay-tested difficulty assessment.",
  optionalGrinding: "Published optional benchmarks differ: Kamigame suggests party Lv. 21+, while Game Dog lists Lv. 25–28 but pairs it with an unsupported poison warning. Treat both as source-specific advice, not universal minimums; the reviewed PlayStation route guides do not require extra battles or set a party-level target. If following an Excalibur II or low-experience route, keep its own timer and EXP plan rather than assuming either benchmark fits.",
  setupAdvice: "Before climbing toward the boss, use Suzuna's Tent/save service to restore HP/MP and save, then check the party's equipment and healing. Silence can prevent Curaga, Slow reduces Hilgigars's turns, and group-cast Float protects the party from Earthquake. Keep healing available for its physical attacks and Earthquake. Zidane can try the one-time steals while Vivi attacks; Dagger and Eiko can heal or use Float. Fairy Flute is in the Rare slot, so stop stealing if survival is at risk.",
  confidence: "disputed",
  sourceIds: ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path", "gamefaqs-boss-guide-31490", "kamigame-hilgigars", "game-dog-leveling-guide"],
};

export const novaDragonPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "GameFAQs and Jegged list Level 67 as Nova Dragon's enemy stat, not a party-level target. Their HP reports differ by one point: 54,941 from GameFAQs and 54,940 from Jegged.",
  difficultyAssessment: "The one-time fight combines all-party Wind attacks and Tidal Wave's all-party Water damage while Zidane may spend turns stealing. Wind and Water protection helps keep the party stable through the steal attempts.",
  optionalGrinding: "No reviewed route sets a Nova Dragon party-level target or prescribes extra grinding. Finish party, equipment, and ability setup at the Invincible before entering the purple orb.",
  setupAdvice: "Prioritize Wind reduction, then Water resistance. Jegged says Ribbons absorb both elements and Protect Rings reduce elemental damage by 50%. Equip Zidane with Master Thief if learned; if Grand Armor is needed and no Mythril Sword was retained for the conditional synthesis route, attempt the one-time steal before defeating the dragon. Sleep is useful during steals, including Soul Blade with Ultima Weapon; Silence, Darkness, and Slow are other listed vulnerabilities. If using Silence, keep Wind protection equipped because it may shift the boss toward Shockwave and Psychokinesis. Ice attacks and Bird Killer are optional damage choices; avoid Earth because it is nullified.",
  confidence: "partial",
  sourceIds: ["gamefaqs-second-battle-iifa-tree-71891", "jegged-memoria-nova-dragon"],
};

export const ozmaPreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "Ozma's Level 99 is its enemy stat, not a party target. Published level advice conflicts: Caves of Narshe suggests Zidane in the 70s and the others in the mid-to-high 60s, while RPGClassics suggests around Lv. 80–90 or higher. The GameFAQs sidequest guide gives no shared minimum and instead describes an optional level-multiple tactic; no universal range is inferred.",
  difficultyAssessment: "A 2004 PlayStation boss FAQ rates Ozma Very hard. This is a subjective, single-source label; its detailed preparation advice is not gameplay-tested in this project.",
  optionalGrinding: "Ozma is optional, and the reviewed sources do not establish a required party level. Complete Friendly Creatures and prepare equipment, abilities, and healing before choosing to grind. If you want more experience, the separate Final Preparations route lists Grand Dragons, Memoria, and Yans; equip stat-growth gear before gaining levels, and treat the especially dangerous Yans as a higher-risk option.",
  setupAdvice: "Complete Friendly Creatures first if possible: it enables ordinary physical attacks and changes Ozma's Shadow affinity, though Long Reach or a racket can still hit it without the quest. Save and restore HP/MP before engaging. Bring Zidane with Master Thief and Bandit for the selected steals; use a reliable group healer such as Eiko and Quina's Angel's Snack or Auto-Life if learned. Prioritize Auto-Haste, Auto-Regen, Auto-Life, Clear Headed, and Antibody where available, and carry Remedies and revival items. For Shadow and Holy, choose the linked source's absorb/nullify setup deliberately; the guides trade party safety against keeping elemental moves in Ozma's available attack pool.",
  confidence: "partial",
  sourceIds: ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "gamefaqs-final-preparations-71891", "gamefaqs-boss-guide-31490", "cavesofnarshe-ozma", "rpgclassics-ozma"],
};

export const trenoCatoblepasChallengePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "EliteGrindLab and Final Fantasy Wiki cross-check the Treno arena Catoblepas at Level 32 and 3,727 HP as enemy-stat entries. This does not establish a party-level target.",
  optionalGrinding: "This is an optional, one-time challenge during the Disc III Treno visit; no reviewed source recommends extra grinding. Use the town's save and shops to prepare before accepting it, and keep any Excalibur II or low-EXP route plan separate.",
  setupAdvice: "Flactem recommends Jelly to protect against Petrify and Beast Killer for extra damage. A Coral Ring, Auto-Reflect, or Auto-Float can help against the challenge's Thunder and Earth attacks. Zidane can attempt the listed Soft, Hi-Potion, Phoenix Pinion, and Ether steals, but protect and heal him before spending turns on optional steals. EliteGrindLab lists Level 32 and 3,727 HP for this enemy; no party-level target or arena steal rates are established. The shopkeeper pays 15,000 Gil after victory.",
  confidence: "partial",
  sourceIds: ["gamefaqs-card-tournament-71891", "flactem-disc-3-treno", "elitegrindlab-treno", "ffwiki-catoblepas"],
};

export const trenoBehemothChallengePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "EliteGrindLab and Final Fantasy Wiki cross-check the Treno Behemoth at Level 71 and 24,123 HP as enemy stats, not a party-level target. EliteGrindLab's reported 53,168 EXP conflicts with GameFAQs' and Final Fantasy Wiki's 0 EXP/AP/Gil claim for arena fights. Do not use another Behemoth form as a stat or party-level substitute.",
  optionalGrinding: "No reviewed source sets a party-level target or recommends grinding for this optional arena reward. The Circlet is a fixed reward; use the existing objective to track the supported Dragon Lady character condition.",
  setupAdvice: "Restore the party and save before entering Treno's Weapon Shop. The Disc IV form replaces the earlier Amdusias arena stage. EliteGrindLab lists Level 71 and 24,123 HP; GameFAQs says the arena gives no EXP, AP, or Gil beyond the fixed prize, while EliteGrindLab reports 53,168 EXP. Treat that payout conflict as unresolved. The fixed Circlet reward is not an item drop.",
  confidence: "partial",
  sourceIds: ["gamefaqs-return-to-gaia-71891", "gamefaqs-weapon-shop-monsters-71891", "elitegrindlab-treno", "ffwiki-behemoth"],
};

export const trenoAmdusiasChallengePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "EliteGrindLab and Final Fantasy Wiki cross-check Treno's arena Amdusias at Level 42 and 6,578 HP as enemy stats. These figures do not establish a party-level target; the Pandemonium story encounter remains a separate form.",
  difficultyAssessment: "GameFAQs presents Petrify and several status-control approaches as easy ways to win. This is advice in one PlayStation guide, not a gameplay-tested difficulty rating or a claim about modern releases.",
  optionalGrinding: "No reviewed source gives a party-level target or recommends grinding for this optional arena reward. The Running Shoes item has a separate Quan's Dwelling pickup, so the Amdusias reward is optional; challenge it before the Shimmering Island transition if you want this copy.",
  setupAdvice: "If Sargatanas is already available, GameFAQs recommends equipping it on Zidane and using Soul Blade to Petrify Amdusias. The same guide lists the Tent trick, Dagger's single-target Silence or Blind, and Quina's Bad Breath as status-control alternatives. Heal and save in town before entering the Weapon Shop. The single-source Level 42/6,578-HP entry describes the arena enemy, not a recommended party level; no arena steal table is supplied, and the Pandemonium encounter remains distinct.",
  confidence: "partial",
  sourceIds: ["gamefaqs-weapon-shop-monsters-71891", "gamefaqs-aerial-exploration-71891", "gamefaqs-shops-71891", "rpgclassics-synthesis", "gamefaqs-preparing-to-leave-71891", "elitegrindlab-treno", "ffwiki-amdusias"],
};

export const shimmeringIslandDeparturePreparationGuidance: ChapterPreparationGuidance = {
  levelRationale: "The main PlayStation walkthrough gives no party-level target before Shimmering Island. An older PlayStation No Equipment Challenge FAQ says its challenge player may want to level for Terra's tough battles, but that is challenge-scoped advice and gives no normal-route threshold.",
  optionalGrinding: "No reviewed standard-route source requires grinding or sets a party-level target before Terra. Keep the no-equipment challenge's optional warning separate from a normal playthrough; the route's preparation is primarily about chosen cutoffs, stock, and equipment.",
  setupAdvice: "After Ipsen's Castle, restore Zidane and Quina's regular equipment and reconsider Auto-Reflect and their Magic Stone allocation. Finish the shop, ability, location, Treasure Hunter, and one-time sidequest checks selected for your profile. Keep a reasonable stock of supplies and some Gil, then save before flying to Shimmering Island. The source guide's inventory quantities are optional planning targets, not universal minimums.",
  confidence: "partial",
  sourceIds: ["gamefaqs-preparing-to-leave-71891", "gamefaqs-no-equipment-29826"],
};
