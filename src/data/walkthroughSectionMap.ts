// Canonical chronological section placements for every walkthrough treasure, encounter, shop, synthesis hub, and ATE.
// Verified across all 44 chapters (230 sections) and enforced by test/walkthrough-inline.test.mjs.

export type WalkthroughSectionPlacement = {
  sectionId: string;
  order: number;
};

export function normalizeWalkthroughShopName(raw: string | undefined, method: string = "shop", chapterId: string = ""): string {
  if (!raw) return method === "auction" ? "Treno Auction House" : method === "mogshop" ? "Mogshop" : "Shop";
  let cleaned = raw
    .replace(/\s*\([^)]*\)\s*/g, "")
    .replace(/\bDragoos'/gi, "Dragoo's")
    .replace(/\bDali equipment shop\b/gi, "Dali Weapon Shop")
    .replace(/\bDali Item Shop \/ Tavern Medicine Shop\b/gi, "Dali Item Shop")
    .replace(/\bEsto Gaza (?:shop|Weapon Shop)\b/gi, "Esto Gaza Shop")
    .replace(/\bDaguerreo (?:Shop|weapon shop)\b/gi, "Daguerreo Weapon Shop")
    .replace(/\bOeilvert Mogshop\b/gi, "Mimoza's Mogshop")
    .replace(/\bDesert Palace Mogshop\b/gi, "Mojito's Mogshop")
    .replace(/\bBran Bal Mogshop\b/gi, "Moorock's Mogshop")
    .replace(/\bMorrison's Shop\b/gi, "Morrison's Mogshop")
    .replace(/\bAlley Synthesist\b/gi, "Alexandria Synthesis Shop")
    .replace(/\bWandering Alley Synthesist\b/gi, "Wayne's Synthesis Shop")
    .replace(/\bBlack Mage Village Synthesis Shop\b/gi, "Black Cat Synthesis Shop")
    .replace(/\s{2,}/g, " ")
    .trim();
  if (chapterId === "disc-2.return-to-lindblum") {
    if (/^Lindblum (?:Weapon|Armor) Shop$/i.test(cleaned)) cleaned = "Dragoo's Weapon Shop";
    if (/^Lindblum Synthesis Shop$/i.test(cleaned)) cleaned = "Torres' Synthesis Shop";
  }
  if (chapterId === "disc-3.on-the-high-seas" || chapterId === "disc-3.aerial-exploration") {
    if (/^(?:Dragoo's|Lindblum) (?:Weapon|Armor|Weapon\/Item) Shop$/i.test(cleaned)) cleaned = "Lindblum Weapon & Item Shop";
    if (chapterId === "disc-3.on-the-high-seas" && /^Lindblum Synthesis Shop$/i.test(cleaned)) cleaned = "Wayne's Synthesis Shop";
  }
  if (chapterId === "disc-2.treno" || chapterId === "disc-3.card-tournament" || chapterId === "disc-3.on-the-high-seas" || chapterId === "disc-4.return-to-gaia") {
    if (/^Treno (?:Weapon|Armor|equipment) shop$/i.test(cleaned) || /^Treno Weapon & Armor Shop$/i.test(cleaned)) cleaned = "Treno Weapon & Armor Shop";
  }
  if (chapterId === "disc-4.return-to-gaia" && /^Synthesis Expert's Shop$/i.test(cleaned)) {
    cleaned = "Daguerreo Synthesis Expert";
  }
  return cleaned || raw;
}

export const treasureSectionMap: Record<string, WalkthroughSectionPlacement> = {
  "item-path.disc-1.journey-to-burmecia.gizamaluke-bell-moogle-room-chest": {
    "sectionId": "journey-grotto-bells",
    "order": 1
  },
  "item-path.disc-1.journey-to-burmecia.bronze-vest-grotto-hidden-chest": {
    "sectionId": "journey-grotto-bells",
    "order": 2
  },
  "item-path.disc-1.journey-to-burmecia.mythril-gloves-grotto-hidden-chest": {
    "sectionId": "journey-grotto-bells",
    "order": 3
  },
  "item-path.disc-1.journey-to-burmecia.magus-hat-grotto-chest": {
    "sectionId": "journey-grotto-bells",
    "order": 4
  },
  "item-path.disc-3.forgotten-continent.gulug-stone-oeilvert": {
    "sectionId": "oeilvert-ark-preparation",
    "order": 1
  },
  "item-path.disc-3.ipsens-castle.fire-mirror": {
    "sectionId": "ipsens-mirrors-and-taharka",
    "order": 1
  },
  "item-path.disc-3.ipsens-castle.wind-mirror": {
    "sectionId": "ipsens-mirrors-and-taharka",
    "order": 2
  },
  "item-path.disc-3.ipsens-castle.earth-mirror": {
    "sectionId": "ipsens-mirrors-and-taharka",
    "order": 3
  },
  "item-path.disc-3.ipsens-castle.water-mirror": {
    "sectionId": "ipsens-mirrors-and-taharka",
    "order": 4
  },
  "item-path.disc-2.conde-petie-mountain-path.blue-stone": {
    "sectionId": "conde-petie-mountain-path-first-climb",
    "order": 1
  },
  "item-path.disc-2.conde-petie-mountain-path.red-stone": {
    "sectionId": "conde-petie-mountain-path-first-climb",
    "order": 2
  },
  "item-path.disc-2.conde-petie-mountain-path.yellow-stone": {
    "sectionId": "mountain-path-hilgigars-and-stones",
    "order": 1
  },
  "item-path.disc-2.conde-petie-mountain-path.green-stone": {
    "sectionId": "mountain-path-hilgigars-and-stones",
    "order": 2
  },
  "item-path.disc-3.card-tournament.mini-brahne-dali-desk": {
    "sectionId": "card-tournament-dali-detour",
    "order": 1
  },
  "item-path.disc-3.card-tournament.mayors-key-dali-heater": {
    "sectionId": "card-tournament-dali-detour",
    "order": 2
  },
  "item-path.disc-3.card-tournament.cachusha-dali-windmill-chest": {
    "sectionId": "card-tournament-dali-detour",
    "order": 3
  },
  "item-path.disc-3.card-tournament.burman-coffee": {
    "sectionId": "card-tournament-dali-detour",
    "order": 4
  },
  "item-path.disc-3.aerial-exploration.black-robe-dive-spot-1": {
    "sectionId": "high-seas-chocobo-extras",
    "order": 1
  },
  "item-path.disc-3.aerial-exploration.genji-gloves-dive-spot-1": {
    "sectionId": "high-seas-chocobo-extras",
    "order": 2
  },
  "item-path.disc-3.on-the-high-seas.tiger-racket-quan-dwelling-dive-spot": {
    "sectionId": "high-seas-chocobo-extras",
    "order": 3
  },
  "item-path.disc-3.on-the-high-seas.straw-hat-dive-spot-three": {
    "sectionId": "high-seas-chocobo-extras",
    "order": 4
  },
  "item-path.disc-3.on-the-high-seas.pearl-armlet-dive-spot-three": {
    "sectionId": "high-seas-chocobo-extras",
    "order": 5
  },
  "item-path.disc-3.on-the-high-seas.aloha-t-shirt-dive-spot-three": {
    "sectionId": "high-seas-chocobo-extras",
    "order": 6
  },
  "item-path.disc-3.on-the-high-seas.sandals-dive-spot-three": {
    "sectionId": "high-seas-chocobo-extras",
    "order": 7
  },
  "item-path.disc-4.return-to-gaia.aquamarines-dive-spot-five": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 1
  },
  "item-path.disc-4.return-to-gaia.ultima-weapon-dive-spot-five": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 2
  },
  "item-path.disc-4.return-to-gaia.maximillian-dive-spot-five": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 3
  },
  "item-path.disc-3.ipsens-castle.maiden-prayer-chest": {
    "sectionId": "ipsens-post-boss-treasures",
    "order": 1
  },
  "item-path.disc-3.ipsens-castle.air-racket-lift-chest": {
    "sectionId": "ipsens-post-boss-treasures",
    "order": 2
  },
  "item-path.disc-3.ipsens-castle.golems-flute-sword-room-chest": {
    "sectionId": "ipsens-post-boss-treasures",
    "order": 3
  },
  "item-path.disc-3.ipsens-castle.ancient-aroma-sword-room": {
    "sectionId": "ipsens-post-boss-treasures",
    "order": 4
  },
  "item-path.disc-3.ipsens-castle.mage-staff-chandelier": {
    "sectionId": "ipsens-post-boss-treasures",
    "order": 5
  },
  "item-path.disc-3.ipsens-castle.fork-chest": {
    "sectionId": "ipsens-post-boss-treasures",
    "order": 6
  },
  "item-path.disc-3.aerial-exploration.genji-helmet-mountain-crack-3": {
    "sectionId": "forgotten-continent-chocobo-detours",
    "order": 1
  },
  "item-path.disc-3.forgotten-continent.maiden-prayer-mountain-crack": {
    "sectionId": "forgotten-continent-chocobo-detours",
    "order": 2
  },
  "item-path.disc-3.forgotten-continent.dragons-hair-mountain-crack-2": {
    "sectionId": "forgotten-continent-chocobo-detours",
    "order": 3
  },
  "item-path.disc-3.ipsens-castle.aquarius-stellazzio": {
    "sectionId": "ipsens-entrance-and-kumool",
    "order": 1
  },
  "item-path.disc-3.ipsens-castle.dagger-entrance-chest": {
    "sectionId": "ipsens-entrance-and-kumool",
    "order": 2
  },
  "item-path.disc-3.ipsens-castle.cats-claws-kumool-chest": {
    "sectionId": "ipsens-entrance-and-kumool",
    "order": 3
  },
  "item-path.disc-2.treno.gemini-stellazzio": {
    "sectionId": "treno-city-pickups-and-mognet",
    "order": 1
  },
  "item-path.disc-2.treno.taurus-stellazzio": {
    "sectionId": "treno-city-pickups-and-mognet",
    "order": 2
  },
  "item-path.disc-2.treno.mythril-dagger-chest": {
    "sectionId": "treno-city-pickups-and-mognet",
    "order": 3
  },
  "item-path.disc-4.memoria.angels-flute-past-altar-chest": {
    "sectionId": "memoria-past-and-recollection",
    "order": 1
  },
  "item-path.disc-4.memoria.the-tower-recollection-pickup": {
    "sectionId": "memoria-past-and-recollection",
    "order": 2
  },
  "item-path.disc-4.memoria.rune-claws-time-interval-pickup": {
    "sectionId": "memoria-time-interval-and-tiamat",
    "order": 1
  },
  "item-path.disc-3.desert-palace.promist-ring-bloodstone": {
    "sectionId": "desert-palace-lobby-and-light-chamber",
    "order": 1
  },
  "item-path.disc-3.desert-palace.fairy-earrings-light-chamber": {
    "sectionId": "desert-palace-lobby-and-light-chamber",
    "order": 2
  },
  "item-path.disc-1.journey-to-burmecia.burmecia-arch-hi-potion-chest": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 1
  },
  "item-path.disc-1.journey-to-burmecia.burmecia-arch-tent-chest": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 2
  },
  "item-path.disc-1.lindblum.glass-armlet-guest-room-chest": {
    "sectionId": "lindblum-castle-arrival",
    "order": 1
  },
  "item-path.disc-1.lindblum.ether-guest-room-chest": {
    "sectionId": "lindblum-castle-arrival",
    "order": 2
  },
  "item-path.disc-1.lindblum.hi-potion-business-district-chest": {
    "sectionId": "lindblum-business-district",
    "order": 1
  },
  "item-path.disc-1.lindblum.echo-screen-business-district-chest": {
    "sectionId": "lindblum-business-district",
    "order": 2
  },
  "item-path.disc-1.lindblum.tent-church-street-hidden-pickup": {
    "sectionId": "lindblum-business-district",
    "order": 3
  },
  "item-path.disc-1.lindblum.leather-plate-hidden-pickup": {
    "sectionId": "lindblum-business-district",
    "order": 4
  },
  "item-path.disc-1.lindblum.silver-gloves-synthesis-shop-pickup": {
    "sectionId": "lindblum-business-district",
    "order": 5
  },
  "item-path.disc-1.lindblum.bronze-vest-industrial-district-pickup": {
    "sectionId": "lindblum-industrial-district",
    "order": 1
  },
  "item-path.disc-1.lindblum.steepled-hat-industrial-district-pickup": {
    "sectionId": "lindblum-industrial-district",
    "order": 2
  },
  "item-path.disc-1.lindblum.leather-wrist-industrial-district-pickup": {
    "sectionId": "lindblum-industrial-district",
    "order": 3
  },
  "item-path.disc-1.lindblum.ore-theater-district-chest": {
    "sectionId": "lindblum-theater-district",
    "order": 1
  },
  "item-path.disc-1.lindblum.moogle-suit-theater-studio-hidden-pickup": {
    "sectionId": "lindblum-theater-district",
    "order": 2
  },
  "item-path.disc-1.lindblum.mini-burmecia-hideout-hidden-pickup": {
    "sectionId": "lindblum-theater-district",
    "order": 3
  },
  "item-path.disc-3.ipsens-castle.javelin-chest": {
    "sectionId": "ipsens-stairwell-and-fresco",
    "order": 1
  },
  "item-path.disc-3.ipsens-castle.broadsword-chest": {
    "sectionId": "ipsens-stairwell-and-fresco",
    "order": 2
  },
  "item-path.disc-3.ipsens-castle.rod-chest": {
    "sectionId": "ipsens-stairwell-and-fresco",
    "order": 3
  },
  "item-path.disc-3.ipsens-castle.barette-fresco-chest": {
    "sectionId": "ipsens-stairwell-and-fresco",
    "order": 4
  },
  "item-path.disc-2.cleyra.trunk-phoenix-down-chest": {
    "sectionId": "cleyra-trunk",
    "order": 1
  },
  "item-path.disc-2.cleyra.ice-staff-trunk-chest": {
    "sectionId": "cleyra-trunk",
    "order": 2
  },
  "item-path.disc-2.cleyra.trunk-ether-chest": {
    "sectionId": "cleyra-trunk",
    "order": 3
  },
  "item-path.disc-2.cleyra.trunk-needle-fork-chest": {
    "sectionId": "cleyra-trunk",
    "order": 4
  },
  "item-path.disc-2.cleyra.trunk-tent-chest": {
    "sectionId": "cleyra-trunk",
    "order": 5
  },
  "item-path.disc-2.cleyra.trunk-magician-shoes": {
    "sectionId": "cleyra-trunk",
    "order": 6
  },
  "item-path.disc-2.cleyra.flame-staff-cleyra-trunk-chest": {
    "sectionId": "cleyra-trunk",
    "order": 7
  },
  "item-path.disc-2.cleyra.trunk-remedy-chest": {
    "sectionId": "cleyra-trunk",
    "order": 8
  },
  "item-path.disc-2.cleyra.desert-boots-chest": {
    "sectionId": "cleyra-trunk",
    "order": 9
  },
  "item-path.disc-2.cleyra.mythril-vest-trunk-chest": {
    "sectionId": "cleyra-trunk",
    "order": 10
  },
  "item-path.disc-2.cleyra.trunk-mythril-gloves-chest": {
    "sectionId": "cleyra-trunk",
    "order": 11
  },
  "item-path.disc-2.cleyra.trunk-potion-chest": {
    "sectionId": "cleyra-trunk",
    "order": 12
  },
  "item-path.disc-2.cleyra.trunk-elixir-chest": {
    "sectionId": "cleyra-trunk",
    "order": 13
  },
  "item-path.disc-2.cleyra.trunk-hipotion-whirlpool-chest": {
    "sectionId": "cleyra-trunk",
    "order": 14
  },
  "item-path.disc-2.cleyra.trunk-ladder-gysahl-greens-chest": {
    "sectionId": "cleyra-trunk",
    "order": 15
  },
  "item-path.disc-2.cleyra.settlement-southeast-ore": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 1
  },
  "item-path.disc-2.cleyra.settlement-water-mill-thunder-gloves": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 2
  },
  "item-path.disc-2.cleyra.rubbish-pit-silk-robe": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 3
  },
  "item-path.disc-2.cleyra.rubbish-pit-magician-shoes": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 4
  },
  "item-path.disc-2.cleyra.settlement-inn-stairway-remedy": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 5
  },
  "item-path.disc-2.cleyra.first-staircase-phoenix-pinion": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 6
  },
  "item-path.disc-2.cleyra.bridge-mushrooms-phoenix-pinion": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 7
  },
  "item-path.disc-2.cleyra.settlement-inn-echo-screen": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 8
  },
  "item-path.disc-2.cleyra.settlement-inn-ether": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 9
  },
  "item-path.disc-2.cleyra.settlement-cathedral-echo-screen": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 10
  },
  "item-path.disc-2.cleyra.gysahl-greens-cathedral-grass": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 11
  },
  "item-path.disc-2.cleyra.yellow-scarf-cathedral-pickup": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 12
  },
  "item-path.disc-2.cleyra.post-antlion-harp-room-ore": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 1
  },
  "item-path.disc-2.cleyra.post-antlion-harp-room-ether": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 2
  },
  "item-path.disc-2.cleyra.harproom-phoenix-pinion": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 3
  },
  "item-path.disc-1.evil-forest.crash-site-phoenix-down": {
    "sectionId": "crash-site-and-prison-cages",
    "order": 1
  },
  "item-path.disc-1.evil-forest.prima-vista-bridge-bronze-gloves": {
    "sectionId": "prima-vista-wreckage",
    "order": 1
  },
  "item-path.disc-1.evil-forest.prima-vista-wrist-chest": {
    "sectionId": "prima-vista-wreckage",
    "order": 2
  },
  "item-path.disc-1.evil-forest.vivis-cabin-ether": {
    "sectionId": "prima-vista-wreckage",
    "order": 3
  },
  "item-path.disc-1.evil-forest.aft-cabin-ether": {
    "sectionId": "prima-vista-wreckage",
    "order": 4
  },
  "item-path.disc-1.evil-forest.steiner-room-ether": {
    "sectionId": "prima-vista-wreckage",
    "order": 5
  },
  "item-path.disc-1.evil-forest.rubber-helm-cargo-room-chest": {
    "sectionId": "prima-vista-wreckage",
    "order": 6
  },
  "item-path.disc-1.evil-forest.south-room-leather-hat": {
    "sectionId": "prima-vista-wreckage",
    "order": 7
  },
  "item-path.disc-1.evil-forest.baku-room-potion": {
    "sectionId": "prima-vista-wreckage",
    "order": 8
  },
  "item-path.disc-1.village-of-dali.inn-potion-chest": {
    "sectionId": "dali-inn-and-first-ates",
    "order": 1
  },
  "item-path.disc-1.village-of-dali.inn-antidote-chest": {
    "sectionId": "dali-inn-and-first-ates",
    "order": 2
  },
  "item-path.disc-1.village-of-dali.underground-hut-potion-chest": {
    "sectionId": "dali-underground-factory",
    "order": 1
  },
  "item-path.disc-1.village-of-dali.underground-crank-potion-chest": {
    "sectionId": "dali-underground-factory",
    "order": 2
  },
  "item-path.disc-1.village-of-dali.underground-production-potion-chest": {
    "sectionId": "dali-underground-factory",
    "order": 3
  },
  "item-path.disc-1.village-of-dali.underground-eye-drops-chest": {
    "sectionId": "dali-underground-factory",
    "order": 4
  },
  "item-path.disc-1.village-of-dali.underground-crates-ether-chest": {
    "sectionId": "dali-underground-factory",
    "order": 5
  },
  "item-path.disc-1.village-of-dali.iron-helm-underground-chest": {
    "sectionId": "dali-underground-factory",
    "order": 6
  },
  "item-path.disc-1.village-of-dali.leather-wrist-underground-chest": {
    "sectionId": "dali-underground-factory",
    "order": 7
  },
  "item-path.disc-1.village-of-dali.underground-production-phoenix-down-chest": {
    "sectionId": "dali-underground-factory",
    "order": 8
  },
  "item-path.disc-1.village-of-dali.underground-phoenix-pinion": {
    "sectionId": "dali-underground-factory",
    "order": 9
  },
  "item-path.disc-1.ice-cavern.north-gate-eye-drops-chest": {
    "sectionId": "gunitas-north-gate-detour",
    "order": 1
  },
  "item-path.disc-1.ice-cavern.north-gate-potion-chest": {
    "sectionId": "gunitas-north-gate-detour",
    "order": 2
  },
  "item-path.disc-1.ice-cavern.tent-chest": {
    "sectionId": "ice-cavern-lower-path",
    "order": 1
  },
  "item-path.disc-1.ice-cavern.ether-chest": {
    "sectionId": "ice-cavern-lower-path",
    "order": 2
  },
  "item-path.disc-1.ice-cavern.lower-ice-path-potion-chest": {
    "sectionId": "ice-cavern-lower-path",
    "order": 3
  },
  "item-path.disc-1.ice-cavern.icicle-field-potion-chest": {
    "sectionId": "ice-cavern-lower-path",
    "order": 4
  },
  "item-path.disc-1.ice-cavern.mage-masher-chest": {
    "sectionId": "icicle-field-and-upper-path",
    "order": 1
  },
  "item-path.disc-1.ice-cavern.elixir-chest": {
    "sectionId": "icicle-field-and-upper-path",
    "order": 2
  },
  "item-path.disc-1.ice-cavern.phoenix-down-chest": {
    "sectionId": "icicle-field-and-upper-path",
    "order": 3
  },
  "item-path.disc-1.ice-cavern.leather-wrist-chest": {
    "sectionId": "icicle-field-and-upper-path",
    "order": 4
  },
  "item-path.disc-1.ice-cavern.observatory-hidden-hi-potion": {
    "sectionId": "exit-and-nolrich-heights",
    "order": 1
  },
  "item-path.disc-1.exploring-lindblum-kingdom.pinnacle-rocks-elixir": {
    "sectionId": "explore-lindblum-plateau",
    "order": 1
  },
  "item-path.disc-1.exploring-lindblum-kingdom.pinnacle-rocks-phoenix-down": {
    "sectionId": "explore-lindblum-plateau",
    "order": 2
  },
  "item-path.disc-1.exploring-lindblum-kingdom.bohden-arch-ether": {
    "sectionId": "explore-bohden-arch",
    "order": 1
  },
  "item-path.disc-1.exploring-lindblum-kingdom.bohden-arch-moccha-coffee": {
    "sectionId": "explore-bohden-arch",
    "order": 2
  },
  "item-path.disc-2.madain-sari.dinner-room-phoenix-pinion": {
    "sectionId": "madain-sari-dinner-and-pickups",
    "order": 1
  },
  "item-path.disc-2.madain-sari.kirman-coffee": {
    "sectionId": "madain-sari-dinner-and-pickups",
    "order": 2
  },
  "item-path.disc-1.journey-to-burmecia.bohden-gate-multina-racket": {
    "sectionId": "journey-south-gate-steiner-dagger",
    "order": 1
  },
  "item-path.disc-1.journey-to-burmecia.bohden-station-potion": {
    "sectionId": "journey-south-gate-steiner-dagger",
    "order": 2
  },
  "item-path.disc-3.on-the-high-seas.bohden-gate-multina-racket-recovery": {
    "sectionId": "high-seas-gates-and-treno",
    "order": 1
  },
  "item-path.disc-3.on-the-high-seas.treno-arch-elixir-front": {
    "sectionId": "high-seas-gates-and-treno",
    "order": 2
  },
  "item-path.disc-3.on-the-high-seas.treno-arch-elixir-rear": {
    "sectionId": "high-seas-gates-and-treno",
    "order": 3
  },
  "item-path.disc-2.pinnacle-rocks.mythril-vest-interior-chest": {
    "sectionId": "pinnacle-rocks-arrival-and-monty",
    "order": 1
  },
  "item-path.disc-2.pinnacle-rocks.mythril-armlet-chest": {
    "sectionId": "pinnacle-rocks-arrival-and-monty",
    "order": 2
  },
  "item-path.disc-2.return-to-alexandria.queen-room-ice-brand-chest": {
    "sectionId": "return-alexandria-cage-and-timer",
    "order": 1
  },
  "item-path.disc-2.journey-to-cleyra.gargan-roo-chain-plate": {
    "sectionId": "gargan-roo-mognet-and-chests",
    "order": 1
  },
  "item-path.disc-2.pinnacle-rocks.the-ogre-chest": {
    "sectionId": "pinnacle-rocks-fragments-and-chests",
    "order": 1
  },
  "item-path.disc-3.card-tournament.chimera-armlet-city-people": {
    "sectionId": "card-tournament-arrival-ates",
    "order": 1
  },
  "item-path.disc-2.outer-continent.conde-petie-phoenix-pinion": {
    "sectionId": "conde-petie-pickups-and-mognet",
    "order": 1
  },
  "item-path.disc-2.outer-continent.conde-petie-diamond": {
    "sectionId": "conde-petie-pickups-and-mognet",
    "order": 2
  },
  "item-path.disc-3.on-the-high-seas.peridot-alexandria-harbor": {
    "sectionId": "high-seas-alexandria-ruins",
    "order": 1
  },
  "item-path.disc-4.memoria.kains-lance-hidden-pickup": {
    "sectionId": "memoria-entrance-and-weapons",
    "order": 1
  },
  "item-path.disc-3.desert-palace.anklet-fire-chamber": {
    "sectionId": "desert-palace-fire-chamber-and-hallway",
    "order": 1
  },
  "item-path.disc-3.desert-palace.n-kai-armlet-bloodstone": {
    "sectionId": "desert-palace-library-and-mogsam",
    "order": 1
  },
  "item-path.disc-2.return-to-lindblum.dragon-gate-bandana-pickup": {
    "sectionId": "return-lindblum-departure",
    "order": 1
  },
  "item-path.disc-3.the-aftermath.elixir-guest-room": {
    "sectionId": "aftermath-castle-arrival",
    "order": 1
  },
  "item-path.disc-3.the-aftermath.egoists-armlet-guest-room": {
    "sectionId": "aftermath-castle-arrival",
    "order": 2
  },
  "item-path.disc-3.the-aftermath.remedy-dragons-gate": {
    "sectionId": "aftermath-castle-arrival",
    "order": 3
  },
  "item-path.disc-3.the-aftermath.chimera-armlet-serpents-gate": {
    "sectionId": "aftermath-castle-arrival",
    "order": 4
  },
  "item-path.disc-1.alexandria.main-street-start-potion": {
    "sectionId": "alexandria-town",
    "order": 1
  },
  "item-path.disc-1.alexandria.memorial-square-potion": {
    "sectionId": "alexandria-town",
    "order": 2
  },
  "item-path.disc-1.alexandria.north-street-awning-potion": {
    "sectionId": "alexandria-town",
    "order": 3
  },
  "item-path.disc-1.alexandria.sewing-residence-potion": {
    "sectionId": "alexandria-town",
    "order": 4
  },
  "item-path.disc-1.alexandria.north-street-barrel-potion": {
    "sectionId": "alexandria-town",
    "order": 5
  },
  "item-path.disc-1.alexandria.morning-star-bar-potion": {
    "sectionId": "alexandria-town",
    "order": 6
  },
  "item-path.disc-1.alexandria.synthesis-shop-ether": {
    "sectionId": "alexandria-town",
    "order": 7
  },
  "item-path.disc-1.alexandria.weapons-shop-remedy": {
    "sectionId": "alexandria-town",
    "order": 8
  },
  "item-path.disc-1.alexandria.wagon-phoenix-pinion": {
    "sectionId": "alexandria-town",
    "order": 9
  },
  "item-path.disc-1.alexandria.steeple-potion": {
    "sectionId": "alley-steeple-rooftops",
    "order": 1
  },
  "item-path.disc-1.alexandria.ilia-house-eye-drops": {
    "sectionId": "alley-steeple-rooftops",
    "order": 2
  },
  "item-path.disc-1.alexandria.steeple-tent": {
    "sectionId": "alley-steeple-rooftops",
    "order": 3
  },
  "item-path.disc-2.return-to-lindblum.hidden-phoenix-pinion": {
    "sectionId": "return-lindblum-business-district",
    "order": 1
  },
  "item-path.disc-2.journey-to-outer-continent.fossil-roo-elixir-chest": {
    "sectionId": "fossil-roo-entrance-and-lani",
    "order": 1
  },
  "item-path.disc-2.journey-to-outer-continent.fossil-roo-ether-chest": {
    "sectionId": "fossil-roo-near-reaches",
    "order": 1
  },
  "item-path.disc-2.journey-to-outer-continent.fossil-roo-fairy-earrings": {
    "sectionId": "fossil-roo-near-reaches",
    "order": 2
  },
  "item-path.disc-2.journey-to-outer-continent.fossil-roo-lamias-tiara": {
    "sectionId": "fossil-roo-central-caverns",
    "order": 1
  },
  "item-path.disc-2.journey-to-outer-continent.fossil-roo-survival-vest": {
    "sectionId": "fossil-roo-mining-site",
    "order": 1
  },
  "item-path.disc-3.on-the-high-seas.survival-vest-madain-sari-pickup": {
    "sectionId": "return-madain-hidden-room",
    "order": 1
  },
  "item-path.disc-2.magdalene-forest.gysahl-greens-chocobo-stable": {
    "sectionId": "black-mage-village-pickups-and-shops",
    "order": 1
  },
  "item-path.disc-2.magdalene-forest.black-belt-upper-item-shop": {
    "sectionId": "black-mage-village-pickups-and-shops",
    "order": 2
  },
  "item-path.disc-2.magdalene-forest.virgo-stellazzio": {
    "sectionId": "black-mage-village-pickups-and-shops",
    "order": 3
  },
  "item-path.disc-3.home-front.vivi-dock-phoenix-pinion": {
    "sectionId": "home-front-town-and-steeple",
    "order": 1
  },
  "item-path.disc-3.home-front.castle-dock-ether": {
    "sectionId": "home-front-castle-sweep",
    "order": 1
  },
  "item-path.disc-3.home-front.castle-dock-phoenix-pinion": {
    "sectionId": "home-front-castle-sweep",
    "order": 2
  },
  "item-path.disc-3.home-front.west-tower-phoenix-pinion": {
    "sectionId": "home-front-castle-sweep",
    "order": 3
  },
  "item-path.disc-3.home-front.fountain-lapis-lazuli": {
    "sectionId": "home-front-castle-sweep",
    "order": 4
  },
  "item-path.disc-3.home-front.leo-stellazzio": {
    "sectionId": "home-front-castle-sweep",
    "order": 5
  },
  "item-path.disc-3.desert-palace-black-hood": {
    "sectionId": "desert-palace-shadow-chamber-and-blue-magic",
    "order": 1
  },
  "item-path.disc-3.desert-palace.venetia-shield-chest": {
    "sectionId": "desert-palace-shadow-chamber-and-blue-magic",
    "order": 2
  },
  "item-path.disc-3.forgotten-continent.oeilvert-elixir-chest": {
    "sectionId": "oeilvert-planetarium-and-light-route",
    "order": 1
  },
  "item-path.disc-3.forgotten-continent.oeilvert-shield-armor": {
    "sectionId": "oeilvert-planetarium-and-light-route",
    "order": 2
  },
  "item-path.disc-3.forgotten-continent.oeilvert-power-vest": {
    "sectionId": "oeilvert-planetarium-and-light-route",
    "order": 3
  },
  "item-path.disc-3.forgotten-continent.oeilvert-feather-boots": {
    "sectionId": "oeilvert-planetarium-and-light-route",
    "order": 4
  },
  "item-path.disc-3.forgotten-continent.oeilvert-diamond-sword": {
    "sectionId": "oeilvert-planetarium-and-light-route",
    "order": 5
  },
  "item-path.disc-3.forgotten-continent.oeilvert-gaia-gear": {
    "sectionId": "oeilvert-first-room-and-moogle-room",
    "order": 1
  },
  "item-path.disc-3.forgotten-continent.oeilvert-remedy": {
    "sectionId": "oeilvert-first-room-and-moogle-room",
    "order": 2
  },
  "item-path.disc-3.forgotten-continent.oeilvert-rising-sun": {
    "sectionId": "oeilvert-first-room-and-moogle-room",
    "order": 3
  },
  "item-path.disc-3.lost-continent.esto-gaza-wing-edge": {
    "sectionId": "lost-continent-esto-gaza",
    "order": 1
  },
  "item-path.disc-3.lost-continent.mount-gulug-ether-rubble": {
    "sectionId": "lost-continent-gulug-upper-level",
    "order": 1
  },
  "item-path.disc-3.lost-continent.mount-gulug-red-hat": {
    "sectionId": "lost-continent-gulug-upper-level",
    "order": 2
  },
  "item-path.disc-3.lost-continent.mount-gulug-golden-hairpin-chest": {
    "sectionId": "lost-continent-gulug-upper-level",
    "order": 3
  },
  "item-path.disc-3.lost-continent.mount-gulug-gaia-gear": {
    "sectionId": "lost-continent-gulug-middle-level",
    "order": 1
  },
  "item-path.disc-3.lost-continent.mount-gulug-demons-mail": {
    "sectionId": "lost-continent-gulug-middle-level",
    "order": 2
  },
  "item-path.disc-3.lost-continent.mount-gulug-wing-edge": {
    "sectionId": "lost-continent-gulug-middle-level",
    "order": 3
  },
  "item-path.disc-3.portal-to-another-world.bran-bal-wing-edge-chest": {
    "sectionId": "portal-bran-bal-moorock",
    "order": 1
  },
  "item-path.disc-3.portal-to-another-world.bran-bal-flash-hat-chest": {
    "sectionId": "portal-bran-bal-sweep",
    "order": 1
  },
  "item-path.disc-3.portal-to-another-world.bran-bal-laboratory-elixir-pickup": {
    "sectionId": "portal-bran-bal-sweep",
    "order": 2
  },
  "item-path.disc-3.portal-to-another-world.bran-bal-inn-elixir-chest": {
    "sectionId": "portal-bran-bal-sweep",
    "order": 3
  },
  "item-path.disc-3.portal-to-another-world.bran-bal-angel-earrings-pickup": {
    "sectionId": "portal-bran-bal-sweep",
    "order": 4
  },
  "item-path.disc-3.portal-to-another-world.terra-coronet-chest": {
    "sectionId": "portal-terra-route",
    "order": 1
  },
  "item-path.disc-3.portal-to-another-world.terra-dragon-wrist-chest": {
    "sectionId": "portal-terra-route",
    "order": 2
  },
  "item-path.disc-3.portal-to-another-world.terra-elixir-chest": {
    "sectionId": "portal-terra-route",
    "order": 3
  },
  "item-path.disc-3.portal-to-another-world.terra-demons-vest-chest": {
    "sectionId": "portal-terra-route",
    "order": 4
  },
  "item-path.disc-3.portal-to-another-world.terra-remedy-chest": {
    "sectionId": "portal-terra-route",
    "order": 5
  },
  "item-path.disc-3.portal-to-another-world.terra-mythril-racket-chest": {
    "sectionId": "portal-terra-route",
    "order": 6
  },
  "item-path.disc-3.portal-to-another-world.terra-minervas-plate-chest": {
    "sectionId": "portal-terra-route",
    "order": 7
  },
  "item-path.disc-3.aerial-exploration.quan-running-shoes": {
    "sectionId": "aerial-optional-stops",
    "order": 1
  },
  "item-path.disc-3.aerial-exploration.hilda-garde-lindblum-elixir": {
    "sectionId": "aerial-lindblum-and-airship",
    "order": 1
  },
  "item-path.disc-3.aerial-exploration.hilda-garde-tent": {
    "sectionId": "aerial-lindblum-and-airship",
    "order": 2
  },
  "item-path.disc-3.lost-continent.mount-gulug-solo-dragon-elixir": {
    "sectionId": "lost-continent-gulug-mogtaka-and-dragon",
    "order": 1
  },
  "item-path.disc-1.village-of-dali.aries-stellazzio": {
    "sectionId": "village-road-and-windmill",
    "order": 1
  },
  "item-path.disc-2.journey-to-treno.scorpio-stellazzio": {
    "sectionId": "journey-treno-bentini-heights",
    "order": 1
  },
  "item-path.disc-2.madain-sari.libra-stellazzio": {
    "sectionId": "madain-sari-first-visit-ates",
    "order": 1
  },
  "item-path.disc-3.the-aftermath.sagittarius-stellazzio": {
    "sectionId": "aftermath-business-district",
    "order": 1
  },
  "item-path.disc-3.the-aftermath.elixir-card-freak-house": {
    "sectionId": "aftermath-business-district",
    "order": 2
  },
  "item-path.disc-3.the-aftermath.remedy-card-freak-house": {
    "sectionId": "aftermath-business-district",
    "order": 3
  },
  "item-path.disc-3.the-aftermath.ore-studio-recovery-candidate": {
    "sectionId": "aftermath-theater-district",
    "order": 1
  },
  "item-path.disc-3.the-aftermath.lapis-lazuli-michaels-studio": {
    "sectionId": "aftermath-theater-district",
    "order": 2
  },
  "item-path.disc-3.the-aftermath.strange-potion-michaels-studio": {
    "sectionId": "aftermath-theater-district",
    "order": 3
  },
  "item-path.disc-3.aerial-exploration.capricorn-stellazzio": {
    "sectionId": "aerial-daguerreo",
    "order": 1
  },
  "item-path.disc-4.return-to-gaia.alexandria-leo-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 1
  },
  "item-path.disc-4.return-to-gaia.quans-dwelling-scorpio-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 2
  },
  "item-path.disc-4.return-to-gaia.treno-gemini-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 3
  },
  "item-path.disc-4.return-to-gaia.madain-sari-libra-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 4
  },
  "item-path.disc-4.return-to-gaia.lindblum-sagittarius-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 5
  },
  "item-path.disc-4.return-to-gaia.quans-dwelling-ophiucus-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 6
  },
  "item-path.disc-4.return-to-gaia.treno-taurus-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 7
  },
  "item-path.disc-4.return-to-gaia.ipsens-castle-aquarius-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 8
  },
  "item-path.disc-4.return-to-gaia.burmecia-cancer-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 9
  },
  "item-path.disc-4.return-to-gaia.pisces-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 10
  },
  "item-path.disc-4.return-to-gaia.daguerreo-capricorn-stellazzio": {
    "sectionId": "gaia-return-invincible-and-stellazzio",
    "order": 11
  },
  "item-path.burmecia.cancer": {
    "sectionId": "burmecia-lower-streets",
    "order": 1
  },
  "item-path.burmecia.potion-room-chest": {
    "sectionId": "burmecia-lower-streets",
    "order": 2
  },
  "item-path.burmecia.ether-hidden": {
    "sectionId": "burmecia-lower-streets",
    "order": 3
  },
  "item-path.burmecia.soft-room-chest": {
    "sectionId": "burmecia-lower-streets",
    "order": 4
  },
  "item-path.burmecia.soft-stairwell-hidden": {
    "sectionId": "burmecia-lower-streets",
    "order": 5
  },
  "item-path.burmecia.germinas-boots-chest": {
    "sectionId": "burmecia-crumbling-balcony",
    "order": 1
  },
  "item-path.burmecia.protection-bell": {
    "sectionId": "burmecia-crumbling-balcony",
    "order": 2
  },
  "item-path.burmecia.phoenix-down-chest": {
    "sectionId": "burmecia-uptown",
    "order": 1
  },
  "item-path.burmecia.tent-chest": {
    "sectionId": "burmecia-uptown",
    "order": 2
  },
  "item-path.disc-4.return-to-gaia.dali-aries-stellazzio": {
    "sectionId": "gaia-return-dali-aries",
    "order": 1
  },
  "item-path.disc-4.return-to-gaia.black-mage-village-virgo-stellazzio": {
    "sectionId": "gaia-return-and-world-map",
    "order": 1
  },
  "item-path.disc-4.return-to-gaia.burmecia-gold-needle-suburb-room": {
    "sectionId": "gaia-return-mognet-central",
    "order": 1
  },
  "item-path.disc-4.return-to-gaia.burmecia-gold-needle-stairwell": {
    "sectionId": "gaia-return-mognet-central",
    "order": 2
  },
  "item-path.disc-4.return-to-gaia.burmecia-ether-bedroom": {
    "sectionId": "gaia-return-mognet-central",
    "order": 3
  },
  "item-path.disc-4.return-to-gaia.burmecia-phoenix-down-uptown": {
    "sectionId": "gaia-return-mognet-central",
    "order": 4
  },
  "item-path.disc-4.return-to-gaia.burmecia-tent-uptown": {
    "sectionId": "gaia-return-mognet-central",
    "order": 5
  },
  "item-path.burmecia.mythril-spear": {
    "sectionId": "burmecia-fountain-square-vault",
    "order": 1
  },
  "item-path.burmecia.lightning-staff-chest": {
    "sectionId": "burmecia-fountain-square-vault",
    "order": 2
  },
  "item-path.disc-3.portal-to-another-world.pandemonium-holy-miter-throne": {
    "sectionId": "portal-pandemonium-mind-control",
    "order": 1
  },
  "item-path.disc-3.portal-to-another-world.pandemonium-elixir-chest": {
    "sectionId": "portal-pandemonium-maze-treasures",
    "order": 1
  },
  "item-path.disc-3.portal-to-another-world.pandemonium-carabini-mail-chest": {
    "sectionId": "portal-pandemonium-maze-treasures",
    "order": 2
  },
  "item-path.disc-3.portal-to-another-world.pandemonium-battle-boots-chest": {
    "sectionId": "portal-pandemonium-maze-treasures",
    "order": 3
  },
  "item-path.disc-2.iifa-tree.hi-potion-chest": {
    "sectionId": "iifa-tree-inner-roots",
    "order": 1
  },
  "item-path.disc-2.iifa-tree.phoenix-down-chest": {
    "sectionId": "iifa-tree-inner-roots",
    "order": 2
  },
  "item-path.disc-2.iifa-tree.healing-rod-chest": {
    "sectionId": "iifa-tree-inner-roots",
    "order": 3
  },
  "item-path.disc-2.iifa-tree.ether-hidden-chest": {
    "sectionId": "iifa-tree-inner-roots",
    "order": 4
  },
  "item-path.disc-2.iifa-tree.remedy-chest": {
    "sectionId": "iifa-tree-inner-roots",
    "order": 5
  },
  "item-path.disc-2.iifa-tree.lamias-flute-chest": {
    "sectionId": "iifa-tree-inner-roots",
    "order": 6
  },
  "item-path.disc-2.iifa-tree.elixir-chest": {
    "sectionId": "iifa-tree-elevator-bottom",
    "order": 1
  },
  "item-path.disc-2.iifa-tree.brigandine-chest": {
    "sectionId": "iifa-tree-elevator-bottom",
    "order": 2
  },
  "item-path.disc-4.memoria.mace-of-zeus-stairs-pickup": {
    "sectionId": "memoria-time-warp",
    "order": 1
  },
  "item-path.disc-4.memoria.excalibur-ii-timed-pickup": {
    "sectionId": "memoria-gate-to-space-and-lich",
    "order": 1
  }
};

