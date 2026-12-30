export interface PlayerPreparationCopy {
  suggestedLevel?: string;
  profile?: string;
  grinding?: string;
  setup: string;
}

/**
 * Clean, player-facing Prep & Level Tips keyed by walkthrough section ID or enemy ID.
 * Keeps all internal research/provenance notes out of the player UI.
 */
export const PLAYER_PREPARATION_BY_SECTION: Record<string, PlayerPreparationCopy> = {
  "tantalus-opening": {
    profile: "A forgiving opening fight — Baku hits lightly and occasionally trips, losing his turn.",
    setup: "Before lighting the candle, grab the 47 Gil and Potion in the room; naming Zidane triggers the fight. Zidane, Blank, Cinna, and Marcus all have Steal, so swipe the Potion, Wrist, and Mage Masher before finishing Baku — Mage Masher is a strong early upgrade for Zidane. Heal with a Potion if anyone gets low.",
  },
  "crash-site-and-prison-cages": {
    profile: "Two back-to-back scripted rescue battles with no pause between them. If either captive is KO'd, it's Game Over.",
    setup: "First fight (Garnet): Zidane enters Trance immediately — use Free Energy instead of Tidal Flame, which hits Garnet too. Heal Garnet with a Potion after two Absorbs. Second fight (Vivi): Vivi casts Fire automatically while trapped. Have Zidane try for the Broadsword and Leather Wrist steals while Vivi is healthy, healing after two Absorbs or stopping early if Vivi's HP gets tight.",
  },
  "prima-vista-wreckage": {
    profile: "A straightforward solo duel for Zidane against Baku's weak physical attacks and occasional missed turns.",
    setup: "Open the chest in Baku's room for a Potion before talking to him, and equip the Mage Masher if you stole it earlier. Try to steal Baku's Hi-Potion and Iron Sword (a solid upgrade for Steiner) before attacking. Baku hits for roughly 25–35 damage, so use a Potion before Zidane drops below 60 HP.",
  },
  "plant-brain": {
    suggestedLevel: "Lv. 3–5",
    grinding: "Monty's spring restores HP and MP for free, making a brief warm-up grind easy if the party feels fragile. Skip extra battles on an Excalibur II run.",
    setup: "Heal at the final spring, save, and update gear for Zidane, Steiner, and Vivi (Blank joins mid-battle). Hit Plant Brain's Fire weakness with Vivi's Fire and Steiner's Fire Sword. Keep Eye Drops ready for Pollen's Darkness, consider Silk Shirts or a Rubber Helm for Thunder, and have Zidane try for the Eye Drops and Iron Helm steals.",
  },
  "mois-and-mognet": {
    suggestedLevel: "Lv. 4–5 (Zidane)",
    profile: "Zidane fights both bosses alone. Black Waltz 1 can heal or resummon Sealion while alive, and Sealion's glowing orb telegraphs stronger attacks.",
    grinding: "No grinding is required, though a couple of quick Ice Cavern battles give Zidane a comfortable HP cushion before the waterfall.",
    setup: "Save with Mois, heal Zidane fully (use a Tent if needed), equip his strongest gear, and stock Potions. Steal Black Waltz 1's Remedy and Silk Shirt, then Sealion's Ether and Mythril Dagger (essential for teaching Zidane Bandit). Defeat Black Waltz 1 first so it can't heal or resummon Sealion, then finish Sealion while keeping Zidane topped off. Save Tidal Flame for after your steals if Trance triggers. Avoid equipping Silk Shirt here—it halves Thunder, not Sealion's Wing, and makes Zidane weak to Black Waltz 1's Fire.",
  },
  "observatory-and-black-waltz-2": {
    suggestedLevel: "Lv. 5–6",
    profile: "Black Waltz 2 ignores Dagger while anyone else stands, but will Sleep her for an instant loss if she's last alive. Crossing half HP triggers party-wide Fira, and Vivi's spells can draw strong -ara counters.",
    grinding: "Reaching Lv. 5–6 gives a comfortable HP buffer against party-wide Fira, though it isn't strictly required. Keep random fights minimal on an Excalibur II run.",
    setup: "Equip Steiner with your best gear and Bird Killer if learned, and avoid Fire-weak Silk Shirts on Zidane, Vivi, and Steiner. Have Zidane try for the Steepled Hat and Leather Plate steals while Dagger keeps the party healed with Cure before Fira hits. Rely on physical attacks and Steiner's Sword Magic if Vivi's spells are drawing heavy counters.",
  },
  "black-waltz-3": {
    profile: "Dagger sits out this battle; Vivi starts in Trance and Black Waltz 3 does not counter his magic.",
    grinding: "The Cargo Ship has no random encounters, shop, inn, or save moogle — finish any shopping, healing, or optional leveling in Dali before boarding.",
    setup: "Double-check gear, abilities, and Potions for Zidane, Vivi, and Steiner before boarding. Let Trance Vivi unload Double Black Magic while Zidane grabs the Silver Gloves, Steepled Hat, and Linen Cuirass steals. Heal through party-wide Thundara when Black Waltz 3 flies up, as physical attacks miss until it lands.",
  },
  "lindblum-telescope-festival": {
    profile: "A 12-minute timed city hunt culminating in the Zaghnol fight at the Business District plaza. Save beforehand so you control which winner prize you claim.",
    grinding: "Skip unrelated battles during the 12-minute clock — every fight burns timer and shifts the final score.",
    setup: "Equip Zidane with Bandit and Beast Killer if learned and keep healing items handy. Zaghnol spawns in the Business District shop plaza with about 4:30 remaining (leave and re-enter the screen if you were already standing there). Try for the Mythril Gloves and Needle Fork steals while Freya Jumps or heals. Zaghnol is weak to Water and halves Lightning; watch for Heave and Thunder. For Freya's Coral Ring prize, weaken Zaghnol and KO Zidane so Freya lands the finishing blow. For Vivi's Theater Ship Card prize, KO both Zidane and Freya so Vivi wins.",
  },
  "journey-grotto-boss": {
    profile: "Dagger is absent, so you'll rely on items (or Quina's support) for healing while dealing with Water attacks and Silent Voice.",
    grinding: "No grinding is required. Recruiting Quina at Qu's Marsh beforehand adds a fourth party member and early Blue Magic options (including Limit Glove on timed runs).",
    setup: "Equip Glass Armlets to soften Water damage and carry Echo Screens for Silent Voice. Vivi's Thunder hits Gizamaluke's weakness (watch for its Silence counter), while Freya can Jump out of danger and Zidane attempts the steals. Using a Tent on Gizamaluke can inflict Darkness and Silence, though it fully heals the boss if it fails — save first if you try it.",
  },
  "burmecia-beatrix-preparation": {
    profile: "A tough scripted battle that ends after Beatrix's 10th turn or when her HP hits 0, finishing with Stock Break at 1 HP.",
    setup: "Rest and save with Atla before entering the palace. Place the party in the back row; equip Coral Ring (absorbs Thunder Slash) or Silk Shirt (halves Lightning) if you have them, and stock Potions, Hi-Potions, and Phoenix Downs for Shock. Have Vivi try Slow early while Zidane steals Phoenix Down and Chain Plate (the rare Mythril Sword can be bought later). Focus on surviving and reviving until the fight ends.",
  },
  "journey-treno-black-waltz-3": {
    profile: "A manageable rematch for Dagger, Steiner, and Marcus — Black Waltz 3 will not target Dagger.",
    setup: "Heal, restock, and save at Summit Station before boarding. If Dagger knows Shell, cast it on Steiner and Marcus. Watch out for Freeze: a physical hit on a frozen character is an instant KO, so cure it with a Remedy or wait it out instead of hitting them. Blind can also blunt follow-up physicals. Have Marcus try for the Steepled Hat, Lightning Staff, and Flame Staff steals (Flame Staff is also sold in Treno right after).",
  },
  "treno-griffin-preparation": {
    profile: "A one-on-one arena duel at Treno's Weapon Shop (Steiner or Dagger only) that closes permanently once you leave the city.",
    setup: "Only Steiner or Dagger can enter this Disc II solo duel—send in Steiner equipped with Blood Sword (for HP drain), Gold Choker (halves Wind damage), and Bird Killer. MP Attack or Counter speeds things up further; Auto-Reflect won't block Aero or Aera. Stock healing items for the solo fight; winning awards the Tonberry Card.",
  },
  "gargan-roo-mognet-and-chests": {
    suggestedLevel: "Lv. 12–13",
    grinding: "Dagger, Steiner, and Marcus can trail Zidane's party in levels here. If you want an optional boost, the two-Crawler encounter gives the best EXP in the tunnel — stop around Lv. 12–13 (skip on Excalibur II runs).",
    setup: "Save and heal with Mochos before exploring or grinding. Equip Antibody on Dagger and Steiner if available before riding out into the one-time Ralvurahva battle.",
  },
  "cleyra-settlement-before-antlion": {
    profile: "Dagger is absent from the Zidane, Freya, Vivi, and Quina lineup; Sandstorm drops HP across the party and inflicts Darkness.",
    grinding: "Optional Cleyra's Trunk battles are handy for AP or Blue Magic if needed, though no extra grinding is required.",
    setup: "Stock Phoenix Downs, Remedies (or Quina's Angel's Snack) for Darkness, and Annoyntments for Trouble. Unequip Counter so you don't trigger counterattacks unnecessarily. Use Vivi's Ice spells and avoid Water (Antlion absorbs it). Slow or Sleep buys safe stealing turns for Zidane's Annoyntment, Mythril Vest, and Gold Helm (don't wake a sleeping Antlion with physical hits), and White Wind helps recover after Sandstorm.",
  },
  "return-alexandria-cage-and-timer": {
    profile: "A 30:00 countdown runs through the Zorn & Thorn battle without a dedicated healer, followed immediately by Beatrix's third scripted fight.",
    grinding: "Do not grind once the 30-minute rescue timer starts. Save Tantarian for the relaxed Disc III Alexandria library window if you don't want to fight it under the clock.",
    setup: "Strip Marcus's good gear (leaving him a basic Broadsword or Iron Sword) before he departs, and re-equip Steiner once the party reunites. Against Zorn & Thorn, cast Slow and have a physical attacker smack whichever twin just received power to cancel their spell; prioritize stealing Zorn's Stardust Rod before finishing. After rescuing Dagger, strip Freya's Add-On before Beatrix. Against Beatrix, use Slow, stay healed, and grab her steals before turn 10 or 0 HP ends the fight.",
  },
  "return-alexandria-gargan-roo": {
    profile: "The return ride leads straight into Ralvuimago, which curls up and counters damage with Earth Power.",
    setup: "Check Zidane, Dagger, and Vivi's gear during the castle handoff and bring Remedies for Mini. Have Dagger handle group Cure, Vivi exploit Ralvuimago's Ice weakness with Blizzara, and cast Slow to open safe stealing turns. When Ralvuimago curls into its compact form, hold all damaging attacks — steal or heal until it opens back up. Prioritize stealing the Oak Staff if Vivi still needs Bio.",
  },
  "fossil-roo-entrance-and-lani": {
    profile: "Lani is fast, casts strong magic, and relentlessly targets Dagger (switching to Vivi if Dagger falls).",
    setup: "Before the automatic battle after the Armodullahan chase, shore up Dagger's HP and healing — Chemist + Auto-Potion work great, or cast Reflect to bounce Lani's targeted spells back (use Quina's White Wind to heal through Reflect). Slow cuts Lani's speed advantage, Blind hinders her physical attacks, and Magic Hammer drains her MP if Quina knows it. Have Zidane try for Ether, Gladius, and Coral Sword, stopping if survival gets tight (all three return later).",
  },
  "mountain-path-hilgigars-and-stones": {
    suggestedLevel: "Lv. 21+",
    profile: "Hilgigars hits hard with physicals, casts Curaga, and shakes the whole party with Earthquake.",
    grinding: "Lv. 21+ provides a comfortable buffer, though smart status control matters far more than level.",
    setup: "Use Suzuna's Tent and save before climbing to the summit. Silence stops Curaga, Slow cuts Hilgigars's turns, and group-cast Float completely negates Earthquake. Let Dagger and Eiko handle Float and healing while Vivi blasts away and Zidane tries for the steals (Fairy Flute is in the rare slot, so stop if the party is strained).",
  },
  "iifa-tree-elevator-bottom": {
    profile: "Soulcage is an undead boss that can be instantly KO'd with a Life spell or Phoenix Down — or fought normally for steals while managing LV5 Death and Mustard Bomb's lethal Heat.",
    setup: "Open the Elixir and Brigandine chests at the bottom before triggering the left-side root. Check for party members at levels divisible by 5 (vulnerable to LV5 Death) and equip Body Temp to block Mustard Bomb's Heat (acting while Heated causes instant KO). Have Zidane try for Oak Staff, Magician Cloak, and Brigandine before finishing with Life. Avoid Fire attacks and Reflect (which can bounce Fira and trigger Fire Blades); Ice damage resets its fiery phase. Sleep, Slow, and Darkness help while stealing.",
  },
  "return-madain-scarlet-hair": {
    profile: "A straightforward solo duel for Zidane against Scarlet Hair's physical strikes and Counter.",
    setup: "Accept Morrison's free healing before choosing to save Eiko. Equip Zidane with Man Eater, Counter (and Auto-Haste if available), your best defensive gear, and plenty of Hi-Potions. Swipe the Ether and Poison Knuckles before finishing him. Wait out his mid-air jumps before attacking so your hits connect reliably.",
  },
  "battle-iifa-return-route": {
    profile: "A downhill gauntlet of undead Mistodons that inflict Sleep.",
    setup: "Finalize your party at the upper perch before Dagger departs (Zidane, Vivi, Eiko, and Amarant is a balanced lineup; Quina is absent during this Disc II finale). Equip Insomniac on everyone who knows it to block Sleep. Steal Hi-Potions or Ores if desired, then drop Mistodons quickly with Life or Phoenix Downs (or normal KO if farming Peridot/Ether drops).",
  },
  "card-tournament-treno-sweep": {
    profile: "An optional one-time Disc III solo duel against Catoblepas in Treno's Weapon Shop for 15,000 Gil.",
    setup: "Save and gear up in town first. Equip Jelly (blocks Petrify) and Beast Killer, plus Coral Ring, Auto-Reflect, or Auto-Float for Thunder and Earth attacks. Keep Zidane healthy while attempting the Soft, Hi-Potion, Phoenix Pinion, and Ether steals before finishing.",
  },
  "trouble-mistodon-defense": {
    profile: "Seven scripted Mistodon fights for Steiner and Beatrix, ending with four back-to-back battles.",
    setup: "Before heading south, give Steiner your strongest gear plus Insomniac, Undead Killer, and Ability Up if learned — do NOT equip Blood Sword, as it heals undead. Avoid leaving limited-copy Add-Ons on Beatrix since she is a temporary guest. Beatrix's Life spell instantly defeats Mistodons.",
  },
  "trouble-library-tantarian": {
    profile: "An optional boss with massive physical defense and deadly Paper Storm, Edge, and Doom attacks while CLOSED, switching to harmless Poison while OPEN (pages 150–200).",
    grinding: "You don't need to match Tantarian's high level — waiting until this relaxed Disc III library window (instead of fighting under the Disc II rescue clock) makes it far easier.",
    setup: "Save with Mosh and prepare Zidane, Freya, Vivi, and Amarant with Antibody (blocks the open-book Poison), Devil Killer, and Counter if available. Keep healing and revival ready for Paper Storm, Edge, and Doom while the book is closed. Deal 150–200 total damage to pop Tantarian open, then stop using physical attacks (they slam the book shut) and burn it down with Vivi's magic while Freya sustains with Reis's Wind and Zidane grabs his steals.",
  },
  "trail-sinkhole-and-party-split": {
    profile: "Your party splits for two consecutive dungeons: Oeilvert seals all magic, while Desert Palace allows full magic.",
    setup: "Finish any world-map errands and reassign unique Add-Ons before entering. For Oeilvert, pair Zidane with heavy physical hitters (such as Steiner, Freya, and Amarant; Dagger also fits well here while her concentration is wavering). Keep Vivi, Eiko, and Quina for the Desert Palace, where spells work and Quina's LV5 Death sweeps most regular enemies. Equip Locomotion and Insomniac where learned.",
  },
  "oeilvert-ark-preparation": {
    suggestedLevel: "Lv. 30+",
    profile: "Magic is sealed inside Oeilvert, so you must survive Ark's Photon (drops HP to 1), Whirlwind (Float + Wind damage), and Propeller Wind (Confuse) using items and physical abilities.",
    grinding: "Around Lv. 30+ makes the elevator fight comfortable; if your party feels underleveled, fight a few extra Oeilvert or Forgotten Continent battles before using the elevator.",
    setup: "Save and use a Tent with Mooel before taking the elevator. Equip Clear Headed on everyone to block Confuse; Bird Killer and Wind-reducing gear are great bonuses. Stock Hi-Potions and Phoenix Downs for item healing, and lean on Freya's Reis's Wind or Amarant's Chakra if they're in the party. Have Zidane attempt his steals while healthy, stopping if things get dicey (Power Vest is also in a chest here and Holy Lance is sold later).",
  },
  "desert-palace-valia-pira-and-exit": {
    profile: "A pure magic caster whose opening buffs depend on how many bloodstones you missed.",
    setup: "Collect all six bloodstones before lighting the final candle — each disables one of Valia Pira's opening buffs, including full elemental immunity. Save and use a Tent with Mogsam, then equip Body Temp against Heat and Freeze. Reflect or Eiko's Carbuncle bounces Valia Pira's spells right back at it, and Quina's Magic Hammer or Osmose can drain its MP to zero to end the fight. Use Wind, Holy, or strong non-elemental damage. Valia Pira carries no stealable items.",
  },
  "lost-continent-gulug-boss": {
    suggestedLevel: "Lv. 35+",
    profile: "Meltigemini bombards the party with Poison, Venom, and Viral Smoke (which inflicts Virus and blocks EXP/AP).",
    grinding: "Around Lv. 35+ is a comfortable cushion if Mount Gulug feels rough, though status preparation is the main factor.",
    setup: "Pick your three companions alongside forced Eiko (Vivi steps out). Equip Antibody to block Poison and Venom, and carry Vaccines for Virus. Keep Eiko ready to heal (or Quina's White Wind), add Shell or Regen, and slot Devil Killer on physical attackers. Mini drastically reduces Meltigemini's damage if it lands. Stick to Holy or non-elemental damage; Zidane can steal Vaccine, Golden Hairpin, and Demon's Vest while the party is stable.",
  },
  "aerial-treno-amdusias-preparation": {
    profile: "An optional one-time Disc III Weapon Shop arena duel that closes permanently once you fly to Shimmering Island.",
    setup: "Heal and save in Treno before entering the Weapon Shop. Equipping Sargatanas on Zidane and using Soul Blade instantly Petrifies Amdusias for an easy win; the Tent trick, Dagger's Silence/Blind, or Quina's Bad Breath also control the fight. Winning awards Running Shoes (a bonus copy alongside Quan's Dwelling).",
  },
  "ipsens-castle": {
    profile: "Inside Ipsen's Castle, standard Attack damage is inverted — weaker weapons hit hardest, while magic, abilities, and armor work normally.",
    setup: "Amarant separates automatically, so pick three companions alongside Zidane for the abilities you want. Equip your lowest-Attack weapons on characters using regular Attack (buy weak starter weapons and Softs from Kumool at the entrance, and save there before descending). You can revisit later, so you don't have to bring Quina just for Veteran's Doom.",
  },
  "ipsens-preparation": {
    profile: "Inside Ipsen's Castle, standard Attack damage is inverted — weaker weapons hit hardest, while magic, abilities, and armor work normally.",
    setup: "Amarant separates automatically, so pick three companions alongside Zidane for the abilities you want. Equip your lowest-Attack weapons on characters using regular Attack (buy weak starter weapons and Softs from Kumool at the entrance, and save there before descending). You can revisit later, so you don't have to bring Quina just for Veteran's Doom.",
  },
  "breaking-seal-earth-shrine": {
    profile: "Zidane and Quina fight Earth Guardian alone against heavy Earthquake and -ga spells.",
    setup: "Restore normal weapons after Ipsen's Castle and kit Quina out for support. Protect both characters with Gaia Gear, Circlet, Feather Boots, or Auto-Float; Auto-Reflect blunts the -ga spells (or drain MP with Magic Hammer). Equip Insomniac if using Night, and Devil Killer on Zidane. Open with Bad Breath (for Darkness/Mini/Slow) or Night + Insomniac while Zidane finishes stealing Avenger and Rubber Suit FIRST—do NOT use Quina's Eat for Earth Shake until steals are done, because Eat ends the fight immediately! Otherwise finish with Wind or Holy (never Earth).",
  },
  "preparing-leave-departure": {
    profile: "Point of no return for Disc III — several shops, towns, and sidequests close once you fly to Shimmering Island.",
    setup: "Restore Zidane and Quina's normal gear and Magic Stones after Earth Shrine. Wrap up any remaining Disc III shops, synthesis, coffee, ATEs, Treno arena fights, or Treasure Hunter pickups, stock up on items, and save before approaching Shimmering Island.",
  },
  "portal-to-terra-party": {
    profile: "Choose three companions alongside Zidane for Terra; Dagger and Steiner will temporarily leave after Bran Bal.",
    setup: "PERMANENT MISSABLE CHECK: Include Quina in your Terra party if Magic Hammer was NOT learned from Magic Vice in Burmecia—Ring Leader on Terra is the last chance in the entire game to learn Magic Hammer (you cannot swap Quina in until Bran Bal, after Terra closes). Vivi excels against Terra's elemental weaknesses and Dagger's Bahamut hits hard if learned. Because Dagger and Steiner step out after Bran Bal, keep backup healing and offense ready.",
  },
  "portal-pandemonium-mind-control": {
    profile: "Three mandatory boss battles (Amdusias, Abadon, Shell Dragon) trigger back-to-back with no pause to swap equipment.",
    setup: "Rest, save with Moorock, and gear up EVERY character who gets forced into these fights before crossing Bran Bal's green gate — even if they aren't in your active party: Zidane starts alone vs. Amdusias (Freya & Amarant join), Steiner & Quina start vs. Abadon (Zidane joins after turn 2), and Zidane starts alone vs. Shell Dragon (Dagger joins). Keep Wind/Lightning defense, Auto-Potion, and Auto-Regen ready.",
  },
  "gaia-return-world-map-sidequests": {
    profile: "Quale attacks automatically the moment Quina catches frog #99, throwing Water attacks and status ailments.",
    grinding: "Stop at 98 frogs, heal and gear up fully, then trigger the 99th catch whenever you're ready.",
    setup: "Equip Water-resistant gear, place everyone in the back row, and slot Antibody, Clear Headed, Loudmouth, and Accuracy+ (with Bandit and Master Thief on Zidane). Have Quina drain Quale's MP with Magic Hammer (plus Bad Breath or Slow for control) while Zidane steals Elixir, Ninja Gear, Glutton's Robe, and the rare Robe of Lords. Once your steals are done, exploit Quale's Lightning weakness and avoid Water.",
  },
  "second-iifa-nova-dragon": {
    profile: "A one-time aerial fight combining heavy party-wide Wind attacks and Tidal Wave's Water damage.",
    setup: "Finalize your team aboard the Invincible before entering the orb. Prioritize Wind reduction first, then Water resistance (Ribbons absorb both; Protect Rings halve all elemental damage). Give Zidane Master Thief — grab Grand Armor before defeating Nova Dragon if you need it. Inflict Sleep (Soul Blade with Ultima Weapon works great), Darkness, or Slow while stealing; Silencing it can push it into Shockwave/Psychokinesis, so keep Wind defense on. Use Ice and Bird Killer for damage; avoid Earth.",
  },
  "memoria-maliris": {
    profile: "Heavy Fire damage, Mustard Bomb's lethal Heat status, and a parting Raining Swords attack upon defeat.",
    setup: "Equip Fire absorption/resistance and Body Temp, and keep party HP topped off before landing the killing blow so everyone survives Raining Swords. Put Maliris to Sleep (Soul Blade + Ultima Weapon) while Zidane steals Genji Armor, Ultima Sword, and Masamune, then exploit its Ice weakness (avoid Fire).",
  },
  "memoria-time-interval-and-tiamat": {
    profile: "Tiamat inflicts Float and removes floating characters from battle with Snort if they are attacked, alongside heavy Fire and Wind spells.",
    setup: "Equip Wind and Fire protection, Body Temp for Heat, and Loudmouth if available. Put Tiamat to Sleep or Slow while Zidane (with Master Thief) steals Blood Sword, Feather Boots, and Grand Helm. Never attack a Floating ally (or Tiamat while floated risks Snort) — clear Float with Dispel or wait it out. Hit Tiamat with Ice and avoid Wind.",
  },
  "memoria-ruins-and-hades": {
    suggestedLevel: "Lv. 60–70",
    profile: "An optional superboss whose countdown unleashes Curse (heavy status ailments) or Doomsday (massive Shadow damage that also heals Hades for 9,999 HP).",
    grinding: "Lv. 60–70 gives a solid HP cushion — Memoria's corridors are a great spot to level if you're below 60 — though Shadow-absorbing gear and status abilities matter even more than level.",
    setup: "Save and heal at the nearby orb first. Equip Shadow-absorbing or nullifying gear on everyone (halving Shadow isn't enough), put fighters in the back row, and slot Body Temp plus status immunities against Curse. Slow helps control the pace while Zidane steals Reflect Ring, Running Shoes, Battle Boots, and Robe of Lords. Hit Hades with Holy damage.",
  },
  "memoria-kraken": {
    profile: "Kraken fights alongside two tentacles with Water-gun, Waterga, Ink (Darkness), and Freeze (shatters if struck physically).",
    setup: "Save and use a Tent beforehand. Equip Water absorption/resistance, Body Temp (blocks Freeze), and Bright Eyes (blocks Ink's Darkness). Give Zidane Master Thief to steal Genji Helmet, Wizard Rod, and Glutton's Robe. Slow Kraken and exploit its Lightning weakness — avoid multi-target Lightning that hits the body and both tentacles simultaneously, which can trigger a Waterga counter.",
  },
  "memoria-gate-to-space-and-lich": {
    profile: "Lich uses LV5 Death alongside Death, Doom, Stop, Venom, and heavy Earth spells.",
    setup: "Avoid bringing characters at levels divisible by 5, and equip Locomotion, Antibody, Devil Killer, and Float or Earth-absorbing gear. Bring Zidane to steal Genji Gloves, Siren's Flute, and Black Robe. Slow Lich and attack with Fire, Wind, or Holy — avoid casting Doomsday (Lich absorbs Earth and halves Shadow damage while hitting unprotected allies).",
  },
  "memoria-crystal-world-and-deathguise": {
    profile: "Opens immediately with party-wide Meteor, switches between physical and magical stances, and casts LV5 Death.",
    setup: "Finish all setup at the Crystal World save point before stepping through the one-way portal. Equip Wind protection, avoid levels divisible by 5 if practical, and heal immediately after the opening Meteor. Bring Zidane for Elixir, Black Belt, and Duel Claws. Sleep and Slow control the fight; exploit Ice or Wind weakness with Devil Killer, Auto-Haste, Auto-Regen, and Auto-Life.",
  },
  "final-preparations-ozma": {
    suggestedLevel: "Lv. 65+",
    profile: "FFIX's toughest optional superboss — responds rapidly with Curse, Meteor, Doomsday, Mini, LV4 Holy, and LV5 Death.",
    grinding: "Complete all nine Friendly Creatures first, then level on Grand Dragons, Memoria enemies, or Yans (with stat-growth gear equipped) if you want extra HP — Yans hit hard, so treat them carefully.",
    setup: "Finish the Friendly Creatures quest beforehand so physical attacks reach Ozma and its Shadow affinity shifts to weak (Long Reach or a racket works even without it). Save and heal fully. Bring Zidane (Bandit + Master Thief) for steals, a strong healer like Eiko, and Quina for Angel's Snack or Auto-Life. Slot Auto-Haste, Auto-Regen, Auto-Life, Clear Headed, and Antibody, avoid levels divisible by 4 or 5, and equip Shadow-absorbing gear (like Pumice Piece, Ninja Gear, or Demon's Mail) so Doomsday heals your party while hurting Ozma.",
  },
  "final-battle-commit": {
    profile: "Point of no return into the final boss sequence. Trance Kuja blasts heavy magic and counters Reflect with Flare Star.",
    setup: "Save and finalize gear at the Crystal World orb before approaching Kuja. Bring Zidane if you want the one-time Ether, White Robe, and Rebirth Ring steals. Slot your strongest elemental defenses and healing, keep HP high as the battle nears its end, and remove Auto-Reflect so you don't provoke Flare Star. Darkness and Slow both work.",
  },
  "final-battle-necron-preparation": {
    suggestedLevel: "Lv. 60–65",
    profile: "The final boss — Grand Cross inflicts random statuses and drops characters to critical HP right before Neutron Ring hits.",
    grinding: "Lv. 60–65 across the party gives a safe HP cushion. If you want extra levels, grind in Memoria before approaching Kuja — there is no save point once the finale starts.",
    setup: "At the post-Kuja party menu, equip status immunities (Clear Headed, Antibody, Body Temp, Locomotion, Jelly) and Fire/Ice/Lightning/Holy protection. Bring reliable healing and recovery (Eiko or Dagger, plus Quina's Angel's Snack if learned, alongside Freya or Amarant). Stock Magic Tags for Zombie — Remedies and Angel's Snack do not cure Zombie. Recover immediately after Grand Cross before Neutron Ring lands; Wind, Holy, and Slow all help.",
  },
};

