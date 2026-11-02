/**
 * Hostile formation alternatives transcribed from the PAL PlayStation Monster
 * List [Mst1], [Mst2], and [Mst3]. Each composition is a `+`-separated list of
 * enemy IDs; `*N` records the source-listed quantity. Rates are not supplied
 * by the source. Friendly Creature visitors stay in the separate quest roster.
 */
export const disc12MistContinentFormationSpecs: Record<string, Record<string, string[]>> = {
  "Gunitas Basin": {
    Grass: ["enemy.goblin+enemy.python", "enemy.goblin*2", "enemy.mu*2", "enemy.mu*3", "enemy.python*2", "enemy.python*3"],
    Forest: ["enemy.goblin*2", "enemy.mu*2", "enemy.mu*3", "enemy.python", "enemy.python*2", "enemy.python*3"],
  },
  "Melda Plains": {
    Grass: ["enemy.goblin+enemy.python", "enemy.goblin*2", "enemy.mu*2", "enemy.mu*3", "enemy.python*2", "enemy.python*3"],
  },
  "Nolrich Heights": {
    Mountain: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.carve-spider+enemy.python", "enemy.python*3"],
    Forest: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.python*3"],
  },
  "Lindblum Plateau": {
    Mountain: ["enemy.axe-beak+enemy.carve-spider", "enemy.axe-beak*2", "enemy.carve-spider*2"],
    Forest: ["enemy.axe-beak+enemy.carve-spider", "enemy.bomb", "enemy.bomb*2", "enemy.axe-beak*2", "enemy.carve-spider*2"],
  },
  "Eunorus Plains": {
    Grass: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.ladybird*2", "enemy.ladybird*3", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Forest: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.ladybird*2", "enemy.ladybird*3", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Tuhandra Shores": {
    Beach: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Grass: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.ladybird*2", "enemy.ladybird*3", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Lachenta Wetlands": {
    Marsh: ["enemy.clipper", "enemy.clipper*2", "enemy.serpion", "enemy.serpion*2"],
  },
  "Nomarania Beach": {
    Beach: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Grass: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.ladybird*2", "enemy.ladybird*3", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "King Ed Plains": {
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Forest: ["enemy.mandragora*2", "enemy.mandragora*3", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Metalark Shores": {
    Beach: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Makiki Beach": {
    Beach: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Derek Beach": {
    Beach: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Lanshake Island": {
    Beach: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Popos Heights": {
    Mountain: ["enemy.grand-dragon"],
    Forest: ["enemy.garuda", "enemy.garuda*2"],
  },
  "Daines-horse Basin": {
    Grass: ["enemy.lizard-man", "enemy.lizard-man*2", "enemy.skeleton", "enemy.skeleton*2", "enemy.yeti", "enemy.yeti*2"],
    Dirt: ["enemy.lizard-man", "enemy.lizard-man*2", "enemy.lizard-man+enemy.skeleton", "enemy.skeleton", "enemy.skeleton*2"],
  },
  "Vube Desert": {
    Grass: ["enemy.lizard-man", "enemy.lizard-man*2", "enemy.nymph", "enemy.nymph*2", "enemy.skeleton", "enemy.skeleton*2"],
    Dirt: ["enemy.lizard-man", "enemy.lizard-man*2", "enemy.lizard-man+enemy.skeleton", "enemy.skeleton", "enemy.skeleton*2"],
    Sand: ["enemy.sand-scorpion", "enemy.sand-scorpion*2", "enemy.skeleton", "enemy.skeleton*2"],
  },
  "Eesistern Coast": {
    Beach: ["enemy.sand-scorpion", "enemy.sand-scorpion*2", "enemy.skeleton", "enemy.skeleton*2"],
    Grass: ["enemy.lizard-man", "enemy.lizard-man*2", "enemy.nymph", "enemy.nymph*2", "enemy.skeleton", "enemy.skeleton*2"],
  },
  "Bentini Heights": {
    Grass: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.carve-spider+enemy.trick-sparrow", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
    Forest: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.mandragora*2", "enemy.mandragora*3", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
    Mountain: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.ghost*2", "enemy.ghost*3", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
  },
};

export const disc3MistContinentFormationSpecs: Record<string, Record<string, string[]>> = {
  "Gunitas Basin": {
    Grass: ["enemy.goblin*2", "enemy.python*2", "enemy.python*3"],
    Forest: ["enemy.goblin*2", "enemy.python*2", "enemy.python*3"],
    Mountain: ["enemy.goblin*2", "enemy.python*2", "enemy.python*3"],
  },
  "Melda Plains": {
    Grass: ["enemy.goblin*2", "enemy.python*2", "enemy.python*3"],
    Mountain: ["enemy.goblin*2", "enemy.python*2", "enemy.python*3"],
  },
  "Nolrich Heights": {
    Mountain: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.python*3"],
    Forest: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.python*3"],
  },
  "Byan Heights": {
    Mountain: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.python*3"],
    Forest: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.python*3"],
  },
  "Lindblum Plateau": {
    Mountain: ["enemy.axe-beak+enemy.carve-spider", "enemy.axe-beak*2", "enemy.carve-spider*2"],
    Forest: ["enemy.axe-beak+enemy.carve-spider", "enemy.bomb", "enemy.bomb*2", "enemy.axe-beak*2", "enemy.carve-spider*2"],
  },
  "Eunorus Plains": {
    Grass: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Forest: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Tuhandra Shores": {
    Beach: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Grass: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Lachenta Wetlands": {
    Marsh: ["enemy.clipper", "enemy.clipper*2", "enemy.serpion", "enemy.serpion*2"],
  },
  "Nomarania Beach": {
    Beach: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Grass: ["enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "King Ed Plains": {
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Forest: ["enemy.mandragora*2", "enemy.mandragora*3", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Metalark Shores": {
    Beach: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Makiki Beach": {
    Beach: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Derek Beach": {
    Beach: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Lanshake Island": {
    Beach: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Suma Archipelago": {
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Deadly Cape": {
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Forest: ["enemy.mandragora*2", "enemy.mandragora*3", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
  },
  "Edgecry Coast": {
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Forest: ["enemy.bandersnatch", "enemy.bandersnatch*2", "enemy.mandragora*2", "enemy.mandragora*3"],
  },
  "Togull Beach": {
    Beach: ["enemy.gigan-octopus", "enemy.whale-zombie"],
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Mountain: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.bandersnatch", "enemy.bandersnatch*2", "enemy.lizard-man", "enemy.lizard-man*2"],
    Forest: ["enemy.bandersnatch", "enemy.bandersnatch*2", "enemy.mandragora*2", "enemy.mandragora*3"],
  },
  "Eleanor Coast": {
    Grass: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.lizard-man", "enemy.lizard-man*2"],
    Forest: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.lizard-man", "enemy.lizard-man*2"],
  },
  "Popos Heights": {
    Mountain: ["enemy.grand-dragon"],
    Forest: ["enemy.garuda", "enemy.garuda*2"],
  },
  "Daines-horse Basin": {
    Grass: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.lizard-man", "enemy.lizard-man*2"],
    Dirt: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.lizard-man", "enemy.lizard-man*2"],
    Mountain: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.lizard-man", "enemy.lizard-man*2"],
  },
  "Vube Desert": {
    Grass: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.lizard-man", "enemy.lizard-man*2", "enemy.vice", "enemy.vice*2"],
    Dirt: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.lizard-man", "enemy.lizard-man*2"],
    Sand: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.sand-scorpion", "enemy.sand-scorpion*2"],
  },
  "Eesistern Coast": {
    Beach: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.sand-scorpion", "enemy.sand-scorpion*2"],
    Grass: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.hedgehog-pie", "enemy.hedgehog-pie*2", "enemy.lizard-man", "enemy.lizard-man*2", "enemy.vice", "enemy.vice*2"],
  },
  "Bentini Heights": {
    Grass: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.carve-spider+enemy.trick-sparrow", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
    Forest: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.mandragora*2", "enemy.mandragora*3", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
    Mountain: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
  },
  "Bohden Heights": {
    Mountain: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
    Forest: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.mandragora*2", "enemy.mandragora*3", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
  },
  "Zamo Basin": {
    "Grass (Night/Sunset)": ["enemy.hedgehog-pie+enemy.vice", "enemy.hedgehog-pie*2", "enemy.vice*2"],
    Grass: ["enemy.ironite", "enemy.serpion", "enemy.serpion*2"],
    Forest: ["enemy.bandersnatch", "enemy.bandersnatch*2", "enemy.mandragora*2", "enemy.mandragora*3"],
    Marsh: ["enemy.adamantoise", "enemy.clipper"],
  },
  "Alexandria Plateau": {
    Mountain: ["enemy.axe-beak", "enemy.axe-beak*2", "enemy.bandersnatch", "enemy.bandersnatch*2", "enemy.lizard-man", "enemy.lizard-man*2"],
    Forest: ["enemy.bandersnatch", "enemy.bandersnatch*2", "enemy.bomb", "enemy.bomb*2", "enemy.mandragora*2", "enemy.mandragora*3"],
  },
};

export const disc4MistContinentFormationSpecs: Record<string, Record<string, string[]>> = {
  "Gunitas Basin": {
    Grass: ["enemy.goblin+enemy.python", "enemy.goblin*2", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2", "enemy.python*2", "enemy.python*3"],
    Forest: ["enemy.dracozombie", "enemy.goblin*2", "enemy.python", "enemy.python*2", "enemy.worm-hydra", "enemy.zombie*2", "enemy.zombie*3"],
    Mountain: ["enemy.dracozombie", "enemy.goblin*2", "enemy.mu*2", "enemy.mu*3", "enemy.python*2", "enemy.python*3"],
  },
  "Melda Plains": {
    Grass: ["enemy.goblin+enemy.python", "enemy.goblin*2", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2", "enemy.python*2", "enemy.python*3"],
    Mountain: ["enemy.dracozombie", "enemy.goblin*2", "enemy.mu*2", "enemy.mu*3", "enemy.python*2", "enemy.python*3"],
  },
  "Nolrich Heights": {
    Mountain: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.carve-spider+enemy.python", "enemy.dracozombie", "enemy.mu*2", "enemy.mu*3", "enemy.python*3"],
    Forest: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.python*3", "enemy.worm-hydra"],
  },
  "Byan Heights": {
    Mountain: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.carve-spider+enemy.python", "enemy.dracozombie", "enemy.mu*2", "enemy.mu*3", "enemy.python*3"],
    Forest: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.python*3", "enemy.worm-hydra"],
  },
  "Lindblum Plateau": {
    Mountain: ["enemy.axe-beak+enemy.carve-spider", "enemy.axe-beak*2", "enemy.dracozombie", "enemy.carve-spider*2"],
    Forest: ["enemy.bomb", "enemy.bomb*2", "enemy.carve-spider*2", "enemy.worm-hydra"],
  },
  "Eunorus Plains": {
    Grass: ["enemy.ladybird*2", "enemy.ladybird*3", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2"],
    Forest: ["enemy.dracozombie", "enemy.serpion", "enemy.serpion*2", "enemy.worm-hydra"],
  },
  "Tuhandra Shores": {
    Beach: ["enemy.gigan-octopus", "enemy.hedgehog-pie", "enemy.serpion", "enemy.serpion*2", "enemy.vice*2", "enemy.whale-zombie"],
    Grass: ["enemy.ladybird*2", "enemy.ladybird*3", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2"],
  },
  "Lachenta Wetlands": {
    Marsh: ["enemy.adamantoise", "enemy.dracozombie", "enemy.clipper", "enemy.clipper*2", "enemy.serpion", "enemy.serpion*2"],
  },
  "Nomarania Beach": {
    Beach: ["enemy.gigan-octopus", "enemy.hedgehog-pie", "enemy.serpion", "enemy.serpion*2", "enemy.vice*2", "enemy.whale-zombie"],
    Grass: ["enemy.ladybird*2", "enemy.ladybird*3", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2"],
  },
  "King Ed Plains": {
    Grass: ["enemy.ironite", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2"],
    "Grass (Sunset)": ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Forest: ["enemy.dracozombie", "enemy.vice", "enemy.vice*2", "enemy.worm-hydra"],
  },
  "Metalark Shores": {
    Beach: ["enemy.gigan-octopus", "enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.whale-zombie"],
    Grass: ["enemy.ironite", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2"],
  },
  "Makiki Beach": {
    Beach: ["enemy.gigan-octopus", "enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.whale-zombie"],
    Grass: ["enemy.ironite", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2"],
  },
  "Derek Beach": {
    Beach: ["enemy.gigan-octopus", "enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.whale-zombie"],
    "Grass (Sunset)": ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Grass: ["enemy.ironite", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2"],
  },
  "Lanshake Island": {
    Beach: ["enemy.gigan-octopus", "enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.whale-zombie"],
    Grass: ["enemy.ironite", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2"],
  },
  "Suma Archipelago": {
    Grass: ["enemy.ironite", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2"],
  },
  "Deadly Cape": {
    Grass: ["enemy.ironite", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2"],
    "Grass (Sunset)": ["enemy.ironite", "enemy.serpion", "enemy.serpion*2", "enemy.vice", "enemy.vice*2"],
    Forest: ["enemy.dracozombie", "enemy.vice", "enemy.vice*2", "enemy.worm-hydra"],
  },
  "Edgecry Coast": {
    Grass: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2", "enemy.serpion", "enemy.serpion*2"],
    Forest: ["enemy.dracozombie", "enemy.worm-hydra", "enemy.zombie*2", "enemy.zombie*3"],
  },
  "Togull Beach": {
    Beach: ["enemy.gigan-octopus", "enemy.whale-zombie"],
    Grass: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2", "enemy.serpion", "enemy.serpion*2"],
    Mountain: ["enemy.dracozombie", "enemy.bandersnatch", "enemy.bandersnatch*2", "enemy.lizard-man", "enemy.lizard-man*2", "enemy.skeleton", "enemy.skeleton*2"],
    Forest: ["enemy.dracozombie", "enemy.worm-hydra", "enemy.zombie*2", "enemy.zombie*3"],
  },
  "Eleanor Coast": {
    Grass: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2", "enemy.yeti", "enemy.yeti*2"],
    Forest: ["enemy.dracozombie", "enemy.worm-hydra", "enemy.zombie*2", "enemy.zombie*3"],
  },
  "Popos Heights": {
    Mountain: ["enemy.grand-dragon"],
    Forest: ["enemy.garuda", "enemy.garuda*2"],
  },
  "Daines-horse Basin": {
    Grass: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2", "enemy.yeti", "enemy.yeti*2"],
    Dirt: ["enemy.lizard-man", "enemy.lizard-man*2", "enemy.lizard-man+enemy.skeleton", "enemy.skeleton", "enemy.skeleton*2"],
    Mountain: ["enemy.dracozombie", "enemy.lizard-man", "enemy.lizard-man*2", "enemy.skeleton", "enemy.skeleton*2"],
  },
  "Vube Desert": {
    Grass: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2", "enemy.nymph", "enemy.nymph*2"],
    Dirt: ["enemy.lizard-man", "enemy.lizard-man*2", "enemy.lizard-man+enemy.skeleton", "enemy.skeleton", "enemy.skeleton*2"],
    Sand: ["enemy.sand-scorpion", "enemy.sand-scorpion*2", "enemy.skeleton", "enemy.skeleton*2"],
  },
  "Eesistern Coast": {
    Beach: ["enemy.gigan-octopus", "enemy.sand-scorpion", "enemy.sand-scorpion*2", "enemy.skeleton", "enemy.skeleton*2", "enemy.whale-zombie"],
    Grass: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2", "enemy.nymph", "enemy.nymph*2"],
  },
  "Bentini Heights": {
    Grass: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.carve-spider+enemy.trick-sparrow", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
    Forest: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.mandragora*2", "enemy.mandragora*3", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
    Mountain: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.dracozombie", "enemy.ghost*2", "enemy.ghost*3", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
  },
  "Bohden Heights": {
    Mountain: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.dracozombie", "enemy.ghost*2", "enemy.ghost*3", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
    Forest: ["enemy.carve-spider", "enemy.carve-spider*2", "enemy.mandragora*2", "enemy.mandragora*3", "enemy.trick-sparrow", "enemy.trick-sparrow*2"],
  },
  "Zamo Basin": {
    "Grass (Night/Sunset)": ["enemy.abomination", "enemy.abomination*2", "enemy.hedgehog-pie*2"],
    Grass: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.mistodon-b*2", "enemy.serpion", "enemy.serpion*2"],
    Forest: ["enemy.dracozombie", "enemy.worm-hydra", "enemy.zombie*2", "enemy.zombie*3"],
    Marsh: ["enemy.adamantoise", "enemy.dracozombie", "enemy.clipper"],
  },
  "Alexandria Plateau": {
    Mountain: ["enemy.bandersnatch", "enemy.bandersnatch*2", "enemy.lizard-man", "enemy.lizard-man*2", "enemy.skeleton", "enemy.skeleton*2"],
    Forest: ["enemy.bandersnatch", "enemy.bandersnatch*2", "enemy.bomb", "enemy.bomb*2", "enemy.mandragora*2", "enemy.mandragora*3"],
  },
};