export const encounterSectionMap: Record<string, WalkthroughSectionPlacement> = {
  "encounter.alexandria.masked-man-opening": {
    "sectionId": "tantalus-opening",
    "order": 1
  },
  "encounter.alexandria.king-leo-stage": {
    "sectionId": "performance",
    "order": 1
  },
  "encounter.alexandria.steiner-stage-rematch": {
    "sectionId": "prima-vista-escape",
    "order": 1
  },
  "encounter.alexandria.steiner-pole-room": {
    "sectionId": "prima-vista-escape",
    "order": 2
  },
  "encounter.alexandria.steiner-final-bomb": {
    "sectionId": "prima-vista-escape",
    "order": 3
  },
  "encounter.evil-forest.random-pool": {
    "sectionId": "forest-path-monty",
    "order": 1
  },
  "encounter.evil-forest.prison-cage-garnet": {
    "sectionId": "crash-site-and-prison-cages",
    "order": 1
  },
  "encounter.evil-forest.prison-cage-vivi": {
    "sectionId": "crash-site-and-prison-cages",
    "order": 2
  },
  "encounter.evil-forest.baku-crash-site": {
    "sectionId": "prima-vista-wreckage",
    "order": 1
  },
  "encounter.evil-forest.plant-brain": {
    "sectionId": "plant-brain",
    "order": 1
  },
  "encounter.evil-forest.escape-plant-spiders": {
    "sectionId": "forest-escape-campsite",
    "order": 1
  },
  "encounter.ice-cavern.mist-jet-pool": {
    "sectionId": "ice-cavern-lower-path",
    "order": 1
  },
  "encounter.ice-cavern.black-waltz-1-sealion": {
    "sectionId": "black-waltz-one-and-sealion",
    "order": 1
  },
  "encounter.gizamaluke-grotto.random-pool": {
    "sectionId": "journey-grotto-bells",
    "order": 1
  },
  "encounter.gizamaluke-grotto.type-a-first-pair": {
    "sectionId": "journey-grotto-bells",
    "order": 2
  },
  "encounter.gizamaluke-grotto.type-a-second-pair": {
    "sectionId": "journey-grotto-bells",
    "order": 3
  },
  "encounter.gizamaluke-grotto.gizamaluke": {
    "sectionId": "journey-grotto-boss",
    "order": 1
  },
  "encounter.burmecia.city-random-pool": {
    "sectionId": "burmecia-lower-streets",
    "order": 1
  },
  "encounter.burmecia.type-a-pair": {
    "sectionId": "burmecia-lower-streets",
    "order": 2
  },
  "encounter.burmecia.suburb.mimic-chest-1": {
    "sectionId": "burmecia-lower-streets",
    "order": 3
  },
  "encounter.burmecia.suburb.mimic-chest-2": {
    "sectionId": "burmecia-lower-streets",
    "order": 4
  },
  "encounter.mist-continent-disc-1-2.daines-horse-basin": {
    "sectionId": "burmecia-lower-streets",
    "order": 5
  },
  "encounter.burmecia-region.world-map-pool": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 1
  },
  "encounter.mist-continent-disc-1-2.eunorus-plains": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 2
  },
  "encounter.mist-continent-disc-1-2.tuhandra-shores": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 3
  },
  "encounter.mist-continent-disc-1-2.lachenta-wetlands": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 4
  },
  "encounter.mist-continent-disc-1-2.nomarania-beach": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 5
  },
  "encounter.mist-continent-disc-1-2.king-ed-plains": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 6
  },
  "encounter.mist-continent-disc-1-2.metalark-shores": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 7
  },
  "encounter.mist-continent-disc-1-2.makiki-beach": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 8
  },
  "encounter.mist-continent-disc-1-2.derek-beach": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 9
  },
  "encounter.mist-continent-disc-1-2.lanshake-island": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 10
  },
  "encounter.mist-continent-disc-1-2.vube-desert": {
    "sectionId": "journey-daines-horse-basin-detours",
    "order": 11
  },
  "encounter.burmecia.uptown.mimic-chest": {
    "sectionId": "burmecia-uptown",
    "order": 1
  },
  "encounter.disc4.burmecia.suburb.mimic-chest-1": {
    "sectionId": "gaia-return-mognet-central",
    "order": 1
  },
  "encounter.disc4.burmecia.suburb.mimic-chest-2": {
    "sectionId": "gaia-return-mognet-central",
    "order": 2
  },
  "encounter.disc4.burmecia.uptown.mimic-chest": {
    "sectionId": "gaia-return-mognet-central",
    "order": 3
  },
  "encounter.burmecia.beatrix": {
    "sectionId": "burmecia-beatrix-preparation",
    "order": 1
  },
  "encounter.cleyra-trunk.bottom-sand-base.random-pool": {
    "sectionId": "cleyra-trunk",
    "order": 1
  },
  "encounter.cleyra-trunk.sandfall.random-pool": {
    "sectionId": "cleyra-trunk",
    "order": 2
  },
  "encounter.cleyra-trunk.path-to-cleyra.random-pool": {
    "sectionId": "cleyra-trunk",
    "order": 3
  },
  "encounter.cleyra-trunk.sand-fork.random-pool": {
    "sectionId": "cleyra-trunk",
    "order": 4
  },
  "encounter.cleyra-trunk.quicksand.random-pool": {
    "sectionId": "cleyra-trunk",
    "order": 5
  },
  "encounter.cleyra-trunk.quicksand-pit.sand-scorpion": {
    "sectionId": "cleyra-trunk",
    "order": 6
  },
  "encounter.cleyra-trunk.return.whirlpool-soldiers": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 1
  },
  "encounter.cleyra-trunk.return.sand-pit-soldiers": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 2
  },
  "encounter.cleyra-trunk.return.bridge-cave-soldiers": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 3
  },
  "encounter.cleyra-assault.entrance-type-b": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 4
  },
  "encounter.cleyra-assault.first-soldiers": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 5
  },
  "encounter.cleyra-assault.first-type-b-pair": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 6
  },
  "encounter.cleyra-assault.soldiers-and-type-b": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 7
  },
  "encounter.cleyra-assault.final-soldiers": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 8
  },
  "encounter.cleyra.antlion": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 9
  },
  "encounter.cleyra.beatrix": {
    "sectionId": "cleyra-antlion-evacuation",
    "order": 10
  },
  "encounter.return-to-alexandria.zorn-thorn": {
    "sectionId": "return-alexandria-zorn-thorn-and-beatrix",
    "order": 1
  },
  "encounter.return-to-alexandria.beatrix": {
    "sectionId": "return-alexandria-zorn-thorn-and-beatrix",
    "order": 2
  },
  "encounter.return-to-alexandria.ralvuimago": {
    "sectionId": "return-alexandria-gargan-roo",
    "order": 1
  },
  "encounter.return-to-alexandria.type-c-escape": {
    "sectionId": "return-alexandria-gargan-roo",
    "order": 2
  },
  "encounter.tantarian.disc-2-library": {
    "sectionId": "return-alexandria-cage-and-timer",
    "order": 1
  },
  "encounter.tantarian.disc-3-library": {
    "sectionId": "trouble-library-tantarian",
    "order": 1
  },
  "encounter.nolrich-heights.world-map-pool": {
    "sectionId": "exit-and-nolrich-heights",
    "order": 1
  },
  "encounter.nolrich-heights.friendly-mu": {
    "sectionId": "exit-and-nolrich-heights",
    "order": 2
  },
  "encounter.mist-continent-disc-1-2.nolrich-heights": {
    "sectionId": "exit-and-nolrich-heights",
    "order": 3
  },
  "encounter.dali-underground.random-pool": {
    "sectionId": "dali-underground-factory",
    "order": 1
  },
  "encounter.gunitas-basin.world-map-pool": {
    "sectionId": "dali-underground-factory",
    "order": 2
  },
  "encounter.mist-continent-disc-1-2.gunitas-basin": {
    "sectionId": "dali-underground-factory",
    "order": 3
  },
  "encounter.mist-continent-disc-1-2.melda-plains": {
    "sectionId": "dali-underground-factory",
    "order": 4
  },
  "encounter.dali.black-waltz-2": {
    "sectionId": "observatory-and-black-waltz-2",
    "order": 1
  },
  "encounter.cargo-ship.black-waltz-3": {
    "sectionId": "black-waltz-3",
    "order": 1
  },
  "encounter.treno.griffin-challenge": {
    "sectionId": "treno-griffin-preparation",
    "order": 1
  },
  "encounter.treno.amdusias-challenge": {
    "sectionId": "aerial-treno-amdusias-preparation",
    "order": 1
  },
  "encounter.treno.catoblepas-challenge": {
    "sectionId": "card-tournament-treno-sweep",
    "order": 1
  },
  "encounter.treno.behemoth-challenge": {
    "sectionId": "gaia-return-alexandria-and-treno",
    "order": 1
  },
  "encounter.summit-station.black-waltz-3-rematch": {
    "sectionId": "journey-treno-black-waltz-3",
    "order": 1
  },
  "encounter.bentini-heights.world-map-pool": {
    "sectionId": "journey-treno-bentini-heights",
    "order": 1
  },
  "encounter.bentini-heights.friendly-ghost": {
    "sectionId": "journey-treno-bentini-heights",
    "order": 2
  },
  "encounter.mist-continent-disc-1-2.popos-heights": {
    "sectionId": "journey-treno-bentini-heights",
    "order": 3
  },
  "encounter.mist-continent-disc-1-2.eesistern-coast": {
    "sectionId": "journey-treno-bentini-heights",
    "order": 4
  },
  "encounter.mist-continent-disc-1-2.bentini-heights": {
    "sectionId": "journey-treno-bentini-heights",
    "order": 5
  },
  "encounter.gargan-roo.random-pool": {
    "sectionId": "gargan-roo-mognet-and-chests",
    "order": 1
  },
  "encounter.gargan-roo.ralvurahva": {
    "sectionId": "ralvurahva-and-alexandria",
    "order": 1
  },
  "encounter.lindblum-plateau.mountain-pool": {
    "sectionId": "explore-lindblum-plateau",
    "order": 1
  },
  "encounter.lindblum-plateau.forest-pool": {
    "sectionId": "explore-lindblum-plateau",
    "order": 2
  },
  "encounter.lindblum-area.lowlands-pool": {
    "sectionId": "explore-lindblum-plateau",
    "order": 3
  },
  "encounter.mist-continent-disc-1-2.lindblum-plateau": {
    "sectionId": "explore-lindblum-plateau",
    "order": 4
  },
  "encounter.lindblum.festival-random-pool": {
    "sectionId": "lindblum-telescope-festival",
    "order": 1
  },
  "encounter.lindblum.festival-zaghnol": {
    "sectionId": "lindblum-telescope-festival",
    "order": 2
  },
  "encounter.qus-marsh.disc-1-interior-pool": {
    "sectionId": "explore-qs-marsh",
    "order": 1
  },
  "encounter.qus-marsh.outer-continent-disc-ii-pool": {
    "sectionId": "fossil-roo-point-of-no-return",
    "order": 1
  },
  "encounter.qus-marsh.quale-99-frogs": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 1
  },
  "encounter.mist-continent-disc-4.gunitas-basin": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 2
  },
  "encounter.mist-continent-disc-4.melda-plains": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 3
  },
  "encounter.mist-continent-disc-4.nolrich-heights": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 4
  },
  "encounter.mist-continent-disc-4.byan-heights": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 5
  },
  "encounter.mist-continent-disc-4.eunorus-plains": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 6
  },
  "encounter.mist-continent-disc-4.tuhandra-shores": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 7
  },
  "encounter.mist-continent-disc-4.lachenta-wetlands": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 8
  },
  "encounter.mist-continent-disc-4.nomarania-beach": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 9
  },
  "encounter.mist-continent-disc-4.king-ed-plains": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 10
  },
  "encounter.mist-continent-disc-4.metalark-shores": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 11
  },
  "encounter.mist-continent-disc-4.makiki-beach": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 12
  },
  "encounter.mist-continent-disc-4.derek-beach": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 13
  },
  "encounter.mist-continent-disc-4.lanshake-island": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 14
  },
  "encounter.mist-continent-disc-4.suma-archipelago": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 15
  },
  "encounter.mist-continent-disc-4.deadly-cape": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 16
  },
  "encounter.mist-continent-disc-4.edgecry-coast": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 17
  },
  "encounter.mist-continent-disc-4.togull-beach": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 18
  },
  "encounter.mist-continent-disc-4.eleanor-coast": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 19
  },
  "encounter.mist-continent-disc-4.popos-heights": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 20
  },
  "encounter.mist-continent-disc-4.daines-horse-basin": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 21
  },
  "encounter.mist-continent-disc-4.vube-desert": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 22
  },
  "encounter.mist-continent-disc-4.eesistern-coast": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 23
  },
  "encounter.mist-continent-disc-4.bentini-heights": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 24
  },
  "encounter.mist-continent-disc-4.bohden-heights": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 25
  },
  "encounter.mist-continent-disc-4.zamo-basin": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 26
  },
  "encounter.mist-continent-disc-4.alexandria-plateau": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 27
  },
  "encounter.return-to-gaia.sacrobless-gimme-cat": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 28
  },
  "encounter.return-to-gaia.mist-continent-world-map": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 29
  },
  "encounter.return-to-gaia.mist-continent-friendly-creatures": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 30
  },
  "encounter.return-to-gaia.outer-continent-world-map": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 31
  },
  "encounter.return-to-gaia.lost-continent-world-map": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 32
  },
  "encounter.return-to-gaia.forgotten-continent-world-map": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 33
  },
  "encounter.return-to-gaia.lost-continent-beach-pool": {
    "sectionId": "gaia-return-world-map-sidequests",
    "order": 34
  },
  "encounter.outer-continent.dirt-pool": {
    "sectionId": "outer-continent-world-map",
    "order": 1
  },
  "encounter.outer-continent.grass-pool": {
    "sectionId": "outer-continent-world-map",
    "order": 2
  },
  "encounter.outer-continent.marsh-pool": {
    "sectionId": "outer-continent-world-map",
    "order": 3
  },
  "encounter.outer-continent.forest-pool": {
    "sectionId": "outer-continent-world-map",
    "order": 4
  },
  "encounter.outer-continent.beach-pool": {
    "sectionId": "outer-continent-world-map",
    "order": 5
  },
  "encounter.outer-continent.disc-2-3-beach-pool": {
    "sectionId": "outer-continent-world-map",
    "order": 6
  },
  "encounter.magdalene-forest.outer-forest-pool": {
    "sectionId": "magdalene-forest-and-dead-forest",
    "order": 1
  },
  "encounter.magdalene-forest.dead-forest-pool": {
    "sectionId": "magdalene-forest-and-dead-forest",
    "order": 2
  },
  "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 1
  },
  "encounter.forgotten-continent.yuanshao-peninsula-mountain-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 2
  },
  "encounter.forgotten-continent.yuanshao-peninsula-grass-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 3
  },
  "encounter.forgotten-continent.yuanshao-peninsula-forest-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 4
  },
  "encounter.forgotten-continent.hadris-basin-dirt-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 5
  },
  "encounter.forgotten-continent.hadris-basin-grass-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 6
  },
  "encounter.forgotten-continent.pilkiras-island-dirt-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 7
  },
  "encounter.forgotten-continent.pilkiras-island-mountain-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 8
  },
  "encounter.forgotten-continent.pilkiras-island-forest-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 9
  },
  "encounter.forgotten-continent.gusty-valley-dirt-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 10
  },
  "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 11
  },
  "encounter.forgotten-continent.gusty-valley-mountain-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 12
  },
  "encounter.forgotten-continent.gusty-valley-grass-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 13
  },
  "encounter.forgotten-continent.gusty-valley-forest-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 14
  },
  "encounter.forgotten-continent.blairsurpass-dirt-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 15
  },
  "encounter.forgotten-continent.blairsurpass-mountain-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 16
  },
  "encounter.forgotten-continent.blairsurpass-grass-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 17
  },
  "encounter.forgotten-continent.blairsurpass-forest-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 18
  },
  "encounter.forgotten-continent.blairsurpass-marsh-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 19
  },
  "encounter.forgotten-continent.seaways-dirt-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 20
  },
  "encounter.forgotten-continent.seaways-sunrise-dirt-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 21
  },
  "encounter.forgotten-continent.seaways-mountain-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 22
  },
  "encounter.forgotten-continent.seaways-grass-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 23
  },
  "encounter.forgotten-continent.seaways-sunrise-grass-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 24
  },
  "encounter.forgotten-continent.seaways-forest-pool": {
    "sectionId": "forgotten-continent-landing",
    "order": 25
  },
  "encounter.blairsurpass.qus-marsh.anemone-opportunity": {
    "sectionId": "forgotten-continent-landing",
    "order": 26
  },
  "encounter.oeilvert.ark": {
    "sectionId": "oeilvert-ark-preparation",
    "order": 1
  },
  "encounter.conde-petie-mountain-path.random-pool": {
    "sectionId": "mountain-path-hilgigars-and-stones",
    "order": 1
  },
  "encounter.conde-petie-mountain-path.hilgigars": {
    "sectionId": "mountain-path-hilgigars-and-stones",
    "order": 2
  },
  "encounter.conde-petie-mountain-path.lucid-plains-pool": {
    "sectionId": "mountain-path-hilgigars-and-stones",
    "order": 3
  },
  "encounter.conde-petie-mountain-path.friendly-yeti": {
    "sectionId": "mountain-path-hilgigars-and-stones",
    "order": 4
  },
  "encounter.journey-to-iifa-tree.pualei-plains-pool": {
    "sectionId": "journey-iifa-mountain-path-return",
    "order": 1
  },
  "encounter.journey-to-iifa-tree.friendly-nymph": {
    "sectionId": "journey-iifa-mountain-path-return",
    "order": 2
  },
  "encounter.madain-sari.banyano-shores-pool": {
    "sectionId": "madain-sari-arrival",
    "order": 1
  },
  "encounter.picking-up-trail.kiera-desert-sand-pool": {
    "sectionId": "trail-black-mage-village",
    "order": 1
  },
  "encounter.picking-up-trail.antlion-wrong-sandpit": {
    "sectionId": "trail-sinkhole-and-party-split",
    "order": 1
  },
  "encounter.desert-palace.random-pool": {
    "sectionId": "desert-palace-cid-and-mogshop",
    "order": 1
  },
  "encounter.desert-palace.valia-pira": {
    "sectionId": "desert-palace-valia-pira-and-exit",
    "order": 1
  },
  "encounter.ipsens-castle.initial-area-pool": {
    "sectionId": "ipsens-enemies-and-blue-magic",
    "order": 1
  },
  "encounter.ipsens-castle.stairwell-lift-pool": {
    "sectionId": "ipsens-enemies-and-blue-magic",
    "order": 2
  },
  "encounter.ipsens-castle.mural-room-pool": {
    "sectionId": "ipsens-enemies-and-blue-magic",
    "order": 3
  },
  "encounter.ipsens-castle.treasure-hunting-pool": {
    "sectionId": "ipsens-enemies-and-blue-magic",
    "order": 4
  },
  "encounter.ipsens-castle.taharka": {
    "sectionId": "ipsens-mirrors-and-taharka",
    "order": 1
  },
  "encounter.breaking-the-seal.earth-guardian": {
    "sectionId": "breaking-seal-earth-guardian",
    "order": 1
  },
  "encounter.pinnacle-rocks.random-pool": {
    "sectionId": "pinnacle-rocks-arrival-and-monty",
    "order": 1
  },
  "encounter.fossil-roo.random-pool": {
    "sectionId": "fossil-roo-entrance-and-lani",
    "order": 1
  },
  "encounter.fossil-roo.lani": {
    "sectionId": "fossil-roo-entrance-and-lani",
    "order": 2
  },
  "encounter.fossil-roo.armodullahan-chase": {
    "sectionId": "fossil-roo-entrance-and-lani",
    "order": 3
  },
  "encounter.lanar-island.qus-marsh.anemone-opportunity": {
    "sectionId": "high-seas-lanar-island",
    "order": 1
  },
  "encounter.on-the-high-seas.gimme-cat-island-grass": {
    "sectionId": "high-seas-lanar-island",
    "order": 2
  },
  "encounter.mist-continent-disc-3.gunitas-basin": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 1
  },
  "encounter.mist-continent-disc-3.melda-plains": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 2
  },
  "encounter.mist-continent-disc-3.lindblum-plateau": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 3
  },
  "encounter.mist-continent-disc-3.eunorus-plains": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 4
  },
  "encounter.mist-continent-disc-3.lachenta-wetlands": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 5
  },
  "encounter.mist-continent-disc-3.king-ed-plains": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 6
  },
  "encounter.mist-continent-disc-3.metalark-shores": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 7
  },
  "encounter.mist-continent-disc-3.makiki-beach": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 8
  },
  "encounter.mist-continent-disc-3.derek-beach": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 9
  },
  "encounter.mist-continent-disc-3.suma-archipelago": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 10
  },
  "encounter.mist-continent-disc-3.deadly-cape": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 11
  },
  "encounter.mist-continent-disc-3.edgecry-coast": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 12
  },
  "encounter.mist-continent-disc-3.togull-beach": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 13
  },
  "encounter.mist-continent-disc-3.eleanor-coast": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 14
  },
  "encounter.mist-continent-disc-3.vube-desert": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 15
  },
  "encounter.mist-continent-disc-3.zamo-basin": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 16
  },
  "encounter.mist-continent-disc-3.alexandria-plateau": {
    "sectionId": "aerial-ragtime-mouse",
    "order": 17
  },
  "encounter.mist-continent-disc-3.nolrich-heights": {
    "sectionId": "aerial-grotto-and-ponds",
    "order": 1
  },
  "encounter.mist-continent-disc-3.byan-heights": {
    "sectionId": "aerial-grotto-and-ponds",
    "order": 2
  },
  "encounter.mist-continent-disc-3.tuhandra-shores": {
    "sectionId": "aerial-grotto-and-ponds",
    "order": 3
  },
  "encounter.mist-continent-disc-3.nomarania-beach": {
    "sectionId": "aerial-grotto-and-ponds",
    "order": 4
  },
  "encounter.mist-continent-disc-3.popos-heights": {
    "sectionId": "aerial-grotto-and-ponds",
    "order": 5
  },
  "encounter.mist-continent-disc-3.daines-horse-basin": {
    "sectionId": "aerial-grotto-and-ponds",
    "order": 6
  },
  "encounter.mist-continent-disc-3.eesistern-coast": {
    "sectionId": "aerial-grotto-and-ponds",
    "order": 7
  },
  "encounter.mist-continent-disc-3.bentini-heights": {
    "sectionId": "aerial-grotto-and-ponds",
    "order": 8
  },
  "encounter.mist-continent-disc-3.bohden-heights": {
    "sectionId": "aerial-grotto-and-ponds",
    "order": 9
  },
  "encounter.mist-continent-disc-3.lanshake-island": {
    "sectionId": "aerial-daguerreo",
    "order": 1
  },
  "encounter.mist-continent-disc-4.lindblum-plateau": {
    "sectionId": "gaia-return-late-quests",
    "order": 1
  },
  "encounter.lost-continent.feather-circle-teacher": {
    "sectionId": "lost-continent-party-and-field",
    "order": 1
  },
  "encounter.lost-continent.friendly-feather-circle": {
    "sectionId": "lost-continent-party-and-field",
    "order": 2
  },
  "encounter.lost-continent.disc-3.beach-pool": {
    "sectionId": "lost-continent-party-and-field",
    "order": 3
  },
  "encounter.mount-gulug.red-dragon-return-pair": {
    "sectionId": "lost-continent-gulug-middle-level",
    "order": 1
  },
  "encounter.mount-gulug.red-dragon-mineshaft": {
    "sectionId": "lost-continent-gulug-middle-level",
    "order": 2
  },
  "encounter.mount-gulug.red-dragon-lower-pair": {
    "sectionId": "lost-continent-gulug-mogtaka-and-dragon",
    "order": 1
  },
  "encounter.mount-gulug.meltigemini": {
    "sectionId": "lost-continent-gulug-boss",
    "order": 1
  },
  "encounter.mount-gulug.common-pool": {
    "sectionId": "lost-continent-gulug-upper-level",
    "order": 1
  },
  "encounter.mount-gulug.building-pool": {
    "sectionId": "lost-continent-gulug-upper-level",
    "order": 2
  },
  "encounter.mount-gulug.outside-pool": {
    "sectionId": "lost-continent-gulug-upper-level",
    "order": 3
  },
  "encounter.pandemonium.fixed-amdusias": {
    "sectionId": "portal-pandemonium-mind-control",
    "order": 1
  },
  "encounter.pandemonium.fixed-abadon": {
    "sectionId": "portal-pandemonium-mind-control",
    "order": 2
  },
  "encounter.pandemonium.fixed-shell-dragon": {
    "sectionId": "portal-pandemonium-mind-control",
    "order": 3
  },
  "encounter.pandemonium.mover-trio": {
    "sectionId": "portal-pandemonium-mind-control",
    "order": 4
  },
  "encounter.pandemonium.random-pool": {
    "sectionId": "portal-pandemonium-maze-treasures",
    "order": 1
  },
  "encounter.pandemonium.silver-dragon": {
    "sectionId": "portal-pandemonium-final-bosses",
    "order": 1
  },
  "encounter.pandemonium.garland": {
    "sectionId": "portal-pandemonium-final-bosses",
    "order": 2
  },
  "encounter.pandemonium.kuja": {
    "sectionId": "portal-pandemonium-final-bosses",
    "order": 3
  },
  "encounter.iifa-tree.tree-roots-pool": {
    "sectionId": "iifa-tree-outer-seal",
    "order": 1
  },
  "encounter.iifa-tree.inner-roots-pool": {
    "sectionId": "iifa-tree-inner-roots",
    "order": 1
  },
  "encounter.iifa-tree.fixed-zombie-trio": {
    "sectionId": "iifa-tree-elevator-bottom",
    "order": 1
  },
  "encounter.iifa-tree.fixed-dracozombie": {
    "sectionId": "iifa-tree-elevator-bottom",
    "order": 2
  },
  "encounter.iifa-tree.soulcage": {
    "sectionId": "iifa-tree-soulcage",
    "order": 1
  },
  "encounter.return-madain-sari.scarlet-hair": {
    "sectionId": "return-madain-scarlet-hair",
    "order": 1
  },
  "encounter.iifa-tree-return.mistodon-upper-pair": {
    "sectionId": "battle-iifa-mistodon-pair",
    "order": 1
  },
  "encounter.iifa-tree-return.mistodon-after-dagger": {
    "sectionId": "battle-iifa-mistodon-pair",
    "order": 2
  },
  "encounter.iifa-tree-return.mistodon-kouryaku-midpoint": {
    "sectionId": "battle-iifa-mistodon-pair",
    "order": 3
  },
  "encounter.iifa-tree-return.mistodon-kouryaku-before-summoning-mound": {
    "sectionId": "battle-iifa-mistodon-pair",
    "order": 4
  },
  "encounter.iifa-tree-return.mistodon-reported-downhill-pool": {
    "sectionId": "battle-iifa-mistodon-pair",
    "order": 5
  },
  "encounter.iifa-tree.nova-dragon": {
    "sectionId": "second-iifa-nova-dragon",
    "order": 1
  },
  "encounter.memoria.hades": {
    "sectionId": "memoria-ruins-and-hades",
    "order": 1
  },
  "encounter.memoria.maliris": {
    "sectionId": "memoria-maliris",
    "order": 1
  },
  "encounter.memoria.tiamat": {
    "sectionId": "memoria-time-interval-and-tiamat",
    "order": 1
  },
  "encounter.memoria.tiamat-crystal-world": {
    "sectionId": "memoria-crystal-world-and-deathguise",
    "order": 1
  },
  "encounter.memoria.guardian-reanimation-pool": {
    "sectionId": "memoria-crystal-world-and-deathguise",
    "order": 2
  },
  "encounter.memoria.deathguise": {
    "sectionId": "memoria-crystal-world-and-deathguise",
    "order": 3
  },
  "encounter.memoria.main-and-late-enemy-pool": {
    "sectionId": "memoria-gate-to-space-and-lich",
    "order": 1
  },
  "encounter.memoria.lich": {
    "sectionId": "memoria-gate-to-space-and-lich",
    "order": 2
  },
  "encounter.memoria.kraken": {
    "sectionId": "memoria-kraken",
    "order": 1
  },
  "encounter.final-preparations.ozma": {
    "sectionId": "final-preparations-ozma",
    "order": 1
  },
  "encounter.final-battle.trance-kuja": {
    "sectionId": "final-battle-trance-kuja",
    "order": 1
  },
  "encounter.final-battle.necron": {
    "sectionId": "final-battle-necron",
    "order": 1
  },
  "encounter.oeilvert.epitaph-pool": {
    "sectionId": "oeilvert-planetarium-and-light-route",
    "order": 1
  },
  "encounter.aerial-exploration.vile-island-yan-pool": {
    "sectionId": "aerial-friendly-yan",
    "order": 1
  },
  "encounter.aerial-exploration.vile-island-friendly-yan": {
    "sectionId": "aerial-friendly-yan",
    "order": 2
  },
  "encounter.portal-to-another-world.ring-leader-pool": {
    "sectionId": "portal-terra-route",
    "order": 1
  },
  "encounter.ragtime-mouse.world-map-forest-quiz": {
    "sectionId": "ice-ragtime-mouse-early-window",
    "order": 1
  }
};