export const PLAYER_PREPARATION_BY_ENEMY: Record<string, PlayerPreparationCopy> = {
  "enemy.armodullahan": {
    profile: "A fast chase hazard in Fossil Roo that you can outrun completely.",
    setup: "Keep running past the swinging axes to reach the bridge gap and escape without fighting. If caught, protect against LV5 Death, Silence Armodullahan to stop Death, and hit it with Thundara to immobilize it temporarily.",
  },
  "enemy.king-leo-stage": {
    profile: "Scripted opening stage duel with no loot or rewards.",
    setup: "Use regular Attack to finish the mock battle quickly — SFX commands are purely theatrical and deal zero damage.",
  },
  "enemy.zenero-stage": {
    profile: "Scripted stage battle with no steals, drops, or battle rewards.",
    setup: "Use regular Attack to end the mock fight — SFX commands deal no damage.",
  },
  "enemy.benero-stage": {
    profile: "Scripted stage battle with no steals, drops, or battle rewards.",
    setup: "Use regular Attack to end the mock fight — SFX commands deal no damage.",
  },
  "enemy.steiner-stage-rematch": {
    profile: "Scripted stage battle where Vivi and Garnet join.",
    setup: "Use physical attacks to send Haagen and Weimar running, then focus physical attacks or Fire on Steiner. No steals or drops apply here.",
  },
  "enemy.haagen-stage": {
    profile: "Scripted stage encounter with no loot.",
    setup: "Land one physical attack to make Haagen flee, then continue the stage fight.",
  },
  "enemy.weimar-stage": {
    profile: "Scripted stage encounter with no loot.",
    setup: "Land one physical attack to make Weimar flee, then continue the stage fight.",
  },
  "enemy.steiner-pole-room": {
    profile: "Scripted escape encounter with two early steals.",
    setup: "Have Zidane steal the Leather Hat and Silk Shirt before attacking. Both items are available later if missed.",
  },
  "enemy.steiner-final-stage": {
    profile: "Timed final Prima Vista escape fight.",
    setup: "Attack Steiner or Defend until the stage Bomb finishes growing and explodes to advance the scene.",
  },
  "enemy.bomb-prima-vista-stage": {
    profile: "Untargetable scripted stage Bomb that ends the battle after growing three times.",
    setup: "Attack Steiner or Defend while the Bomb uses Grow three times. This scripted stage version cannot be Eaten for Blue Magic or looted.",
  },
  "enemy.beatrix-cleyra": {
    profile: "Scripted 10-turn (or 0 HP) survival battle ending in Stock Break at 1 HP.",
    setup: "Slow Beatrix, put fragile allies in the back row, and keep healing/revival flowing while Zidane tries for Phoenix Down, Thunder Gloves, and the rare Ice Brand. Finish your steals before turn 10 or 0 HP ends the fight (Cleyra closes immediately after).",
  },
  "enemy.ralvurahva": {
    suggestedLevel: "Lv. 12–13",
    profile: "A straightforward return-ride boss that inflicts Poison with Devil's Kiss and flees at 0 HP without battle spoils.",
    grinding: "Optional Gargan Roo Crawler battles can bring Dagger, Steiner, and Marcus to Lv. 12–13 before riding out.",
    setup: "Equip Antibody on Dagger and Steiner beforehand. Keep Dagger ready to cast Blind and Cure (Marcus cannot equip abilities and remains vulnerable to Poison). Have Marcus steal Bone Wrist and Mythril Fork before Steiner drops Ralvurahva to 0 HP.",
  },
  "enemy.zorn": {
    profile: "Paired with Thorn under the 30-minute Alexandria rescue clock with no dedicated healer.",
    setup: "Keep healing items ready. Cast Slow and have an attacker hit whichever twin just received power to interrupt their combo spell. Have Zidane steal Partisan and Stardust Rod before knocking either twin out.",
  },
  "enemy.thorn": {
    profile: "Paired with Zorn under the 30-minute Alexandria rescue clock with no dedicated healer.",
    setup: "Keep healing items ready. Cast Slow and have an attacker hit whichever twin just received power to interrupt their combo spell. Have Zidane steal Mythril Armor and Mythril Armlet before knocking either twin out.",
  },
  "enemy.beatrix-alexandria": {
    profile: "Final scripted Beatrix battle — ends at 0 HP or turn 10 with Climhazzard leaving everyone at 1 HP.",
    setup: "Strip Freya's Add-On before the split. Cast Slow, keep healing and revivals steady, and have Zidane steal Phoenix Down, Ice Brand, and Survival Vest before the fight concludes.",
  },
  "enemy.behemoth-treno-arena": {
    profile: "Optional Disc IV Weapon Shop solo arena duel awarding a Circlet.",
    setup: "Heal and save in Treno before entering the Weapon Shop. Send in Dagger (or your best geared solo fighter — Dagger triggers the special Dragon Lady dialogue) to defeat Behemoth and claim the Circlet reward.",
  },
  "enemy.taharka": {
    profile: "Fights under Ipsen's Castle's inverted weapon rule — weaker weapons deal higher Attack damage.",
    grinding: "Avoid farming Tonberries inside the castle unless desired, as Everyone's Grudge scales up with every Tonberry defeated.",
    setup: "Heal before grabbing the last mirror. Keep low-Attack weapons on physical attackers (or lean on Freya's Jump, magic, and abilities, which ignore the inversion). Use Silence, Sleep, Slow, or Poison while open, watch for Heat (equip Body Temp), and have Zidane steal Elixir, Mythril Claws, and Orichalcon before finishing.",
  },
  "enemy.amdusias-fixed": {
    profile: "First of three consecutive Pandemonium boss battles with no gear-change break; Zidane starts alone.",
    setup: "Prepare Zidane, Freya, and Amarant in Bran Bal with Lightning resistance (for Thundara) and Antibody (for Bio). Defend or heal with Zidane until Freya and Amarant join, then exploit Amdusias's Wind weakness (avoid Earth) with Freya's Jump and physical attacks. Tent and Ether are stealable.",
  },
  "enemy.abadon-fixed": {
    profile: "Second consecutive Pandemonium fight — Steiner and Quina must survive two turns of High Wind before Zidane arrives.",
    setup: "Consider Coral Rings on Steiner and Quina in Bran Bal to absorb Thundaga. Defend and heal through the opening two turns before Zidane joins after turn 2, then combine Zidane's offense with Quina's White Wind or Mighty Guard. Exploit Wind weakness (avoid Earth). Quina cannot Eat this scripted form for Twister.",
  },
  "enemy.shell-dragon-fixed": {
    profile: "Third consecutive Pandemonium fight — Zidane begins alone against Smash (drops HP to 1) until Dagger joins.",
    setup: "Equip Zidane with Auto-Potion (Hi-Potions) and Auto-Regen in Bran Bal if available. Survive and heal after Smash until Dagger arrives, then cast Float on both characters (or rely on Feather Boots without Auto-Float) to neutralize Earth Shake. Finish Shell Dragon with Ice attacks.",
  },
  "enemy.silver-dragon": {
    profile: "Opens Pandemonium's final three-boss gauntlet (Silver Dragon → Garland → Kuja) with no shop or equipment break.",
    setup: "Save, use a Tent, and gear your final team at Mozme. Equip Wind resistance (for Twister and Aerial Slash) and Locomotion (for Garland's Stop), and leave Auto-Reflect OFF so you don't trigger Kuja's Flare Star later. Use Silence, Darkness, Sleep, or Slow while Zidane (Bandit + Master Thief) steals Elixir, Dragon Mail, and Kaiser Knuckles, then exploit Ice or Wind weakness (plus Dragon Killer).",
  },
  "enemy.garland": {
    profile: "Second fight in Pandemonium's no-break boss gauntlet — threatens with Flare and Stop, with no elemental weakness.",
    setup: "Keep Wind/Lightning defense and Locomotion equipped (with Auto-Reflect off for Kuja). Prioritize Silence to shut down Flare and Stop, and try Darkness or Slow while Zidane steals Battle Boots, Ninja Gear, and Dark Gear. Use strong physical or non-elemental attacks to finish.",
  },
  "enemy.kuja": {
    profile: "Final fight of Pandemonium's boss gauntlet — uses Demi and Thundaga, counters Reflect or 0 MP with repeated Flare Star, and ends with scripted Ultima.",
    setup: "Keep Wind/Lightning defense and Locomotion on, with Auto-Reflect OFF. Cast Shell for defense and never cast Reflect, summon Carbuncle's Reflect, or drain Kuja's MP to 0. Use Slow while Zidane (with Master Thief) steals Ether, Carabini Mail, and the rare Light Robe before dropping his HP to trigger the ending sequence.",
  },
};

const ENEMY_TO_SECTION_PREP: Record<string, string> = {
  "enemy.masked-man-opening": "tantalus-opening",
  "enemy.prison-cage-garnet": "crash-site-and-prison-cages",
  "enemy.prison-cage-vivi": "crash-site-and-prison-cages",
  "enemy.plant-brain": "plant-brain",
  "enemy.baku-crash-site": "prima-vista-wreckage",
  "enemy.black-waltz-1": "mois-and-mognet",
  "enemy.sealion": "mois-and-mognet",
  "enemy.gizamaluke": "journey-grotto-boss",
  "enemy.beatrix-burmecia": "burmecia-beatrix-preparation",
  "enemy.antlion-cleyra": "cleyra-settlement-before-antlion",
  "enemy.ralvuimago": "return-alexandria-gargan-roo",
  "enemy.tantarian": "trouble-library-tantarian",
  "enemy.black-waltz-2": "observatory-and-black-waltz-2",
  "enemy.black-waltz-3-cargo-ship": "black-waltz-3",
  "enemy.griffin-treno-arena": "treno-griffin-preparation",
  "enemy.amdusias-treno-arena": "aerial-treno-amdusias-preparation",
  "enemy.catoblepas-treno-arena": "card-tournament-treno-sweep",
  "enemy.black-waltz-3-rematch": "journey-treno-black-waltz-3",
  "enemy.zaghnol-hunt": "lindblum-telescope-festival",
  "enemy.quale": "gaia-return-world-map-sidequests",
  "enemy.ark": "oeilvert-ark-preparation",
  "enemy.hilgigars": "mountain-path-hilgigars-and-stones",
  "enemy.valia-pira": "desert-palace-valia-pira-and-exit",
  "enemy.earth-guardian": "breaking-seal-earth-shrine",
  "enemy.lani": "fossil-roo-entrance-and-lani",
  "enemy.soulcage": "iifa-tree-elevator-bottom",
  "enemy.scarlet-hair": "return-madain-scarlet-hair",
  "enemy.mistodon-a": "battle-iifa-return-route",
  "enemy.meltigemini": "lost-continent-gulug-boss",
  "enemy.nova-dragon": "second-iifa-nova-dragon",
  "enemy.hades": "memoria-ruins-and-hades",
  "enemy.maliris": "memoria-maliris",
  "enemy.tiamat-memoria": "memoria-time-interval-and-tiamat",
  "enemy.kraken-memoria": "memoria-kraken",
  "enemy.lich-memoria": "memoria-gate-to-space-and-lich",
  "enemy.deathguise": "memoria-crystal-world-and-deathguise",
  "enemy.trance-kuja": "final-battle-commit",
  "enemy.necron": "final-battle-necron-preparation",
  "enemy.ozma": "final-preparations-ozma",
};

export function getSectionPreparationCopy(sectionId: string): PlayerPreparationCopy | undefined {
  return PLAYER_PREPARATION_BY_SECTION[sectionId];
}

export function getEnemyPreparationCopy(enemyId: string): PlayerPreparationCopy | undefined {
  const direct = PLAYER_PREPARATION_BY_ENEMY[enemyId];
  if (direct) return direct;
  const secId = ENEMY_TO_SECTION_PREP[enemyId];
  return secId ? PLAYER_PREPARATION_BY_SECTION[secId] : undefined;
}