export const shopSectionMap: Record<string, WalkthroughSectionPlacement> = {
  "disc-2.treno::Treno Auction House": {
    "sectionId": "treno-city-pickups-and-mognet",
    "order": 1
  },
  "disc-2.treno::Treno Item Shop": {
    "sectionId": "treno-city-pickups-and-mognet",
    "order": 2
  },
  "disc-2.treno::Treno Weapon & Armor Shop": {
    "sectionId": "treno-city-pickups-and-mognet",
    "order": 3
  },
  "disc-3.on-the-high-seas::Treno Auction House": {
    "sectionId": "high-seas-gates-and-treno",
    "order": 1
  },
  "disc-3.on-the-high-seas::Treno Weapon & Armor Shop": {
    "sectionId": "high-seas-gates-and-treno",
    "order": 2
  },
  "disc-4.return-to-gaia::Stiltzkin's eighth Alexandria bundle": {
    "sectionId": "gaia-return-alexandria-and-treno",
    "order": 1
  },
  "disc-4.return-to-gaia::Treno Auction House": {
    "sectionId": "gaia-return-alexandria-and-treno",
    "order": 2
  },
  "disc-4.return-to-gaia::Treno Weapon & Armor Shop": {
    "sectionId": "gaia-return-alexandria-and-treno",
    "order": 3
  },
  "disc-3.on-the-high-seas::Lindblum Weapon & Item Shop": {
    "sectionId": "high-seas-lindblum-return",
    "order": 1
  },
  "disc-3.forgotten-continent::Mimoza's Mogshop": {
    "sectionId": "oeilvert-first-room-and-moogle-room",
    "order": 1
  },
  "disc-3.forgotten-continent::Stiltzkin's sixth Oeilvert bundle": {
    "sectionId": "oeilvert-first-room-and-moogle-room",
    "order": 2
  },
  "disc-3.desert-palace::Mojito's Mogshop": {
    "sectionId": "desert-palace-cid-and-mogshop",
    "order": 1
  },
  "disc-2.outer-continent::Thomas Goldpiler's Weapon Shop": {
    "sectionId": "conde-petie-pickups-and-mognet",
    "order": 1
  },
  "disc-2.outer-continent::Wendy Grocer's Item Shop": {
    "sectionId": "conde-petie-arrival-and-ates",
    "order": 1
  },
  "disc-3.on-the-high-seas::Thomas Goldpiler's Weapon Shop": {
    "sectionId": "high-seas-conde-petie",
    "order": 1
  },
  "disc-3.on-the-high-seas::Wendy Grocer's Item Shop": {
    "sectionId": "high-seas-conde-petie",
    "order": 2
  },
  "disc-2.outer-continent::Black Mage Village Item Shop": {
    "sectionId": "conde-petie-departure-check",
    "order": 1
  },
  "disc-2.outer-continent::Black Mage Village Weapon Shop": {
    "sectionId": "conde-petie-departure-check",
    "order": 2
  },
  "disc-2.madain-sari::Morrison's Mogshop": {
    "sectionId": "madain-sari-morrison-departure",
    "order": 1
  },
  "disc-3.the-home-front::Alexandria Weapon Shop": {
    "sectionId": "home-front-zidane-and-shops",
    "order": 1
  },
  "disc-3.the-home-front::Stiltzkin's fifth Alexandria bundle": {
    "sectionId": "home-front-town-and-steeple",
    "order": 1
  },
  "disc-3.card-tournament::Treno Auction House": {
    "sectionId": "card-tournament-treno-sweep",
    "order": 1
  },
  "disc-3.card-tournament::Treno Item Shop": {
    "sectionId": "card-tournament-treno-sweep",
    "order": 2
  },
  "disc-3.card-tournament::Treno Weapon & Armor Shop": {
    "sectionId": "card-tournament-treno-sweep",
    "order": 3
  },
  "disc-3.on-the-high-seas::Esto Gaza Shop": {
    "sectionId": "high-seas-esto-gaza",
    "order": 1
  },
  "disc-3.lost-continent::Esto Gaza Shop": {
    "sectionId": "lost-continent-esto-gaza",
    "order": 1
  },
  "disc-3.aerial-exploration::Treno Weapon Shop": {
    "sectionId": "aerial-treno-amdusias-preparation",
    "order": 1
  },
  "disc-3.aerial-exploration::Atla's Mogshop": {
    "sectionId": "aerial-lindblum-and-airship",
    "order": 1
  },
  "disc-3.aerial-exploration::Lindblum Weapon & Item Shop": {
    "sectionId": "aerial-lindblum-and-airship",
    "order": 3
  },
  "disc-3.picking-up-the-trail::Black Mage Village Weapon Shop": {
    "sectionId": "trail-black-mage-village",
    "order": 1
  },
  "disc-3.aerial-exploration::Daguerreo Weapon Shop": {
    "sectionId": "aerial-daguerreo",
    "order": 1
  },
  "disc-3.aerial-exploration::South Gate equipment listing": {
    "sectionId": "aerial-daguerreo",
    "order": 2
  },
  "disc-1.village-of-dali::Dali Item Shop": {
    "sectionId": "village-road-and-windmill",
    "order": 1
  },
  "disc-1.village-of-dali::Dali Weapon Shop": {
    "sectionId": "village-road-and-windmill",
    "order": 2
  },
  "disc-4.return-to-gaia::Black Mage Village Item Shop": {
    "sectionId": "gaia-return-and-world-map",
    "order": 1
  },
  "disc-4.return-to-gaia::Black Mage Village Weapon Shop": {
    "sectionId": "gaia-return-and-world-map",
    "order": 2
  },
  "disc-4.return-to-gaia::Daguerreo Weapon Shop": {
    "sectionId": "gaia-return-late-quests",
    "order": 1
  },
  "disc-1.lindblum::Dragon's Gate Merchant": {
    "sectionId": "lindblum-after-festival-shops",
    "order": 1
  },
  "disc-3.portal-to-another-world::Moorock's Mogshop": {
    "sectionId": "portal-bran-bal-moorock",
    "order": 1
  },
  "disc-3.portal-to-another-world::Stiltzkin's seventh Bran Bal bundle": {
    "sectionId": "portal-bran-bal-moorock",
    "order": 2
  },
  "disc-2.cleyra::Burmecian Soldier Dan's Weapon Shop": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 1
  },
  "disc-2.cleyra::Stair Maiden Nina's Item Shop": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 2
  },
  "disc-2.cleyra::Stiltzkin's second Cleyra bundle": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 3
  },
  "disc-2.journey-to-treno::Summit Station Shop": {
    "sectionId": "journey-treno-summit-station",
    "order": 1
  },
  "disc-2.return-to-lindblum::Alice's Item Shop": {
    "sectionId": "return-lindblum-business-district",
    "order": 1
  },
  "disc-2.return-to-lindblum::Dragoo's Weapon Shop": {
    "sectionId": "return-lindblum-business-district",
    "order": 2
  },
  "disc-3.ipsens-castle::Kumool's Mogshop": {
    "sectionId": "ipsens-entrance-and-kumool",
    "order": 1
  },
  "disc-1.evil-forest::Cinna's Item Shop": {
    "sectionId": "wreckage-supplies-and-exit",
    "order": 1
  },
  "disc-3.card-tournament::Dali Weapon Shop": {
    "sectionId": "card-tournament-dali-detour",
    "order": 1
  },
  "disc-1.ice-cavern::Melda Arch Shop": {
    "sectionId": "gunitas-north-gate-detour",
    "order": 1
  },
  "disc-2.magdalene-forest::Black Mage Village Weapon Shop": {
    "sectionId": "black-mage-village-pickups-and-shops",
    "order": 1
  },
  "disc-4.return-to-gaia::Atla's Mogshop": {
    "sectionId": "gaia-return-mognet-central",
    "order": 1
  },
  "disc-4.return-to-gaia::Kumool's Mogshop": {
    "sectionId": "gaia-return-mognet-central",
    "order": 2
  },
  "disc-2.return-to-lindblum::Dragon's Gate Merchant": {
    "sectionId": "return-lindblum-departure",
    "order": 1
  },
  "disc-2.journey-to-outer-continent::Fossil Roo Treasure Hunter's Shop": {
    "sectionId": "fossil-roo-near-reaches",
    "order": 1
  },
  "disc-2.journey-to-outer-continent::Stiltzkin's third Fossil Roo bundle": {
    "sectionId": "fossil-roo-near-reaches",
    "order": 2
  },
  "disc-1.exploring-lindblum-kingdom::Mene's Chocobo Hot & Cold Shop": {
    "sectionId": "explore-chocobos-forest",
    "order": 1
  },
  "disc-1.burmecia::Atla's Mogshop": {
    "sectionId": "burmecia-fountain-square-vault",
    "order": 1
  },
  "disc-1.burmecia::Stiltzkin's first Burmecia bundle": {
    "sectionId": "burmecia-fountain-square-vault",
    "order": 2
  },
  "disc-3.on-the-high-seas::Alexandria Item Shop": {
    "sectionId": "high-seas-alexandria-ruins",
    "order": 1
  },
  "disc-2.journey-to-cleyra::Atla's Mogshop": {
    "sectionId": "ralvurahva-and-alexandria",
    "order": 1
  },
  "disc-2.journey-to-treno::Dali Weapon Shop": {
    "sectionId": "journey-treno-south-gate-and-dali",
    "order": 1
  },
  "disc-4.return-to-gaia::Dali Weapon Shop": {
    "sectionId": "gaia-return-dali-aries",
    "order": 1
  },
  "disc-1.lindblum::Dragoo's Weapon Shop": {
    "sectionId": "lindblum-business-district",
    "order": 1
  },
  "disc-2.return-to-madain-sari::Morrison's Mogshop": {
    "sectionId": "return-madain-route",
    "order": 1
  }
};

export const synthesisSectionMap: Record<string, WalkthroughSectionPlacement> = {
  "disc-3.aerial-exploration::Synthesis Expert's Shop": {
    "sectionId": "aerial-daguerreo",
    "order": 1
  },
  "disc-4.return-to-gaia::Black Cat Synthesis Shop": {
    "sectionId": "gaia-return-and-world-map",
    "order": 1
  },
  "disc-4.return-to-gaia::Lindblum Synthesis Shop": {
    "sectionId": "gaia-return-and-world-map",
    "order": 2
  },
  "disc-4.memoria::Hades's Master Synthesist Shop": {
    "sectionId": "memoria-ruins-and-hades",
    "order": 1
  },
  "disc-3.card-tournament::Treno Synthesis Shop": {
    "sectionId": "card-tournament-treno-sweep",
    "order": 1
  },
  "disc-3.on-the-high-seas::Wayne's Synthesis Shop": {
    "sectionId": "high-seas-lindblum-return",
    "order": 1
  },
  "disc-2.outer-continent::Black Cat Synthesis Shop": {
    "sectionId": "conde-petie-departure-check",
    "order": 1
  },
  "disc-2.return-to-lindblum::Torres' Synthesis Shop": {
    "sectionId": "return-lindblum-business-district",
    "order": 1
  },
  "disc-3.the-home-front::Alexandria Synthesis Shop": {
    "sectionId": "home-front-zidane-and-shops",
    "order": 1
  },
  "disc-3.the-aftermath::Wandering Alexandria Synthesis Shop": {
    "sectionId": "aftermath-business-district",
    "order": 1
  },
  "disc-3.the-aftermath::Wayne's Synthesis Shop": {
    "sectionId": "aftermath-business-district",
    "order": 2
  },
  "disc-4.return-to-gaia::Treno Synthesis Shop": {
    "sectionId": "gaia-return-alexandria-and-treno",
    "order": 1
  },
  "disc-4.return-to-gaia::Daguerreo Synthesis Expert": {
    "sectionId": "gaia-return-late-quests",
    "order": 1
  },
  "disc-2.treno::Treno Synthesis Shop": {
    "sectionId": "treno-supersoft-and-exit",
    "order": 1
  },
  "disc-1.lindblum::Torres' Synthesis Shop": {
    "sectionId": "lindblum-business-district",
    "order": 1
  },
  "disc-2.magdalene-forest::Black Cat Synthesis Shop": {
    "sectionId": "black-mage-village-pickups-and-shops",
    "order": 1
  },
  "disc-3.on-the-high-seas::Treno Synthesis Shop": {
    "sectionId": "high-seas-gates-and-treno",
    "order": 1
  },
  "disc-3.aerial-exploration::Wayne's Synthesis Shop": {
    "sectionId": "aerial-black-mage-village-shops",
    "order": 1
  }
};

export const ateSectionMap: Record<string, WalkthroughSectionPlacement> = {
  "ate-forest-keeper": {
    "sectionId": "crash-site-and-prison-cages",
    "order": 1
  },
  "ate-time-to-escape": {
    "sectionId": "prima-vista-wreckage",
    "order": 1
  },
  "ate-girl-left-behind": {
    "sectionId": "prima-vista-wreckage",
    "order": 2
  },
  "ate-my-little-baby": {
    "sectionId": "prima-vista-wreckage",
    "order": 3
  },
  "ate-orchestra-in-the-forest": {
    "sectionId": "forest-path-monty",
    "order": 1
  },
  "ate-do-as-i-say-not-as-i-do": {
    "sectionId": "forest-path-monty",
    "order": 2
  },
  "ate-mogster-lesson-1": {
    "sectionId": "forest-escape-campsite",
    "order": 1
  },
  "ate-mogster-lesson-2": {
    "sectionId": "mois-and-mognet",
    "order": 1
  },
  "ate-dali-vivi-confused": {
    "sectionId": "dali-inn-and-first-ates",
    "order": 1
  },
  "ate-dali-cats-eye": {
    "sectionId": "dali-inn-and-first-ates",
    "order": 2
  },
  "ate-dali-dagger-tries": {
    "sectionId": "village-road-and-windmill",
    "order": 1
  },
  "ate-dali-cats-eye-2": {
    "sectionId": "village-road-and-windmill",
    "order": 2
  },
  "ate-dali-dagger-tries-harder": {
    "sectionId": "village-road-and-windmill",
    "order": 3
  },
  "ate-dali-queen-brahnes-steiner": {
    "sectionId": "village-road-and-windmill",
    "order": 4
  },
  "ate-lindblum-small-town-knight": {
    "sectionId": "lindblum-business-district",
    "order": 1
  },
  "ate-lindblum-vivi-shopping": {
    "sectionId": "lindblum-business-district",
    "order": 2
  },
  "ate-mogster-lesson-3": {
    "sectionId": "lindblum-business-district",
    "order": 3
  },
  "ate-lindblum-steam-engine": {
    "sectionId": "lindblum-theater-district",
    "order": 1
  },
  "ate-lindblum-what-can-i-do": {
    "sectionId": "lindblum-theater-district",
    "order": 2
  },
  "ate-lindblum-baku-and-his-crew": {
    "sectionId": "lindblum-theater-district",
    "order": 3
  },
  "ate-treno-tradition": {
    "sectionId": "treno-ate-route",
    "order": 1
  },
  "ate-treno-pursuit": {
    "sectionId": "treno-ate-route",
    "order": 2
  },
  "ate-treno-confusion": {
    "sectionId": "treno-ate-route",
    "order": 3
  },
  "ate-treno-ambition": {
    "sectionId": "treno-ate-route",
    "order": 4
  },
  "ate-treno-meeting-place": {
    "sectionId": "treno-ate-route",
    "order": 5
  },
  "ate-treno-unexpected-visitor": {
    "sectionId": "treno-ate-route",
    "order": 6
  },
  "ate-treno-crime-and-punishment": {
    "sectionId": "treno-supersoft-and-exit",
    "order": 1
  },
  "ate-cleyra-no-yummie-yummies": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 1
  },
  "ate-cleyra-dont-hate-me": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 2
  },
  "ate-cleyra-i-havent-hurt-anyone": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 3
  },
  "ate-cleyra-there-a-mushroom": {
    "sectionId": "cleyra-settlement-before-antlion",
    "order": 4
  },
  "ate-alexandria-friendship": {
    "sectionId": "return-alexandria-zorn-thorn-and-beatrix",
    "order": 1
  },
  "ate-lindblum-third-jewel": {
    "sectionId": "return-lindblum-reunion-and-ate",
    "order": 1
  },
  "ate-lindblum-brahnes-fleet": {
    "sectionId": "return-lindblum-departure",
    "order": 1
  },
  "ate-lindblum-how-infuriating": {
    "sectionId": "return-lindblum-departure",
    "order": 2
  },
  "ate-conde-petie-vivi-and-couple": {
    "sectionId": "conde-petie-arrival-and-ates",
    "order": 1
  },
  "ate-conde-petie-quina-accused": {
    "sectionId": "conde-petie-arrival-and-ates",
    "order": 2
  },
  "ate-conde-petie-quina-cant-communicate": {
    "sectionId": "conde-petie-arrival-and-ates",
    "order": 3
  },
  "ate-conde-petie-dagger-and-william": {
    "sectionId": "conde-petie-arrival-and-ates",
    "order": 4
  },
  "ate-conde-petie-hungry-bryan": {
    "sectionId": "conde-petie-arrival-and-ates",
    "order": 5
  },
  "ate-bmv-everyday-life": {
    "sectionId": "black-mage-village-ates-and-mognet",
    "order": 1
  },
  "ate-bmv-life-on-the-run": {
    "sectionId": "black-mage-village-ates-and-mognet",
    "order": 2
  },
  "ate-bmv-gourmands-nose": {
    "sectionId": "black-mage-village-ates-and-mognet",
    "order": 3
  },
  "ate-bmv-different-language": {
    "sectionId": "black-mage-village-ates-and-mognet",
    "order": 4
  },
  "ate-bmv-visitor-not-invader": {
    "sectionId": "black-mage-village-ates-and-mognet",
    "order": 5
  },
  "ate-bmv-life-cycle": {
    "sectionId": "black-mage-village-ates-and-mognet",
    "order": 6
  },
  "ate-mountain-path-nuptial-joy": {
    "sectionId": "conde-petie-second-visit",
    "order": 1
  },
  "ate-madain-vivis-feelings": {
    "sectionId": "madain-sari-first-visit-ates",
    "order": 1
  },
  "ate-madain-daggers-feelings": {
    "sectionId": "madain-sari-first-visit-ates",
    "order": 2
  },
  "ate-madain-eikos-feelings": {
    "sectionId": "madain-sari-first-visit-ates",
    "order": 3
  },
  "ate-madain-eikos-kitchen": {
    "sectionId": "madain-sari-first-visit-ates",
    "order": 4
  },
  "ate-madain-eikos-kitchen-2": {
    "sectionId": "madain-sari-first-visit-ates",
    "order": 5
  },
  "ate-alexandria-its-so-big": {
    "sectionId": "home-front-vivi-and-race",
    "order": 1
  },
  "ate-alexandria-long-time-no-see": {
    "sectionId": "home-front-vivi-and-race",
    "order": 2
  },
  "ate-alexandria-to-fly-high": {
    "sectionId": "home-front-vivi-and-race",
    "order": 3
  },
  "ate-alexandria-artemicion": {
    "sectionId": "home-front-vivi-and-race",
    "order": 4
  },
  "ate-alexandria-i-forgot": {
    "sectionId": "home-front-zidane-and-shops",
    "order": 1
  },
  "ate-alexandria-clowns-on-a-dark-night": {
    "sectionId": "home-front-zidane-and-shops",
    "order": 2
  },
  "ate-treno-eiko-talks-life": {
    "sectionId": "card-tournament-arrival-ates",
    "order": 1
  },
  "ate-treno-how-he-ended-up-here": {
    "sectionId": "card-tournament-arrival-ates",
    "order": 2
  },
  "ate-treno-hippos-prize": {
    "sectionId": "card-tournament-arrival-ates",
    "order": 3
  },
  "ate-treno-memories-by-the-water": {
    "sectionId": "card-tournament-arrival-ates",
    "order": 4
  },
  "ate-treno-city-people": {
    "sectionId": "card-tournament-arrival-ates",
    "order": 5
  },
  "ate-treno-home-sweet-home": {
    "sectionId": "card-tournament-arrival-ates",
    "order": 6
  },
  "ate-treno-good-old-days": {
    "sectionId": "card-tournament-bracket",
    "order": 1
  },
  "ate-treno-lessons-of-life": {
    "sectionId": "card-tournament-bracket",
    "order": 2
  },
  "ate-treno-hallucination": {
    "sectionId": "card-tournament-bracket",
    "order": 3
  },
  "ate-treno-premonition": {
    "sectionId": "card-tournament-bracket",
    "order": 4
  },
  "ate-lindblum-something-washed-ashore": {
    "sectionId": "aftermath-castle-arrival",
    "order": 1
  },
  "ate-lindblum-my-bad-fault": {
    "sectionId": "aftermath-castle-arrival",
    "order": 2
  },
  "ate-lindblum-self-reproach": {
    "sectionId": "aftermath-castle-arrival",
    "order": 3
  },
  "ate-lindblum-deep-anger": {
    "sectionId": "aftermath-castle-arrival",
    "order": 4
  },
  "ate-lindblum-my-hammer": {
    "sectionId": "aftermath-castle-arrival",
    "order": 5
  },
  "ate-lindblum-the-rally": {
    "sectionId": "aftermath-theater-district",
    "order": 1
  },
  "ate-lindblum-no-free-lunch": {
    "sectionId": "aftermath-cid-and-ate-budget",
    "order": 1
  },
  "ate-lindblum-give-me-my-money": {
    "sectionId": "aftermath-blue-narciss",
    "order": 1
  },
  "ate-lindblum-team": {
    "sectionId": "lost-continent-lindblum-return",
    "order": 1
  },
  "ate-lindblum-recovery": {
    "sectionId": "lost-continent-lindblum-return",
    "order": 2
  },
  "ate-bran-bal-place-to-call-home": {
    "sectionId": "portal-bran-bal-ates-gate",
    "order": 1
  },
  "ate-bran-bal-where-the-heart-is": {
    "sectionId": "portal-bran-bal-ates-gate",
    "order": 2
  },
  "ate-bran-bal-came-into-this-world": {
    "sectionId": "portal-bran-bal-ates-gate",
    "order": 3
  },
  "ate-bran-bal-the-truth": {
    "sectionId": "portal-bran-bal-ates-gate",
    "order": 4
  },
  "ate-pandemonium-the-lift": {
    "sectionId": "portal-pandemonium-orbs-elevator",
    "order": 1
  }
};
