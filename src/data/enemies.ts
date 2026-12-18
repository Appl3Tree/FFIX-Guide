import {
  disc12MistContinentFormationSpecs,
  disc3MistContinentFormationSpecs,
  disc4MistContinentFormationSpecs,
} from "./mist-continent-formations.ts";
import { antlionPreparationGuidance, arkPreparationGuidance, battleIifaTreePreparationGuidance, blackWaltz2PreparationGuidance, blackWaltz3RematchPreparationGuidance, burmeciaBeatrixPreparationGuidance, cargoShipBlackWaltz3PreparationGuidance, crashSiteBakuPreparationGuidance, deathguisePreparationGuidance, earthGuardianPreparationGuidance, gizamalukePreparationGuidance, hadesPreparationGuidance, hilgigarsPreparationGuidance, iceCavernBossPreparationGuidance, krakenMemoriaPreparationGuidance, laniPreparationGuidance, lichMemoriaPreparationGuidance, malirisMemoriaPreparationGuidance, maskedManPreparationGuidance, meltigeminiPreparationGuidance, necronPreparationGuidance, novaDragonPreparationGuidance, ozmaPreparationGuidance, plantBrainPreparationGuidance, prisonCageSequencePreparationGuidance, qualePreparationGuidance, ralvuimagoPreparationGuidance, scarletHairPreparationGuidance, soulcagePreparationGuidance, tantarianPreparationGuidance, tiamatMemoriaPreparationGuidance, tranceKujaPreparationGuidance, trenoAmdusiasChallengePreparationGuidance, trenoBehemothChallengePreparationGuidance, trenoCatoblepasChallengePreparationGuidance, trenoGriffinPreparationGuidance, valiaPiraPreparationGuidance, zaghnolHuntPreparationGuidance } from "./preparationGuidance.ts";

export type EnemyStatField = "level" | "HP" | "MP" | "EXP" | "AP" | "Gil";
export type EnemyTableSlot = "always" | "common" | "uncommon" | "semi-rare" | "rare";

export type EnemyStatClaim = {
  field: EnemyStatField;
  value: number;
  sourceIds: string[];
  verification: "cross-checked" | "single-source" | "disputed";
};

export type EnemyFact = {
  category: "type" | "elemental-weakness" | "elemental-resistance" | "status-vulnerability" | "attack";
  label: string;
  detail?: string;
  sourceIds: string[];
};

export type EnemyLootSlot = {
  slot: EnemyTableSlot;
  itemId: string | null;
  itemName?: string;
  sourceIds: string[];
  note?: string;
};

export type EnemyBlueMagic = {
  name: string;
  command: string;
  sourceIds: string[];
  objectiveIds: string[];
  additionalTeacherLocations?: Array<{
    chapterId: string;
    objectiveIds: string[];
    sourceIds: string[];
  }>;
};

export type EnemyStrategy = {
  title: string;
  detail: string;
  sourceIds: string[];
};

export type EnemyPreparationGuidance = {
  suggestedLevelRange?: { min: number; max: number };
  suggestedLevelSubject?: string;
  levelRationale: string;
  difficultyAssessment?: string;
  optionalGrinding: string;
  setupAdvice: string;
  confidence: "partial" | "disputed";
  sourceIds: string[];
};

export type EnemyRecord = {
  id: string;
  name: string;
  kind: "ordinary" | "boss" | "component" | "friendly";
  chapterId: string;
  versionScope: string;
  encounterIds: string[];
  stats: EnemyStatClaim[];
  steals: EnemyLootSlot[];
  drops: EnemyLootSlot[];
  facts: EnemyFact[];
  blueMagic: EnemyBlueMagic[];
  strategies: EnemyStrategy[];
  preparationGuidance?: EnemyPreparationGuidance;
  routeObjectiveIds: string[];
  missableIds: string[];
  cutoffIds: string[];
  sourceIds: string[];
  coverage: "partial";
  notes: string[];
};

export type EnemyEncounter = {
  id: string;
  title: string;
  chapterId: string;
  location: string;
  kind: "fixed" | "boss" | "random-pool";
  formation: { enemyId: string; quantity: number | null; quantityRange?: { min: number; max: number } }[];
  sourceFormations?: { terrain: string; members: { enemyId: string; quantity: number }[] }[];
  sourceIds: string[];
  objectiveIds: string[];
  missableIds: string[];
  cutoffIds: string[];
  notes: string[];
};

const gulugSources = ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "gamerguides-mount-gulug", "elitegrindlab-mount-gulug"];
const mountGulugChapterId = "disc-3.lost-continent";
const pandemoniumChapterId = "disc-3.portal-to-another-world";
const firstIifaTreeChapterId = "disc-2.iifa-tree";
const battleIifaTreeChapterId = "disc-2.battle-of-iifa-tree";
const returnMadainSariChapterId = "disc-2.return-to-madain-sari";
const homeFrontChapterId = "disc-3.trouble-on-the-home-front";
const aerialExplorationChapterId = "disc-3.aerial-exploration";
const iifaTreeChapterId = "disc-4.second-battle-of-iifa-tree";
const memoriaChapterId = "disc-4.memoria";
const finalBattleChapterId = "disc-4.the-final-battle";
const finalPreparationsChapterId = "disc-4.final-preparations";
const alexandriaChapterId = "disc-1.alexandria";
const evilForestChapterId = "disc-1.evil-forest";
const iceCavernChapterId = "disc-1.ice-cavern";
const daliChapterId = "disc-1.village-of-dali";
const cargoShipChapterId = "disc-1.cargo-ship";
const trenoChapterId = "disc-2.treno";
const summitStationChapterId = "disc-2.journey-to-treno";
const garganRooChapterId = "disc-2.journey-to-cleyra";
const lindblumChapterId = "disc-1.lindblum";
const exploringLindblumChapterId = "disc-1.exploring-lindblum-kingdom";
const journeyToBurmeciaChapterId = "disc-1.journey-to-burmecia";
const burmeciaChapterId = "disc-1.burmecia";
const cleyraChapterId = "disc-2.cleyra";
const returnToGaiaChapterId = "disc-4.return-to-gaia";
const twisterObjectiveId = "disc-3.lost-continent.mount-gulug-blue-magic";
const twisterMissableId = "missable.disc-3.lost-continent.twister";
const twisterCutoffId = "cutoff.mount-gulug.twister";
const sweepObjectiveId = "disc-3.lost-continent.mount-gulug-sweep";
const sweepMissableId = "missable.disc-3.lost-continent.mount-gulug-sweep";
const storyExitCutoffId = "cutoff.mount-gulug.story-exit";
const meltigeminiObjectiveId = "disc-3.lost-continent.meltigemini-steals";
const meltigeminiMissableId = "missable.disc-3.lost-continent.meltigemini-steals";
const meltigeminiCutoffId = "cutoff.mount-gulug.meltigemini-steals";
const enemyListSourceId = "gamefaqs-enemy-list-71891";
const tantarianObjectiveId = "disc-2.return-to-alexandria.tantarian";
const tantarianMissableId = "missable.disc-3.trouble-on-the-home-front.tantarian";
const tantarianCutoffId = "cutoff.alexandria-defense.tantarian";
const tantarianSources = ["gamefaqs-return-to-alexandria-71891", "gamefaqs-trouble-on-home-front-71891", "jegged-return-to-alexandria-castle", "jegged-trouble-on-home-front", "gamerguides-alexandria-castle-2", "rpgclassics-bestiary-t-z", "cavesofnarshe-tantarian"];
const tantarianPreparationSources = ["gamefaqs-boss-guide-31490", "neoseeker-ffix-walkthrough-1816852", "squareenix-tantarian"];
const trenoGriffinObjectiveId = "disc-2.treno.griffin-challenge";
const trenoGriffinMissableId = "missable.disc-2.treno.griffin-challenge";
const trenoGriffinCutoffId = "cutoff.treno-griffin.stage";
const trenoGriffinSources = ["gamefaqs-treno-71891", "gamefaqs-weapon-shop-monsters-71891", "jegged-treno", "elitegrindlab-treno", "rpgclassics-treno-monsters", enemyListSourceId, "ffwiki-griffin"];
const trenoAmdusiasObjectiveId = "disc-3.aerial-exploration.treno-return";
const trenoAmdusiasMissableId = "missable.disc-3.preparing-to-leave.amdasias-running-shoes";
const trenoAmdusiasCutoffId = "cutoff.shimmering-island.disc-iii-departure";
const trenoAmdusiasSources = ["gamefaqs-weapon-shop-monsters-71891", "gamefaqs-aerial-exploration-71891", "gamefaqs-shops-71891", "rpgclassics-synthesis", "gamefaqs-preparing-to-leave-71891", "elitegrindlab-treno", "ffwiki-amdusias"];
const trenoCatoblepasObjectiveId = "disc-3.card-tournament.catoblepas";
const trenoCatoblepasMissableId = "missable.disc-3.card-tournament.catoblepas";
const trenoCatoblepasCutoffId = "cutoff.card-tournament.treno-prizes";
const trenoCatoblepasSources = ["gamefaqs-card-tournament-71891", "gamefaqs-weapon-shop-monsters-71891", "elitegrindlab-treno-tournament", "elitegrindlab-treno", "flactem-disc-3-treno", "rpgclassics-treno-monsters", enemyListSourceId, "ffwiki-catoblepas"];
const trenoBehemothObjectiveId = "disc-4.return-to-gaia.behemoth";
const trenoBehemothSources = ["gamefaqs-return-to-gaia-71891", "gamefaqs-weapon-shop-monsters-71891", "rpgclassics-treno-monsters", "elitegrindlab-treno", "ffwiki-behemoth"];
const outerContinentChapterId = "disc-2.outer-continent";
const magdaleneForestChapterId = "disc-2.magdalene-forest";
const outerContinentMarshChapterId = "disc-2.journey-to-outer-continent";
const outerContinentMarshBlueMagicObjectiveId = "disc-2.journey-to-outer-continent.blue-magic";
const madainSariChapterId = "disc-2.madain-sari";
const pinnacleRocksChapterId = "disc-2.pinnacle-rocks";
const fossilRooChapterId = "disc-2.journey-to-outer-continent";
const laniStealsObjectiveId = "disc-2.journey-to-outer-continent.lani-steals";
const laniStealsMissableId = "missable.disc-2.journey-to-outer-continent.lani-steals";
const laniStealsCutoffId = "cutoff.fossil-roo.lani-steals";
const mountainPathChapterId = "disc-2.conde-petie-mountain-path";
const pualeiPlainsChapterId = "disc-2.journey-to-iifa-tree";
const pickingUpTheTrailChapterId = "disc-3.picking-up-the-trail";
const desertPalaceChapterId = "disc-3.desert-palace";
const desertPalaceBlueMagicObjectiveId = "disc-3.desert-palace.blue-magic";
const valiaPiraObjectiveId = "disc-3.desert-palace.valia-pira";
const ipsensCastleChapterId = "disc-3.ipsens-castle";
const ipsensCastleBlueMagicObjectiveId = "disc-3.ipsens-castle.blue-magic";
const ipsensCastleMirrorsObjectiveId = "disc-3.ipsens-castle.mirrors";
const ipsensTaharkaStealsObjectiveId = "disc-3.ipsens-castle.taharka-steals";
const ipsensTaharkaRamuhCardObjectiveId = "disc-3.ipsens-castle.taharka-ramuh-card";
const ipsensTaharkaStealsMissableId = "missable.disc-3.ipsens-castle.taharka-steals";
const ipsensTaharkaStealsCutoffId = "cutoff.ipsens-castle.taharka-steals";
const breakingSealChapterId = "disc-3.breaking-the-seal";
const earthGuardianStealsObjectiveId = "disc-3.breaking-the-seal.earth-guardian-steals";
const earthGuardianEarthShakeObjectiveId = "disc-3.breaking-the-seal.earth-shake";
const earthGuardianCompleteObjectiveId = "disc-3.breaking-the-seal.complete-shrines";
const earthGuardianStealsMissableId = "missable.disc-3.breaking-the-seal.earth-guardian-steals";
const earthGuardianStealsCutoffId = "cutoff.earth-guardian.steals";
const earthGuardianSources = ["gamefaqs-breaking-the-seal-71891", "jegged-four-shrines-terra", "cavesofnarshe-earth-guardian"];
const earthGuardianEncounterSources = [...earthGuardianSources, "rpgclassics-disc-3-walkthrough"];
const outerContinentBlueMagicObjectiveId = "disc-2.outer-continent.blue-magic";
const fossilRooBlueMagicObjectiveId = "disc-2.journey-to-outer-continent.blue-magic";
const lostContinentBlueMagicObjectiveId = "disc-3.on-the-high-seas.blue-magic";
const lanarMarshChapterId = "disc-3.on-the-high-seas";
const forgottenContinentChapterId = "disc-3.forgotten-continent";
const arkStealsObjectiveId = "disc-3.forgotten-continent.ark-steals";
const arkStealsMissableId = "missable.disc-3.forgotten-continent.ark-steals";
const arkStealsCutoffId = "cutoff.oeilvert.ark-steals";
const arkPumiceObjectiveId = "disc-3.forgotten-continent.pumice-piece";
const forgottenContinentBlueMagicRecoveryObjectiveId = "disc-3.forgotten-continent.blue-magic-recovery";
const friendlyFeatherCircleObjectiveId = "disc-3.lost-continent.feather-circle";
const nightBlueMagicObjectiveId = "disc-1.journey-to-burmecia.blue-magic-night";
const outerContinentFriendlyLadybugObjectiveId = "disc-2.outer-continent.friendly-ladybug";
const mountainPathFriendlyYetiObjectiveId = "disc-2.conde-petie-mountain-path.friendly-yeti";
const pualeiFriendlyNymphObjectiveId = "disc-2.journey-to-iifa-tree.nymph";
const hilgigarsStealsObjectiveId = "disc-2.conde-petie-mountain-path.hilgigars-steals";
const hilgigarsStealsMissableId = "missable.disc-2.conde-petie-mountain-path.hilgigars-steals";
const hilgigarsStealsCutoffId = "cutoff.conde-petie.hilgigars-steals";
const outerContinentEncounterSources = ["gamefaqs-monster-list-20490"];
const forgottenContinentEncounterSources = ["gamefaqs-monster-list-20490"];
const forgottenContinentEnemySources = [enemyListSourceId, "gamefaqs-monster-list-20490", "gamefaqs-forgotten-continent-71891", "jegged-desert-palace", "gamefaqs-abilities-71891"];
const forgottenContinentFriendlyJabberwockSources = ["gamefaqs-monster-list-20490", "gamefaqs-friendly-creatures-71891", "gamefaqs-forgotten-continent-71891", "jegged-friendly-monsters"];
const deadForestEncounterSources = ["gamefaqs-magdalene-forest-71891", enemyListSourceId];
const deadForestEnemySources = [enemyListSourceId, "gamefaqs-magdalene-forest-71891", "gamefaqs-abilities-71891"];
const mountainPathEnemySources = [enemyListSourceId, "gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path", "gamefaqs-abilities-71891"];
const hilgigarsPreparationSources = ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path", "gamefaqs-boss-guide-31490", "kamigame-hilgigars"];
const lucidPlainsEnemySources = [...mountainPathEnemySources, "gamefaqs-monster-list-20490"];
const banyanoShoresEnemySources = [enemyListSourceId, "rpgclassics-bestiary-a-c"];
const disc4WorldMapEncounterSources = [enemyListSourceId, "ffsky-world-map-monsters"];
const disc4WorldMapBlueMagicObjectiveId = "disc-4.return-to-gaia.island-blue-magic";
const friendlyYetiSources = ["gamefaqs-monster-list-20490", "gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path", "gamefaqs-friendly-creatures-71891", "jegged-friendly-monsters"];
const pualeiPlainsEncounterSources = ["gamefaqs-journey-to-iifa-tree-71891", "gamefaqs-conde-petie-mountain-path-71891", enemyListSourceId, "gamefaqs-monster-list-20490"];
const pualeiFriendlyNymphSources = ["gamefaqs-journey-to-iifa-tree-71891", "gamefaqs-friendly-creatures-71891", "jegged-friendly-monsters"];
const desertPalaceEnemySources = ["gamefaqs-desert-palace-71891", "jegged-returning-desert-palace", enemyListSourceId, "gamefaqs-monster-list-20490", "gamefaqs-abilities-71891"];
const kieraDesertEnemySources = [enemyListSourceId, "gamefaqs-picking-up-trail-71891", "gamefaqs-monster-list-20490", "rpgclassics-bestiary-a-c", "gamefaqs-abilities-71891"];
const drakanEnemySources = [...desertPalaceEnemySources, "rpgclassics-bestiary-c-g"];
const toramaEnemySources = [...desertPalaceEnemySources, "rpgclassics-bestiary-t-z"];
const ogreEnemySources = [...desertPalaceEnemySources, "jegged-bestiary-ogre"];
const desertPalaceBossSources = ["gamefaqs-desert-palace-71891", "jegged-returning-desert-palace", "flactem-desert-palace", "elitegrindlab-desert-palace", "gamefaqs-monster-list-20490"];
const valiaPiraPreparationSources = [...desertPalaceBossSources, "gamefaqs-boss-guide-31490"];
const desertPalaceBossTableSources = ["gamefaqs-desert-palace-71891", "gamefaqs-monster-list-20490"];
const ipsensCastleEnemySources = [enemyListSourceId, "gamefaqs-ipsens-castle-71891", "jegged-ipsens-castle", "flactem-ipsens-castle", "elitegrindlab-ipsens-castle", "gamefaqs-abilities-71891"];
const ipsensCastleEncounterSources = [enemyListSourceId, "gamefaqs-ipsens-castle-71891", "jegged-ipsens-castle", "flactem-ipsens-castle"];
const pinnacleRocksEnemySources = [enemyListSourceId, "gamefaqs-pinnacle-rocks-71891", "jegged-pinnacle-rocks", "cavesofnarshe-pinnacle-rocks", "cavesofnarshe-enemies", "gamefaqs-item-locations-54996", "elitegrindlab-pinnacle-rocks", "gamefaqs-abilities-71891", "rpgclassics-bestiary-n-s", "opatil-steal-list", "opatil-drop-list"];
const fossilRooEnemySources = [enemyListSourceId, "gamefaqs-journey-to-outer-continent-71891", "jegged-fossil-roo", "gamerguides-fossil-roo", "rpgclassics-fossil-roo", "elitegrindlab-fossil-roo", "gamefaqs-abilities-71891"];
const fossilRooBossSources = ["gamefaqs-journey-to-outer-continent-71891", "jegged-fossil-roo", "gamerguides-fossil-roo", "rpgclassics-fossil-roo", "elitegrindlab-fossil-roo", "gamefaqs-boss-guide-31490"];
const laniStatSources = ["gamefaqs-journey-to-outer-continent-71891", "gamefaqs-boss-guide-31490"];
const arkBossSources = ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert", "gamefaqs-enemy-list-71891"];
const lostContinentFeatherSources = [enemyListSourceId, "gamefaqs-lost-continent-71891", "jegged-esto-gaza", "rpgclassics-lost-continent"];
const friendlyFeatherCircleSources = ["gamefaqs-friendly-creatures-71891", "jegged-friendly-monsters", "cavesofnarshe-friendly-creatures", "gamefaqs-lost-continent-71891", "gamerguides-mount-gulug"];
const outerContinentEnemySources = [enemyListSourceId, "gamefaqs-monster-list-20490", "gamefaqs-outer-continent-71891", "jegged-conde-petie", "rpgclassics-outer-continent", "gamefaqs-abilities-71891"];
const cactuarSources = [...outerContinentEnemySources, "jegged-world-map-cactuar"];
const goblinMageSources = [...outerContinentEnemySources, "jegged-world-map-goblin-mage"];
const griffinSources = [...outerContinentEnemySources, "jegged-world-map-griffin", "gamefaqs-magdalene-forest-71891"];
const worldMapZaghnolSources = [...outerContinentEnemySources, "jegged-world-map-zaghnol"];
const cactuarStatSources = [enemyListSourceId, "gamefaqs-monster-list-20490", "jegged-world-map-cactuar"];
const goblinMageStatSources = [enemyListSourceId, "gamefaqs-monster-list-20490", "jegged-world-map-goblin-mage"];
const griffinStatSources = [enemyListSourceId, "gamefaqs-monster-list-20490", "jegged-world-map-griffin"];
const worldMapZaghnolStatSources = [enemyListSourceId, "gamefaqs-monster-list-20490", "jegged-world-map-zaghnol"];
const outerContinentFriendlySources = ["gamefaqs-monster-list-20490", "gamefaqs-friendly-creatures-71891", "gamefaqs-outer-continent-71891", "gamefaqs-magdalene-forest-71891", "flactem-friendly-monsters", "jegged-friendly-monsters"];
const disc12MistContinentEncounterSources = ["gamefaqs-monster-list-20490"];
const disc3MistContinentEncounterSources = ["gamefaqs-monster-list-20490"];
const disc4MistContinentEncounterSources = ["gamefaqs-monster-list-20490"];
const friendlyMuSources = ["gamefaqs-monster-list-20490", "gamefaqs-friendly-creatures-71891", "gamefaqs-walkthrough-71891", "flactem-friendly-monsters", "jegged-friendly-monsters"];
const friendlyGhostSources = ["gamefaqs-monster-list-20490", "gamefaqs-friendly-creatures-71891", "gamefaqs-journey-to-treno-71891", "gamerguides-summit-station", "flactem-friendly-monsters", "jegged-friendly-monsters"];
const friendlyGarudaSources = ["gamefaqs-monster-list-20490", "gamefaqs-friendly-creatures-71891", "gamefaqs-aerial-exploration-71891", "rpgclassics-bestiary-c-g", "flactem-friendly-monsters", "jegged-friendly-monsters"];
const garudaSources = ["gamefaqs-monster-list-20490", "rpgclassics-bestiary-c-g", "gamefaqs-abilities-71891"];
const garudaLootSources = ["gamefaqs-monster-list-20490", "rpgclassics-bestiary-c-g"];
const friendlyCreatureObjectiveIdsByEnemyId: Record<string, string> = {
  "enemy.friendly-mu": "disc-1.ice-cavern.mu-friendly-monster",
  "enemy.friendly-ghost": "disc-2.journey-to-treno.friendly-ghost",
  "enemy.friendly-ladybird": outerContinentFriendlyLadybugObjectiveId,
  "enemy.friendly-yeti": mountainPathFriendlyYetiObjectiveId,
  "enemy.friendly-nymph": pualeiFriendlyNymphObjectiveId,
  "enemy.friendly-garuda": "disc-3.aerial-exploration.garuda",
};
const evilForestEnemySources = [enemyListSourceId, "gamefaqs-evil-forest-71891", "jegged-evil-forest"];
const evilForestBossSources = [enemyListSourceId, "gamefaqs-evil-forest-71891", "jegged-evil-forest"];
const prisonCageViviStealSources = [...evilForestBossSources, "opatil-steal-list"];
const plantBrainEyeDropsStealSources = [enemyListSourceId, "gamefaqs-evil-forest-71891", "jegged-evil-forest", "gamerguides-evil-forest"];
const plantBrainIronHelmStealSources = [enemyListSourceId, "gamefaqs-evil-forest-71891", "gamefaqs-evil-forest-79143", "gamerguides-evil-forest"];
const maskedManSources = ["gamefaqs-alexandria-71891", "gamefaqs-alexandria-79143", "jegged-prima-vista", "rpgclassics-primavista", "gamefaqs-walkthrough-15690"];
const crashSiteBakuSources = ["gamefaqs-evil-forest-71891", "jegged-evil-forest", "rpgclassics-bestiary-a-c", "vgkami-evil-forest", "gamefaqs-walkthrough-15690", "cour89-baku-crash-site"];
const iceCavernEnemySources = [enemyListSourceId, "gamefaqs-ice-cavern-71891", "jegged-ice-cavern"];
const iceCavernBossSources = ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern", "rpgclassics-ice-cavern"];
const iceCavernSealionSources = [...iceCavernBossSources, "gamefaqs-ice-cavern-79143", "kamigame-ice-cavern-boss"];
const iceCavernPreparationSources = [...iceCavernSealionSources, "gamerguides-ice-cavern"];
const iceCavernStealsObjectiveId = "disc-1.ice-cavern.boss-steals";
const iceCavernDropsObjectiveId = "disc-1.ice-cavern.boss-drops";
const iceCavernStealsMissableId = "missable.disc-1.ice-cavern.boss-steals";
const iceCavernStealsCutoffId = "cutoff.ice-cavern.boss-steals";
const blackWaltz2StealsObjectiveId = "disc-1.village-of-dali.black-waltz-2-steals";
const blackWaltz2StealsMissableId = "missable.disc-1.village-of-dali.black-waltz-2-steals";
const blackWaltz2StealsCutoffId = "cutoff.dali.black-waltz-2-steals";
const summitStationBlackWaltzStealsObjectiveId = "disc-2.journey-to-treno.black-waltz-3-steals";
const summitStationBlackWaltzStealsMissableId = "missable.disc-2.journey-to-treno.black-waltz-3-steals";
const summitStationBlackWaltzStealsCutoffId = "cutoff.journey-to-treno.black-waltz-3-steals";
const cargoShipBlackWaltzStealsObjectiveId = "disc-1.cargo-ship.black-waltz-3-steals";
const cargoShipBlackWaltzStealsMissableId = "missable.disc-1.cargo-ship.black-waltz-3-steals";
const cargoShipBlackWaltzStealsCutoffId = "cutoff.cargo-ship.black-waltz-3-steals";
const gizamalukeStealsObjectiveId = "disc-1.journey-to-burmecia.gizamaluke-steals";
const gizamalukeDropsObjectiveId = "disc-1.journey-to-burmecia.gizamaluke-drops";
const gizamalukeStealsMissableId = "missable.disc-1.journey-to-burmecia.gizamaluke-steals";
const gizamalukeStealsCutoffId = "cutoff.gizamaluke.boss-steals";
const nolrichEnemySources = [enemyListSourceId, "gamefaqs-ice-cavern-71891", "jegged-ice-cavern", "gamefaqs-abilities-71891"];
const gunitasBasinSources = [
  enemyListSourceId,
  "gamefaqs-evil-forest-71891",
  "jegged-evil-forest",
];
const daliEnemySources = [enemyListSourceId, "gamefaqs-dali-71891", "jegged-dali", "gamerguides-dali", "cavesofnarshe-dali-walkthrough", "elitegrindlab-dali", "gamefaqs-abilities-71891"];
const blackWaltz2Sources = ["gamefaqs-dali-71891", "gamefaqs-dali-79143", "jegged-dali", "gamerguides-dali", "elitegrindlab-dali", "cavesofnarshe-dali-enemies", "ffwiki-black-waltz-2", "opatil-steal-list"];
const blackWaltz2StealSources = ["gamefaqs-dali-71891", "gamefaqs-dali-79143", "jegged-dali", "cavesofnarshe-dali-enemies", "elitegrindlab-dali", "opatil-steal-list"];
const blackWaltz2PreparationSources = [...blackWaltz2Sources, "kamigame-dali-black-waltz-2"];
const cargoShipEnemySources = ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship", "rpgclassics-bestiary-a-c", "rpgclassics-cargo-ship-walkthrough", "cavesofnarshe-cargo-ship", "elitegrindlab-cargo-ship"];
const summitStationEnemySources = ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station", "strategywiki-summit-station", "elitegrindlab-south-gate"];
const bentiniHeightsEnemySources = [enemyListSourceId, "gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station"];
const garganRooEnemySources = [enemyListSourceId, "gamefaqs-treno-71891", "jegged-gargan-roo", "elitegrindlab-gargan-roo", "rpgclassics-gargan-roo", "gamerguides-gargan-roo"];
const garganRooBossSources = ["gamefaqs-treno-71891", "jegged-gargan-roo", "elitegrindlab-gargan-roo", "rpgclassics-gargan-roo", "gamerguides-gargan-roo"];
const garganRooPreparationSources = ["gamefaqs-treno-71891", "jegged-gargan-roo", "gamerguides-gargan-roo"];
const garganRooRalvurahvaObjectiveId = "disc-2.journey-to-cleyra.ralvurahva-steals";
const garganRooRalvurahvaMissableId = "missable.disc-2.journey-to-cleyra.ralvurahva-steals";
const garganRooRalvurahvaCutoffId = "cutoff.gargan-roo.ralvurahva-steals";
const lindblumPlateauSources = [enemyListSourceId, "gamefaqs-exploring-lindblum-71891", "cavesofnarshe-lindblum-walkthrough", "ffwiki-lindblum"];
const lindblumLowlandSources = [enemyListSourceId, "cavesofnarshe-enemies", "cavesofnarshe-lindblum-walkthrough", "gamefaqs-exploring-lindblum-71891", "gamefaqs-abilities-71891"];
const qusMarshSources = [enemyListSourceId, "cavesofnarshe-enemies", "cavesofnarshe-lindblum-walkthrough", "gamefaqs-exploring-lindblum-71891", "elitegrindlab-qus-marsh", "gamefaqs-abilities-71891"];
const outerContinentMarshSources = [enemyListSourceId, "gamefaqs-journey-to-outer-continent-71891", "gamefaqs-outer-continent-71891", "elitegrindlab-qus-marsh", "flactem-disc-2-fossil-roo-outer-continent", "gamefaqs-abilities-71891"];
const lanarMarshSources = [enemyListSourceId, "gamefaqs-item-locations-54996", "gamefaqs-on-the-high-seas-71891", "jegged-blue-narciss", "gamerguides-side-questing-2", "elitegrindlab-qus-marsh", "gamefaqs-abilities-71891"];
const gimmeCatSources = [enemyListSourceId, "gamefaqs-on-the-high-seas-71891", "rpgclassics-bestiary-c-g", "gamefaqs-abilities-71891", "opatil-steal-list", "opatil-drop-list"];
const blairsurpassMarshSources = [enemyListSourceId, "gamefaqs-item-locations-54996", "gamefaqs-forgotten-continent-71891", "gamefaqs-qus-marsh-60521", "gamefaqs-frog-catching-71891", "gamefaqs-abilities-71891", "rpgclassics-disc-3-walkthrough"];
const anemoneMarshSources = [...new Set([...lanarMarshSources, ...blairsurpassMarshSources])];
const qualeSources = ["gamefaqs-frog-catching-71891", "elitegrindlab-qus-marsh", "rpgclassics-bestiary-n-s"];
const grottoEnemySources = [enemyListSourceId, "gamefaqs-journey-to-burmecia-71891", "jegged-gizamaluke", "gamefaqs-grotto-south-gate-79143", "rpgclassics-gizamaluke", "gamefaqs-abilities-71891"];
const burmeciaEnemySources = [enemyListSourceId, "gamefaqs-burmecia-71891", "jegged-burmecia", "gamerguides-burmecia", "elitegrindlab-burmecia"];
const burmeciaRegionSources = [enemyListSourceId, "gamefaqs-journey-to-burmecia-71891", "jegged-gizamaluke", "cavesofnarshe-enemies", "elitegrindlab-burmecia"];
const burmeciaBossSources = ["gamefaqs-burmecia-71891", "jegged-burmecia", "gamerguides-burmecia", "cavesofnarshe-enemies", "elitegrindlab-burmecia"];
const cleyraEnemySources = [enemyListSourceId, "gamefaqs-cleyra-71891", "jegged-cleyra", "gamerguides-cleyra", "elitegrindlab-cleyra", "cavesofnarshe-enemies", "cavesofnarshe-cleyra-walkthrough", "gamefaqs-abilities-71891"];
const cleyraEncounterSources = [enemyListSourceId, "gamefaqs-cleyra-71891", "jegged-cleyra", "gamerguides-cleyra", "elitegrindlab-cleyra", "cavesofnarshe-enemies", "cavesofnarshe-cleyra-walkthrough"];
const cleyraBossSources = ["gamefaqs-cleyra-71891", "jegged-cleyra", "gamerguides-cleyra", "elitegrindlab-cleyra", "cavesofnarshe-enemies"];
const cleyraBlueMagicObjectiveId = "disc-2.cleyra.blue-magic";
const cleyraAntlionStealsObjectiveId = "disc-2.cleyra.antlion-steals";
const cleyraAntlionStealsMissableId = "missable.disc-2.cleyra.antlion-steals";
const cleyraAntlionStealsCutoffId = "cutoff.cleyra-antlion.boss-steals";
const cleyraBeatrixStealsObjectiveId = "disc-2.cleyra.beatrix-steals";
const cleyraBeatrixStealsMissableId = "missable.disc-2.cleyra.beatrix-steals";
const cleyraBeatrixStealsCutoffId = "cutoff.cleyra-beatrix.boss-steals";
const returnToAlexandriaChapterId = "disc-2.return-to-alexandria";
const alexandriaBeatrixStealsObjectiveId = "disc-2.return-to-alexandria.beatrix-steals";
const alexandriaBeatrixStealsMissableId = "missable.disc-2.return-to-alexandria.beatrix-steals";
const alexandriaBeatrixStealsCutoffId = "cutoff.alexandria-rescue.beatrix-steals";
const alexandriaBeatrixBossSources = ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle", "gamerguides-alexandria-castle-2", "elitegrindlab-missables"];
const alexandriaBeatrixPreparationSources = [...alexandriaBeatrixBossSources, "gamefaqs-boss-guide-31490"];
const alexandriaZornThornStealsObjectiveId = "disc-2.return-to-alexandria.zorn-thorn-steals";
const alexandriaZornThornStealsMissableId = "missable.disc-2.return-to-alexandria.zorn-thorn-steals";
const alexandriaZornThornStealsCutoffId = "cutoff.alexandria-rescue.rotating-platform";
const alexandriaZornThornSources = ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle", "gamerguides-alexandria-castle-2"];
const alexandriaZornThornPreparationSources = [...alexandriaZornThornSources, "gamefaqs-boss-guide-31490"];
const ralvuimagoStealsObjectiveId = "disc-2.return-to-alexandria.ralvuimago-steals";
const ralvuimagoStealsMissableId = "missable.disc-2.return-to-alexandria.ralvuimago-steals";
const ralvuimagoStealsCutoffId = "cutoff.alexandria-rescue.ralvuimago-steals";
const ralvuimagoSources = ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle", "gamerguides-alexandria-castle-2", "elitegrindlab-gargan-roo", "cavesofnarshe-enemies", "rpgclassics-bestiary-n-s"];
const ralvuimagoPreparationSources = [...ralvuimagoSources, "gamefaqs-boss-guide-31490", "kamigame-ralvuimago", "gamefaqs-treno-71891"];
const ralvuimagoCombatSources = [...ralvuimagoSources, "gamefaqs-boss-guide-31490", "kamigame-ralvuimago"];
const burmeciaStealsObjectiveId = "disc-1.burmecia.beatrix-steals";
const burmeciaStealsMissableId = "missable.disc-1.burmecia.beatrix-steals";
const burmeciaStealsCutoffId = "cutoff.burmecia.beatrix-steals";
const gizamalukeBossSources = [...grottoEnemySources, "cavesofnarshe-gizamaluke", "ffonline-gizamaluke-boss", "gamefaqs-single-character-27398", "vgr-no-spoiler-walkthrough"];
const gizamalukePreparationSources = [...gizamalukeBossSources, "gamefaqs-perfect-game-41181"];
const huntEnemySources = [enemyListSourceId, "gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies", "cavesofnarshe-hunt-walkthrough"];
const huntLootSources = [enemyListSourceId, "cavesofnarshe-hunt-enemies"];
const trickSparrowHuntStealSources = [enemyListSourceId, "gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies", "elitegrindlab-lindblum"];
const zaghnolHuntSources = ["gamefaqs-hunt-minigame-71891", "gamefaqs-lindblum-71891", "jegged-lindblum", "gamerguides-lindblum", "cavesofnarshe-hunt-enemies", "cavesofnarshe-hunt-walkthrough"];
const mountGulugEnemySources = [enemyListSourceId, "gamefaqs-lost-continent-71891", "jegged-mount-gulug", "gamefaqs-abilities-71891"];
const pandemoniumEnemySources = [enemyListSourceId, "gamefaqs-portal-to-another-world-71891", "gamefaqs-pandemonium-79143", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"];
const firstIifaTreeEnemySources = [enemyListSourceId, "gamefaqs-iifa-tree-71891", "jegged-iifa-tree", "elitegrindlab-iifa-tree"];
const soulcagePreparationSources = [...firstIifaTreeEnemySources, "gamefaqs-boss-guide-31490", "kamigame-soulcage"];
const firstIifaTreeStealsObjectiveId = "disc-2.iifa-tree.soulcage-steals";
const firstIifaTreeStealsMissableId = "missable.disc-2.iifa-tree.soulcage-steals";
const firstIifaTreeStealsCutoffId = "cutoff.iifa-tree.soulcage-steals";
const firstIifaTreeLv5DeathObjectiveId = "disc-2.iifa-tree.lv5-death";
const battleIifaTreeEnemySources = [enemyListSourceId, "gamefaqs-battle-iifa-tree-71891", "gamefaqs-wrapping-up-disc-2-79143", "jegged-iifa-tree-revisited", "gamerguides-iifa-tree-2", "elitegrindlab-iifa-tree-revisited", "gamefaqs-abilities-71891"];
const battleIifaTreeMistodonReferenceSources = [...battleIifaTreeEnemySources, "gamefaqs-monster-list-20490", "cour89-mistodon-disc-2-3"];
const battleIifaTreeMistodonStealsObjectiveId = "disc-2.battle-of-iifa-tree.mistodon-steals";
const battleIifaTreeMistodonStealsMissableId = "missable.disc-2.battle-of-iifa-tree.mistodon-steals";
const battleIifaTreeMistodonStealsCutoffId = "cutoff.iifa-tree-return.mistodon-steals";
const battleIifaTreeAngelSnackObjectiveId = "disc-2.battle-of-iifa-tree.angel-snack";
const scarletHairStealsObjectiveId = "disc-2.return-to-madain-sari.scarlet-hair-steals";
const scarletHairStealsMissableId = "missable.disc-2.return-to-madain-sari.scarlet-hair-steals";
const scarletHairStealsCutoffId = "cutoff.return-to-madain-sari.scarlet-hair-steals";
const scarletHairSources = ["gamefaqs-return-to-madain-sari-71891", "jegged-return-to-madain-sari", "gamerguides-revisiting-madain-sari", "rpgclassics-bounty-hunters", "rpgclassics-bestiary-n-s", "elitegrindlab-madain-sari-eidolon-wall"];
const pandemoniumBlueMagicObjectiveId = "disc-3.portal-to-another-world.pandemonium-blue-magic";
const pandemoniumStealsObjectiveId = "disc-3.portal-to-another-world.pandemonium-boss-steals";
const pandemoniumClimaxObjectiveId = "disc-3.portal-to-another-world.pandemonium-climax";
const pandemoniumStealsMissableId = "missable.disc-3.portal-to-another-world.pandemonium-boss-steals";
const pandemoniumCutoffId = "cutoff.pandemonium.final-sequence";
const novaDragonSources = ["gamefaqs-second-battle-iifa-tree-71891", "jegged-memoria-nova-dragon"];
const novaDragonStealsObjectiveId = "disc-4.second-battle-of-iifa-tree.nova-dragon-steals";
const memoriaEntryObjectiveId = "disc-4.second-battle-of-iifa-tree.memoria-entry";
const novaDragonMissableId = "missable.disc-4.second-battle-of-iifa-tree.grand-armor";
const novaDragonCutoffId = "cutoff.nova-dragon.grand-armor";
const memoriaEnemySources = ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon"];
const memoriaAreaEnemySources = [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-memoria-71891"];
const memoriaTentacleSources = ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon", "gamerguides-memoria-kraken", "gamefaqs-monster-list-20490", "rpgclassics-kraken-bestiary", "opatil-steal-list"];
const deathguiseEnemySources = ["gamefaqs-memoria-71891", "jegged-crystal-world", "ffwiki-deathguise"];
const memoriaTiamatSources = [...memoriaEnemySources, "rpgclassics-bestiary-t-z", "ffwiki-tiamat"];
const crystalTiamatSources = ["gamefaqs-enemy-list-71891", "gamefaqs-memoria-71891", "gamefaqs-abilities-71891"];
const crystalTiamatEncounterId = "encounter.memoria.tiamat-crystal-world";
const memoriaMainEnemyPoolId = "encounter.memoria.main-and-late-enemy-pool";
const memoriaGuardianReanimationPoolId = "encounter.memoria.guardian-reanimation-pool";
const memoriaQuinaBlueMagicObjectiveId = "disc-4.memoria.quina-blue-magic";
const memoriaMalirisSources = [...memoriaEnemySources, "rpgclassics-bestiary-t-z", "ffwiki-maliris"];
const hadesEncounterSources = ["gamefaqs-master-synthesist-71891", "rpgclassics-memoria", "gamefaqs-final-preparations-71891"];
const hadesEnemySources = [...hadesEncounterSources, "cavesofnarshe-hades", "ffonline-hades-optional-boss", "ffwiki-hades", "opatil-steal-list"];
const finalBattleEnemySources = ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown", "rpgclassics-memoria"];
const finalBattleStatsSources = ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"];
const ozmaEnemySources = ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "gamefaqs-final-preparations-71891", "gamefaqs-boss-guide-31490", "cavesofnarshe-ozma", "rpgclassics-ozma", "ffwiki-ozma"];
type LocalEnemyInput = Pick<EnemyRecord, "id" | "name" | "encounterIds" | "stats" | "steals" | "drops" | "facts" | "blueMagic" | "strategies" | "preparationGuidance" | "routeObjectiveIds" | "notes">;

function chapterEnemy(record: LocalEnemyInput, chapterId: string, sourceIds: string[]): EnemyRecord {
  return {
    ...record,
    kind: "ordinary",
    chapterId,
    versionScope: "PlayStation walkthrough data; parity with remastered releases has not been audited.",
    missableIds: [],
    cutoffIds: [],
    sourceIds: [...new Set(sourceIds)],
    coverage: "partial",
  };
}
function componentEnemy(record: LocalEnemyInput, chapterId: string, sourceIds: string[]): EnemyRecord {
  return { ...chapterEnemy(record, chapterId, sourceIds), kind: "component" };
}

function localEnemy(record: LocalEnemyInput, additionalSourceIds: string[] = []): EnemyRecord {
  return chapterEnemy(record, mountGulugChapterId, [...mountGulugEnemySources, ...additionalSourceIds]);
}

function disc4WorldMapEnemy(record: LocalEnemyInput, bestiarySourceId: string, additionalSourceIds: string[] = []): EnemyRecord {
  return chapterEnemy(record, returnToGaiaChapterId, [enemyListSourceId, "gamefaqs-abilities-71891", bestiarySourceId, ...additionalSourceIds]);
}

function disc4WorldMapStats(entries: [EnemyStatField, number][], bestiarySourceId: string, exactApSourceId?: string): EnemyStatClaim[] {
  return [
    ...crossCheckedStats(entries.filter(([field]) => field !== "AP"), [enemyListSourceId, bestiarySourceId]),
    ...(exactApSourceId
      ? crossCheckedStats(entries.filter(([field]) => field === "AP"), [enemyListSourceId, exactApSourceId])
      : enemyStats(entries.filter(([field]) => field === "AP"))),
  ];
}

function disc3MistContinentEncounter(record: {
  area: string;
  terrain: string;
  enemyIds: string[];
  specialNote?: string;
}): EnemyEncounter {
  const enemyIds = [...new Set(record.enemyIds)];
  return {
    id: `encounter.mist-continent-disc-3.${record.area.toLowerCase().replaceAll(" ", "-")}`,
    title: `${record.area} world-map encounters (Disc III)`,
    chapterId: aerialExplorationChapterId,
    location: `${record.area} — ${record.terrain} terrain`,
    kind: "random-pool",
    formation: enemyIds.map((enemyId) => ({ enemyId, quantity: null })),
    sourceFormations: mistContinentSourceFormations(disc3MistContinentFormationSpecs, record.area, "[Mst2]"),
    sourceIds: disc3MistContinentEncounterSources,
    objectiveIds: [...new Set(enemyIds.flatMap((enemyId) => {
      const objectiveId = friendlyCreatureObjectiveIdsByEnemyId[enemyId];
      return objectiveId ? [objectiveId] : [];
    }))],
    missableIds: [],
    cutoffIds: [],
    notes: [
      "The PAL PlayStation Monster List's [Mst2] table lists Disc III battle formations by terrain; listed enemy quantities are recorded in the source formations below, but encounter rates are not provided. Friendly Creature appearances remain separate non-hostile quest encounters.",
      ...(record.specialNote ? [record.specialNote] : []),
    ],
  };
}

function disc12MistContinentEncounter(record: {
  area: string;
  terrain: string;
  enemyIds: string[];
  chapterId: string;
  specialNote?: string;
}): EnemyEncounter {
  const enemyIds = [...new Set(record.enemyIds)];
  return {
    id: `encounter.mist-continent-disc-1-2.${record.area.toLowerCase().replaceAll(" ", "-")}`,
    title: `${record.area} world-map encounters (Disc I/II)`,
    chapterId: record.chapterId,
    location: `${record.area} — ${record.terrain} terrain`,
    kind: "random-pool",
    formation: enemyIds.map((enemyId) => ({ enemyId, quantity: null })),
    sourceFormations: mistContinentSourceFormations(disc12MistContinentFormationSpecs, record.area, "[Mst1]"),
    sourceIds: disc12MistContinentEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: [
      "The PAL PlayStation Monster List's [Mst1] table lists Disc I/II battle formations by terrain; listed enemy quantities are recorded in the source formations below, but encounter rates are not provided. Friendly Creature appearances remain separate non-hostile quest encounters.",
      ...(record.specialNote ? [record.specialNote] : []),
    ],
  };
}

function parseMistContinentFormation(composition: string, sourceLabel: string): { enemyId: string; quantity: number }[] {
  return composition.split("+").map((part) => {
    const [enemyId, quantityText] = part.trim().split("*");
    const quantity = quantityText ? Number(quantityText) : 1;
    if (!enemyId || !Number.isInteger(quantity) || quantity < 1) {
      throw new Error(`Invalid ${sourceLabel} formation composition: ${composition}`);
    }
    return { enemyId, quantity };
  });
}

function mistContinentSourceFormations(
  specs: Record<string, Record<string, string[]>>,
  area: string,
  sourceLabel: string,
): { terrain: string; members: { enemyId: string; quantity: number }[] }[] {
  return Object.entries(specs[area] ?? {}).flatMap(([terrain, compositions]) =>
    compositions.map((composition) => ({ terrain, members: parseMistContinentFormation(composition, sourceLabel) })),
  );
}

function disc4MistContinentEncounter(record: {
  area: string;
  terrain: string;
  enemyIds: string[];
  specialNote?: string;
  objectiveIds?: string[];
}): EnemyEncounter {
  const enemyIds = [...new Set(record.enemyIds)];
  return {
    id: `encounter.mist-continent-disc-4.${record.area.toLowerCase().replaceAll(" ", "-")}`,
    title: `${record.area} world-map encounters (Disc IV)`,
    chapterId: returnToGaiaChapterId,
    location: `${record.area} — ${record.terrain} terrain`,
    kind: "random-pool",
    formation: enemyIds.map((enemyId) => ({ enemyId, quantity: null })),
    sourceFormations: mistContinentSourceFormations(disc4MistContinentFormationSpecs, record.area, "[Mst3]"),
    sourceIds: disc4MistContinentEncounterSources,
    objectiveIds: [...new Set([...enemyIds.flatMap((enemyId) => {
      const objectiveId = friendlyCreatureObjectiveIdsByEnemyId[enemyId];
      return objectiveId ? [objectiveId] : [];
    }), ...(record.objectiveIds ?? [])])],
    missableIds: [],
    cutoffIds: [],
    notes: [
      "The PAL PlayStation Monster List's [Mst3] table lists Disc IV battle formations by terrain; listed enemy quantities are recorded in the source formations below, but encounter rates are not provided. Friendly Creature appearances remain separate non-hostile quest encounters.",
      ...(record.specialNote ? [record.specialNote] : []),
    ],
  };
}

function chapterBoss(record: LocalEnemyInput, chapterId: string, sourceIds: string[], missableIds: string[] = [], cutoffIds: string[] = []): EnemyRecord {
  return {
    ...chapterEnemy(record, chapterId, sourceIds),
    kind: "boss",
    missableIds,
    cutoffIds,
  };
}

function pandemoniumEnemy(record: LocalEnemyInput, sourceIds: string[] = pandemoniumEnemySources): EnemyRecord {
  return chapterEnemy(record, pandemoniumChapterId, sourceIds);
}

function pandemoniumBoss(record: LocalEnemyInput, missableIds: string[] = [], cutoffIds: string[] = [], sourceIds: string[] = pandemoniumEnemySources): EnemyRecord {
  return chapterBoss(record, pandemoniumChapterId, sourceIds, missableIds, cutoffIds);
}

function memoriaBoss(record: LocalEnemyInput, missableId: string, cutoffId: string, sourceIds = memoriaEnemySources): EnemyRecord {
  return chapterBoss(record, memoriaChapterId, sourceIds, [missableId], [cutoffId]);
}

function memoriaComponent(record: LocalEnemyInput, sourceIds: string[]): EnemyRecord {
  return { ...chapterEnemy(record, memoriaChapterId, sourceIds), kind: "component" };
}

function memoriaLoot(slot: EnemyTableSlot, itemId: string | null, itemName?: string): EnemyLootSlot {
  return sourcedLoot(slot, itemId, ["gamefaqs-memoria-71891"], itemName);
}

function memoriaFact(category: EnemyFact["category"], label: string, detail?: string, sourceIds = memoriaEnemySources): EnemyFact {
  return sourcedFact(category, label, sourceIds, detail);
}

function pandemoniumBlueMagic(name: string, sourceIds: string[] = [enemyListSourceId, "gamefaqs-portal-to-another-world-71891"]): EnemyBlueMagic {
  return { name, command: "Eat", sourceIds, objectiveIds: [pandemoniumBlueMagicObjectiveId] };
}

function sourcedLoot(slot: EnemyTableSlot, itemId: string | null, sourceIds: string[], itemName?: string): EnemyLootSlot {
  return { slot, itemId, ...(itemName ? { itemName } : {}), sourceIds };
}

function enemyLoot(slot: EnemyTableSlot, itemId: string | null, itemName?: string): EnemyLootSlot {
  return sourcedLoot(slot, itemId, [enemyListSourceId], itemName);
}

function sourcedFact(category: EnemyFact["category"], label: string, sourceIds: string[], detail?: string): EnemyFact {
  return { category, label, ...(detail ? { detail } : {}), sourceIds };
}

function enemyFact(category: EnemyFact["category"], label: string, detail?: string): EnemyFact {
  return sourcedFact(category, label, [enemyListSourceId], detail);
}

function sourcedStats(entries: [EnemyStatField, number][], sourceIds: string[]): EnemyStatClaim[] {
  return entries.map(([field, value]) => ({ field, value, sourceIds, verification: "single-source" }));
}

function crossCheckedStats(entries: [EnemyStatField, number][], sourceIds: string[]): EnemyStatClaim[] {
  return entries.map(([field, value]) => ({ field, value, sourceIds, verification: "cross-checked" }));
}

function enemyStats(entries: [EnemyStatField, number][]): EnemyStatClaim[] {
  return sourcedStats(entries, [enemyListSourceId]);
}


function pandemoniumFact(category: EnemyFact["category"], label: string, detail?: string): EnemyFact {
  return sourcedFact(category, label, ["gamefaqs-portal-to-another-world-71891"], detail);
}

function quinaSkill(name: string): EnemyBlueMagic {
  return { name, command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [twisterObjectiveId] };
}

function evilForestLoot(slot: EnemyTableSlot, itemId: string | null, itemName?: string): EnemyLootSlot {
  return sourcedLoot(slot, itemId, [enemyListSourceId], itemName);
}

const alexandriaEncounters: EnemyEncounter[] = [
  {
    id: "encounter.alexandria.masked-man-opening",
    title: "Masked Man (Baku) — Prima Vista opening battle",
    chapterId: alexandriaChapterId,
    location: "Dark room aboard the Prima Vista, after lighting the candle",
    kind: "boss",
    formation: [{ enemyId: "enemy.masked-man-opening", quantity: 1 }],
    sourceIds: maskedManSources,
    objectiveIds: ["disc-1.alexandria.masked-man-steals"],
    missableIds: ["missable.disc-1.alexandria.masked-man-steals"],
    cutoffIds: ["cutoff.alexandria.masked-man-steals"],
    notes: ["RPGClassics identifies the Masked Man as Baku after this fight. This opening encounter is separate from his later Prima Vista Crash Site battle, which has a different stat and steal table."],
  },
  {
    id: "encounter.alexandria.king-leo-stage",
    title: "King Leo — Prima Vista stage battle",
    chapterId: alexandriaChapterId,
    location: "Prima Vista stage during I Want to Be Your Canary",
    kind: "boss",
    formation: [{ enemyId: "enemy.king-leo-stage", quantity: 1 }, { enemyId: "enemy.zenero-stage", quantity: 1 }, { enemyId: "enemy.benero-stage", quantity: 1 }],
    sourceIds: ["ffwiki-king-leo", "ffwiki-zenero-stage", "ffwiki-benero-stage", "gamefaqs-alexandria-71891"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The source-described fixed stage formation contains King Leo, Zenero, and Benero. All three now have separately inspected combat tables; no source establishes ordinary loot or a post-battle reward."],
  },
  {
    id: "encounter.alexandria.steiner-stage-rematch",
    title: "Steiner, Haagen, and Weimar — Prima Vista stage rematch",
    chapterId: alexandriaChapterId,
    location: "Prima Vista stage after Vivi and Garnet join",
    kind: "boss",
    formation: [{ enemyId: "enemy.steiner-stage-rematch", quantity: 1 }, { enemyId: "enemy.haagen-stage", quantity: 1 }, { enemyId: "enemy.weimar-stage", quantity: 1 }],
    sourceIds: ["ffwiki-steiner-stage-rematch", "ffwiki-haagen-stage", "ffwiki-weimar-stage", "gamefaqs-alexandria-71891"],
    objectiveIds: [], missableIds: [], cutoffIds: [],
    notes: ["This is the second stage fight, distinct from Steiner's Pole Room and final Bomb-assisted forms. The source describes Haagen and Weimar fleeing after a physical attack; no loot or AP is inferred from the tables' blank fields."],
  },
  {
    id: "encounter.alexandria.steiner-pole-room",
    title: "Steiner — Prima Vista Pole Room",
    chapterId: alexandriaChapterId,
    location: "Prima Vista Pole Room",
    kind: "boss",
    formation: [{ enemyId: "enemy.steiner-pole-room", quantity: 1 }],
    sourceIds: ["ffwiki-steiner-stage-rematch", "ign-steiner-boss-faq", "gamefaqs-alexandria-71891"],
    objectiveIds: [], missableIds: [], cutoffIds: [],
    notes: ["The first of three separately modeled opening Steiner forms. Its Leather Hat and Silk Shirt steals are source-listed; no AP is inferred from the blank table field."],
  },
  {
    id: "encounter.alexandria.steiner-final-bomb",
    title: "Steiner and Bomb — Prima Vista final escape",
    chapterId: alexandriaChapterId,
    location: "Prima Vista stage during the final escape",
    kind: "boss",
    formation: [{ enemyId: "enemy.steiner-final-stage", quantity: 1 }, { enemyId: "enemy.bomb-prima-vista-stage", quantity: 1 }],
    sourceIds: ["ffwiki-steiner-stage-rematch", "ffwiki-bomb-ix", "ign-steiner-boss-faq", "gamefaqs-alexandria-71891", "cour89-steiner-final-stage", "cour89-prima-vista"],
    objectiveIds: [], missableIds: [], cutoffIds: [],
    notes: ["The third opening Steiner form is paired with the separately modeled stage Bomb. Cour89 independently identifies Bomb as the unselectable scripted partner, ending the battle after three Grow actions; its text does not provide Bomb's own stats, loot, or rewards. It is not the regular world-map Bomb encounter."],
  },



];

const evilForestEncounters: EnemyEncounter[] = [
  {
    id: "encounter.evil-forest.random-pool",
    title: "Evil Forest trail encounters",
    chapterId: evilForestChapterId,
    location: "Forest trails before the Plant Brain cave",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.dendrobium", quantity: null },
      { enemyId: "enemy.fang-a", quantity: null },
      { enemyId: "enemy.goblin", quantity: null },
    ],
    sourceIds: [enemyListSourceId, "gamefaqs-evil-forest-71891", "jegged-evil-forest", "elitegrindlab-evil-forest"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The listed formation members are route-area enemies, not a claim about encounter frequency or exact combinations."],
  },
  {
    id: "encounter.evil-forest.prison-cage-garnet",
    title: "Prison Cage — Garnet rescue battle",
    chapterId: evilForestChapterId,
    location: "Crash-site trail after Zidane reaches Vivi and Steiner",
    kind: "boss",
    formation: [{ enemyId: "enemy.prison-cage-garnet", quantity: 1 }, { enemyId: "enemy.garnet-prison-cage-captive", quantity: 1 }],
    sourceIds: [...evilForestBossSources, "ffwiki-garnet-captive"],
    objectiveIds: ["disc-1.evil-forest.getting-emotional"],
    missableIds: [],
    cutoffIds: [],
    notes: ["Zidane enters Trance automatically; Garnet's KO causes a Game Over."],
  },
  {
    id: "encounter.evil-forest.prison-cage-vivi",
    title: "Prison Cage — Vivi rescue battle",
    chapterId: evilForestChapterId,
    location: "Immediately after the Garnet rescue battle",
    kind: "boss",
    formation: [{ enemyId: "enemy.prison-cage-vivi", quantity: 1 }, { enemyId: "enemy.vivi-prison-cage-captive", quantity: 1 }],
    sourceIds: [...prisonCageViviStealSources, "ffwiki-vivi-captive"],
    objectiveIds: ["disc-1.evil-forest.prison-cage-steals"],
    missableIds: ["missable.disc-1.evil-forest.prison-cage-steals"],
    cutoffIds: ["cutoff.evil-forest.escape"],
    notes: ["Vivi is the captive and automatically casts Fire. GameFAQs lists 533 HP for this second form; Jegged repeats the first form's 513 HP."],
  },
  {
    id: "encounter.evil-forest.baku-crash-site",
    title: "Baku — Prima Vista Crash Site",
    chapterId: evilForestChapterId,
    location: "Cargo Room of the wrecked Prima Vista after Zidane speaks with Baku",
    kind: "boss",
    formation: [{ enemyId: "enemy.baku-crash-site", quantity: 1 }],
    sourceIds: crashSiteBakuSources,
    objectiveIds: ["disc-1.evil-forest.baku-steals"],
    missableIds: ["missable.disc-1.evil-forest.baku-steals"],
    cutoffIds: ["cutoff.evil-forest.escape"],
    notes: ["This is Baku's second, post-crash fight. It is separate from the opening Masked Man encounter aboard the Prima Vista."],
  },
  {
    id: "encounter.evil-forest.plant-brain",
    title: "Plant Brain",
    chapterId: evilForestChapterId,
    location: "Boss cave after Monty's spring",
    kind: "boss",
    formation: [{ enemyId: "enemy.plant-brain", quantity: 1 }],
    sourceIds: evilForestBossSources,
    objectiveIds: ["disc-1.evil-forest.plant-brain-steals", "disc-1.evil-forest.plant-brain-drops"],
    missableIds: ["missable.disc-1.evil-forest.plant-brain-steals"],
    cutoffIds: ["cutoff.evil-forest.escape"],
    notes: ["Blank joins during the battle; exact join trigger wording differs between route references."],
  },
  {
    id: "encounter.evil-forest.escape-plant-spiders",
    title: "Plant Spider escape ambush",
    chapterId: evilForestChapterId,
    location: "Mandatory battle on the chase route after Plant Brain",
    kind: "fixed",
    formation: [{ enemyId: "enemy.plant-spider", quantity: 3 }],
    sourceIds: ["jegged-evil-forest", "gamefaqs-evil-forest-71891"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["Jegged lists this as a mandatory battle against three Plant Spiders during the escape."],
  },
];

const iceCavernEncounters: EnemyEncounter[] = [
  {
    id: "encounter.ice-cavern.mist-jet-pool",
    title: "Ice Cavern mist-jet encounters",
    chapterId: iceCavernChapterId,
    location: "Mist vents throughout the Ice Cavern",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.cave-imp", quantity: null },
      { enemyId: "enemy.flan-ice-cavern", quantity: null },
      { enemyId: "enemy.wyerd", quantity: null },
    ],
    sourceIds: iceCavernEnemySources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The route references list these three enemy types in the cavern; mist vents trigger battles on contact, but the sources do not give encounter frequencies or exact combinations."],
  },
  {
    id: "encounter.ice-cavern.black-waltz-1-sealion",
    title: "Black Waltz 1 and Sealion",
    chapterId: iceCavernChapterId,
    location: "Waterfall boss battle after the Mois fork",
    kind: "boss",
    formation: [
      { enemyId: "enemy.black-waltz-1", quantity: 1 },
      { enemyId: "enemy.sealion", quantity: 1 },
    ],
    sourceIds: iceCavernBossSources,
    objectiveIds: [iceCavernStealsObjectiveId, iceCavernDropsObjectiveId],
    missableIds: [iceCavernStealsMissableId],
    cutoffIds: [iceCavernStealsCutoffId],
    notes: ["Black Waltz 1 summons Sealion at the start. Defeat Waltz first: it heals Sealion and can summon another if Sealion falls while Waltz remains."],
  },
];

const grottoEncounters: EnemyEncounter[] = [
  {
    id: "encounter.gizamaluke-grotto.random-pool",
    title: "Gizamaluke's Grotto random encounters",
    chapterId: journeyToBurmeciaChapterId,
    location: "Cavern rooms and paths before the Sacred Room",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.hornet", quantity: null },
      { enemyId: "enemy.lamia", quantity: null },
      { enemyId: "enemy.skeleton", quantity: null },
    ],
    sourceIds: grottoEnemySources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The walkthroughs list Hornet, Lamia, and Skeleton among the repeatable cave enemies and describe Type A in two scripted pairs; those fixed encounters are modeled separately. Published routes do not provide complete random formation rates for the Grotto."],
  },
  {
    id: "encounter.gizamaluke-grotto.type-a-first-pair",
    title: "First scripted Type A pair",
    chapterId: journeyToBurmeciaChapterId,
    location: "First bell-door chamber, after Zorn and Thorn leave two Black Mages",
    kind: "fixed",
    formation: [{ enemyId: "enemy.type-a", quantity: 2 }],
    sourceIds: ["gamefaqs-grotto-south-gate-79143", "rpgclassics-gizamaluke"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is the first of two mandatory two-mage fights in the bell route; defeat both Black Mages to continue."],
  },
  {
    id: "encounter.gizamaluke-grotto.type-a-second-pair",
    title: "Second scripted Type A pair",
    chapterId: journeyToBurmeciaChapterId,
    location: "First bell-door chamber, after the Zorn and Thorn scene",
    kind: "fixed",
    formation: [{ enemyId: "enemy.type-a", quantity: 2 }],
    sourceIds: ["gamefaqs-grotto-south-gate-79143", "rpgclassics-gizamaluke"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["Defeating this second pair awards another Gizamaluke Bell, which continues the route through the cavern."],
  },
  {
    id: "encounter.gizamaluke-grotto.gizamaluke",
    title: "Gizamaluke — Sacred Room boss",
    chapterId: journeyToBurmeciaChapterId,
    location: "Sacred Room behind the great bell, after using the Holy Bell",
    kind: "boss",
    formation: [{ enemyId: "enemy.gizamaluke", quantity: 1 }],
    sourceIds: gizamalukeBossSources,
    objectiveIds: [gizamalukeStealsObjectiveId, gizamalukeDropsObjectiveId],
    missableIds: [gizamalukeStealsMissableId],
    cutoffIds: [gizamalukeStealsCutoffId],
    notes: ["The Elixir, Magus Hat, and Ice Staff steals are available only during this one-time fight; the item types have later sources."],
  },
];

const burmeciaEncounters: EnemyEncounter[] = [
  {
    id: "encounter.burmecia.city-random-pool",
    title: "Burmecia city random encounters",
    chapterId: burmeciaChapterId,
    location: "Burmecia streets, houses, and square",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.basilisk", quantity: null },
      { enemyId: "enemy.ironite", quantity: null },
      { enemyId: "enemy.magic-vice", quantity: null },
    ],
    sourceIds: burmeciaEnemySources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The city route lists Basilisk, Ironite, and Magic Vice as ordinary encounters. Type A is a separate scripted pair, while the three Mimics are chest-triggered optional fights; no exact random formations or rates are inferred."],
  },
  {
    id: "encounter.burmecia-region.world-map-pool",
    title: "Burmecia and Cleyra region world-map encounters",
    chapterId: journeyToBurmeciaChapterId,
    location: "World-map areas around Burmecia and Cleyra, including Daines-horse Basin",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.lizard-man", quantity: null },
      { enemyId: "enemy.nymph", quantity: null },
      { enemyId: "enemy.sand-scorpion", quantity: null },
      { enemyId: "enemy.skeleton", quantity: null },
      { enemyId: "enemy.yeti", quantity: null },
    ],
    sourceIds: burmeciaRegionSources,
    objectiveIds: ["disc-1.journey-to-burmecia.blue-magic-night"],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs groups these as world-map enemies surrounding Burmecia and Cleyra and separately says Skeletons occur there. The Daines-horse Basin walkthrough identifies Nymph as a Night source; exact map-tile rates and formation combinations are not published."],
  },
  {
    id: "encounter.burmecia.type-a-pair",
    title: "Type A Black Mage pair",
    chapterId: burmeciaChapterId,
    location: "Street beyond the Burmecia entrance, after Zorn and Thorn's scene",
    kind: "fixed",
    formation: [{ enemyId: "enemy.type-a", quantity: 2 }],
    sourceIds: [...burmeciaEnemySources, "ffwiki-type-a"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is a mandatory scripted pair. Walkthroughs call them Black Mages; the enemy table's record name is Type A."],
  },
  {
    id: "encounter.burmecia.suburb.mimic-chest-1",
    title: "Suburb Mimic chest — upper room",
    chapterId: burmeciaChapterId,
    location: "Optional chest on the upper balcony before the Germinas Boots walkway",
    kind: "fixed",
    formation: [{ enemyId: "enemy.mimic", quantity: 1 }],
    sourceIds: burmeciaEnemySources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["Opening this optional chest starts a Mimic battle; leaving it closed avoids the fight."],
  },
  {
    id: "encounter.burmecia.suburb.mimic-chest-2",
    title: "Suburb Mimic chest — collapsed-floor route",
    chapterId: burmeciaChapterId,
    location: "Optional upper-floor chest reached after dropping the crumbling balcony",
    kind: "fixed",
    formation: [{ enemyId: "enemy.mimic", quantity: 1 }],
    sourceIds: burmeciaEnemySources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["This optional chest is another Mimic and can be left unopened."],
  },
  {
    id: "encounter.burmecia.uptown.mimic-chest",
    title: "Uptown Mimic chest",
    chapterId: burmeciaChapterId,
    location: "Optional chest at the far end of the Uptown balcony after crossing the broken statue",
    kind: "fixed",
    formation: [{ enemyId: "enemy.mimic", quantity: 1 }],
    sourceIds: burmeciaEnemySources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["Opening this optional chest starts a Mimic battle; the chest can be left closed."],
  },
  {
    id: "encounter.disc4.burmecia.suburb.mimic-chest-1",
    title: "Disc IV Burmecia Suburb Mimic chest — balcony room",
    chapterId: returnToGaiaChapterId,
    location: "Optional Mimic chest on the second floor of the first side room reached from the Cancer map",
    kind: "fixed",
    formation: [{ enemyId: "enemy.mimic", quantity: 1 }],
    sourceIds: ["megane-kangaroo-disc4-burmecia-recovery"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["A first-hand Disc IV recovery run reports this chest still contains a Mimic. Treat the encounter as conditional on the chest remaining unopened; the source does not establish repeat access after an earlier opening or behavior across other releases."],
  },
  {
    id: "encounter.disc4.burmecia.suburb.mimic-chest-2",
    title: "Disc IV Burmecia Suburb Mimic chest — stairwell room",
    chapterId: returnToGaiaChapterId,
    location: "Optional Mimic chest on the second floor of the upper-right side room, behind the stairs",
    kind: "fixed",
    formation: [{ enemyId: "enemy.mimic", quantity: 1 }],
    sourceIds: ["megane-kangaroo-disc4-burmecia-recovery"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["A first-hand Disc IV recovery run reports this chest still contains a Mimic. Treat the encounter as conditional on the chest remaining unopened; the source does not establish repeat access after an earlier opening or behavior across other releases."],
  },
  {
    id: "encounter.disc4.burmecia.uptown.mimic-chest",
    title: "Disc IV Burmecia Uptown Mimic chest",
    chapterId: returnToGaiaChapterId,
    location: "Optional Mimic chest on the right side of the map with the Phoenix Down and Tent pickups",
    kind: "fixed",
    formation: [{ enemyId: "enemy.mimic", quantity: 1 }],
    sourceIds: ["megane-kangaroo-disc4-burmecia-recovery"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["A first-hand Disc IV recovery run reports this chest still contains a Mimic. Treat the encounter as conditional on the chest remaining unopened; the source does not establish repeat access after an earlier opening or behavior across other releases."],
  },
  {
    id: "encounter.burmecia.beatrix",
    title: "Beatrix — Burmecia Palace",
    chapterId: burmeciaChapterId,
    location: "Palace throne room, after the confrontation with Queen Brahne and Kuja",
    kind: "boss",
    formation: [{ enemyId: "enemy.beatrix-burmecia", quantity: 1 }],
    sourceIds: burmeciaBossSources,
    objectiveIds: [burmeciaStealsObjectiveId],
    missableIds: [burmeciaStealsMissableId],
    cutoffIds: [burmeciaStealsCutoffId],
    notes: ["This one-time battle has a short scripted ending, normally after Beatrix's tenth turn. Some sources also allow the fight to end if her HP reaches zero and differ on whether that counts as a win; the safe route prioritizes survival and selected steals."],
  },
];

const cleyraEncounters: EnemyEncounter[] = [
  {
    id: "encounter.cleyra-trunk.bottom-sand-base.random-pool",
    title: "Cleyra Trunk — bottom and sand base",
    chapterId: cleyraChapterId,
    location: "Lower trunk, sand base, and first rooms beyond the locked door",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.dragonfly", quantity: null },
      { enemyId: "enemy.sand-golem", quantity: null },
      { enemyId: "enemy.sand-golem-core", quantity: null },
      { enemyId: "enemy.zuu", quantity: null },
    ],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [cleyraBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The GameFAQs route gives this room group Dragonfly, Sand Golem, and Zuu. Exact formation combinations and encounter rates are not published; the separately modeled Core is targetable inside every Sand Golem and is not an independent random encounter."],
  },
  {
    id: "encounter.cleyra-trunk.sandfall.random-pool",
    title: "Cleyra Trunk — sandfall",
    chapterId: cleyraChapterId,
    location: "Sandfall room after opening the sand passage",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.dragonfly", quantity: null },
      { enemyId: "enemy.sand-golem", quantity: null },
      { enemyId: "enemy.sand-golem-core", quantity: null },
    ],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [cleyraBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The route lists Dragonfly and Sand Golem in this room group. Opening the sandfall blocks the entrance, but the enemies remain available on the route onward."],
  },
  {
    id: "encounter.cleyra-trunk.path-to-cleyra.random-pool",
    title: "Cleyra Trunk — path to Cleyra and bridge",
    chapterId: cleyraChapterId,
    location: "Upper path leading toward the bridge to Cleyra",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.carrion-worm", quantity: null },
      { enemyId: "enemy.dragonfly", quantity: null },
    ],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [cleyraBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The route lists Carrion Worm and Dragonfly in this section; no formation odds are inferred."],
  },
  {
    id: "encounter.cleyra-trunk.sand-fork.random-pool",
    title: "Cleyra Trunk — sand fork and sand paths",
    chapterId: cleyraChapterId,
    location: "Cavern reached beyond the fork and bridge",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.carrion-worm", quantity: null },
      { enemyId: "enemy.dragonfly", quantity: null },
      { enemyId: "enemy.sand-golem", quantity: null },
      { enemyId: "enemy.sand-golem-core", quantity: null },
    ],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [cleyraBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The route lists Carrion Worm, Dragonfly, and Sand Golem here. The separately modeled Core is targetable inside every Sand Golem; immobilize the body before attacking the Core to avoid counters."],
  },
  {
    id: "encounter.cleyra-trunk.quicksand.random-pool",
    title: "Cleyra Trunk — quicksand pits and upper outer climb",
    chapterId: cleyraChapterId,
    location: "Whirlpool room, quicksand pits, and upper outer climb",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.carrion-worm", quantity: null },
      { enemyId: "enemy.dragonfly", quantity: null },
      { enemyId: "enemy.sand-scorpion", quantity: null },
      { enemyId: "enemy.zuu", quantity: null },
    ],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [cleyraBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["This room group includes Sand Scorpion in addition to the recurring Trunk enemies. Falling into a pit and failing to jump out triggers a separate forced Sand Scorpion battle, recorded below."],
  },
  {
    id: "encounter.cleyra-trunk.quicksand-pit.sand-scorpion",
    title: "Quicksand pit — forced Sand Scorpion",
    chapterId: cleyraChapterId,
    location: "A quicksand pit when Zidane fails to jump out",
    kind: "fixed",
    formation: [{ enemyId: "enemy.sand-scorpion", quantity: 1 }],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is a fixed recovery battle, not a random formation. Victory returns Zidane to a previous area; the pool may be avoided by jumping out of the pit."],
  },
  {
    id: "encounter.cleyra-trunk.return.whirlpool-soldiers",
    title: "Trunk return — whirlpool soldiers",
    chapterId: cleyraChapterId,
    location: "Dormant whirlpool room during the post-Antlion return",
    kind: "fixed",
    formation: [{ enemyId: "enemy.soldier-a", quantity: 2 }],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is a forced Alexandrian Soldier encounter. Some walkthroughs leave its count unspecified while others describe a pair; the recorded pair follows the latter reports and remains pending direct game verification. The roster uses the Cleyra Soldier (A) record."],
  },
  {
    id: "encounter.cleyra-trunk.return.sand-pit-soldiers",
    title: "Trunk return — soldiers near the sand pits",
    chapterId: cleyraChapterId,
    location: "Path beyond the dormant quicksand pits during the post-Antlion return",
    kind: "fixed",
    formation: [{ enemyId: "enemy.soldier-a", quantity: 2 }],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The return route identifies a fixed pair of Cleyra Soldiers. Some walkthroughs describe only another soldier battle without printing its count."],
  },
  {
    id: "encounter.cleyra-trunk.return.bridge-cave-soldiers",
    title: "Trunk return — bridge cave soldiers",
    chapterId: cleyraChapterId,
    location: "Cave immediately before the bridge scene during the post-Antlion return",
    kind: "fixed",
    formation: [{ enemyId: "enemy.soldier-a", quantity: 2 }],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The return route identifies a final fixed pair of Cleyra Soldiers before the bridge cutscene returns the party to town."],
  },
  {
    id: "encounter.cleyra-assault.entrance-type-b",
    title: "Cleyra assault — entrance Type B",
    chapterId: cleyraChapterId,
    location: "Settlement entrance, immediately after the party returns from the Trunk",
    kind: "fixed",
    formation: [{ enemyId: "enemy.type-b", quantity: 1 }],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["This fixed Type B battle begins the settlement assault sequence and occurs before the Mognet letter check."],
  },
  {
    id: "encounter.cleyra-assault.first-soldiers",
    title: "Cleyra assault — first three Soldiers",
    chapterId: cleyraChapterId,
    location: "Settlement stairs after returning from Mopli's letter check",
    kind: "fixed",
    formation: [{ enemyId: "enemy.soldier-a", quantity: 3 }],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The assault walkthrough gives this fixed fight as three Cleyra Soldiers."],
  },
  {
    id: "encounter.cleyra-assault.first-type-b-pair",
    title: "Cleyra assault — first Type B pair",
    chapterId: cleyraChapterId,
    location: "Settlement stairs, immediately after the first three-Soldier fight",
    kind: "fixed",
    formation: [{ enemyId: "enemy.type-b", quantity: 2 }],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is a separate fixed battle against two Type B enemies."],
  },
  {
    id: "encounter.cleyra-assault.soldiers-and-type-b",
    title: "Cleyra assault — Soldiers and Type B",
    chapterId: cleyraChapterId,
    location: "Upper settlement route after the left evacuation choice",
    kind: "fixed",
    formation: [
      { enemyId: "enemy.soldier-a", quantity: 2 },
      { enemyId: "enemy.type-b", quantity: 1 },
    ],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The fixed encounter has two Cleyra Soldiers and one Type B enemy."],
  },
  {
    id: "encounter.cleyra-assault.final-soldiers",
    title: "Cleyra assault — final three Soldiers",
    chapterId: cleyraChapterId,
    location: "Bridge route after directing residents to cross to the right",
    kind: "fixed",
    formation: [{ enemyId: "enemy.soldier-a", quantity: 3 }],
    sourceIds: cleyraEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["This final fixed Soldier group precedes the Cathedral lawn and the survivor rewards."],
  },
  {
    id: "encounter.cleyra.antlion",
    title: "Antlion — Cleyra settlement boss",
    chapterId: cleyraChapterId,
    location: "Sandpit beside the settlement entrance after the Cathedral and Inn scenes",
    kind: "boss",
    formation: [{ enemyId: "enemy.antlion-cleyra", quantity: 1 }],
    sourceIds: cleyraBossSources,
    objectiveIds: [cleyraAntlionStealsObjectiveId],
    missableIds: [cleyraAntlionStealsMissableId],
    cutoffIds: [cleyraAntlionStealsCutoffId],
    notes: ["The one-time fight has three named steals, a separate Always Annoyntment drop, and conditional Ether in the Common, Uncommon, and Rare drop slots. The steal objective, missable warning, cutoff, and item paths are linked on the boss record; drop paths do not extend the steal objective."],
  },
  {
    id: "encounter.cleyra.beatrix",
    title: "Beatrix — Cleyra settlement boss",
    chapterId: cleyraChapterId,
    location: "Outside the Cathedral after the evacuation and survivor rewards",
    kind: "boss",
    formation: [{ enemyId: "enemy.beatrix-cleyra", quantity: 1 }],
    sourceIds: cleyraBossSources,
    objectiveIds: [cleyraBeatrixStealsObjectiveId],
    missableIds: [cleyraBeatrixStealsMissableId],
    cutoffIds: [cleyraBeatrixStealsCutoffId],
    notes: ["This one-time battle ends after ten turns or when Beatrix reaches 0 HP; Stock Break reduces the party to 1 HP at the end. The safe route prioritizes survival and selected steals."],
  },
];

const returnToAlexandriaEncounters: EnemyEncounter[] = [
  {
    id: "encounter.return-to-alexandria.zorn-thorn",
    title: "Zorn and Thorn — Alexandria Castle timed escape",
    chapterId: returnToAlexandriaChapterId,
    location: "Northern door at the bottom of the Queen's Room secret passage, after the rotating-platform chests",
    kind: "boss",
    formation: [{ enemyId: "enemy.zorn", quantity: 1 }, { enemyId: "enemy.thorn", quantity: 1 }],
    sourceIds: alexandriaZornThornSources,
    objectiveIds: [alexandriaZornThornStealsObjectiveId],
    missableIds: [alexandriaZornThornStealsMissableId],
    cutoffIds: [alexandriaZornThornStealsCutoffId],
    notes: ["The rescue countdown continues during this paired fight. Attack whichever clown has just received power to interrupt its charged spell; the encounter ends as soon as either clown is defeated."],
  },
  {
    id: "encounter.return-to-alexandria.beatrix",
    title: "Beatrix — third battle in Alexandria Castle",
    chapterId: returnToAlexandriaChapterId,
    location: "Upper circular path after Mosh's Chapel letter and before the party split",
    kind: "boss",
    formation: [{ enemyId: "enemy.beatrix-alexandria", quantity: 1 }],
    sourceIds: alexandriaBeatrixBossSources,
    objectiveIds: [alexandriaBeatrixStealsObjectiveId],
    missableIds: [alexandriaBeatrixStealsMissableId],
    cutoffIds: [alexandriaBeatrixStealsCutoffId],
    notes: ["GameFAQs lists Phoenix Down, Ice Brand, and Survival Vest in this battle's steal table. Its walkthrough says the fight ends at 0 HP or Beatrix's tenth turn; no exact steal rates are modeled."],
  },
  {
    id: "encounter.return-to-alexandria.ralvuimago",
    title: "Ralvuimago — return Gargant boss",
    chapterId: returnToAlexandriaChapterId,
    location: "Gargan Roo return ride from Alexandria toward Pinnacle Rocks",
    kind: "boss",
    formation: [{ enemyId: "enemy.ralvuimago", quantity: 1 }],
    sourceIds: ralvuimagoSources,
    objectiveIds: [ralvuimagoStealsObjectiveId],
    missableIds: [ralvuimagoStealsMissableId],
    cutoffIds: [ralvuimagoStealsCutoffId],
    notes: ["This is the separate return-ride boss fought by Zidane, Dagger, and Vivi after the Alexandria escape. Ralvuimago is distinct from the outbound Ralvurahva encounter; its steals link to the existing warning, cutoff, and item recovery paths, while the Always and Common Ether table slots link to separate one-time drop paths."],
  },
];

const tantarianEncounters: EnemyEncounter[] = [
  {
    id: "encounter.tantarian.disc-2-library",
    title: "Tantarian — timed Disc II library opportunity",
    chapterId: returnToAlexandriaChapterId,
    location: "Alexandria Castle's left library during the 30-minute rescue sequence",
    kind: "boss",
    formation: [{ enemyId: "enemy.tantarian", quantity: 1 }],
    sourceIds: ["gamefaqs-return-to-alexandria-71891", "gamerguides-alexandria-castle-2", "jegged-return-to-alexandria-castle"],
    objectiveIds: [tantarianObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is the first of two story opportunities. Defeating Tantarian here prevents its later Disc III encounter; skipping it preserves the final library chance."],
  },
  {
    id: "encounter.tantarian.disc-3-library",
    title: "Tantarian — final Disc III library opportunity",
    chapterId: homeFrontChapterId,
    location: "Alexandria Castle's left library before following Dagger to the altar",
    kind: "boss",
    formation: [{ enemyId: "enemy.tantarian", quantity: 1 }],
    sourceIds: tantarianSources,
    objectiveIds: [tantarianObjectiveId],
    missableIds: [tantarianMissableId],
    cutoffIds: [tantarianCutoffId],
    notes: ["This is the final chance if the Disc II encounter was skipped. Leaving the library for the tower closes this window; the two story appearances are alternatives, not two rewards on one save."],
  },
];

const earlyDaliEncounters: EnemyEncounter[] = [
  {
    id: "encounter.nolrich-heights.world-map-pool",
    title: "Nolrich Heights world-map encounters",
    chapterId: iceCavernChapterId,
    location: "Mist Continent world map around Dali",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.carve-spider", quantity: null },
      { enemyId: "enemy.mu", quantity: null },
      { enemyId: "enemy.python", quantity: null },
    ],
    sourceIds: nolrichEnemySources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs' walkthrough and Jegged group Mu, Python, and Carve Spider at Nolrich Heights, while GameFAQs' Enemy List places Mu and Python in its Gunitas Basin section and Carve Spider under Nolrich Heights; exact subregion labels therefore differ by source. The guides do not publish formation rates or exact combinations. Friendly Mu is a separate sidequest encounter, not part of the battle pool."],
  },
  {
    id: "encounter.nolrich-heights.friendly-mu",
    title: "Friendly Mu — first Nolrich Heights opportunity",
    chapterId: iceCavernChapterId,
    location: "Mist Continent world map near the Ice Cavern and Dali route",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.friendly-mu", quantity: null }],
    sourceIds: friendlyMuSources,
    objectiveIds: [friendlyCreatureObjectiveIdsByEnemyId["enemy.friendly-mu"]],
    missableIds: [],
    cutoffIds: [],
    notes: ["This optional, non-hostile quest encounter is separate from standard Mu battles. Give one Ore for a Potion and 10 AP; the first route opportunity is before entering Dali."],
  },
  {
    id: "encounter.dali-underground.random-pool",
    title: "Dali underground optional encounters",
    chapterId: daliChapterId,
    location: "Underground factory after opening the rear door",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.ghost", quantity: null },
      { enemyId: "enemy.vice", quantity: null },
      { enemyId: "enemy.skeleton", quantity: null },
    ],
    sourceIds: [...daliEnemySources, "ffwiki-skeleton"],
    objectiveIds: ["disc-1.village-of-dali.underground-treasure-sweep"],
    missableIds: [],
    cutoffIds: [],
    notes: ["Opening the rear door enables optional random encounters; keeping it shut preserves an encounter-free route. GameFAQs and Caves of Narshe list Ghost and Vice, while Jegged and EliteGrindLab also include Skeleton. Final Fantasy Wiki's search-indexed Skeleton page lists Gizamaluke's Grotto and Vube Desert but not Dali; that omission is conflict evidence, not proof of absence. EliteGrindLab reports formations of Skeleton + Vice or Ghost alone; rates are not modeled."],
  },
  {
    id: "encounter.dali.black-waltz-2",
    title: "Black Waltz 2",
    chapterId: daliChapterId,
    location: "Dali story sequence; the reported field location is disputed",
    kind: "boss",
    formation: [{ enemyId: "enemy.black-waltz-2", quantity: 1 }],
    sourceIds: blackWaltz2Sources,
    objectiveIds: [blackWaltz2StealsObjectiveId, "disc-1.village-of-dali.black-waltz-2-ether-drop"],
    missableIds: [blackWaltz2StealsMissableId],
    cutoffIds: [blackWaltz2StealsCutoffId],
    notes: ["Several walkthroughs place the fight at Observatory Mountain; Final Fantasy Wiki and EliteGrindLab's field-script review place the encounter at the cargo-ship loading area. The dossier preserves that location conflict."],
  },
];

const cargoShipEncounters: EnemyEncounter[] = [
  {
    id: "encounter.cargo-ship.black-waltz-3",
    title: "Black Waltz 3 — Cargo Ship battle",
    chapterId: cargoShipChapterId,
    location: "Cargo Ship deck after the cockpit scenes",
    kind: "boss",
    formation: [{ enemyId: "enemy.black-waltz-3-cargo-ship", quantity: 1 }],
    sourceIds: cargoShipEnemySources,
    objectiveIds: [cargoShipBlackWaltzStealsObjectiveId],
    missableIds: [cargoShipBlackWaltzStealsMissableId],
    cutoffIds: [cargoShipBlackWaltzStealsCutoffId],
    notes: ["This is the first Black Waltz 3 fight, aboard the Cargo Ship. The later South Gate train-car battle has different stats and steal items and is modeled as a separate encounter."]
  },
];

const trenoGriffinEncounters: EnemyEncounter[] = [
  {
    id: "encounter.treno.griffin-challenge",
    title: "Griffin — Treno Knight's House arena challenge",
    chapterId: trenoChapterId,
    location: "Basement arena beneath Treno's Knight's House/Weapon Shop, first visit",
    kind: "boss",
    formation: [{ enemyId: "enemy.griffin-treno-arena", quantity: 1 }],
    sourceIds: trenoGriffinSources,
    objectiveIds: [trenoGriffinObjectiveId, "disc-2.tonberry-card"],
    missableIds: [trenoGriffinMissableId],
    cutoffIds: [trenoGriffinCutoffId],
    notes: ["A single active character fights alone. The fixed Tonberry Card reward is tracked separately from recovery of the card type; the arena Griffin is distinct from ordinary field Griffin encounters."],
  },
];

const trenoAmdusiasEncounters: EnemyEncounter[] = [
  {
    id: "encounter.treno.amdusias-challenge",
    title: "Amdusias — Treno Weapon Shop arena challenge",
    chapterId: aerialExplorationChapterId,
    location: "Treno Weapon Shop after Mount Gulug, Disc III",
    kind: "boss",
    formation: [{ enemyId: "enemy.amdusias-treno-arena", quantity: 1 }],
    sourceIds: trenoAmdusiasSources,
    objectiveIds: [trenoAmdusiasObjectiveId],
    missableIds: [trenoAmdusiasMissableId],
    cutoffIds: [trenoAmdusiasCutoffId],
    notes: ["The arena stage awards Running Shoes and is replaced by Behemoth after the Shimmering Island transition. Its fixed reward is not modeled as a normal item drop."],
  },
];

const trenoCatoblepasEncounters: EnemyEncounter[] = [
  {
    id: "encounter.treno.catoblepas-challenge",
    title: "Catoblepas — Treno Knight's House challenge",
    chapterId: "disc-3.card-tournament",
    location: "Knight's House beneath Treno's Weapon Shop during the Disc III card tournament",
    kind: "boss",
    formation: [{ enemyId: "enemy.catoblepas-treno-arena", quantity: 1 }],
    sourceIds: trenoCatoblepasSources,
    objectiveIds: [trenoCatoblepasObjectiveId],
    missableIds: [trenoCatoblepasMissableId],
    cutoffIds: [trenoCatoblepasCutoffId],
    notes: ["This one-time Disc III challenge has its own arena profile. Its fixed 15,000-Gil shopkeeper prize is recorded on the side-content objective, not as battle Gil or an item drop."],
  },
];

const trenoBehemothEncounters: EnemyEncounter[] = [
  {
    id: "encounter.treno.behemoth-challenge",
    title: "Behemoth — Treno Weapon Shop arena challenge",
    chapterId: returnToGaiaChapterId,
    location: "Treno Weapon Shop after the Shimmering Island transition, Disc IV",
    kind: "boss",
    formation: [{ enemyId: "enemy.behemoth-treno-arena", quantity: 1 }],
    sourceIds: trenoBehemothSources,
    objectiveIds: [trenoBehemothObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["This Disc IV stage replaces the earlier Amdusias arena opponent. The fixed Circlet reward is linked separately, and Dagger's participation is tracked by the Dragon Lady objective."],
  },
];

const summitStationEncounters: EnemyEncounter[] = [
  {
    id: "encounter.summit-station.black-waltz-3-rematch",
    title: "Black Waltz 3 — Summit Station rematch",
    chapterId: summitStationChapterId,
    location: "Cable car between Summit Station and Alexandria Station",
    kind: "boss",
    formation: [{ enemyId: "enemy.black-waltz-3-rematch", quantity: 1 }],
    sourceIds: summitStationEnemySources,
    objectiveIds: [summitStationBlackWaltzStealsObjectiveId],
    missableIds: [summitStationBlackWaltzStealsMissableId],
    cutoffIds: [summitStationBlackWaltzStealsCutoffId],
    notes: ["This is Black Waltz 3's Disc II rematch, separate from the earlier Cargo Ship boss encounter. The one-time steal window closes when the battle ends."],
  },
];

const bentiniHeightsEncounters: EnemyEncounter[] = [
  {
    id: "encounter.bentini-heights.world-map-pool",
    title: "Bentini Heights world-map encounters",
    chapterId: summitStationChapterId,
    location: "Mist Continent world map around Treno, beyond South Gate",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.carve-spider", quantity: null },
      { enemyId: "enemy.mu", quantity: null },
      { enemyId: "enemy.ladybird", quantity: null },
      { enemyId: "enemy.mandragora", quantity: null },
      { enemyId: "enemy.trick-sparrow", quantity: null },
    ],
    sourceIds: bentiniHeightsEnemySources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs lists Mu, Mandragora, and Trick Sparrow for Bentini Heights; Jegged's broader Treno-area list also names Carve Spider and Ladybird. The friendly Ghost is a sidequest visitor, not a hostile random encounter. Exact formations and encounter rates are not published."],
  },
  {
    id: "encounter.bentini-heights.friendly-ghost",
    title: "Friendly Ghost — Bentini Heights",
    chapterId: summitStationChapterId,
    location: "Mist Continent world map near Treno",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.friendly-ghost", quantity: null }],
    sourceIds: friendlyGhostSources,
    objectiveIds: [friendlyCreatureObjectiveIdsByEnemyId["enemy.friendly-ghost"]],
    missableIds: [],
    cutoffIds: [],
    notes: ["This optional, non-hostile quest encounter is separate from the ordinary Ghost battle. Give one Ore for a Hi-Potion and 10 AP; the Disc III terrain table also lists it at Bentini and Bohden Heights."],
  },
];

const garganRooEncounters: EnemyEncounter[] = [
  {
    id: "encounter.gargan-roo.random-pool",
    title: "Gargan Roo random encounters",
    chapterId: garganRooChapterId,
    location: "Gargan Roo tunnel",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.crawler", quantity: null },
      { enemyId: "enemy.dragonfly", quantity: null },
    ],
    sourceIds: garganRooEnemySources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The sources identify Crawler and Dragonfly as the area roster but do not establish exact formation rates here. Quina is absent from the temporary Dagger/Steiner/Marcus party, so Dragonfly's Matra Magic should be learned earlier in Cleyra if desired."],
  },
  {
    id: "encounter.gargan-roo.ralvurahva",
    title: "Ralvurahva — outbound Gargant boss",
    chapterId: garganRooChapterId,
    location: "Outbound Gargant ride from Gargan Roo toward Alexandria",
    kind: "boss",
    formation: [{ enemyId: "enemy.ralvurahva", quantity: 1 }],
    sourceIds: garganRooBossSources,
    objectiveIds: [garganRooRalvurahvaObjectiveId],
    missableIds: [garganRooRalvurahvaMissableId],
    cutoffIds: [garganRooRalvurahvaCutoffId],
    notes: ["This is the one-time outbound fight before the party reaches Alexandria. Ralvurahva escapes at 0 HP, so finish any selected steals before attacking it down."],
  },
];

const lindblumEncounters: EnemyEncounter[] = [
  {
    id: "encounter.lindblum-plateau.mountain-pool",
    title: "Lindblum Plateau mountain encounters",
    chapterId: exploringLindblumChapterId,
    location: "Mountain terrain on Lindblum Plateau",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.carve-spider", quantity: null },
      { enemyId: "enemy.axe-beak", quantity: null },
    ],
    sourceIds: lindblumPlateauSources,
    objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    missableIds: [],
    cutoffIds: [],
    notes: ["Disc I–III sources list Carve Spider and Axe Beak on the plateau. Final Fantasy Wiki publishes separate two-enemy formations and rates; this pool records the regional roster without encoding those rates or quantities."],
  },
  {
    id: "encounter.lindblum-plateau.forest-pool",
    title: "Lindblum Plateau forest encounters",
    chapterId: exploringLindblumChapterId,
    location: "Forests on Lindblum Plateau",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.carve-spider", quantity: null },
      { enemyId: "enemy.axe-beak", quantity: null },
      { enemyId: "enemy.bomb", quantity: null },
    ],
    sourceIds: lindblumPlateauSources,
    objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    missableIds: [],
    cutoffIds: [],
    notes: ["Bomb is restricted to forest terrain; Caves of Narshe and GameFAQs specifically identify it as Quina's Mustard Bomb source here. The model does not infer encounter frequency or exact combinations."],
  },
  {
    id: "encounter.lindblum.festival-random-pool",
    title: "Festival of the Hunt district battles",
    chapterId: lindblumChapterId,
    location: "Business, Theater, and Industrial Districts during the 12-minute Festival",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.fang-b", quantity: null },
      { enemyId: "enemy.mu-b", quantity: null },
      { enemyId: "enemy.trick-sparrow-hunt", quantity: null },
    ],
    sourceIds: huntEnemySources,
    objectiveIds: ["disc-1.lindblum.master-hunter", "disc-1.lindblum.festival-vivi-win", "disc-1.lindblum.festival-freya-win"],
    missableIds: ["missable.disc-1.lindblum.festival-vivi"],
    cutoffIds: ["cutoff.lindblum-festival.vivi-outcome"],
    notes: ["Fang and Mu use Hunt-only variants. Trick Sparrow keeps its standard HP/MP/level profile, but sources disagree on Hunt steals and reward values; its event battle is not treated as a source of ordinary battle rewards. The district roster is recorded without asserting exact formations, point values, or spawn rates."],
  },
  {
    id: "encounter.lindblum.festival-zaghnol",
    title: "Zaghnol — Festival boss battle",
    chapterId: lindblumChapterId,
    location: "Business District shop plaza when about 4:30 remains on the Festival timer",
    kind: "boss",
    formation: [{ enemyId: "enemy.zaghnol-hunt", quantity: 1 }],
    sourceIds: zaghnolHuntSources,
    objectiveIds: ["disc-1.lindblum.zaghnol-steals", "disc-1.lindblum.master-hunter", "disc-1.lindblum.festival-freya-win", "disc-1.lindblum.festival-vivi-win"],
    missableIds: ["missable.disc-1.lindblum.zaghnol-steals", "missable.disc-1.lindblum.festival-vivi"],
    cutoffIds: ["cutoff.lindblum-festival.vivi-outcome"],
    notes: ["Freya joins Zidane for this one-time battle. If the plaza is already loaded when the timer reaches the trigger, the route sources say to leave and re-enter. GameFAQs lists Mythril Gloves and Needle Fork as steals; Caves of Narshe's Hunt table says no stolen items, so the conflict remains visible on the boss record."],
  },
];

const lindblumRegionalEncounters: EnemyEncounter[] = [
  {
    id: "encounter.gunitas-basin.world-map-pool",
    title: "Gunitas Basin world-map encounters",
    chapterId: daliChapterId,
    location: "Gunitas Basin around the route between Dali and Lindblum",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.goblin", quantity: null },
      { enemyId: "enemy.mu", quantity: null },
      { enemyId: "enemy.python", quantity: null },
    ],
    sourceIds: gunitasBasinSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs and the route sources list Goblin, Mu, and Python in Gunitas Basin. Mu and Python also appear in the broader Nolrich Heights route listings, while Carve Spider is only listed with that nearby pool; exact tiles, combinations, and encounter rates are not established. The friendly Mu is a separate encounter."],
  },
  {
    id: "encounter.lindblum-area.lowlands-pool",
    title: "Lindblum lowland world-map encounters",
    chapterId: exploringLindblumChapterId,
    location: "Plains around Dragon's Gate and Chocobo Forest below Lindblum",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.clipper", quantity: null },
      { enemyId: "enemy.hedgehog-pie", quantity: null },
      { enemyId: "enemy.ironite", quantity: null },
      { enemyId: "enemy.ladybird", quantity: null },
      { enemyId: "enemy.mandragora", quantity: null },
      { enemyId: "enemy.serpion", quantity: null },
      { enemyId: "enemy.vice", quantity: null },
    ],
    sourceIds: lindblumLowlandSources,
    objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs groups Clipper, Hedgehog Pie, Ironite, Ladybird, Mandragora, and Serpion with the lowland area around Dragon's Gate/Chocobo Forest and separately notes Vice on the plains below Lindblum. Plateau-only Axe Beak and Bomb remain in their terrain pools; the model does not infer formation rates."],
  },
  {
    id: "encounter.qus-marsh.disc-1-interior-pool",
    title: "Qu's Marsh — Disc I interior encounters",
    chapterId: exploringLindblumChapterId,
    location: "Water and reeds inside the Mist Continent Qu's Marsh",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.axolotl", quantity: null },
      { enemyId: "enemy.gigan-toad-a", quantity: null },
    ],
    sourceIds: qusMarshSources,
    objectiveIds: ["disc-1.exploring-lindblum-kingdom.quina-recruit", "disc-1.exploring-lindblum-kingdom.blue-magic"],
    missableIds: [],
    cutoffIds: [],
    notes: ["The first Qu's Marsh has Axolotl and Gigan Toad [A]. Anemone and Sahagin belong to later marshes, and the stronger Gigan Toad [B] is a separate later-area version; the encounter pool is restricted to the Disc I state."],
  },
  {
    id: "encounter.qus-marsh.outer-continent-disc-ii-pool",
    title: "Qu's Marsh — Outer Continent Disc II encounters",
    chapterId: outerContinentMarshChapterId,
    location: "The second Qu's Marsh on the Outer Continent, reached after the Fossil Roo exit",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.sahagin", quantity: null },
      { enemyId: "enemy.gigan-toad-b", quantity: null },
    ],
    sourceIds: outerContinentMarshSources,
    objectiveIds: ["disc-2.journey-to-outer-continent.quina-rejoin", "disc-2.journey-to-outer-continent.frog-catching", outerContinentMarshBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["Keep this Outer Continent pool separate from the Disc I Lindblum Basin marsh: its roster is Sahagin and Gigan Toad [B], not Axolotl and Gigan Toad [A]. Quina rejoins before reaching the required Fossil Roo route, so Eat opportunities are available here; no encounter rates or fixed formation counts are inferred."],
  },
  {
    id: "encounter.qus-marsh.quale-99-frogs",
    title: "Quale — 99th-frog challenge",
    chapterId: returnToGaiaChapterId,
    location: "At whichever of the four Qu's Marsh ponds contains Quina's 99th frog",
    kind: "boss",
    formation: [{ enemyId: "enemy.quale", quantity: 1 }],
    sourceIds: qualeSources,
    objectiveIds: ["disc-4.return-to-gaia.frog-catching"],
    missableIds: [],
    cutoffIds: [],
    notes: ["The 99th frog triggers Quale immediately at whichever Qu's Marsh pond Quina is using; Disc IV is the walkthrough's planned timing, not a game restriction, and the battle can occur earlier (including Disc III). The frog count is shared across all four marshes. Defeating Quale gives Quina the Gastro Fork, while Frog Drop's damage can continue scaling beyond the boss trigger."],
  },
];

const outerContinentEncounters: EnemyEncounter[] = [
  {
    id: "encounter.outer-continent.dirt-pool",
    title: "Outer Continent — dirt terrain encounters",
    chapterId: outerContinentChapterId,
    location: "Dirt at Donna Plains, Dyshnose Shores, Gegalrich Shores, and Kognish Shores",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.cactuar", quantity: null },
      { enemyId: "enemy.goblin-mage", quantity: null },
      { enemyId: "enemy.griffin", quantity: null },
      { enemyId: "enemy.zaghnol-b", quantity: null },
    ],
    sourceIds: outerContinentEncounterSources,
    objectiveIds: [outerContinentBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The source lists the same terrain roster at all four named regions. Goblin Mage appears in one- and two-enemy formations; this pool records roster membership without inferring rates or that every listed enemy appears together."],
  },
  {
    id: "encounter.outer-continent.grass-pool",
    title: "Outer Continent — grass terrain encounters",
    chapterId: outerContinentChapterId,
    location: "Grass at Donna Plains and Gegalrich Shores",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.goblin-mage", quantity: null },
      { enemyId: "enemy.griffin", quantity: null },
      { enemyId: "enemy.friendly-ladybird", quantity: null },
      { enemyId: "enemy.zaghnol-b", quantity: null },
    ],
    sourceIds: outerContinentEncounterSources,
    objectiveIds: [outerContinentBlueMagicObjectiveId, outerContinentFriendlyLadybugObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["Ladybird (F) is the special Friendly Ladybird encounter, not the ordinary Ladybird combat record. The terrain table lists Goblin Mage in one- and two-enemy formations; encounter rates are not modeled."],
  },
  {
    id: "encounter.outer-continent.marsh-pool",
    title: "Outer Continent — marsh terrain encounters",
    chapterId: outerContinentChapterId,
    location: "Marsh terrain at Donna Plains",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.griffin", quantity: null },
      { enemyId: "enemy.zaghnol-b", quantity: null },
    ],
    sourceIds: outerContinentEncounterSources,
    objectiveIds: [outerContinentBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The Out1 terrain table lists only Griffin and Zaghnol in Donna Plains marsh encounters; this does not include the separate Qu's Marsh pond encounters."],
  },
  {
    id: "encounter.outer-continent.forest-pool",
    title: "Outer Continent — world-map forest encounters",
    chapterId: outerContinentChapterId,
    location: "Forest terrain at Donna Plains, Dyshnose Shores, and Kognish Shores",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.griffin", quantity: null },
      { enemyId: "enemy.friendly-ladybird", quantity: null },
      { enemyId: "enemy.zaghnol-b", quantity: null },
    ],
    sourceIds: outerContinentEncounterSources,
    objectiveIds: [outerContinentBlueMagicObjectiveId, outerContinentFriendlyLadybugObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The terrain table lists Griffin, Ladybird (F), and Zaghnol in these world-map forests. The Dead Forest field area is a separate encounter location and is not included."],
  },
  {
    id: "encounter.outer-continent.beach-pool",
    title: "Outer Continent — beach encounters",
    chapterId: outerContinentChapterId,
    location: "Beaches at Dyshnose Shores, Gegalrich Shores, and Kognish Shores",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.griffin", quantity: null },
      { enemyId: "enemy.zaghnol-b", quantity: null },
    ],
    sourceIds: outerContinentEncounterSources,
    objectiveIds: [outerContinentBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The source lists a Griffin and/or Zaghnol formation on each named beach. No encounter rates are inferred."],
  },
  {
    id: "encounter.outer-continent.disc-2-3-beach-pool",
    title: "Outer Continent — Disc II/III Gigan Octopus and Whale Zombie beach opportunities",
    chapterId: outerContinentChapterId,
    location: "Beach terrain at Falstead Coast, Shengalasta Shores, and Commure Shores",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.gigan-octopus", quantity: null },
      { enemyId: "enemy.whale-zombie", quantity: null },
    ],
    sourceIds: ["gamefaqs-monster-list-20490", "rpgclassics-bestiary-c-g", "rpgclassics-bestiary-t-z"],
    objectiveIds: [outerContinentBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The GameFAQs Monster List [Out1] (Disc II/III) lists Gigan Octopus and Whale Zombie separately at the beach terrain of all three named shores. This is a scoped area roster, not a claim that they appear together in one formation; encounter rates are not published."],
  },
  {
    id: "encounter.magdalene-forest.outer-forest-pool",
    title: "Magdalene Forest — world-map forest encounters",
    chapterId: magdaleneForestChapterId,
    location: "Forest terrain outside the Dead Forest field area",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.griffin", quantity: null },
      { enemyId: "enemy.friendly-ladybird", quantity: null },
      { enemyId: "enemy.zaghnol-b", quantity: null },
    ],
    sourceIds: outerContinentEncounterSources,
    objectiveIds: [outerContinentBlueMagicObjectiveId, outerContinentFriendlyLadybugObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is the Outer Continent world-map forest table for Magdalene Forest. The similarly named Dead Forest is an interior field area with a different roster."],
  },
];

const forgottenContinentFieldEncounters: EnemyEncounter[] = [
  {
    id: "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool",
    title: "Yuanshao Peninsula — dirt terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Dirt terrain on Yuanshao Peninsula",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
      { enemyId: "enemy.jabberwock", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong, one Catoblepas, or two ordinary Jabberwocks for this dirt table. Species membership is modeled without inferring rates."],
  },
  {
    id: "encounter.forgotten-continent.yuanshao-peninsula-mountain-pool",
    title: "Yuanshao Peninsula — mountain terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Mountain terrain on Yuanshao Peninsula",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong or one Catoblepas in this mountain table. Exact encounter odds are not listed."],
  },
  {
    id: "encounter.forgotten-continent.yuanshao-peninsula-grass-pool",
    title: "Yuanshao Peninsula — grass terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Grass terrain on Yuanshao Peninsula",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.armstrong", quantity: null }],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong formation for this grass table."],
  },
  {
    id: "encounter.forgotten-continent.yuanshao-peninsula-forest-pool",
    title: "Yuanshao Peninsula — forest encounters",
    chapterId: forgottenContinentChapterId,
    location: "Forest terrain on Yuanshao Peninsula",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.armstrong", quantity: null }],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong formation for this forest table."],
  },
  {
    id: "encounter.forgotten-continent.hadris-basin-dirt-pool",
    title: "Hadris Basin — dirt terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Dirt terrain in Hadris Basin",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
      { enemyId: "enemy.jabberwock", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong, one Catoblepas, or two ordinary Jabberwocks for this dirt table."],
  },
  {
    id: "encounter.forgotten-continent.hadris-basin-grass-pool",
    title: "Hadris Basin — grass terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Grass terrain in Hadris Basin",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.armstrong", quantity: null }],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong formation for this grass table."],
  },
  {
    id: "encounter.forgotten-continent.pilkiras-island-dirt-pool",
    title: "Pilkiras Island — dirt terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Dirt terrain on Pilkiras Island",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.cactuar", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
      { enemyId: "enemy.jabberwock", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong, three or four Cactuars, one Catoblepas, or two ordinary Jabberwocks. The source's Cactuar formations are retained in this note; odds are not inferred."],
  },
  {
    id: "encounter.forgotten-continent.pilkiras-island-mountain-pool",
    title: "Pilkiras Island — mountain terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Mountain terrain on Pilkiras Island",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong or one Catoblepas for this mountain table."],
  },
  {
    id: "encounter.forgotten-continent.pilkiras-island-forest-pool",
    title: "Pilkiras Island — forest encounters",
    chapterId: forgottenContinentChapterId,
    location: "Forest terrain on Pilkiras Island",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.friendly-jabberwock", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId, "disc-3.forgotten-continent.jabberwock"],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong or one Jabberwock (F) in this forest table; the friendly creature is distinct from hostile Jabberwock."],
  },
  {
    id: "encounter.forgotten-continent.gusty-valley-dirt-pool",
    title: "Gusty Valley — dirt terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Dirt terrain in Gusty Valley",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong or one Catoblepas in this dirt table."],
  },
  {
    id: "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool",
    title: "Gusty Valley — Sunrise dirt encounters",
    chapterId: forgottenContinentChapterId,
    location: "The Sunrise-labeled dirt terrain in Gusty Valley",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.cactuar", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List separates this Sunrise-labeled table and lists one Armstrong, three or four Cactuars, or one Catoblepas. The source label is preserved without inferring its trigger."],
  },
  {
    id: "encounter.forgotten-continent.gusty-valley-mountain-pool",
    title: "Gusty Valley — mountain terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Mountain terrain in Gusty Valley",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong or one Catoblepas in this mountain table."],
  },
  {
    id: "encounter.forgotten-continent.gusty-valley-grass-pool",
    title: "Gusty Valley — grass terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Grass terrain in Gusty Valley",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.armstrong", quantity: null }],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong formation for this grass table."],
  },
  {
    id: "encounter.forgotten-continent.gusty-valley-forest-pool",
    title: "Gusty Valley — forest encounters",
    chapterId: forgottenContinentChapterId,
    location: "Forest terrain in Gusty Valley",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.zaghnol-b", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List lists one Armstrong or one regular Zaghnol in this forest table."],
  },
  {
    id: "encounter.forgotten-continent.blairsurpass-dirt-pool",
    title: "Blairsurpass Plains — dirt terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Dirt terrain on Blairsurpass Plains",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.cactuar", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
      { enemyId: "enemy.jabberwock", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List gives separate dirt formations with one Armstrong, three or four Cactuars, one Catoblepas, or two ordinary Jabberwocks. This records species membership without inventing encounter rates; its formation counts are retained here as source notes."],
  },
  {
    id: "encounter.forgotten-continent.blairsurpass-mountain-pool",
    title: "Blairsurpass Plains — mountain terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Mountain terrain on Blairsurpass Plains",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List reports one Armstrong or one Catoblepas in this terrain table. Exact encounter odds are not listed."],
  },
  {
    id: "encounter.forgotten-continent.blairsurpass-grass-pool",
    title: "Blairsurpass Plains — grass terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Grass terrain on Blairsurpass Plains",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.armstrong", quantity: null }],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List reports a single Armstrong formation in this terrain table. Exact encounter odds are not listed."],
  },
  {
    id: "encounter.forgotten-continent.blairsurpass-forest-pool",
    title: "Blairsurpass Plains — forest encounters",
    chapterId: forgottenContinentChapterId,
    location: "Forest terrain on Blairsurpass Plains",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.friendly-jabberwock", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId, "disc-3.forgotten-continent.jabberwock"],
    missableIds: [],
    cutoffIds: [],
    notes: ["The terrain table names one Armstrong and Jabberwock (F). The friendly form is the Emerald-feeding sidequest encounter, not the hostile Jabberwock from dirt terrain."],
  },
  {
    id: "encounter.forgotten-continent.blairsurpass-marsh-pool",
    title: "Blairsurpass Plains — marsh encounter",
    chapterId: forgottenContinentChapterId,
    location: "Marsh terrain on Blairsurpass Plains, outside Qu's Marsh",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.adamantoise", quantity: null }],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: ["disc-3.forgotten-continent.earth-shake"],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List reports Adamantoise in the overworld marsh. This is separate from the adjacent Qu's Marsh pond and its frog-catching encounters."],
  },
  {
    id: "encounter.forgotten-continent.seaways-dirt-pool",
    title: "Seaways Canyon — dirt terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Dirt terrain in Seaways Canyon",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.cactuar", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
      { enemyId: "enemy.jabberwock", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List gives separate dirt formations with one Armstrong, three or four Cactuars, one Catoblepas, or two ordinary Jabberwocks. This records the listed roster and preserves the formation counts in source notes, without estimating rates."],
  },
  {
    id: "encounter.forgotten-continent.seaways-sunrise-dirt-pool",
    title: "Seaways Canyon — Sunrise dirt encounters",
    chapterId: forgottenContinentChapterId,
    location: "The Sunrise-labeled dirt terrain in Seaways Canyon",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.adamantoise", quantity: null },
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.cactuar", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: ["disc-3.forgotten-continent.earth-shake", forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List separates this Sunrise-labeled table from Seaways Canyon dirt and lists Adamantoise, Armstrong, three or four Cactuars, and Catoblepas. The source's label is preserved without inferring what triggers the distinction."],
  },
  {
    id: "encounter.forgotten-continent.seaways-mountain-pool",
    title: "Seaways Canyon — mountain terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Mountain terrain in Seaways Canyon",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.catoblepas", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List reports one Armstrong or one Catoblepas in this terrain table. Exact encounter odds are not listed."],
  },
  {
    id: "encounter.forgotten-continent.seaways-grass-pool",
    title: "Seaways Canyon — grass terrain encounters",
    chapterId: forgottenContinentChapterId,
    location: "Grass terrain in Seaways Canyon",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.armstrong", quantity: null }],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List reports a single Armstrong formation in this terrain table. Exact encounter odds are not listed."],
  },
  {
    id: "encounter.forgotten-continent.seaways-sunrise-grass-pool",
    title: "Seaways Canyon — Sunrise grass encounters",
    chapterId: forgottenContinentChapterId,
    location: "The Sunrise-labeled grass terrain in Seaways Canyon",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.friendly-jabberwock", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId, "disc-3.forgotten-continent.jabberwock"],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List names one Armstrong and Jabberwock (F). It prints this as a separate Sunrise-labeled terrain table; the friendly Jabberwock remains distinct from the hostile form."],
  },
  {
    id: "encounter.forgotten-continent.seaways-forest-pool",
    title: "Seaways Canyon — forest encounters",
    chapterId: forgottenContinentChapterId,
    location: "Forest terrain in Seaways Canyon",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.friendly-jabberwock", quantity: null },
    ],
    sourceIds: forgottenContinentEncounterSources,
    objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId, "disc-3.forgotten-continent.jabberwock"],
    missableIds: [],
    cutoffIds: [],
    notes: ["The older GameFAQs Monster List names one Armstrong and Jabberwock (F) in the forest table. The friendly creature's quest encounter is not a hostile battle."],
  },
  {
    id: "encounter.oeilvert.ark",
    title: "Ark",
    chapterId: forgottenContinentChapterId,
    location: "Oeilvert's Gulug Stone elevator, when the party attempts to take the stone",
    kind: "boss",
    formation: [{ enemyId: "enemy.ark", quantity: 1 }],
    sourceIds: arkBossSources,
    objectiveIds: [arkStealsObjectiveId, arkPumiceObjectiveId],
    missableIds: [arkStealsMissableId],
    cutoffIds: [arkStealsCutoffId],
    notes: ["Ark has three one-time steals. The Always Pumice Piece drop is separate from the conditional Ether drops in its Common, Uncommon, and Rare slots; only normal KO victories produce drops."],
  },
];

const mountainPathEncounters: EnemyEncounter[] = [
  {
    id: "encounter.conde-petie-mountain-path.random-pool",
    title: "Conde Petie Mountain Path random encounters",
    chapterId: mountainPathChapterId,
    location: "Mountain Path screens before and after the Hilgigars fork",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.gnoll", quantity: null },
      { enemyId: "enemy.ochu", quantity: null },
      { enemyId: "enemy.troll", quantity: null },
    ],
    sourceIds: ["gamefaqs-conde-petie-mountain-path-71891", enemyListSourceId],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs lists Gnoll, Ochu, and Troll for the path. The reference table does not establish exact formations or encounter frequencies."],
  },
  {
    id: "encounter.conde-petie-mountain-path.hilgigars",
    title: "Hilgigars — Mountain Path boss",
    chapterId: mountainPathChapterId,
    location: "Upper root path west of Suzuna and Stiltzkin",
    kind: "boss",
    formation: [{ enemyId: "enemy.hilgigars", quantity: 1 }],
    sourceIds: ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path", "gamerguides-conde-petie-mountain-path"],
    objectiveIds: [hilgigarsStealsObjectiveId],
    missableIds: [hilgigarsStealsMissableId],
    cutoffIds: [hilgigarsStealsCutoffId],
    notes: ["Hilgigars' three steal targets link to the existing one-fight warning and item acquisition paths. Published drop tables differ, so the record preserves the GameFAQs table with the Jegged prose disagreement noted."],
  },
  {
    id: "encounter.conde-petie-mountain-path.lucid-plains-pool",
    title: "Lucid Plains world-map encounters",
    chapterId: mountainPathChapterId,
    location: "World-map grass and forest approach between the Mountain Path exit and Madain Sari",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.blazer-beetle", quantity: null },
      { enemyId: "enemy.goblin-mage", quantity: null },
      { enemyId: "enemy.troll", quantity: null },
    ],
    sourceIds: ["gamefaqs-conde-petie-mountain-path-71891", "gamefaqs-monster-list-20490", enemyListSourceId],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The route lists Blazer Beetle, Goblin Mage, and Troll on Lucid Plains; the older monster list and enemy table supply the combat entries. This roster does not imply exact formations or rates."],
  },
  {
    id: "encounter.conde-petie-mountain-path.friendly-yeti",
    title: "Friendly Yeti — Lucid Plains",
    chapterId: mountainPathChapterId,
    location: "Forest terrain on Lucid Plains",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.friendly-yeti", quantity: null }],
    sourceIds: friendlyYetiSources,
    objectiveIds: [mountainPathFriendlyYetiObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is the optional Friendly Creature encounter, separate from the ordinary Yeti battle record. Feed it 2 Ore for 20 AP and an Elixir; encounter odds are not modeled."],
  },
];

const pualeiPlainsEncounters: EnemyEncounter[] = [
  {
    id: "encounter.journey-to-iifa-tree.pualei-plains-pool",
    title: "Pualei Plains world-map encounters",
    chapterId: pualeiPlainsChapterId,
    location: "World-map grass and forest terrain between the Mountain Path exit and Iifa Tree",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.blazer-beetle", quantity: null },
      { enemyId: "enemy.goblin-mage", quantity: null },
      { enemyId: "enemy.troll", quantity: null },
    ],
    sourceIds: pualeiPlainsEncounterSources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The Disc II route lists Blazer Beetle, Gnoll, Goblin Mage, Ochu, and Troll across the return trip. The Mountain Path group separately accounts for Gnoll, Ochu, and Troll; the Pualei Plains roster is Blazer Beetle, Goblin Mage, and Troll. Sources do not establish exact formations, encounter rates, or terrain-specific sub-pools."],
  },
  {
    id: "encounter.journey-to-iifa-tree.friendly-nymph",
    title: "Friendly Nymph — Pualei Plains",
    chapterId: pualeiPlainsChapterId,
    location: "Forest terrain beside the Mountain Path exit on Pualei Plains",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.friendly-nymph", quantity: null }],
    sourceIds: pualeiFriendlyNymphSources,
    objectiveIds: [pualeiFriendlyNymphObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is the non-hostile Friendly Creature encounter, separate from ordinary Nymph and from the plains battle pool. Give it 3 Ore for 30 AP and an Emerald; the forest location is required."],
  },
];

const madainSariEncounters: EnemyEncounter[] = [
  {
    id: "encounter.madain-sari.banyano-shores-pool",
    title: "Banyano Shores world-map encounter",
    chapterId: madainSariChapterId,
    location: "World map — Banyano Shores near Madain Sari",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.blazer-beetle", quantity: null }],
    sourceIds: banyanoShoresEnemySources,
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: [
      "RPGClassics' bestiary explicitly places Blazer Beetle on Banyano Shores as well as Pualei Plains. This is a location-specific record, separate from the Lucid Plains and Pualei Plains route pools.",
      "The source confirms Blazer Beetle at this location but does not establish a complete shoreline roster, encounter formations, or rates.",
    ],
  },
];

const desertPalaceEncounters: EnemyEncounter[] = [
  {
    id: "encounter.desert-palace.random-pool",
    title: "Desert Palace ordinary encounters",
    chapterId: desertPalaceChapterId,
    location: "Cid's dock area and the Desert Palace chambers",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.drakan", quantity: null },
      { enemyId: "enemy.grimlock", quantity: null },
      { enemyId: "enemy.ogre", quantity: null },
      { enemyId: "enemy.torama", quantity: null },
    ],
    sourceIds: desertPalaceEnemySources,
    objectiveIds: [desertPalaceBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs and Jegged list Drakan, Grimlock, Ogre, and Torama in the palace. The older PAL monster table lists 1 or 2 Drakan, 2 Grimlocks, 1 or 2 Ogres, and 1 or 2 Toramas; this record keeps the area roster together and does not infer encounter rates or chamber-specific availability. Valia Pira is modeled separately as the scripted boss."],
  },
  {
    id: "encounter.desert-palace.valia-pira",
    title: "Valia Pira — Desert Palace security system",
    chapterId: desertPalaceChapterId,
    location: "Upper Shadow Chamber after the final candle is lit",
    kind: "boss",
    formation: [{ enemyId: "enemy.valia-pira", quantity: 1 }],
    sourceIds: desertPalaceBossSources,
    objectiveIds: [valiaPiraObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is the scripted boss battle after the palace candle puzzle, separate from the four ordinary enemy types."],
  },
];

const pickingUpTrailEncounters: EnemyEncounter[] = [
  {
    id: "encounter.picking-up-trail.kiera-desert-sand-pool",
    title: "Kiera Desert — Disc III sand terrain encounters",
    chapterId: pickingUpTheTrailChapterId,
    location: "Kiera Desert world map — sand terrain outside the four sinkholes",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.antlion-kiera-desert", quantity: null },
      { enemyId: "enemy.land-worm", quantity: null },
    ],
    sourceFormations: [
      { terrain: "Sand", members: [{ enemyId: "enemy.antlion-kiera-desert", quantity: 1 }] },
      { terrain: "Sand", members: [{ enemyId: "enemy.land-worm", quantity: 1 }] },
    ],
    sourceIds: kieraDesertEnemySources,
    objectiveIds: [desertPalaceBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: [
      "The older GameFAQs Monster List gives separate one-enemy Sand formations for Antlion and Land Worm in Kiera Desert; its Disc IV table lists Land Worm there without Antlion. GameFAQs' Enemy List calls these the only two Kiera Desert monsters. These are repeatable field encounters, separate from the story sinkhole trigger; no encounter rates are supplied.",
      "GameFAQs' Disc III route lists Ogre in its broader desert/palace approach, but its Kiera Desert enemy subsection and terrain table do not place Ogre in the sand pool. Ogre remains in the separate Desert Palace dock/chamber pool.",
    ],
  },
  {
    id: "encounter.picking-up-trail.antlion-wrong-sandpit",
    title: "Antlion [B] — wrong sinkhole battle",
    chapterId: pickingUpTheTrailChapterId,
    location: "Kiera Desert — a sinkhole with sand rising from it",
    kind: "fixed",
    formation: [{ enemyId: "enemy.antlion-kiera-desert", quantity: 1 }],
    sourceIds: ["gamefaqs-picking-up-trail-71891", enemyListSourceId, "rpgclassics-bestiary-a-c"],
    objectiveIds: [desertPalaceBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: [
      "The route says a wrong, disturbed-sand sinkhole triggers Antlion; the quiet pit with no sand rising advances the story. This fixed battle is recorded separately from the Kiera Desert sand terrain pool. Sources do not establish how many wrong pits can trigger it or whether a previously used pit can trigger it again.",
    ],
  },
];

const pickingUpTrailEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.antlion-kiera-desert",
    name: "Antlion [B]",
    encounterIds: [
      "encounter.picking-up-trail.kiera-desert-sand-pool",
      "encounter.picking-up-trail.antlion-wrong-sandpit",
    ],
    stats: [
      ...crossCheckedStats([["level", 35], ["HP", 4522], ["MP", 1216], ["EXP", 332], ["Gil", 54]], [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "cour89-monster-index"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.annoyntment", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
      enemyLoot("semi-rare", null, "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"),
      sourcedLoot("common", "game-item.sapphire", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
      enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-resistance", "Water (absorbs)", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Same attacks as Cleyra Antlion", [enemyListSourceId], "GameFAQs identifies this as the same attack set as the earlier storyline boss, but with different stats."),
    ],
    blueMagic: [{ name: "Mighty Guard", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [desertPalaceBlueMagicObjectiveId] }],
    strategies: [{ title: "Eat for Mighty Guard or use the quiet sinkhole", detail: "Quina can learn Mighty Guard with Eat before Antlion is defeated. This is the Level 35 Kiera Desert variant, distinct from Cleyra's Level 16 boss; Ice is listed as a weakness and Water is absorbed. The story route says to use the sinkhole without rising sand to avoid the wrong-pit battle.", sourceIds: kieraDesertEnemySources }],
    routeObjectiveIds: [desertPalaceBlueMagicObjectiveId],
    notes: [
      "GameFAQs names this Kiera Desert form Antlion [B]; it is distinct from the Level 16 Cleyra storyline boss. GameFAQs and RPGClassics agree on its Level 35, 4,522 HP, 1,216 MP, 332 EXP, and 54 Gil; Cour89 independently matches GameFAQs' exact 1 AP, while GameFAQs supplies the slot tiers. Its PAL Monster List also reports 256/256, 64/256, 16/256, and 1/256 steal slots, plus 256/256 Always Nothing, 96/256 Sapphire, 32/256 Phoenix Down, and 1/256 Rare Nothing drop slots. These are source-reported probabilities, not live battle measurements or release-parity verification.",
    ],
  }, pickingUpTheTrailChapterId, [...kieraDesertEnemySources, "cour89-monster-index"]),
];

const desertPalaceEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.drakan",
    name: "Drakan",
    encounterIds: ["encounter.desert-palace.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 30], ["HP", 3292], ["MP", 1018]], [enemyListSourceId, "ffwiki-drakan"]),
      { field: "EXP", value: 0, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "EXP", value: 5675, sourceIds: ["ffwiki-drakan", "cour89-drakan"], verification: "disputed" },
      { field: "AP", value: 0, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "AP", value: 2, sourceIds: ["ffwiki-drakan", "ffsky-monster-encyclopedia-d"], verification: "disputed" },
      { field: "Gil", value: 0, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "Gil", value: 1118, sourceIds: ["ffwiki-drakan", "cour89-drakan"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("uncommon", "game-item.antidote", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.sapphire", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
    ],
    facts: [
      sourcedFact("type", "Aerial and Demon", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("elemental-weakness", "Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("elemental-resistance", "Earth (nullifies)", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("attack", "Mind Blast", [enemyListSourceId, "ffsky-monster-encyclopedia-d"], "Deals damage and can inflict Confuse."),
      sourcedFact("attack", "Bio, Freeze, Mustard Bomb, Reflect, and Vanish", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
    ],
    blueMagic: [{ name: "Vanish", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [desertPalaceBlueMagicObjectiveId] }],
    strategies: [{ title: "Eat Drakan for Vanish", detail: "If Quina is in the selected Desert Palace party and still needs Vanish, use Eat before defeating Drakan. Mind Blast can damage and confuse one target; Wind is listed as a weakness and Earth is nullified.", sourceIds: desertPalaceEnemySources }],
    routeObjectiveIds: [desertPalaceBlueMagicObjectiveId],
    notes: [
      "The GameFAQs Enemy List reports no EXP, AP, or Gil for Drakan. RPGClassics corroborates its Antidote steal and Sapphire, Phoenix Down, and Ether drops without assigning slot tiers; GameFAQs supplies those tiers. Its card drop is Stroper, outside this bestiary's item-loot fields.",
      "Final Fantasy Wiki corroborates Level, HP, and MP but reports 5,675 EXP, 2 AP, and 1,118 Gil; FFSKY independently corroborates 2 AP but separately prints 5,674 EXP and 1,018 Gil, which match neither modeled payout alternative and remain unmodeled. The payout profiles remain disputed rather than merged.",
    ],
  }, desertPalaceChapterId, [...drakanEnemySources, "ffwiki-drakan"]),
  chapterEnemy({
    id: "enemy.grimlock",
    name: "Grimlock",
    encounterIds: ["encounter.desert-palace.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 30], ["HP", 3292], ["MP", 1018], ["EXP", 6610]], [enemyListSourceId, "ffwiki-grimlock"]),
      ...crossCheckedStats([["AP", 2]], [enemyListSourceId, "cour89-monster-index"]),
      ...crossCheckedStats([["Gil", 1363]], [enemyListSourceId, "ffwiki-grimlock"]),
    ],
    steals: [
      { ...sourcedLoot("common", "game-item.ore", [enemyListSourceId]), note: "Physical red-top form; the magical blue-top form lists Hi-Potion." },
      { ...sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId]), note: "Physical red-top form; the magical blue-top form lists Nothing." },
      { ...sourcedLoot("semi-rare", "game-item.ether", [enemyListSourceId]), note: "Physical red-top form; the magical blue-top form lists Nothing." },
      { ...sourcedLoot("rare", null, [enemyListSourceId], "Nothing"), note: "Physical red-top form; the magical blue-top form lists Ether." },
    ],
    drops: [
      { ...sourcedLoot("always", null, [enemyListSourceId], "Nothing"), note: "Physical red-top form; the magical blue-top form lists Topaz." },
      { ...sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId]), note: "Physical red-top form; the magical blue-top form lists Nothing." },
      { ...sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId]), note: "Physical red-top form; the magical blue-top form lists Nothing." },
      { ...sourcedLoot("rare", null, [enemyListSourceId], "Nothing"), note: "The source lists Nothing for both forms." },
    ],
    facts: [
      sourcedFact("elemental-weakness", "Fire, Ice, and Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "The physical red-top form attacks physically and is vulnerable to magic; the magical blue-top form casts Silence, Sleep, Slow, and Stop and is vulnerable to physical attacks.", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
    ],
    blueMagic: [{ name: "Night", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [desertPalaceBlueMagicObjectiveId] }],
    strategies: [{ title: "Match attacks to Grimlock's form", detail: "Use magic against the physical red-top form and physical attacks against the magical blue-top form. Quina can use Eat for Night; the source reports different steal and drop tables for the two forms.", sourceIds: desertPalaceEnemySources }],
    routeObjectiveIds: [desertPalaceBlueMagicObjectiveId],
    notes: ["Stats are shared by both forms. Loot rows above show the physical red-top form; each row's note records the corresponding magical blue-top result so the two variant tables are not merged. Final Fantasy Wiki's Red table corroborates Level, HP, MP, EXP, and Gil but displays no AP; Cour89 independently matches GameFAQs' exact 2 AP."],
  }, desertPalaceChapterId, [...desertPalaceEnemySources, "ffwiki-grimlock", "cour89-monster-index"]),
  chapterEnemy({
    id: "enemy.ogre",
    name: "Ogre",
    encounterIds: ["encounter.desert-palace.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 29], ["HP", 3300]], [enemyListSourceId, "ffwiki-ogre-ix"]),
      { field: "MP", value: 966, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "MP", value: 996, sourceIds: ["ffwiki-ogre-ix", "cour89-ogre-desert-palace"], verification: "disputed" },
      ...crossCheckedStats([["EXP", 5151]], [enemyListSourceId, "ffwiki-ogre-ix"]),
      ...crossCheckedStats([["AP", 2]], [enemyListSourceId, "ffsky-monster-encyclopedia-o"]),
      ...crossCheckedStats([["Gil", 1281]], [enemyListSourceId, "ffwiki-ogre-ix"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.annoyntment", [enemyListSourceId, "jegged-bestiary-ogre"]),
      sourcedLoot("uncommon", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "jegged-bestiary-ogre"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "jegged-bestiary-ogre"]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "jegged-bestiary-ogre"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "jegged-bestiary-ogre"]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    facts: [
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-o"]),
      sourcedFact("attack", "Flame", [enemyListSourceId, "ffsky-monster-encyclopedia-o"], "Fire-elemental damage to the whole party."),
      sourcedFact("attack", "Knife and Trouble Knife", [enemyListSourceId, "ffsky-monster-encyclopedia-o"], "Physical damage; Trouble Knife can inflict Trouble."),
    ],
    blueMagic: [{ name: "Matra Magic", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [desertPalaceBlueMagicObjectiveId] }],
    strategies: [{ title: "Eat Ogre for Matra Magic", detail: "If Quina needs Matra Magic, use Eat before defeating Ogre. It is level 29, so the palace guide's LV5 Death advice for the other level-30 enemies does not apply to Ogre.", sourceIds: desertPalaceEnemySources }],
    routeObjectiveIds: [desertPalaceBlueMagicObjectiveId],
    notes: [
      "GameFAQs says Ogre is encountered especially in the dock area; the encounter record does not infer a numerical rate.",
      "Jegged gives source-reported loot chances and calls Phoenix Pinion Rare and Ether Very Rare, while GameFAQs labels those slots Semi-Rare and Rare. Keep the published labels and rates source-specific; neither settles release-specific behavior.",
      "Final Fantasy Wiki's #116 table corroborates Level, HP, EXP, and Gil but reports 996 MP against GameFAQs' 966 and a 2–3 AP range rather than exact 2; both MP claims remain disputed and exact AP stays single-source.",
    ],
  }, desertPalaceChapterId, [...ogreEnemySources, "ffwiki-ogre-ix"]),
  chapterEnemy({
    id: "enemy.torama",
    name: "Torama",
    encounterIds: ["encounter.desert-palace.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 30], ["HP", 3292], ["MP", 1018], ["EXP", 5675]], [enemyListSourceId, "ffwiki-torama-ix"]),
      ...sourcedStats([["AP", 2]], [enemyListSourceId]),
      ...crossCheckedStats([["Gil", 1118]], [enemyListSourceId, "ffwiki-torama-ix"]),
    ],
    steals: [
      sourcedLoot("common", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("uncommon", "game-item.antidote", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", "game-item.phoenix-pinion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.amethyst", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("uncommon", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Beast and Demon", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-weakness", "Water", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-resistance", "Lightning (absorbs)", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("attack", "Blaster", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Can deal heavy damage and inflict Stop."),
    ],
    blueMagic: [{ name: "LV4 Holy", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [desertPalaceBlueMagicObjectiveId] }],
    strategies: [{ title: "Silence Torama and Eat for LV4 Holy", detail: "Torama is a spellcaster with no physical attacks; Silence prevents its spells. Use Eat if Quina still needs LV4 Holy. Water is its listed weakness and it absorbs Lightning.", sourceIds: desertPalaceEnemySources }],
    routeObjectiveIds: [desertPalaceBlueMagicObjectiveId],
    notes: ["The GameFAQs Enemy List identifies Silence as an effective way to stop Torama's spellcasting. RPGClassics corroborates the Antidote and Phoenix Pinion steals and Amethyst drop without assigning slot tiers; GameFAQs supplies those tiers. Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 2–3 AP range; exact 2 AP remains single-source."],
  }, desertPalaceChapterId, [...toramaEnemySources, "ffwiki-torama-ix"]),
  chapterBoss({
    id: "enemy.valia-pira",
    name: "Valia Pira",
    encounterIds: ["encounter.desert-palace.valia-pira"],
    stats: [
      { field: "level", value: 36, sourceIds: [...desertPalaceBossTableSources, "jegged-returning-desert-palace"], verification: "cross-checked" },
      { field: "HP", value: 12120, sourceIds: desertPalaceBossTableSources, verification: "disputed" },
      { field: "HP", value: 12119, sourceIds: ["jegged-returning-desert-palace", "drslice-valia-pira"], verification: "disputed" },
      { field: "MP", value: 9999, sourceIds: desertPalaceBossTableSources, verification: "cross-checked" },
      { field: "EXP", value: 0, sourceIds: desertPalaceBossTableSources, verification: "cross-checked" },
      { field: "AP", value: 11, sourceIds: desertPalaceBossTableSources, verification: "cross-checked" },
      { field: "Gil", value: 4089, sourceIds: desertPalaceBossTableSources, verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", null, desertPalaceBossTableSources, "Nothing"),
      sourcedLoot("uncommon", null, desertPalaceBossTableSources, "Nothing"),
      sourcedLoot("semi-rare", null, desertPalaceBossTableSources, "Nothing"),
      sourcedLoot("rare", null, desertPalaceBossTableSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.elixir", desertPalaceBossTableSources),
      sourcedLoot("common", "game-item.ether", desertPalaceBossTableSources),
      sourcedLoot("uncommon", "game-item.ether", desertPalaceBossTableSources),
      sourcedLoot("rare", "game-item.ether", desertPalaceBossTableSources),
    ],
    facts: [
      sourcedFact("type", "Aerial", desertPalaceBossTableSources),
      sourcedFact("elemental-weakness", "Wind", desertPalaceBossTableSources, "GameFAQs and the older PAL Monster List agree that Wind is a weakness."),
      sourcedFact("elemental-weakness", "Water (reported by GameFAQs)", ["gamefaqs-desert-palace-71891"], "The older PAL Monster List lists Water as normal; elemental weakness reporting is preserved source by source."),
      sourcedFact("elemental-resistance", "Earth (nullifies)", desertPalaceBossTableSources),
      sourcedFact("elemental-resistance", "All elements (nullifies while the Resist Elements bloodstone effect is active)", ["gamefaqs-desert-palace-71891", "ffsky-monster-encyclopedia-v"]),
      sourcedFact("status-vulnerability", "Darkness, Sleep, and Slow", desertPalaceBossTableSources),
      sourcedFact("attack", "Firaga, Blizzaga, Thundaga, Holy, Flare, Mustard Bomb (Heat), Freeze, and Reflect", desertPalaceBossTableSources),
    ],
    blueMagic: [],
    strategies: [
      { title: "Complete the six bloodstones before the fight", detail: "Collect the six palace stones before lighting the final candle; they suppress Valia Pira's opening enhancements. Protect the party from Heat and Freeze, and use Reflect or Carbuncle against its magic-focused offense.", sourceIds: desertPalaceBossSources },
      { title: "Optional MP-depletion win", detail: "The battle ends when Valia Pira's MP reaches zero. Quina can use Magic Hammer or Osmose if the party prefers this slower route.", sourceIds: ["gamefaqs-desert-palace-71891", "jegged-returning-desert-palace"] },
    ],
    preparationGuidance: valiaPiraPreparationGuidance,
    routeObjectiveIds: [valiaPiraObjectiveId],
    notes: ["GameFAQs and the older PAL Monster List report 12,120 HP; Jegged and Drslice report 12,119, so both values remain disputed. OpaTil Bosses List 2 instead reports 22,119 HP; that single-publisher outlier remains documented but unmodeled pending independent corroboration. The GameFAQs walkthrough reports both Wind and Water weakness, while the older PAL Monster List reports Wind weakness and Water as normal. Steal rows are all Nothing; the boss has an Elixir always-drop slot and Ether in the three chance-based drop slots."],
  }, desertPalaceChapterId, valiaPiraPreparationSources),
];

const ipsensCastleEncounters: EnemyEncounter[] = [
  {
    id: "encounter.ipsens-castle.initial-area-pool",
    title: "Ipsen's Castle initial-area encounters",
    chapterId: ipsensCastleChapterId,
    location: "Castle entrance and Kumool's room",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.agares", quantity: null },
      { enemyId: "enemy.cerberus", quantity: null },
      { enemyId: "enemy.gargoyle", quantity: null },
      { enemyId: "enemy.veteran", quantity: null },
    ],
    sourceIds: ipsensCastleEncounterSources,
    objectiveIds: [ipsensCastleBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs lists Agares, Cerberus, Gargoyle, and Veteran in the initial areas. This is a room-group roster; encounter odds and unlisted formations are not inferred."],
  },
  {
    id: "encounter.ipsens-castle.stairwell-lift-pool",
    title: "Ipsen's Castle stairwell and lift encounters",
    chapterId: ipsensCastleChapterId,
    location: "Ladder routes, fresco room, and lift approach",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.agares", quantity: null },
      { enemyId: "enemy.cerberus", quantity: null },
      { enemyId: "enemy.gargoyle", quantity: null },
      { enemyId: "enemy.tonberry", quantity: null },
      { enemyId: "enemy.veteran", quantity: null },
    ],
    sourceIds: ipsensCastleEncounterSources,
    objectiveIds: [ipsensCastleBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The route's Stairwell & Lift roster adds Tonberry. GameFAQs also names Taharka under this section, but its room text places the fixed boss after taking the mirrors in the mural room; the boss is modeled separately."],
  },
  {
    id: "encounter.ipsens-castle.mural-room-pool",
    title: "Ipsen's Castle mural-room encounters",
    chapterId: ipsensCastleChapterId,
    location: "Mural room before and after the Taharka fight",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.agares", quantity: null },
      { enemyId: "enemy.gargoyle", quantity: null },
      { enemyId: "enemy.tonberry", quantity: null },
      { enemyId: "enemy.veteran", quantity: null },
    ],
    sourceIds: ipsensCastleEncounterSources,
    objectiveIds: [ipsensCastleBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs lists Agares, Gargoyle, Tonberry, and Veteran in the Mural Room; Cerberus is not in this room's listed roster. Taharka is a separate fixed boss encounter."],
  },
  {
    id: "encounter.ipsens-castle.treasure-hunting-pool",
    title: "Ipsen's Castle treasure-route encounters",
    chapterId: ipsensCastleChapterId,
    location: "Trapdoor, upper lift, and chandelier treasure rooms",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.agares", quantity: null },
      { enemyId: "enemy.cerberus", quantity: null },
      { enemyId: "enemy.gargoyle", quantity: null },
      { enemyId: "enemy.tonberry", quantity: null },
      { enemyId: "enemy.veteran", quantity: null },
    ],
    sourceIds: ipsensCastleEncounterSources,
    objectiveIds: [ipsensCastleBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs lists the same five-enemy roster during treasure hunting. The records preserve the route's separate room group without asserting formation sizes or encounter rates."],
  },
  {
    id: "encounter.ipsens-castle.taharka",
    title: "Taharka — Ipsen's Castle mural guardian",
    chapterId: ipsensCastleChapterId,
    location: "Mural room when attempting to leave after collecting the four mirrors",
    kind: "boss",
    formation: [{ enemyId: "enemy.taharka", quantity: 1 }],
    sourceIds: [...ipsensCastleEnemySources, "rpgclassics-bestiary-t-z"],
    objectiveIds: [ipsensCastleMirrorsObjectiveId, ipsensTaharkaStealsObjectiveId, ipsensTaharkaRamuhCardObjectiveId],
    missableIds: [ipsensTaharkaStealsMissableId],
    cutoffIds: [ipsensTaharkaStealsCutoffId],
    notes: ["This one-time scripted fight begins after the four-mirror mural interaction; ordinary random encounters in the room are tracked separately."],
  },
];

const ipsensCastleEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.agares",
    name: "Agares",
    encounterIds: ["encounter.ipsens-castle.initial-area-pool", "encounter.ipsens-castle.stairwell-lift-pool", "encounter.ipsens-castle.mural-room-pool", "encounter.ipsens-castle.treasure-hunting-pool"],
    stats: crossCheckedStats([["level", 43], ["HP", 6775], ["MP", 1596], ["EXP", 14279], ["AP", 3], ["Gil", 1945]], [enemyListSourceId, "ffwiki-agares"]),
    steals: [
      sourcedLoot("common", "game-item.tent", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
      sourcedLoot("uncommon", "game-item.soft", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
      sourcedLoot("semi-rare", "game-item.ore", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.amethyst", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
    ],
    facts: [
      sourcedFact("type", "Demon", [enemyListSourceId, "jegged-bestiary-agares"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "-ra level magic, Freeze, Osmose, and Paper Storm", [enemyListSourceId], "GameFAQs describes these attacks after Agares revives an accompanying Gargoyle with Arise."),
    ],
    blueMagic: [],
    strategies: [{ title: "Stop Agares from reviving a Gargoyle", detail: "If an Agares and Gargoyle appear together, prioritize Agares before the Gargoyle can be revived; the Enemy List warns that Agares then adds -ra magic, Freeze, Osmose, and Paper Storm. Quina's Eat reports that Agares tastes bad.", sourceIds: ipsensCastleEnemySources }],
    routeObjectiveIds: [],
    notes: ["GameFAQs reports that Agares tastes bad to Quina and has a Ragtime Mouse card drop; neither is an item-loot row in this bestiary. Final Fantasy Wiki independently corroborates all six core stats."],
  }, ipsensCastleChapterId, [...ipsensCastleEnemySources, "rpgclassics-bestiary-a-c", "ffwiki-agares"]),
  chapterEnemy({
    id: "enemy.cerberus",
    name: "Cerberus",
    encounterIds: ["encounter.ipsens-castle.initial-area-pool", "encounter.ipsens-castle.stairwell-lift-pool", "encounter.ipsens-castle.treasure-hunting-pool"],
    stats: [
      ...crossCheckedStats([["level", 44], ["HP", 6977]], [enemyListSourceId, "ffwiki-cerberus-ix"]),
      { field: "MP", value: 1623, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "MP", value: 1625, sourceIds: ["ffwiki-cerberus-ix", "cour89-cerberus"], verification: "disputed" },
      ...crossCheckedStats([["EXP", 15181], ["AP", 3], ["Gil", 1984]], [enemyListSourceId, "ffwiki-cerberus-ix"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.ore", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.opal", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("rare", "game-item.opal", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
    ],
    facts: [
      sourcedFact("type", "Beast", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("attack", "Flame", [enemyListSourceId, "ffsky-monster-encyclopedia-c"], "Fire-elemental attack that removes 30% of the target's maximum HP."),
      sourcedFact("attack", "Firaga and Strike", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
    ],
    blueMagic: [{ name: "Auto-Life", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "jegged-ipsens-castle"], objectiveIds: [ipsensCastleBlueMagicObjectiveId] }],
    strategies: [{ title: "Learn Auto-Life if Quina still needs it", detail: "Use Eat on Cerberus before defeating it if Auto-Life is missing. Flame removes 30% of a target's maximum HP, so heal through that fixed damage alongside Firaga and Strike.", sourceIds: ipsensCastleEnemySources }],
    routeObjectiveIds: [ipsensCastleBlueMagicObjectiveId],
    notes: ["GameFAQs records Cerberus's card as Cerberus. RPGClassics corroborates the six item identities without assigning slot tiers; GameFAQs supplies the tiers. Published MP differs by two points: GameFAQs lists 1,623 while Final Fantasy Wiki lists 1,625; both remain disputed. The other five core stats are cross-checked."],
  }, ipsensCastleChapterId, [...ipsensCastleEnemySources, "rpgclassics-bestiary-c-g", "ffwiki-cerberus-ix"]),
  chapterEnemy({
    id: "enemy.gargoyle",
    name: "Gargoyle",
    encounterIds: ["encounter.ipsens-castle.initial-area-pool", "encounter.ipsens-castle.stairwell-lift-pool", "encounter.ipsens-castle.mural-room-pool", "encounter.ipsens-castle.treasure-hunting-pool"],
    stats: crossCheckedStats([["level", 44], ["HP", 6977], ["MP", 1628], ["EXP", 15181], ["AP", 3], ["Gil", 1958]], [enemyListSourceId, "ffwiki-gargoyle-ix"]),
    steals: [
      sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.sapphire", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Stone and Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-weakness", "Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-resistance", "Earth (nullifies)", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Silence, Sleep, and Slow", [enemyListSourceId, "ffonline-enemies-g-j"]),
      sourcedFact("attack", "Break and Gradual Petrify", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Charge and Aerial Slash", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
    ],
    blueMagic: [{ name: "Mighty Guard", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "jegged-ipsens-castle"], objectiveIds: [ipsensCastleBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Soft before it wakes", detail: "GameFAQs recommends Soft on a sleeping Gargoyle for an easy defeat. It can also use Break or Gradual Petrify; if Quina needs Mighty Guard, use Eat before finishing the enemy.", sourceIds: ipsensCastleEnemySources }],
    routeObjectiveIds: [ipsensCastleBlueMagicObjectiveId],
    notes: ["GameFAQs lists Gargoyle's card as Gargoyle. RPGClassics corroborates Sapphire and Phoenix Down drops without assigning slot tiers; GameFAQs supplies those tiers. Final Fantasy Wiki independently corroborates all six core stats."],
  }, ipsensCastleChapterId, [...ipsensCastleEnemySources, "rpgclassics-bestiary-c-g", "ffwiki-gargoyle-ix"]),
  chapterEnemy({
    id: "enemy.tonberry",
    name: "Tonberry",
    encounterIds: ["encounter.ipsens-castle.stairwell-lift-pool", "encounter.ipsens-castle.mural-room-pool", "encounter.ipsens-castle.treasure-hunting-pool"],
    stats: [
      { field: "level", value: 46, sourceIds: [enemyListSourceId, "rpgclassics-bestiary-t-z"], verification: "cross-checked" },
      { field: "HP", value: 7887, sourceIds: [enemyListSourceId, "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 7886, sourceIds: ["rpgclassics-bestiary-t-z", "opatil-enemies-list-5"], verification: "disputed" },
      { field: "MP", value: 1779, sourceIds: [enemyListSourceId, "rpgclassics-bestiary-t-z"], verification: "cross-checked" },
      { field: "EXP", value: 13297, sourceIds: [enemyListSourceId, "rpgclassics-bestiary-t-z"], verification: "cross-checked" },
      { field: "AP", value: 4, sourceIds: [enemyListSourceId, "cour89-monster-index"], verification: "cross-checked" },
      { field: "Gil", value: 1513, sourceIds: [enemyListSourceId, "rpgclassics-bestiary-t-z"], verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.peridot", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("uncommon", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
    ],
    facts: [
      sourcedFact("elemental-weakness", "None (GameFAQs and FFSKY listings)", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-weakness", "Ice (RPGClassics listing)", ["rpgclassics-bestiary-t-z"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("status-vulnerability", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("attack", "Knife and Everyone's Grudge", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Knife can deal 9,999 damage when the Tonberry reaches a character; Everyone's Grudge deals damage based on previously defeated Tonberries."),
    ],
    blueMagic: [],
    strategies: [{ title: "Defeat Tonberry before it reaches the party", detail: "Use strong attacks against Tonberry while it advances. If it reaches a character, Knife can deal 9,999 damage or Everyone's Grudge can scale with the number of Tonberries defeated. The sources disagree on HP by 1 and on whether Ice is a weakness.", sourceIds: [enemyListSourceId, "rpgclassics-bestiary-t-z", "elitegrindlab-ipsens-castle"] }],
    routeObjectiveIds: [],
    notes: ["GameFAQs and Cour89 report 7,887 HP and no elemental weakness; RPGClassics and OpaTil report 7,886 HP (RPGClassics also lists Ice weakness). Both HP readings remain disputed, while Cour89 independently matches GameFAQs' exact 4 AP. GameFAQs and RPGClassics list a Tonberry card drop; RPGClassics also lists Tonberry in Memoria, while this profile is scoped to its Ipsen encounter."],
  }, ipsensCastleChapterId, [...ipsensCastleEnemySources, "rpgclassics-bestiary-t-z", "cour89-monster-index"]),
  chapterEnemy({
    id: "enemy.veteran",
    name: "Veteran",
    encounterIds: ["encounter.ipsens-castle.initial-area-pool", "encounter.ipsens-castle.stairwell-lift-pool", "encounter.ipsens-castle.mural-room-pool", "encounter.ipsens-castle.treasure-hunting-pool", memoriaMainEnemyPoolId],
    stats: [
      { field: "level", value: 44, sourceIds: [enemyListSourceId, "rpgclassics-bestiary-t-z"], verification: "cross-checked" },
      { field: "HP", value: 6972, sourceIds: [enemyListSourceId, "rpgclassics-bestiary-t-z"], verification: "cross-checked" },
      { field: "MP", value: 1672, sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-v"], verification: "disputed" },
      { field: "MP", value: 1627, sourceIds: ["rpgclassics-bestiary-t-z", "cour89-ahriman-veteran"], verification: "disputed" },
      { field: "EXP", value: 15181, sourceIds: [enemyListSourceId, "rpgclassics-bestiary-t-z"], verification: "cross-checked" },
      { field: "AP", value: 3, sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-v"], verification: "cross-checked" },
      { field: "Gil", value: 1971, sourceIds: [enemyListSourceId, "rpgclassics-bestiary-t-z"], verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.topaz", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Aerial and Demon", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
      sourcedFact("elemental-weakness", "Wind, Water, and Holy", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedFact("elemental-resistance", "Earth (nullifies); Lightning and Shadow damage halved", [enemyListSourceId, "jegged-bestiary-veteran", "cavesofnarshe-enemies"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
      sourcedFact("attack", "Claw, Blaster, Doom, and Roulette", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
    ],
    blueMagic: [{
      name: "Doom", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "jegged-ipsens-castle"], objectiveIds: [ipsensCastleBlueMagicObjectiveId],
      additionalTeacherLocations: [{ chapterId: memoriaChapterId, objectiveIds: [memoriaQuinaBlueMagicObjectiveId], sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-memoria-71891"] }],
    }],
    strategies: [{ title: "Use Eat for Doom and protect against status attacks", detail: "If Quina still needs Doom, use Eat on Veteran before finishing it. Its attacks include Blaster, Doom, and Roulette; Wind, Water, and Holy are listed weaknesses, while Earth is nullified and Lightning and Shadow are halved.", sourceIds: ipsensCastleEnemySources }],
    routeObjectiveIds: [ipsensCastleBlueMagicObjectiveId],
    notes: ["GameFAQs reports 1,672 MP; RPGClassics reports 1,627 MP. Other shared listed stats agree, and both list Veteran as its card. GameFAQs also lists Veteran in Memoria; this record now links that separate Doom opportunity to Memoria's late-screen enemy pool."],
  }, ipsensCastleChapterId, [...ipsensCastleEnemySources, "rpgclassics-bestiary-t-z", "gamefaqs-memoria-71891"]),
  chapterBoss({
    id: "enemy.taharka",
    name: "Taharka",
    encounterIds: ["encounter.ipsens-castle.taharka"],
    stats: [
      ...crossCheckedStats([["level", 46], ["HP", 29186], ["MP", 1776], ["EXP", 0], ["AP", 11], ["Gil", 8092]], ["gamefaqs-ipsens-castle-71891", "rpgclassics-bestiary-t-z", "ffwiki-taharka"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.elixir", ["gamefaqs-ipsens-castle-71891", "rpgclassics-bestiary-t-z"]),
      sourcedLoot("uncommon", "game-item.mythril-claws", ["gamefaqs-ipsens-castle-71891", "rpgclassics-bestiary-t-z"]),
      sourcedLoot("semi-rare", "game-item.orichalcon", ["gamefaqs-ipsens-castle-71891", "rpgclassics-bestiary-t-z"]),
      sourcedLoot("rare", null, ["gamefaqs-ipsens-castle-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-ipsens-castle-71891"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-ipsens-castle-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-ipsens-castle-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-ipsens-castle-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Aerial", ["gamefaqs-ipsens-castle-71891", "rpgclassics-bestiary-t-z"]),
      sourcedFact("elemental-weakness", "Fire and Wind", ["gamefaqs-ipsens-castle-71891", "rpgclassics-bestiary-t-z"]),
      sourcedFact("elemental-resistance", "Earth (nullifies); Ice damage halved", ["gamefaqs-ipsens-castle-71891", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("status-vulnerability", "Heat, Poison, Silence, Sleep, and Slow", ["gamefaqs-ipsens-castle-71891", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("attack", "Blizzaga and Chop while open", ["gamefaqs-ipsens-castle-71891", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("attack", "Ram while closed", ["gamefaqs-ipsens-castle-71891", "ffsky-monster-encyclopedia-t"], "Defense rises sharply while Taharka is closed."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Steal during the one-time fight, if safe", detail: "Zidane can attempt Elixir, Mythril Claws, and Orichalcon before the fight ends. The source labels Orichalcon semi-rare; the item types have later sources, so do not risk a wipe for extra copies.", sourceIds: ["gamefaqs-ipsens-castle-71891", "rpgclassics-bestiary-t-z", "elitegrindlab-ipsens-castle"] },
      { title: "Exploit status and the open/closed states", detail: "Silence or Sleep can limit Taharka's attacks; Poison and Slow are also listed. Mustard Bomb or Add Status can inflict Heat. When open it uses Blizzaga and Chop; when closed, its defense rises and it uses Ram. The castle's inverted weapon-power rule remains active.", sourceIds: ["gamefaqs-ipsens-castle-71891", "flactem-ipsens-castle", "elitegrindlab-ipsens-castle"] },
    ],
    preparationGuidance: {
      levelRationale: "Level 46 is Taharka's enemy stat. The reviewed route sources do not establish a normal-party level target; they focus on status control and the castle's inverted weapon rule.",
      difficultyAssessment: "GameFAQs says Taharka can be reasonably difficult without status control but recommends strategies that make it easy; Jegged calls it an easy fight. These are subjective, setup-dependent route impressions, not tested party-level thresholds.",
      optionalGrinding: "No reviewed source recommends a party-level target or extended grind. EliteGrindLab warns against farming Tonberries because Everyone's Grudge scales with total Tonberries killed; extra fights are optional, and Taharka itself awards 0 EXP.",
      setupAdvice: "Before taking the last mirror, heal and set the party for the fight. Inside Ipsen's Castle, normal Attack-command damage improves with weaker weapons, while magic and abilities ignore that inversion; keep low-power weapons on characters relying on Attack, and consider Freya's Jump, magic, or abilities instead. Have Zidane attempt Elixir, Mythril Claws, and Orichalcon before finishing; Master Thief can help if learned. GameFAQs and RPGClassics label Orichalcon Semi-Rare, while Jegged calls it Rare, so keep the slot/odds source-specific; no fixed attempt count is required and all three item types have later routes. Silence or Sleep can limit Taharka while open, with Slow or Poison as other options. Mustard Bomb or Add Status may inflict Heat, which can end the fight when Taharka next acts, so use it only after the selected steals. When closed, its defense rises and it uses Ram; exploit Fire or Wind and avoid Earth, which is nullified, while Ice damage is halved.",
      confidence: "partial",
      sourceIds: ["gamefaqs-ipsens-castle-71891", "jegged-ipsens-castle", "elitegrindlab-ipsens-castle", "rpgclassics-bestiary-t-z"],
    },
    routeObjectiveIds: [ipsensCastleMirrorsObjectiveId, ipsensTaharkaStealsObjectiveId, ipsensTaharkaRamuhCardObjectiveId],
    notes: ["GameFAQs and RPGClassics agree on Level 46, 29,186 HP, 1,776 MP, 0 EXP, and 8,092 Gil; GameFAQs also lists 11 AP. GameFAQs names a Ramuh Card drop while RPGClassics records Ramuh in its card field. GameFAQs and RPGClassics label Orichalcon Semi-Rare, while Jegged calls it Rare and reports 6% per connected attempt; no rate is normalized. Published references inspected here do not support the generic HP-variance note previously attached to the Taharka steal warning."],
  }, ipsensCastleChapterId, [...ipsensCastleEnemySources, "rpgclassics-bestiary-t-z", "ffwiki-taharka"], [ipsensTaharkaStealsMissableId], [ipsensTaharkaStealsCutoffId]),
];

const earthGuardianEncounters: EnemyEncounter[] = [
  {
    id: "encounter.breaking-the-seal.earth-guardian",
    title: "Earth Guardian — Earth Shrine boss",
    chapterId: breakingSealChapterId,
    location: "Earth Shrine altar, after placing the mirror",
    kind: "boss",
    formation: [{ enemyId: "enemy.earth-guardian", quantity: 1 }],
    sourceIds: earthGuardianEncounterSources,
    objectiveIds: ["disc-3.breaking-the-seal.four-shrines", earthGuardianStealsObjectiveId, earthGuardianEarthShakeObjectiveId, earthGuardianCompleteObjectiveId],
    missableIds: [earthGuardianStealsMissableId],
    cutoffIds: [earthGuardianStealsCutoffId],
    notes: ["This is the fixed Earth Shrine fight assigned to Zidane and Quina; it is separate from the other shrines' automatic completion scenes."],
  },
];

const earthGuardianEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.earth-guardian",
    name: "Earth Guardian",
    encounterIds: ["encounter.breaking-the-seal.earth-guardian"],
    stats: crossCheckedStats([["level", 54], ["HP", 20756], ["MP", 2234], ["EXP", 0], ["AP", 11], ["Gil", 4512]], earthGuardianSources),
    steals: [
      sourcedLoot("common", "game-item.avenger", earthGuardianSources),
      sourcedLoot("uncommon", "game-item.rubber-suit", earthGuardianSources),
      sourcedLoot("semi-rare", null, earthGuardianSources, "Nothing"),
      sourcedLoot("rare", null, earthGuardianSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-pinion", earthGuardianSources),
      sourcedLoot("common", null, earthGuardianSources, "Nothing"),
      sourcedLoot("uncommon", null, earthGuardianSources, "Nothing"),
      sourcedLoot("rare", null, earthGuardianSources, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Demon", earthGuardianSources),
      sourcedFact("elemental-weakness", "Wind and Holy", earthGuardianSources),
      sourcedFact("elemental-resistance", "Earth is absorbed; Shadow damage is halved", earthGuardianSources),
      sourcedFact("status-vulnerability", "Darkness, Mini, Sleep, and Slow", ["gamefaqs-breaking-the-seal-71891", "ffsky-monster-encyclopedia-e"]),
      sourcedFact("attack", "Firaga, Blizzaga, and Thundaga", ["gamefaqs-breaking-the-seal-71891", "ffwiki-earth-guardian"], "GameFAQs describes its -ga spells as single-target attacks."),
      sourcedFact("attack", "Double Slash and Earthquake", ["gamefaqs-breaking-the-seal-71891", "ffsky-monster-encyclopedia-e"], "Double Slash is physical; Earthquake deals heavy Earth damage to the party."),
    ],
    blueMagic: [{ name: "Earth Shake", command: "Eat", sourceIds: earthGuardianSources, objectiveIds: [earthGuardianEarthShakeObjectiveId] }],
    strategies: [
      { title: "Protect Zidane and Quina from Earth damage", detail: "Equip Earth protection or Auto-Float where available. Auto-Reflect can blunt the Guardian's -ga spells, while Devil Killer increases Zidane's damage against its Demon type.", sourceIds: ["gamefaqs-breaking-the-seal-71891", "jegged-four-shrines-terra"] },
      { title: "Use status before attempting the steals", detail: "GameFAQs lists Darkness, Mini, Sleep, and Slow as vulnerabilities. Night can put the boss to sleep; Bad Breath can attempt several listed statuses. Have Zidane try Avenger and Rubber Suit before finishing the one-time fight.", sourceIds: ["gamefaqs-breaking-the-seal-71891", "jegged-four-shrines-terra"] },
      { title: "Eat for Earth Shake if Quina still needs it", detail: "Quina can learn Earth Shake from this boss with Eat. Use it after the boss is weakened, since the action ends the fight when the learning check succeeds.", sourceIds: earthGuardianSources },
    ],
    preparationGuidance: earthGuardianPreparationGuidance,
    routeObjectiveIds: [earthGuardianStealsObjectiveId, earthGuardianCompleteObjectiveId],
    notes: [
      "GameFAQs and Caves of Narshe list Avenger as the common steal and Rubber Suit as the uncommon steal; Jegged reports 70% and 23% respectively per connected steal check. These odds are source context, not required attempt targets.",
      "GameFAQs, Jegged, and Caves of Narshe agree on Level 54, 20,756 HP, and 2,234 MP. GameFAQs and Caves of Narshe list 0 EXP, 11 AP, and 4,512 Gil. The fixed card reward is Atomos; the always-drop reward is one Phoenix Pinion.",
    ],
  }, breakingSealChapterId, earthGuardianSources, [earthGuardianStealsMissableId], [earthGuardianStealsCutoffId]),
];

const pinnacleRocksEncounters: EnemyEncounter[] = [
  {
    id: "encounter.pinnacle-rocks.random-pool",
    title: "Pinnacle Rocks random encounters",
    chapterId: pinnacleRocksChapterId,
    location: "Forest paths and crash-site screens at Pinnacle Rocks",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.sand-scorpion", quantity: null },
      { enemyId: "enemy.seeker-bat", quantity: null },
      { enemyId: "enemy.zaghnol-b", quantity: null },
    ],
    sourceIds: pinnacleRocksEnemySources,
    objectiveIds: ["disc-1.journey-to-burmecia.blue-magic-night"],
    missableIds: [],
    cutoffIds: [],
    notes: ["Route references list Sand Scorpion, Seeker Bat, and Zaghnol for the area; the enemy table and independent route sources provide their combat data. The group records the area roster without inferring formations, encounter rates, or exact screen-specific availability."],
  },
];

const fossilRooEncounters: EnemyEncounter[] = [
  {
    id: "encounter.fossil-roo.random-pool",
    title: "Fossil Roo random encounters",
    chapterId: fossilRooChapterId,
    location: "Cavern paths throughout Fossil Roo; the reviewed sources do not separate enemy pools by tunnel",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.abomination", quantity: null },
      { enemyId: "enemy.feather-circle", quantity: null },
      { enemyId: "enemy.griffin", quantity: null },
      { enemyId: "enemy.seeker-bat", quantity: null },
    ],
    sourceIds: fossilRooEnemySources,
    objectiveIds: [fossilRooBlueMagicObjectiveId, nightBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The Fossil Roo Enemy List and route walkthroughs identify Abomination, Feather Circle, Griffin, and Seeker Bat. The formation records the area roster without inventing exact enemy counts, tunnel-by-tunnel distribution, or encounter rates. The Armodullahan chase and Lani are separate story encounters."],
  },
  {
    id: "encounter.fossil-roo.lani",
    title: "Lani",
    chapterId: fossilRooChapterId,
    location: "Fossil Roo entrance, immediately after the Armodullahan chase",
    kind: "boss",
    formation: [{ enemyId: "enemy.lani", quantity: 1 }],
    sourceIds: fossilRooBossSources,
    objectiveIds: [laniStealsObjectiveId],
    missableIds: [laniStealsMissableId],
    cutoffIds: [laniStealsCutoffId],
    notes: ["Lani is a one-time story boss separate from the Fossil Roo random pool. Attempt her Ether, Gladius, and Coral Sword steals before defeating her; all three item types have later recovery routes."],
  },
];

const lanarMarshEncounters: EnemyEncounter[] = [
  {
    id: "encounter.lanar-island.qus-marsh.anemone-opportunity",
    title: "Anemone — Lanar Island Qu’s Marsh opportunity",
    chapterId: lanarMarshChapterId,
    location: "Inside Qu’s Marsh on Lanar Island, Forgotten Continent",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.anemone", quantity: null }],
    sourceIds: lanarMarshSources,
    objectiveIds: [lostContinentBlueMagicObjectiveId, "disc-3.on-the-high-seas.lanar-frogs"],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs, Jegged, and Gamer Guides place Anemone inside Lanar Island’s Qu’s Marsh as a repeatable Bad Breath teacher. This is a scoped enemy opportunity, not a claim that Anemone is the pond’s complete encounter roster; published sources describe Gigan Toad variants across the marshes but do not reconcile their area-specific labels."],
  },
  {
    id: "encounter.on-the-high-seas.gimme-cat-island-grass",
    title: "Gimme Cat — island grasslands opportunity",
    chapterId: lanarMarshChapterId,
    location: "Grassland broadly reported near Lanar Island and the Salvage Archipelago",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.gimme-cat", quantity: null }],
    sourceIds: gimmeCatSources,
    objectiveIds: [lostContinentBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The Disc III route reports Gimme Cat in grass near Lanar Island/Salvage Archipelago. GameFAQs also labels it a Daguerreo-area enemy, and RPGClassics lists Sacrobless Island; exact tiles and a complete local roster are not established."],
  },
];

const blairsurpassMarshEncounters: EnemyEncounter[] = [
  {
    id: "encounter.blairsurpass.qus-marsh.anemone-opportunity",
    title: "Anemone — Blairsurpass Plains Qu’s Marsh opportunity",
    chapterId: forgottenContinentChapterId,
    location: "Inside Qu’s Marsh on Blairsurpass Plains, Forgotten Continent",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.anemone", quantity: null }],
    sourceIds: blairsurpassMarshSources,
    objectiveIds: [lostContinentBlueMagicObjectiveId, "disc-3.forgotten-continent.qus-marsh-frogs"],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs' Forgotten Continent route identifies the separate Blairsurpass Plains frog pond, and the enemy/location references place Anemone in both Blairsurpass and Lanar Island Qu’s Marshes as a repeatable Bad Breath teacher. This is a scoped enemy opportunity, not a claim that Anemone is the pond’s complete encounter roster; the Gigan Toad variant labels remain unreconciled."],
  },
];

const disc12MistContinentEncounters: EnemyEncounter[] = [
  disc12MistContinentEncounter({ area: "Gunitas Basin", terrain: "grass and forest", enemyIds: ["enemy.goblin", "enemy.mu", "enemy.python"], chapterId: daliChapterId }),
  disc12MistContinentEncounter({ area: "Melda Plains", terrain: "grass", enemyIds: ["enemy.goblin", "enemy.mu", "enemy.python"], chapterId: daliChapterId }),
  disc12MistContinentEncounter({ area: "Nolrich Heights", terrain: "mountain and forest", enemyIds: ["enemy.carve-spider", "enemy.python", "enemy.friendly-mu"], chapterId: iceCavernChapterId }),
  disc12MistContinentEncounter({ area: "Lindblum Plateau", terrain: "mountain and forest", enemyIds: ["enemy.axe-beak", "enemy.carve-spider", "enemy.bomb"], chapterId: exploringLindblumChapterId }),
  disc12MistContinentEncounter({ area: "Eunorus Plains", terrain: "grass and forest", enemyIds: ["enemy.hedgehog-pie", "enemy.ladybird", "enemy.serpion", "enemy.vice"], chapterId: journeyToBurmeciaChapterId }),
  disc12MistContinentEncounter({ area: "Tuhandra Shores", terrain: "beach and grass", enemyIds: ["enemy.hedgehog-pie", "enemy.ladybird", "enemy.serpion", "enemy.vice"], chapterId: journeyToBurmeciaChapterId }),
  disc12MistContinentEncounter({ area: "Lachenta Wetlands", terrain: "marsh", enemyIds: ["enemy.clipper", "enemy.serpion"], chapterId: journeyToBurmeciaChapterId }),
  disc12MistContinentEncounter({ area: "Nomarania Beach", terrain: "beach and grass", enemyIds: ["enemy.hedgehog-pie", "enemy.ladybird", "enemy.serpion", "enemy.vice"], chapterId: journeyToBurmeciaChapterId }),
  disc12MistContinentEncounter({ area: "King Ed Plains", terrain: "grass and forest", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice", "enemy.mandragora"], chapterId: journeyToBurmeciaChapterId }),
  disc12MistContinentEncounter({ area: "Metalark Shores", terrain: "beach and grass", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice"], chapterId: journeyToBurmeciaChapterId }),
  disc12MistContinentEncounter({ area: "Makiki Beach", terrain: "beach and grass", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice"], chapterId: journeyToBurmeciaChapterId }),
  disc12MistContinentEncounter({ area: "Derek Beach", terrain: "beach and grass", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice"], chapterId: journeyToBurmeciaChapterId }),
  disc12MistContinentEncounter({ area: "Lanshake Island", terrain: "beach and grass", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice"], chapterId: journeyToBurmeciaChapterId }),
  disc12MistContinentEncounter({ area: "Popos Heights", terrain: "mountain and forest", enemyIds: ["enemy.grand-dragon", "enemy.garuda", "enemy.friendly-garuda"], chapterId: journeyToBurmeciaChapterId, specialNote: "Popos Heights becomes reachable during the Disc I journey to Burmecia by climbing the vine beside Moguta in Gizamaluke's Grotto. The forest table lists ordinary Garuda and Friendly Garuda separately; the mountain Grand Dragon is a different, high-level encounter." }),
  disc12MistContinentEncounter({ area: "Daines-horse Basin", terrain: "grass and dirt", enemyIds: ["enemy.lizard-man", "enemy.skeleton", "enemy.yeti"], chapterId: burmeciaChapterId }),
  disc12MistContinentEncounter({ area: "Vube Desert", terrain: "grass, dirt, and sand", enemyIds: ["enemy.lizard-man", "enemy.nymph", "enemy.skeleton", "enemy.sand-scorpion"], chapterId: journeyToBurmeciaChapterId }),
  disc12MistContinentEncounter({ area: "Eesistern Coast", terrain: "beach and grass", enemyIds: ["enemy.sand-scorpion", "enemy.skeleton", "enemy.lizard-man", "enemy.nymph"], chapterId: summitStationChapterId }),
  disc12MistContinentEncounter({ area: "Bentini Heights", terrain: "grass, forest, and mountain", enemyIds: ["enemy.carve-spider", "enemy.trick-sparrow", "enemy.friendly-ghost", "enemy.ghost", "enemy.mandragora"], chapterId: summitStationChapterId, specialNote: "The source lists Friendly Ghost across the terrains and ordinary Ghost in the mountain roster; the friendly visitor remains non-hostile." }),
];

const disc3MistContinentEncounters: EnemyEncounter[] = [
  disc3MistContinentEncounter({ area: "Gunitas Basin", terrain: "grass, forest, and mountain", enemyIds: ["enemy.goblin", "enemy.python", "enemy.friendly-mu"] }),
  disc3MistContinentEncounter({ area: "Melda Plains", terrain: "grass and mountain", enemyIds: ["enemy.goblin", "enemy.python", "enemy.friendly-mu"] }),
  disc3MistContinentEncounter({ area: "Nolrich Heights", terrain: "mountain and forest", enemyIds: ["enemy.carve-spider", "enemy.python", "enemy.friendly-mu"] }),
  disc3MistContinentEncounter({ area: "Byan Heights", terrain: "mountain and forest", enemyIds: ["enemy.carve-spider", "enemy.python", "enemy.friendly-mu"] }),
  disc3MistContinentEncounter({ area: "Lindblum Plateau", terrain: "mountain and forest", enemyIds: ["enemy.axe-beak", "enemy.carve-spider", "enemy.bomb"] }),
  disc3MistContinentEncounter({ area: "Eunorus Plains", terrain: "grass and forest", enemyIds: ["enemy.hedgehog-pie", "enemy.friendly-ladybird", "enemy.serpion", "enemy.vice"] }),
  disc3MistContinentEncounter({ area: "Tuhandra Shores", terrain: "beach and grass", enemyIds: ["enemy.hedgehog-pie", "enemy.friendly-ladybird", "enemy.serpion", "enemy.vice"] }),
  disc3MistContinentEncounter({ area: "Lachenta Wetlands", terrain: "marsh", enemyIds: ["enemy.clipper", "enemy.serpion"] }),
  disc3MistContinentEncounter({ area: "Nomarania Beach", terrain: "beach and grass", enemyIds: ["enemy.hedgehog-pie", "enemy.friendly-ladybird", "enemy.serpion", "enemy.vice"] }),
  disc3MistContinentEncounter({ area: "King Ed Plains", terrain: "grass and forest", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice", "enemy.mandragora"] }),
  disc3MistContinentEncounter({ area: "Metalark Shores", terrain: "beach and grass", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice"] }),
  disc3MistContinentEncounter({ area: "Makiki Beach", terrain: "beach and grass", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice"] }),
  disc3MistContinentEncounter({ area: "Derek Beach", terrain: "beach and grass", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice"] }),
  disc3MistContinentEncounter({ area: "Lanshake Island", terrain: "beach and grass", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice"] }),
  disc3MistContinentEncounter({ area: "Suma Archipelago", terrain: "grass", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice"] }),
  disc3MistContinentEncounter({ area: "Deadly Cape", terrain: "grass and forest", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.vice", "enemy.mandragora"] }),
  disc3MistContinentEncounter({ area: "Edgecry Coast", terrain: "grass and forest", enemyIds: ["enemy.ironite", "enemy.serpion", "enemy.bandersnatch", "enemy.mandragora"] }),
  disc3MistContinentEncounter({ area: "Togull Beach", terrain: "beach, grass, mountain, and forest", enemyIds: ["enemy.gigan-octopus", "enemy.whale-zombie", "enemy.ironite", "enemy.serpion", "enemy.axe-beak", "enemy.bandersnatch", "enemy.lizard-man", "enemy.mandragora"] }),
  disc3MistContinentEncounter({ area: "Eleanor Coast", terrain: "grass and forest", enemyIds: ["enemy.axe-beak", "enemy.lizard-man", "enemy.friendly-yeti"] }),
  disc3MistContinentEncounter({ area: "Popos Heights", terrain: "mountain and forest", enemyIds: ["enemy.grand-dragon", "enemy.garuda", "enemy.friendly-garuda"], specialNote: "The forest table lists ordinary Garuda and Friendly Garuda separately; the mountain Grand Dragon is a different, high-level encounter." }),
  disc3MistContinentEncounter({ area: "Daines-horse Basin", terrain: "grass, dirt, and mountain", enemyIds: ["enemy.axe-beak", "enemy.lizard-man", "enemy.friendly-yeti"] }),
  disc3MistContinentEncounter({ area: "Vube Desert", terrain: "grass, dirt, and sand", enemyIds: ["enemy.axe-beak", "enemy.hedgehog-pie", "enemy.lizard-man", "enemy.friendly-nymph", "enemy.vice", "enemy.sand-scorpion"] }),
  disc3MistContinentEncounter({ area: "Eesistern Coast", terrain: "beach and grass", enemyIds: ["enemy.axe-beak", "enemy.sand-scorpion", "enemy.hedgehog-pie", "enemy.lizard-man", "enemy.friendly-nymph", "enemy.vice"] }),
  disc3MistContinentEncounter({ area: "Bentini Heights", terrain: "grass, forest, and mountain", enemyIds: ["enemy.carve-spider", "enemy.friendly-ghost", "enemy.mandragora", "enemy.trick-sparrow"] }),
  disc3MistContinentEncounter({ area: "Bohden Heights", terrain: "mountain and forest", enemyIds: ["enemy.carve-spider", "enemy.friendly-ghost", "enemy.mandragora", "enemy.trick-sparrow"] }),
  disc3MistContinentEncounter({ area: "Zamo Basin", terrain: "grass (including night/sunset), forest, and marsh", enemyIds: ["enemy.hedgehog-pie", "enemy.vice", "enemy.ironite", "enemy.serpion", "enemy.bandersnatch", "enemy.mandragora", "enemy.adamantoise", "enemy.clipper"], specialNote: "The source separates a night/sunset grass roster from its daytime grass, forest, and marsh entries." }),
  disc3MistContinentEncounter({ area: "Alexandria Plateau", terrain: "mountain and forest", enemyIds: ["enemy.axe-beak", "enemy.bandersnatch", "enemy.lizard-man", "enemy.bomb", "enemy.mandragora"] }),
];

const disc4MistContinentEncounters: EnemyEncounter[] = [
  disc4MistContinentEncounter({ area: "Gunitas Basin", terrain: "grass, forest, and mountain", enemyIds: ["enemy.dracozombie", "enemy.goblin", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.friendly-mu", "enemy.mu", "enemy.python", "enemy.worm-hydra", "enemy.zombie"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }),
  disc4MistContinentEncounter({ area: "Melda Plains", terrain: "grass and mountain", enemyIds: ["enemy.dracozombie", "enemy.goblin", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.friendly-mu", "enemy.mu", "enemy.python"] }),
  disc4MistContinentEncounter({ area: "Nolrich Heights", terrain: "mountain and forest", enemyIds: ["enemy.carve-spider", "enemy.dracozombie", "enemy.friendly-mu", "enemy.mu", "enemy.python", "enemy.worm-hydra"] }),
  disc4MistContinentEncounter({ area: "Byan Heights", terrain: "mountain and forest", enemyIds: ["enemy.carve-spider", "enemy.dracozombie", "enemy.friendly-mu", "enemy.mu", "enemy.python", "enemy.worm-hydra"] }),
  disc4MistContinentEncounter({ area: "Lindblum Plateau", terrain: "mountain and forest", enemyIds: ["enemy.axe-beak", "enemy.carve-spider", "enemy.dracozombie", "enemy.bomb", "enemy.worm-hydra"] }),
  disc4MistContinentEncounter({ area: "Eunorus Plains", terrain: "grass and forest", enemyIds: ["enemy.friendly-ladybird", "enemy.ladybird", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.dracozombie", "enemy.serpion", "enemy.worm-hydra"] }),
  disc4MistContinentEncounter({ area: "Tuhandra Shores", terrain: "beach and grass", enemyIds: ["enemy.gigan-octopus", "enemy.hedgehog-pie", "enemy.serpion", "enemy.vice", "enemy.whale-zombie", "enemy.friendly-ladybird", "enemy.ladybird", "enemy.malboro-pandemonium", "enemy.mistodon-b"] }),
  disc4MistContinentEncounter({ area: "Lachenta Wetlands", terrain: "marsh", enemyIds: ["enemy.adamantoise", "enemy.dracozombie", "enemy.clipper", "enemy.serpion"] }),
  disc4MistContinentEncounter({ area: "Nomarania Beach", terrain: "beach and grass", enemyIds: ["enemy.gigan-octopus", "enemy.hedgehog-pie", "enemy.serpion", "enemy.vice", "enemy.whale-zombie", "enemy.friendly-ladybird", "enemy.ladybird", "enemy.malboro-pandemonium", "enemy.mistodon-b"] }),
  disc4MistContinentEncounter({ area: "King Ed Plains", terrain: "grass (including sunset) and forest", enemyIds: ["enemy.ironite", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.serpion", "enemy.vice", "enemy.dracozombie", "enemy.worm-hydra"], specialNote: "The source separates sunset grass from the daytime grass and forest rosters." }),
  disc4MistContinentEncounter({ area: "Metalark Shores", terrain: "beach and grass", enemyIds: ["enemy.gigan-octopus", "enemy.ironite", "enemy.serpion", "enemy.whale-zombie", "enemy.malboro-pandemonium", "enemy.mistodon-b"] }),
  disc4MistContinentEncounter({ area: "Makiki Beach", terrain: "beach and grass", enemyIds: ["enemy.gigan-octopus", "enemy.ironite", "enemy.serpion", "enemy.whale-zombie", "enemy.malboro-pandemonium", "enemy.mistodon-b"] }),
  disc4MistContinentEncounter({ area: "Derek Beach", terrain: "beach and grass (including sunset)", enemyIds: ["enemy.gigan-octopus", "enemy.ironite", "enemy.serpion", "enemy.whale-zombie", "enemy.vice", "enemy.malboro-pandemonium", "enemy.mistodon-b"], specialNote: "The source separates sunset grass from its daytime grass and beach entries." }),
  disc4MistContinentEncounter({ area: "Lanshake Island", terrain: "beach and grass", enemyIds: ["enemy.gigan-octopus", "enemy.ironite", "enemy.serpion", "enemy.whale-zombie", "enemy.malboro-pandemonium", "enemy.mistodon-b"] }),
  disc4MistContinentEncounter({ area: "Suma Archipelago", terrain: "grass", enemyIds: ["enemy.ironite", "enemy.malboro-pandemonium", "enemy.mistodon-b"] }),
  disc4MistContinentEncounter({ area: "Deadly Cape", terrain: "grass (including sunset) and forest", enemyIds: ["enemy.ironite", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.serpion", "enemy.vice", "enemy.dracozombie", "enemy.worm-hydra"], specialNote: "The source separates sunset grass from its daytime grass and forest rosters." }),
  disc4MistContinentEncounter({ area: "Edgecry Coast", terrain: "grass and forest", enemyIds: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.serpion", "enemy.dracozombie", "enemy.worm-hydra", "enemy.zombie"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }),
  disc4MistContinentEncounter({ area: "Togull Beach", terrain: "beach, grass, mountain, and forest", enemyIds: ["enemy.gigan-octopus", "enemy.whale-zombie", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.serpion", "enemy.dracozombie", "enemy.bandersnatch", "enemy.lizard-man", "enemy.skeleton", "enemy.worm-hydra", "enemy.zombie"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }),
  disc4MistContinentEncounter({ area: "Eleanor Coast", terrain: "grass and forest", enemyIds: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.friendly-yeti", "enemy.yeti", "enemy.dracozombie", "enemy.worm-hydra", "enemy.zombie"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }),
  disc4MistContinentEncounter({ area: "Popos Heights", terrain: "mountain and forest", enemyIds: ["enemy.grand-dragon", "enemy.garuda", "enemy.friendly-garuda"], specialNote: "The forest table lists ordinary Garuda and Friendly Garuda separately; the mountain Grand Dragon is a different, high-level encounter." }),
  disc4MistContinentEncounter({ area: "Daines-horse Basin", terrain: "grass, dirt, and mountain", enemyIds: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.friendly-yeti", "enemy.yeti", "enemy.lizard-man", "enemy.skeleton", "enemy.dracozombie"] }),
  disc4MistContinentEncounter({ area: "Vube Desert", terrain: "grass, dirt, and sand", enemyIds: ["enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.friendly-nymph", "enemy.nymph", "enemy.lizard-man", "enemy.skeleton", "enemy.sand-scorpion"] }),
  disc4MistContinentEncounter({ area: "Eesistern Coast", terrain: "beach and grass", enemyIds: ["enemy.gigan-octopus", "enemy.sand-scorpion", "enemy.skeleton", "enemy.whale-zombie", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.friendly-nymph", "enemy.nymph"] }),
  disc4MistContinentEncounter({ area: "Bentini Heights", terrain: "grass, forest, and mountain", enemyIds: ["enemy.carve-spider", "enemy.trick-sparrow", "enemy.friendly-ghost", "enemy.mandragora", "enemy.dracozombie", "enemy.ghost"] }),
  disc4MistContinentEncounter({ area: "Bohden Heights", terrain: "mountain and forest", enemyIds: ["enemy.carve-spider", "enemy.dracozombie", "enemy.friendly-ghost", "enemy.ghost", "enemy.trick-sparrow", "enemy.mandragora"] }),
  disc4MistContinentEncounter({ area: "Zamo Basin", terrain: "grass (including night/sunset), forest, and marsh", enemyIds: ["enemy.abomination", "enemy.hedgehog-pie", "enemy.malboro-pandemonium", "enemy.mistodon-b", "enemy.serpion", "enemy.dracozombie", "enemy.worm-hydra", "enemy.zombie", "enemy.adamantoise", "enemy.clipper"], specialNote: "The source separates its Night/Sunset grass roster from the other grass, forest, and marsh entries. The forest row spells Dracozombie as 'Dracozomibe'; the matching enemy is recorded under its established profile name.", objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }),
  disc4MistContinentEncounter({ area: "Alexandria Plateau", terrain: "mountain and forest", enemyIds: ["enemy.bandersnatch", "enemy.lizard-man", "enemy.skeleton", "enemy.bomb", "enemy.mandragora"], specialNote: "The source repeats the 1x Skeleton mountain row; the duplicate is recorded once as the same formation alternative." }),
];

const disc4WorldMapEncounters: EnemyEncounter[] = [
  {
    id: "encounter.return-to-gaia.mist-continent-world-map",
    title: "Mist Continent — Disc IV world-map enemy roster",
    chapterId: returnToGaiaChapterId,
    location: "Mist Continent world map; the source does not identify exact tiles",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.adamantoise", quantity: null },
      { enemyId: "enemy.axe-beak", quantity: null },
      { enemyId: "enemy.bandersnatch", quantity: null },
      { enemyId: "enemy.bomb", quantity: null },
      { enemyId: "enemy.carve-spider", quantity: null },
      { enemyId: "enemy.clipper", quantity: null },
      { enemyId: "enemy.dracozombie", quantity: null },
      { enemyId: "enemy.ghost", quantity: null },
      { enemyId: "enemy.garuda", quantity: null },
      { enemyId: "enemy.gigan-octopus", quantity: null },
      { enemyId: "enemy.goblin", quantity: null },
      { enemyId: "enemy.grand-dragon", quantity: null },
      { enemyId: "enemy.hedgehog-pie", quantity: null },
      { enemyId: "enemy.ironite", quantity: null },
      { enemyId: "enemy.ladybird", quantity: null },
      { enemyId: "enemy.lizard-man", quantity: null },
      { enemyId: "enemy.malboro-pandemonium", quantity: null },
      { enemyId: "enemy.mandragora", quantity: null },
      { enemyId: "enemy.mistodon-b", quantity: null },
      { enemyId: "enemy.mu", quantity: null },
      { enemyId: "enemy.python", quantity: null },
      { enemyId: "enemy.sand-scorpion", quantity: null },
      { enemyId: "enemy.serpion", quantity: null },
      { enemyId: "enemy.skeleton", quantity: null },
      { enemyId: "enemy.trick-sparrow", quantity: null },
      { enemyId: "enemy.worm-hydra", quantity: null },
      { enemyId: "enemy.vice", quantity: null },
      { enemyId: "enemy.whale-zombie", quantity: null },
      { enemyId: "enemy.yeti", quantity: null },
    ],
    sourceIds: [...disc4WorldMapEncounterSources, ...disc4MistContinentEncounterSources],
    objectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: [
      "The GameFAQs Enemy List names 28 hostile Mist Continent identities for Disc IV, including the distinct Mistodon [B] version. The PAL Monster List's [Mst3] terrain table adds Garuda at Popos Heights; this merged broad roster contains 29 unique identities, not one fixed formation or a claim that every member shares one tile. This is a continent-level roster; exact tiles, formations, and encounter rates are not specified.",
      "GameFAQs says the earlier-area enemies generally appear in their prior regions. RPGClassics independently lists broad Disc IV locations for several members, but does not provide the exact Mist Continent tile/formation table.",
      "The PAL Monster List's [Mst3] area tables also list Abomination at Zamo Basin, Nymph at Vube Desert/Eesistern Coast, and Zombie at Gunitas Basin, Edgecry Coast, Togull Beach, and Eleanor Coast. These three hostile identities are additional to the merged 29-member roster; the complete [Mst3] area tables therefore cover 32 hostile identities.",
    ],
  },
  {
    id: "encounter.return-to-gaia.mist-continent-friendly-creatures",
    title: "Mist Continent — Disc IV Friendly Creature opportunities",
    chapterId: returnToGaiaChapterId,
    location: "Disc IV terrain entries on the Mist Continent; not one shared tile or battle",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.friendly-mu", quantity: null },
      { enemyId: "enemy.friendly-ghost", quantity: null },
      { enemyId: "enemy.friendly-ladybird", quantity: null },
      { enemyId: "enemy.friendly-yeti", quantity: null },
      { enemyId: "enemy.friendly-nymph", quantity: null },
      { enemyId: "enemy.friendly-garuda", quantity: null },
    ],
    sourceIds: ["gamefaqs-monster-list-20490", "gamefaqs-friendly-creatures-71891"],
    objectiveIds: Object.values(friendlyCreatureObjectiveIdsByEnemyId),
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs' [Mst3] Disc IV terrain table lists these friendly forms across the Mist Continent. This is a location index for optional non-hostile quest visitors, not a claim that they share one tile or battle; keep each creature's reward and required item on its separate profile."],
  },
  {
    id: "encounter.return-to-gaia.outer-continent-world-map",
    title: "Outer Continent — Disc IV world-map enemy roster",
    chapterId: returnToGaiaChapterId,
    location: "Outer Continent world map; the source does not identify exact tiles",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.blazer-beetle", quantity: null },
      { enemyId: "enemy.cactuar", quantity: null },
      { enemyId: "enemy.dracozombie", quantity: null },
      { enemyId: "enemy.gigan-octopus", quantity: null },
      { enemyId: "enemy.goblin-mage", quantity: null },
      { enemyId: "enemy.grand-dragon", quantity: null },
      { enemyId: "enemy.griffin", quantity: null },
      { enemyId: "enemy.hecteyes", quantity: null },
      { enemyId: "enemy.land-worm", quantity: null },
      { enemyId: "enemy.malboro-pandemonium", quantity: null },
      { enemyId: "enemy.mistodon-b", quantity: null },
      { enemyId: "enemy.ogre", quantity: null },
      { enemyId: "enemy.troll", quantity: null },
      { enemyId: "enemy.whale-zombie", quantity: null },
    ],
    sourceIds: disc4WorldMapEncounterSources,
    objectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: [
      "GameFAQs lists these 14 enemy identities under Outer Continent Enemies (Disc 4), and FFSKY's Disc 4 world-map zones 12–15 and 22–23 independently list all 14 identities (zone 12 also lists Adamantoise, preserved as a table difference). This is a continent-level roster, not a fixed formation or claim that every member shares one tile; exact tiles, formations, and encounter rates are not given.",
      "GameFAQs says the earlier-area enemies generally appear in their prior regions. RPGClassics' broad Disc IV enemy locations do not resolve this roster into exact tiles or formations.",
    ],
  },
  {
    id: "encounter.return-to-gaia.lost-continent-world-map",
    title: "Lost Continent — Disc IV world-map enemy roster",
    chapterId: returnToGaiaChapterId,
    location: "Lost Continent world map; the source does not identify exact tiles",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.dracozombie", quantity: null },
      { enemyId: "enemy.feather-circle", quantity: null },
      { enemyId: "enemy.gigan-octopus", quantity: null },
      { enemyId: "enemy.hecteyes", quantity: null },
      { enemyId: "enemy.malboro-pandemonium", quantity: null },
      { enemyId: "enemy.mistodon-b", quantity: null },
      { enemyId: "enemy.vepal-green", quantity: null },
      { enemyId: "enemy.whale-zombie", quantity: null },
    ],
    sourceIds: disc4WorldMapEncounterSources,
    objectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: [
      "GameFAQs lists these eight enemy identities under Lost Continent Enemies (Disc 4), and FFSKY's Disc 4 world-map zones 20–21 independently match all eight hostile identities (separately listing Friendly Feather Circle). This is a continent-level roster, not a fixed formation or claim that every member shares one tile; exact tiles, formations, and encounter rates are not given.",
      "This Disc IV roster is separate from the Disc III Lost Continent field and Mount Gulug encounters; it does not establish that those earlier area pools persist after the world-map change.",
    ],
  },
  {
    id: "encounter.return-to-gaia.forgotten-continent-world-map",
    title: "Forgotten Continent — Disc IV world-map enemy roster",
    chapterId: returnToGaiaChapterId,
    location: "Forgotten Continent world map; the source does not identify exact tiles",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.adamantoise", quantity: null },
      { enemyId: "enemy.armstrong", quantity: null },
      { enemyId: "enemy.cactuar", quantity: null },
      { enemyId: "enemy.dracozombie", quantity: null },
      { enemyId: "enemy.gigan-octopus", quantity: null },
      { enemyId: "enemy.gimme-cat", quantity: null },
      { enemyId: "enemy.grand-dragon", quantity: null },
      { enemyId: "enemy.hecteyes", quantity: null },
      { enemyId: "enemy.jabberwock", quantity: null },
      { enemyId: "enemy.malboro-pandemonium", quantity: null },
      { enemyId: "enemy.mistodon-b", quantity: null },
      { enemyId: "enemy.worm-hydra", quantity: null },
    ],
    sourceIds: disc4WorldMapEncounterSources,
    objectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: [
      "GameFAQs lists these 12 enemy identities under Forgotten Continent Enemies (Disc 4), and FFSKY's Disc 4 world-map zones 16–19 independently list all 12 identities (zone 19 also lists Whale Zombie, preserved as a table difference). This is a continent-level roster, not a fixed formation or claim that every member shares one tile; exact tiles, formations, and encounter rates are not given.",
      "The continent roster includes Gimme Cat; the separate Sacrobless Island/Daguerreo record remains a more specific, independently sourced encounter opportunity and does not claim to be the whole Forgotten Continent pool.",
    ],
  },
];

const disc4IslandEncounters: EnemyEncounter[] = [
  {
    id: "encounter.return-to-gaia.sacrobless-gimme-cat",
    title: "Gimme Cat — Sacrobless Island/Daguerreo area opportunity",
    chapterId: returnToGaiaChapterId,
    location: "Sacrobless Island near Daguerreo; exact grass tile is unspecified",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.gimme-cat", quantity: null }],
    sourceIds: gimmeCatSources,
    objectiveIds: ["disc-4.return-to-gaia.island-blue-magic"],
    missableIds: [],
    cutoffIds: [],
    notes: ["RPGClassics places Gimme Cat on Sacrobless Island, while GameFAQs categorizes it under Daguerreo-area enemies. This is a scoped repeatable encounter opportunity, not a complete island roster or a claim about exact tile, formation, or rate. Keep this hostile enemy separate from Friendly Creature exchanges."],
  },
];

const lostContinentScopedEncounters: EnemyEncounter[] = [
  {
    id: "encounter.lost-continent.feather-circle-teacher",
    title: "Feather Circle — Lost Continent Blue Magic opportunity",
    chapterId: mountGulugChapterId,
    location: "Lost Continent world-map snowfield near Esto Gaza",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.feather-circle", quantity: null }],
    sourceIds: lostContinentFeatherSources,
    objectiveIds: [lostContinentBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is a scoped appearance/teacher link for the standard hostile Feather Circle, not a complete Lost Continent encounter roster or a claim about formations and rates. The Friendly Feather Circle is modeled in its own encounter group."],
  },
  {
    id: "encounter.lost-continent.friendly-feather-circle",
    title: "Friendly Feather Circle — Mitmakis Ice Field",
    chapterId: mountGulugChapterId,
    location: "Mitmakis Ice Field on the Lost Continent, near the snowy tracks north of the beach and Esto Gaza",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.friendly-feather-circle", quantity: null }],
    sourceIds: friendlyFeatherCircleSources,
    objectiveIds: [friendlyFeatherCircleObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["This optional Friendly Creature asks for a Moonstone and rewards a Lapis Lazuli and 30 AP. It is a separate encounter identity from ordinary Feather Circle; appearance odds are not modeled."],
  },
  {
    id: "encounter.lost-continent.disc-3.beach-pool",
    title: "Lost Continent — Disc III Gigan Octopus and Whale Zombie beach opportunities",
    chapterId: mountGulugChapterId,
    location: "Beach terrain at Quelmiera Shores and Ryuki Shores",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.gigan-octopus", quantity: null },
      { enemyId: "enemy.whale-zombie", quantity: null },
    ],
    sourceIds: ["gamefaqs-monster-list-20490", "rpgclassics-bestiary-c-g", "rpgclassics-bestiary-t-z"],
    objectiveIds: [lostContinentBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The GameFAQs Monster List [Lst1] (Disc III) lists Gigan Octopus and Whale Zombie separately on the beaches at Quelmiera Shores and Ryuki Shores. This scoped area roster does not claim the two share a formation or tile; encounter rates are not published."],
  },
  {
    id: "encounter.return-to-gaia.lost-continent-beach-pool",
    title: "Lost Continent — Disc IV Gigan Octopus and Whale Zombie beach opportunities",
    chapterId: returnToGaiaChapterId,
    location: "Beach terrain at Quelmiera Shores and Ryuki Shores",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.gigan-octopus", quantity: null },
      { enemyId: "enemy.whale-zombie", quantity: null },
    ],
    sourceIds: ["gamefaqs-monster-list-20490", "gamefaqs-enemy-list-71891", "rpgclassics-bestiary-c-g", "rpgclassics-bestiary-t-z"],
    objectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The GameFAQs Monster List [Lst2] (Disc IV) lists Gigan Octopus and Whale Zombie separately on the beaches at Quelmiera Shores and Ryuki Shores. This scoped area roster complements the continent-wide Disc IV enemy list; it does not claim that every listed enemy shares a formation or tile, and encounter rates are not published."],
  },
];

const pinnacleRocksEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.seeker-bat",
    name: "Seeker Bat",
    encounterIds: ["encounter.pinnacle-rocks.random-pool", "encounter.fossil-roo.random-pool"],
    stats: crossCheckedStats([["level", 12], ["HP", 594], ["MP", 377], ["EXP", 449], ["AP", 2], ["Gil", 366]], [enemyListSourceId, "gamefaqs-item-locations-54996"]),
    steals: [
      sourcedLoot("common", "game-item.eye-drops", [enemyListSourceId, "gamefaqs-item-locations-54996", "rpgclassics-bestiary-n-s", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "gamefaqs-item-locations-54996", "rpgclassics-bestiary-n-s", "opatil-steal-list"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.echo-screen", [enemyListSourceId, "gamefaqs-item-locations-54996", "rpgclassics-bestiary-n-s", "opatil-drop-list"]),
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "gamefaqs-item-locations-54996", "rpgclassics-bestiary-n-s", "opatil-drop-list"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "gamefaqs-item-locations-54996", "rpgclassics-bestiary-n-s", "opatil-drop-list"]),
    ],
    facts: [
      sourcedFact("type", "Aerial", pinnacleRocksEnemySources),
      sourcedFact("elemental-weakness", "Fire and Wind", pinnacleRocksEnemySources),
      sourcedFact("elemental-resistance", "Earth (nullifies)", pinnacleRocksEnemySources),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Scratch", [enemyListSourceId, "elitegrindlab-pinnacle-rocks"], "Physical damage."),
      sourcedFact("attack", "Darkness", [enemyListSourceId, "elitegrindlab-pinnacle-rocks"], "Can inflict Darkness."),
      sourcedFact("attack", "Absorb", [enemyListSourceId, "elitegrindlab-pinnacle-rocks"], "Drains HP; the route table also names stronger Absorb variants."),
    ],
    blueMagic: [{ name: "Night", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "rpgclassics-bestiary-n-s"], objectiveIds: [nightBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Fire or Wind and prepare for Darkness", detail: "Fire and Wind exploit the listed weaknesses; Earth damage is nullified. Scratch and Absorb are modest, but Darkness can make physical attacks miss. Quina can learn Night if available in the party and the skill is still missing.", sourceIds: pinnacleRocksEnemySources }],
    routeObjectiveIds: [nightBlueMagicObjectiveId],
    notes: ["The standard Seeker Bat table is shared between Pinnacle Rocks and Fossil Roo. GameFAQs and RPGClassics place Eye Drops and Tent in the steal list and Echo Screen, Hi-Potion, and Ether in the drop list; Opa-Til's tables list the same outcomes. EliteGrindLab reports that Caves of Narshe transposes Eye Drops and Echo Screen between the steal/drop lists. The disputed table is preserved as conflicting evidence, not silently merged, and no release-specific result is inferred."],
  }, pinnacleRocksChapterId, pinnacleRocksEnemySources),
];

const fossilRooEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.lani",
    name: "Lani",
    encounterIds: ["encounter.fossil-roo.lani"],
    stats: [
      ...crossCheckedStats([["level", 19], ["MP", 4802], ["EXP", 0], ["AP", 0], ["Gil", 0]], [...laniStatSources, "ffwiki-lani-boss"]),
      { field: "HP", value: 5709, sourceIds: ["gamefaqs-journey-to-outer-continent-71891", "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 5708, sourceIds: ["gamefaqs-boss-guide-31490", "ffwiki-lani-boss"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.ether", fossilRooBossSources),
      sourcedLoot("uncommon", "game-item.gladius", fossilRooBossSources),
      sourcedLoot("semi-rare", "game-item.coral-sword", fossilRooBossSources),
      sourcedLoot("rare", null, fossilRooBossSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, fossilRooBossSources, "Nothing"),
      sourcedLoot("common", null, fossilRooBossSources, "Nothing"),
      sourcedLoot("uncommon", null, fossilRooBossSources, "Nothing"),
      sourcedLoot("rare", null, fossilRooBossSources, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", fossilRooBossSources),
      sourcedFact("elemental-weakness", "None listed", fossilRooBossSources),
      sourcedFact("elemental-resistance", "None listed", fossilRooBossSources),
      sourcedFact("status-vulnerability", "Darkness and Slow", fossilRooBossSources),
      sourcedFact("attack", "Water", ["gamefaqs-journey-to-outer-continent-71891", "ffsky-monster-encyclopedia-l"], "Can hit the whole party."),
      sourcedFact("attack", "Aera and Fira, Blizzara, and Thundara", fossilRooBossSources),
      sourcedFact("attack", "Physical axe attacks", fossilRooBossSources),
    ],
    blueMagic: [],
    strategies: [
      { title: "Attempt all three steals before defeating her", detail: "Ether, Gladius, and Coral Sword occupy Lani's Common, Uncommon, and Semi-Rare slots. Steal attempts may fail, and the fight does not repeat; each item type has a later recovery source if its encounter copy is missed.", sourceIds: fossilRooBossSources },
      { title: "Protect Dagger and use Darkness or Slow", detail: "Lani tends to focus Dagger and can use party-target Water. Keep Dagger healed; Darkness can hinder physical attacks and Slow reduces Lani's speed advantage.", sourceIds: fossilRooBossSources },
    ],
    preparationGuidance: laniPreparationGuidance,
    routeObjectiveIds: [laniStealsObjectiveId],
    notes: ["The GameFAQs walkthrough lists 5,709 HP; its older Boss Guide lists 5,708. Both list Level 19 and 4,802 MP. The four steal/drop slots and boss attacks are PlayStation guide data; remastered-release parity has not been audited."],
  }, fossilRooChapterId, [...fossilRooBossSources, "ffwiki-lani-boss"], [laniStealsMissableId], [laniStealsCutoffId]),
  chapterEnemy({
    id: "enemy.abomination",
    name: "Abomination",
    encounterIds: ["encounter.fossil-roo.random-pool"],
    stats: crossCheckedStats([["level", 15], ["HP", 879], ["MP", 482], ["EXP", 913], ["AP", 1], ["Gil", 388]], [enemyListSourceId, "ffwiki-abomination"]),
    steals: [
      sourcedLoot("common", "game-item.ore", [enemyListSourceId]),
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.annoyntment", [enemyListSourceId]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Silent Slap", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Physical damage that can inflict Silence."),
      sourcedFact("attack", "Fira", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Sleep", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
    ],
    blueMagic: [{ name: "Night", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [nightBlueMagicObjectiveId] }],
    strategies: [{ title: "Eat one for Night if it is still missing", detail: "Abomination is a second documented Night teacher after Nymph. Silent Slap can silence a character, so keep healing available while Quina weakens it enough for Eat.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"] }],
    routeObjectiveIds: [nightBlueMagicObjectiveId],
    notes: ["The enemy-table profile is shared with the Fossil Roo walkthrough. Its common Annoyntment drop is separate from its steal slots. Final Fantasy Wiki independently corroborates all six core stats."],
  }, fossilRooChapterId, [...fossilRooEnemySources, "ffwiki-abomination"]),
  chapterEnemy({
    id: "enemy.feather-circle",
    name: "Feather Circle (ordinary)",
    encounterIds: ["encounter.fossil-roo.random-pool", "encounter.lost-continent.feather-circle-teacher"],
    stats: [
      ...crossCheckedStats([["level", 13], ["HP", 619], ["MP", 448], ["EXP", 629]], [enemyListSourceId, "ffwiki-feather-circle"]),
      ...crossCheckedStats([["AP", 2]], [enemyListSourceId, "jegged-bestiary-feather-circle"]),
      ...crossCheckedStats([["Gil", 378]], [enemyListSourceId, "ffwiki-feather-circle"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.ore", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("uncommon", "game-item.annoyntment", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("semi-rare", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-c-g"]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-f"]),
      sourcedFact("elemental-weakness", "Lightning and Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-f"]),
      sourcedFact("elemental-resistance", "Earth (nullifies)", [enemyListSourceId, "jegged-bestiary-feather-circle", "cavesofnarshe-enemies"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-f"]),
      sourcedFact("attack", "Trouble Tail", [enemyListSourceId, "jegged-bestiary-feather-circle"], "Can inflict Trouble, which spreads physical damage to the party when the affected character is hit."),
    ],
    blueMagic: [{ name: "LV4 Holy", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "rpgclassics-lost-continent"], objectiveIds: [fossilRooBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Lightning or Wind; cure Trouble", detail: "It is weak to Lightning and Wind and nullifies Earth. Feather Circles are listed in large groups, so defeat them quickly and cure Trouble before an affected character is struck. Quina can learn LV4 Holy with Eat in Fossil Roo or from a later Lost Continent opportunity.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "rpgclassics-lost-continent"] }],
    routeObjectiveIds: [fossilRooBlueMagicObjectiveId],
    notes: [
      "GameFAQs reports Earth nullification and does not list Water resistance; Caves of Narshe reports Water resistance. The Water claim is preserved as a source disagreement rather than merged into a single elemental profile. RPGClassics corroborates the four steal identities and Phoenix Down drop without assigning tiers; GameFAQs supplies tier placement. The friendly form is a distinct quest encounter and record.",
      "Final Fantasy Wiki's ordinary Enemy table corroborates Level, HP, MP, EXP, and Gil while printing a 2–3 AP range; Jegged's Bestiary independently corroborates GameFAQs' exact 2 AP.",
    ],
  }, fossilRooChapterId, [...fossilRooEnemySources, "cavesofnarshe-enemies", "rpgclassics-lost-continent", "rpgclassics-bestiary-c-g", "ffwiki-feather-circle"]),
  {
    id: "enemy.friendly-feather-circle",
    name: "Friendly Feather Circle",
    kind: "friendly",
    chapterId: mountGulugChapterId,
    versionScope: "Original PlayStation Friendly Creature quest data; release and region parity have not been audited.",
    encounterIds: ["encounter.lost-continent.friendly-feather-circle"],
    stats: [
      ...crossCheckedStats([["level", 29], ["MP", 994], ["EXP", 0], ["Gil", 0]], ["ffwiki-feather-circle", "drslice-friendly-feather-circle", "cour89-friendly-feather-circle", "jinsoku-friendly-feather-circle", "opatil-friendly-creature-stats"]),
      { field: "HP", value: 3298, sourceIds: ["ffwiki-feather-circle", "drslice-friendly-feather-circle"], verification: "disputed" },
      { field: "HP", value: 0, sourceIds: ["jinsoku-friendly-feather-circle"], verification: "disputed" },
      { field: "HP", value: 65535, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" },
      ...crossCheckedStats([["AP", 30]], ["gamefaqs-friendly-creatures-71891", "jegged-friendly-monsters"]),
    ],
    steals: [],
    drops: [],
    facts: [],
    blueMagic: [],
    strategies: [{ title: "Give it a Moonstone for the quest reward", detail: "Friendly Feather Circle asks for a Moonstone and rewards a Lapis Lazuli and 30 AP. The Moonstone is not required for the Over the Moon achievement, which tracks collecting all four Moonstones.", sourceIds: friendlyFeatherCircleSources }],
    routeObjectiveIds: [friendlyFeatherCircleObjectiveId],
    missableIds: [],
    cutoffIds: [],
    sourceIds: [...friendlyFeatherCircleSources, "ffwiki-feather-circle", "drslice-friendly-feather-circle", "cour89-friendly-feather-circle", "jinsoku-friendly-feather-circle", "opatil-friendly-creature-stats"],
    coverage: "partial",
    notes: [
      "The hostile Feather Circle is a separate battle record with stats, steals, drops, and LV4 Holy. Final Fantasy Wiki, Drslice, Cour89, Jinsoku, and OpaTil corroborate Level 29, 994 MP, 0 EXP, and 0 Gil for the friendly form.",
      "HP is disputed across form-specific tables: Final Fantasy Wiki and Drslice list 3,298, Jinsoku lists 0, OpaTil lists 65,535, and Cour89 leaves HP blank. Its Moonstone-for-Lapis-Lazuli-and-30-AP quest reward is cross-checked by GameFAQs and Jegged and stays outside ordinary loot.",
    ],
  },
];

const deadForestEncounters: EnemyEncounter[] = [
  {
    id: "encounter.magdalene-forest.dead-forest-pool",
    title: "Dead Forest field encounters",
    chapterId: magdaleneForestChapterId,
    location: "Dead Forest field area on the route to Black Mage Village",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.griffin", quantity: null },
      { enemyId: "enemy.myconid", quantity: null },
      { enemyId: "enemy.zemzelett", quantity: null },
    ],
    sourceIds: deadForestEncounterSources,
    objectiveIds: [outerContinentBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs lists Griffin, Myconid, and Zemzelett for the Dead Forest field area, separately from its Magdalene Forest world-map table. No fixed party counts or encounter rates are inferred."],
  },
];

const mountGulugEncounters: EnemyEncounter[] = [
  {
    id: "encounter.mount-gulug.red-dragon-return-pair",
    title: "Red Dragon ambush on the return route",
    chapterId: mountGulugChapterId,
    location: "Scaffolding route back toward the well",
    kind: "fixed",
    formation: [{ enemyId: "enemy.red-dragon", quantity: 2 }],
    sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug"],
    objectiveIds: [twisterObjectiveId],
    missableIds: [twisterMissableId],
    cutoffIds: [twisterCutoffId],
    notes: ["This is a scripted encounter, not a random formation. Quina can use Eat on either dragon if Twister is still needed."],
  },
  {
    id: "encounter.mount-gulug.red-dragon-mineshaft",
    title: "Solo Red Dragon by the Elixir chest",
    chapterId: mountGulugChapterId,
    location: "Mineshaft room beyond Mogtaka",
    kind: "fixed",
    formation: [{ enemyId: "enemy.red-dragon", quantity: 1 }],
    sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "elitegrindlab-mount-gulug"],
    objectiveIds: [twisterObjectiveId, sweepObjectiveId],
    missableIds: [twisterMissableId, sweepMissableId],
    cutoffIds: [twisterCutoffId, storyExitCutoffId],
    notes: ["The Elixir chest appears only after winning this fight; fleeing forfeits that location pickup."],
  },
  {
    id: "encounter.mount-gulug.red-dragon-lower-pair",
    title: "Red Dragon ambush on the bottom level",
    chapterId: mountGulugChapterId,
    location: "Bottom level after lowering the well lever three times",
    kind: "fixed",
    formation: [{ enemyId: "enemy.red-dragon", quantity: 2 }],
    sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug"],
    objectiveIds: [twisterObjectiveId],
    missableIds: [twisterMissableId],
    cutoffIds: [twisterCutoffId],
    notes: ["This fixed fight occurs before the story proceeds to the boss sequence."],
  },
  {
    id: "encounter.mount-gulug.meltigemini",
    title: "Meltigemini",
    chapterId: mountGulugChapterId,
    location: "Story boss arena after the Mount Gulug cutscenes",
    kind: "boss",
    formation: [{ enemyId: "enemy.meltigemini", quantity: 1 }],
    sourceIds: ["gamefaqs-enemy-list-71891", ...gulugSources],
    objectiveIds: [meltigeminiObjectiveId],
    missableIds: [meltigeminiMissableId],
    cutoffIds: [meltigeminiCutoffId],
    notes: ["This is a one-time boss fight; steal attempts must happen before the victory."],
  },
  {
    id: "encounter.mount-gulug.common-pool",
    title: "Common random encounter pool",
    chapterId: mountGulugChapterId,
    location: "Throughout Mount Gulug",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.grenade", quantity: null },
      { enemyId: "enemy.vepal-red", quantity: null },
    ],
    sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["Grenade and Vepal (Red) are listed in all three dungeon levels; this pool is a location summary, not a fixed formation."],
  },
  {
    id: "encounter.mount-gulug.building-pool",
    title: "Building random encounter pool",
    chapterId: mountGulugChapterId,
    location: "Inside Mount Gulug buildings",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.worm-hydra", quantity: null }],
    sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug"],
    objectiveIds: [twisterObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["Worm Hydra is restricted to building interiors in the documented local encounter distribution."],
  },
  {
    id: "encounter.mount-gulug.outside-pool",
    title: "Outside random encounter pool",
    chapterId: mountGulugChapterId,
    location: "Outside the Mount Gulug buildings",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.wraith-blue", quantity: null },
      { enemyId: "enemy.wraith-red", quantity: null },
    ],
    sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug"],
    objectiveIds: [twisterObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["Both Wraith color variants are listed outside; the guide sources do not specify a fixed party count for random encounters."],
  },
];

const pandemoniumEncounters: EnemyEncounter[] = [
  {
    id: "encounter.pandemonium.fixed-amdusias",
    title: "Amdusias — Zidane, then Freya and Amarant",
    chapterId: pandemoniumChapterId,
    location: "Mind-control chamber, first scripted fight",
    kind: "boss",
    formation: [{ enemyId: "enemy.amdusias-fixed", quantity: 1 }],
    sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "ffwiki-amdusias"],
    objectiveIds: [pandemoniumClimaxObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["Zidane begins alone; Freya and Amarant join during the scripted battle. The next fixed encounter begins immediately."],
  },
  {
    id: "encounter.pandemonium.fixed-abadon",
    title: "Abadon — Steiner and Quina, then Zidane",
    chapterId: pandemoniumChapterId,
    location: "Mind-control chamber, second scripted fight",
    kind: "boss",
    formation: [{ enemyId: "enemy.abadon-fixed", quantity: 1 }],
    sourceIds: ["gamefaqs-portal-to-another-world-71891", "flactem-pandemonium", "ffwiki-abadon"],
    objectiveIds: [pandemoniumClimaxObjectiveId, pandemoniumBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["Steiner and Quina start, then Zidane joins. Flactem says this scripted form cannot be eaten for Twister; the repeatable Abadon [B] encounter is the documented teacher."],
  },
  {
    id: "encounter.pandemonium.fixed-shell-dragon",
    title: "Shell Dragon — Zidane, then Dagger",
    chapterId: pandemoniumChapterId,
    location: "Mind-control chamber, third scripted fight",
    kind: "boss",
    formation: [{ enemyId: "enemy.shell-dragon-fixed", quantity: 1 }],
    sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "gamefaqs-pandemonium-29957", "flactem-pandemonium", "ffwiki-shell-dragon"],
    objectiveIds: [pandemoniumClimaxObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["Zidane begins alone and Dagger joins during the scripted fight. The fixed roster contains no Quina, so this encounter cannot teach Earth Shake with Eat; the repeatable random Shell Dragon [B] is the documented teacher."],
  },
  {
    id: "encounter.pandemonium.random-pool",
    title: "Pandemonium random encounters",
    chapterId: pandemoniumChapterId,
    location: "Pandemonium halls",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.abadon-b", quantity: null },
      { enemyId: "enemy.malboro-pandemonium", quantity: null },
      { enemyId: "enemy.shell-dragon-b", quantity: null },
    ],
    sourceIds: ["gamefaqs-enemy-list-71891", "gamefaqs-portal-to-another-world-71891", "flactem-pandemonium"],
    objectiveIds: [pandemoniumBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["The area roster lists these random enemy families; sources do not give exact mixed-formation rates. Abadon [B] and Shell Dragon [B] are kept distinct from the preceding scripted fights."],
  },
  {
    id: "encounter.pandemonium.mover-trio",
    title: "Mover trio",
    chapterId: pandemoniumChapterId,
    location: "Pandemonium random encounter",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.mover-left", quantity: null },
      { enemyId: "enemy.mover-middle", quantity: null },
      { enemyId: "enemy.mover-right", quantity: null },
    ],
    sourceIds: ["gamefaqs-enemy-list-71891", "gamefaqs-portal-to-another-world-71891"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["The enemy reference describes a group of three Movers with separate left, middle, and right stat records. The random-pool model leaves exact quantities unset."],
  },
  {
    id: "encounter.pandemonium.silver-dragon",
    title: "Silver Dragon",
    chapterId: pandemoniumChapterId,
    location: "Observatory boss arena",
    kind: "boss",
    formation: [{ enemyId: "enemy.silver-dragon", quantity: 1 }],
    sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium", "ffwiki-silver-dragon"],
    objectiveIds: [pandemoniumStealsObjectiveId, pandemoniumClimaxObjectiveId],
    missableIds: [pandemoniumStealsMissableId],
    cutoffIds: [pandemoniumCutoffId],
    notes: ["Garland and Kuja follow immediately; there is no shop or equipment break between these boss fights. The Always Wing Edge and conditional Common/Uncommon/Rare Elixir slots link to separate one-time paths; no Elixir drop rates are modeled."],
  },
  {
    id: "encounter.pandemonium.garland",
    title: "Garland",
    chapterId: pandemoniumChapterId,
    location: "Observatory boss arena",
    kind: "boss",
    formation: [{ enemyId: "enemy.garland", quantity: 1 }],
    sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium", "ffwiki-garland-boss"],
    objectiveIds: [pandemoniumStealsObjectiveId, pandemoniumClimaxObjectiveId],
    missableIds: [pandemoniumStealsMissableId],
    cutoffIds: [pandemoniumCutoffId],
    notes: ["This is the second fight in the consecutive boss sequence; Kuja follows immediately."],
  },
  {
    id: "encounter.pandemonium.kuja",
    title: "Kuja",
    chapterId: pandemoniumChapterId,
    location: "Observatory boss arena",
    kind: "boss",
    formation: [{ enemyId: "enemy.kuja", quantity: 1 }],
    sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium", "ffwiki-kuja-boss"],
    objectiveIds: [pandemoniumStealsObjectiveId, pandemoniumClimaxObjectiveId],
    missableIds: [pandemoniumStealsMissableId],
    cutoffIds: [pandemoniumCutoffId],
    notes: ["The story sequence continues immediately after the battle, and the route returns linearly through Bran Bal."],
  },
];

const firstIifaTreeEncounters: EnemyEncounter[] = [
  {
    id: "encounter.iifa-tree.tree-roots-pool",
    title: "Tree Roots random encounters",
    chapterId: firstIifaTreeChapterId,
    location: "Outer roots before the elevator",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.dracozombie", quantity: null },
      { enemyId: "enemy.myconid", quantity: null },
      { enemyId: "enemy.stroper", quantity: null },
      { enemyId: "enemy.zombie", quantity: null },
    ],
    sourceIds: ["gamefaqs-iifa-tree-71891", "jegged-iifa-tree", enemyListSourceId],
    objectiveIds: ["disc-3.on-the-high-seas.blue-magic"],
    missableIds: [],
    cutoffIds: [],
    notes: ["The route sources list these four enemy types in the Tree Roots. The roster does not imply exact mixed formations or encounter rates."],
  },
  {
    id: "encounter.iifa-tree.inner-roots-pool",
    title: "Inner Roots random encounters",
    chapterId: firstIifaTreeChapterId,
    location: "Inner roots beyond the elevator",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.dracozombie", quantity: null },
      { enemyId: "enemy.stroper", quantity: null },
      { enemyId: "enemy.zombie", quantity: null },
    ],
    sourceIds: ["gamefaqs-iifa-tree-71891", "jegged-iifa-tree", enemyListSourceId],
    objectiveIds: [firstIifaTreeLv5DeathObjectiveId, "disc-3.on-the-high-seas.blue-magic"],
    missableIds: [],
    cutoffIds: [],
    notes: ["Dracozombie and Stroper can teach Quina LV5 Death if Quina is available. EliteGrindLab reports that the lower-root encounter screens remain reachable after the one-time chest route closes."],
  },
  {
    id: "encounter.iifa-tree.fixed-zombie-trio",
    title: "Three Zombies — fixed descent battle",
    chapterId: firstIifaTreeChapterId,
    location: "Immediately after riding the platform down",
    kind: "fixed",
    formation: [{ enemyId: "enemy.zombie", quantity: 3 }],
    sourceIds: ["gamefaqs-iifa-tree-71891", "jegged-iifa-tree"],
    objectiveIds: ["disc-2.iifa-tree.zombie-trio-loot", "disc-3.on-the-high-seas.blue-magic"],
    missableIds: [],
    cutoffIds: [],
    notes: ["This scripted battle precedes the Dracozombie fight after the party speaks with Vivi."],
  },
  {
    id: "encounter.iifa-tree.fixed-dracozombie",
    title: "Dracozombie — fixed descent battle",
    chapterId: firstIifaTreeChapterId,
    location: "After the Zombie trio and the prompt to speak with Vivi",
    kind: "fixed",
    formation: [{ enemyId: "enemy.dracozombie", quantity: 1 }],
    sourceIds: ["gamefaqs-iifa-tree-71891", "jegged-iifa-tree"],
    objectiveIds: [],
    missableIds: [],
    cutoffIds: [],
    notes: ["This is a separate scripted battle, not a random formation."],
  },
  {
    id: "encounter.iifa-tree.soulcage",
    title: "Soulcage — Disc II boss",
    chapterId: firstIifaTreeChapterId,
    location: "Lower level, after examining the far-left field icon and speaking with Dagger",
    kind: "boss",
    formation: [{ enemyId: "enemy.soulcage", quantity: 1 }],
    sourceIds: firstIifaTreeEnemySources,
    objectiveIds: [firstIifaTreeStealsObjectiveId],
    missableIds: [firstIifaTreeStealsMissableId],
    cutoffIds: [firstIifaTreeStealsCutoffId],
    notes: ["This one-time boss encounter ends the Soulcage steal opportunity; Life defeats the undead boss immediately, so steal first if pursuing all three items."],
  },
];

const battleIifaTreeEncounters: EnemyEncounter[] = [
  {
    id: "encounter.iifa-tree-return.mistodon-upper-pair",
    title: "Mistodon [A] — upper-perch pair",
    chapterId: battleIifaTreeChapterId,
    location: "Upper perch after the automatic ascent at the fourth screen",
    kind: "fixed",
    formation: [{ enemyId: "enemy.mistodon-a", quantity: 2 }],
    sourceIds: [...battleIifaTreeEnemySources, "ffwiki-iifa-tree"],
    objectiveIds: [battleIifaTreeMistodonStealsObjectiveId, battleIifaTreeAngelSnackObjectiveId],
    missableIds: [battleIifaTreeMistodonStealsMissableId],
    cutoffIds: [battleIifaTreeMistodonStealsCutoffId],
    notes: ["GameFAQs, Jegged, and Gamer Guides identify this as a scripted two-Mistodon fight. Complete any desired steals or Quina Eat attempt before using Life, Phoenix Down, or other undead-kill tactics."],
  },
  {
    id: "encounter.iifa-tree-return.mistodon-after-dagger",
    title: "Mistodon [A] — additional battle after Dagger leaves",
    chapterId: battleIifaTreeChapterId,
    location: "After Dagger leaves and before the party reaches Mocchi",
    kind: "fixed",
    formation: [{ enemyId: "enemy.mistodon-a", quantity: 1 }],
    sourceIds: [...battleIifaTreeEnemySources, "ffwiki-iifa-tree"],
    objectiveIds: [battleIifaTreeMistodonStealsObjectiveId, battleIifaTreeAngelSnackObjectiveId],
    missableIds: [battleIifaTreeMistodonStealsMissableId],
    cutoffIds: [battleIifaTreeMistodonStealsCutoffId],
    notes: ["Jegged describes one solo Mistodon battle after Dagger leaves. Other guides group the following waves differently, so this fixed encounter records only the separately described solo battle."],
  },
  {
    id: "encounter.iifa-tree-return.mistodon-kouryaku-midpoint",
    title: "Mistodon [A] — reported midpoint descent trigger",
    chapterId: battleIifaTreeChapterId,
    location: "Halfway down the path toward the Summoning Mound",
    kind: "fixed",
    formation: [{ enemyId: "enemy.mistodon-a", quantity: null, quantityRange: { min: 1, max: 2 } }],
    sourceIds: ["ff9-kouryaku-disc2-iifa-tree"],
    objectiveIds: [battleIifaTreeMistodonStealsObjectiveId, battleIifaTreeAngelSnackObjectiveId],
    missableIds: [battleIifaTreeMistodonStealsMissableId],
    cutoffIds: [battleIifaTreeMistodonStealsCutoffId],
    notes: ["Kouryaku.red describes a story-triggered fight at this point with one or two Mistodon [A], preserved as a 1–2 formation range. The source does not say whether this is the same pool GameFAQs calls random or whether it resets after leaving and re-entering."],
  },
  {
    id: "encounter.iifa-tree-return.mistodon-kouryaku-before-summoning-mound",
    title: "Mistodon [A] — reported final descent trigger",
    chapterId: battleIifaTreeChapterId,
    location: "Immediately before reaching the Summoning Mound",
    kind: "fixed",
    formation: [{ enemyId: "enemy.mistodon-a", quantity: null, quantityRange: { min: 1, max: 2 } }],
    sourceIds: ["ff9-kouryaku-disc2-iifa-tree"],
    objectiveIds: [battleIifaTreeMistodonStealsObjectiveId, battleIifaTreeAngelSnackObjectiveId],
    missableIds: [battleIifaTreeMistodonStealsMissableId],
    cutoffIds: [battleIifaTreeMistodonStealsCutoffId],
    notes: ["Kouryaku.red describes a second story-triggered fight immediately before the Summoning Mound, with one or two Mistodon [A], preserved as a 1–2 formation range. The source does not say whether this is the same pool GameFAQs calls random or whether it resets after leaving and re-entering."],
  },
  {
    id: "encounter.iifa-tree-return.mistodon-reported-downhill-pool",
    title: "Mistodon [A] — reported downhill encounter pool",
    chapterId: battleIifaTreeChapterId,
    location: "Downhill route after Mocchi",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.mistodon-a", quantity: null }],
    sourceIds: [...battleIifaTreeEnemySources, "flactem-iifa-tree", "ffwiki-iifa-tree"],
    objectiveIds: [battleIifaTreeMistodonStealsObjectiveId, battleIifaTreeAngelSnackObjectiveId],
    missableIds: [battleIifaTreeMistodonStealsMissableId],
    cutoffIds: [battleIifaTreeMistodonStealsCutoffId],
    notes: ["GameFAQs' Excalibur II route calls one or two fights on the later descent random, and its PS1 walkthrough says Mistodons continue to appear after leaving at the top and returning. Kouryaku.red instead describes two lower-route trigger points, each with one or two Mistodon [A], without discussing re-entry or whether they are the same pool. Other story guides describe forced Mistodon waves. Final Fantasy Wiki's Iifa Tree page calls the lower Tree Path encounters fixed, adding counterevidence to the random-pool report, but does not discuss leaving and re-entering. Flactem's Disc II route independently lists Mistodon with Ore/Hi-Potion steals and Angel's Snack, then describes additional fights along the story descent; it does not call those battles random or report a post-exit/re-entry reset. EliteGrindLab says the scripted waves cannot be refought or farmed. Keep the reported downhill pool separate from Kouryaku.red's two source-scoped trigger points and the fixed upper pair/solo; whether any lower encounter repeats or offers the same loot table remains unverified."],
  },
];

const returnMadainSariEncounters: EnemyEncounter[] = [
  {
    id: "encounter.return-madain-sari.scarlet-hair",
    title: "Scarlet Hair — Eidolon Wall duel",
    chapterId: returnMadainSariChapterId,
    location: "Inside the Eidolon Wall after choosing to rescue Eiko",
    kind: "boss",
    formation: [{ enemyId: "enemy.scarlet-hair", quantity: 1 }],
    sourceIds: scarletHairSources,
    objectiveIds: [scarletHairStealsObjectiveId],
    missableIds: [scarletHairStealsMissableId],
    cutoffIds: [scarletHairStealsCutoffId],
    notes: ["The rescue scene leads into a one-on-one battle with Zidane. Defeating Scarlet Hair ends this encounter-specific Ether and Poison Knuckles steal opportunity; both item types have later recovery sources."],
  },
];

const iifaTreeEncounters: EnemyEncounter[] = [
  {
    id: "encounter.iifa-tree.nova-dragon",
    title: "Nova Dragon — purple orb above the Iifa Tree",
    chapterId: iifaTreeChapterId,
    location: "Disc IV purple orb, before entering Memoria",
    kind: "boss",
    formation: [{ enemyId: "enemy.nova-dragon", quantity: 1 }],
    sourceIds: [...novaDragonSources],
    objectiveIds: [novaDragonStealsObjectiveId, memoriaEntryObjectiveId],
    missableIds: [novaDragonMissableId],
    cutoffIds: [novaDragonCutoffId],
    notes: ["This one-time battle begins after entering the purple orb and leads directly to Memoria. Grand Armor can be synthesized instead only if the player retained a Mythril Sword."],
  },
];

const memoriaEncounters: EnemyEncounter[] = [
  {
    id: "encounter.memoria.hades",
    title: "Hades — optional boss",
    chapterId: memoriaChapterId,
    location: "Birth (underwater room), behind the rock formation",
    kind: "boss",
    formation: [{ enemyId: "enemy.hades", quantity: 1 }],
    sourceIds: hadesEncounterSources,
    objectiveIds: ["disc-4.memoria.hades", "disc-4.memoria.hades-steals"],
    missableIds: ["missable.disc-4.memoria.hades-shop", "missable.disc-4.memoria.hades-running-shoes"],
    cutoffIds: ["cutoff.final-preparations.final-battle"],
    notes: ["Hades is hidden behind the rock formation in Birth. The optional fight can be postponed until Final Preparations, but cannot be repeated after victory; the final-battle departure closes the encounter window."],
  },
  {
    id: "encounter.memoria.maliris",
    title: "Maliris — Guardian of Fire",
    chapterId: memoriaChapterId,
    location: "Outer Path",
    kind: "boss",
    formation: [{ enemyId: "enemy.maliris", quantity: 1 }],
    sourceIds: memoriaMalirisSources,
    objectiveIds: ["disc-4.memoria.maliris-steals"],
    missableIds: ["missable.disc-4.memoria.maliris-steals"],
    cutoffIds: ["cutoff.memoria.maliris-steals"],
    notes: ["The fight follows the Outer Path approach and cannot be repeated after victory."],
  },
  {
    id: "encounter.memoria.tiamat",
    title: "Tiamat — Guardian of Wind",
    chapterId: memoriaChapterId,
    location: "Time Interval",
    kind: "boss",
    formation: [{ enemyId: "enemy.tiamat-memoria", quantity: 1 }],
    sourceIds: memoriaTiamatSources,
    objectiveIds: ["disc-4.memoria.tiamat-steals"],
    missableIds: ["missable.disc-4.memoria.tiamat-steals"],
    cutoffIds: ["cutoff.memoria.tiamat-steals"],
    notes: ["Tiamat appears at the top of the Time Interval stairs; avoid triggering Snort by attacking while a character is floating."],
  },
  {
    id: crystalTiamatEncounterId,
    title: "Tiamat [B] — Crystal World random encounter",
    chapterId: memoriaChapterId,
    location: "Crystal World",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.tiamat-crystal-world", quantity: null }],
    sourceIds: crystalTiamatSources,
    objectiveIds: [memoriaQuinaBlueMagicObjectiveId, twisterObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["This repeatable Crystal World enemy is separate from the one-time Time Interval boss. GameFAQs' Enemy List supplies a separate loot table; its Memoria prose says revived guardians lack steals and drops, so the loot table/prose conflict remains unresolved and the table entries are not release-verified."],
  },
  {
    id: memoriaMainEnemyPoolId,
    title: "Memoria — main and late-screen enemy pool",
    chapterId: memoriaChapterId,
    location: "Memoria — main screens, with Behemoth and Stilva appearing on some late screens",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.memoria-ash", quantity: null },
      { enemyId: "enemy.memoria-chimera", quantity: null },
      { enemyId: "enemy.memoria-iron-man", quantity: null },
      { enemyId: "enemy.veteran", quantity: null },
      { enemyId: "enemy.memoria-behemoth-b", quantity: null },
      { enemyId: "enemy.memoria-stilva", quantity: null },
    ],
    sourceIds: memoriaAreaEnemySources,
    objectiveIds: [memoriaQuinaBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs lists Ash, Chimera, Iron Man, and Veteran for most of Memoria, then says Behemoth and Stilva begin appearing on some late screens. This is an area-level roster, not a claim that every enemy shares a formation or appears at a fixed rate."],
  },
  {
    id: memoriaGuardianReanimationPoolId,
    title: "Crystal World — Chaos Guardian reanimations",
    chapterId: memoriaChapterId,
    location: "Memoria — areas beyond the space screen",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.memoria-maliris-b", quantity: null },
      { enemyId: "enemy.tiamat-crystal-world", quantity: null },
      { enemyId: "enemy.memoria-kraken-b", quantity: null },
      { enemyId: "enemy.memoria-lich-b", quantity: null },
    ],
    sourceIds: crystalTiamatSources,
    objectiveIds: [memoriaQuinaBlueMagicObjectiveId],
    missableIds: [],
    cutoffIds: [],
    notes: ["GameFAQs describes the Chaos Guardian reanimations in areas beyond the space screen and separately lists their [B] Enemy List forms. The guide keeps those ordinary repeatable profiles separate from the four one-time guardian bosses; exact formations and rates are not reported. The table/prose loot conflict remains unresolved."],
  },
  {
    id: "encounter.memoria.kraken",
    title: "Kraken — Guardian of Water",
    chapterId: memoriaChapterId,
    location: "Ocean",
    kind: "boss",
    formation: [
      { enemyId: "enemy.kraken-memoria", quantity: 1 },
      { enemyId: "enemy.kraken-left-tentacle", quantity: 1 },
      { enemyId: "enemy.kraken-right-tentacle", quantity: 1 },
    ],
    sourceIds: [...memoriaEnemySources, "gamefaqs-monster-list-20490", "gamerguides-memoria-kraken"],
    objectiveIds: ["disc-4.memoria.kraken-steals"],
    missableIds: ["missable.disc-4.memoria.kraken-steals"],
    cutoffIds: ["cutoff.memoria.kraken-steals"],
    notes: ["Kraken begins with Left Tentacle and Right Tentacle. GameFAQs lists their Water-gun and Ink attacks without assigning sides; Jegged and Gamer Guides reverse which side uses each move, so the guide leaves that mapping unresolved."],
  },
  {
    id: "encounter.memoria.lich",
    title: "Lich — Guardian of Earth",
    chapterId: memoriaChapterId,
    location: "Gate to Space",
    kind: "boss",
    formation: [{ enemyId: "enemy.lich-memoria", quantity: 1 }],
    sourceIds: memoriaEnemySources,
    objectiveIds: ["disc-4.memoria.lich-steals"],
    missableIds: ["missable.disc-4.memoria.lich-steals"],
    cutoffIds: ["cutoff.memoria.lich-steals"],
    notes: ["The brief Nero Family checkpoint 14 window is immediately before the Lich battle; its separate warning remains linked from the walkthrough."],
  },
  {
    id: "encounter.memoria.deathguise",
    title: "Deathguise",
    chapterId: memoriaChapterId,
    location: "Crystal World",
    kind: "boss",
    formation: [{ enemyId: "enemy.deathguise", quantity: 1 }],
    sourceIds: deathguiseEnemySources,
    objectiveIds: ["disc-4.memoria.deathguise-steals"],
    missableIds: ["missable.disc-4.memoria.deathguise-steals"],
    cutoffIds: ["cutoff.memoria.deathguise-steals"],
    notes: ["This one-time battle precedes the final Kuja and Necron sequence. The route can return to Gaia for Final Preparations after victory."],
  },
];

const finalBattleEncounters: EnemyEncounter[] = [
  {
    id: "encounter.final-battle.trance-kuja",
    title: "Trance Kuja",
    chapterId: finalBattleChapterId,
    location: "Crystal World, after leaving the final save point",
    kind: "boss",
    formation: [{ enemyId: "enemy.trance-kuja", quantity: 1 }],
    sourceIds: finalBattleEnemySources,
    objectiveIds: ["disc-4.the-final-battle.trance-kuja", "disc-4.the-final-battle.trance-kuja-steals"],
    missableIds: ["missable.disc-4.the-final-battle.trance-kuja-steals"],
    cutoffIds: ["cutoff.final-battle.trance-kuja-steals"],
    notes: ["The first fight in the final sequence. A party menu appears afterward, but the sequence cannot return to the Crystal World save point."],
  },
  {
    id: "encounter.final-battle.necron",
    title: "Necron — final boss",
    chapterId: finalBattleChapterId,
    location: "Hill of Despair, immediately after the Trance Kuja sequence",
    kind: "boss",
    formation: [{ enemyId: "enemy.necron", quantity: 1 }],
    sourceIds: finalBattleEnemySources,
    objectiveIds: ["disc-4.the-final-battle.necron-steals"],
    missableIds: ["missable.disc-4.the-final-battle.necron-steals"],
    cutoffIds: ["cutoff.final-battle.necron-steals"],
    notes: ["Necron is the final fight in the sequence; victory leads directly to the ending."],
  },
];

const ozmaEncounters: EnemyEncounter[] = [
  {
    id: "encounter.final-preparations.ozma",
    title: "Ozma — optional super-boss",
    chapterId: finalPreparationsChapterId,
    location: "Chocobo's Air Garden, rear platform, at the stone structure",
    kind: "boss",
    formation: [{ enemyId: "enemy.ozma", quantity: 1 }],
    sourceIds: ozmaEnemySources,
    objectiveIds: ["disc-4.final-preparations.ozma-steals", "disc-4.final-preparations.ozma-defeated", "disc-4.final-preparations.ozma-rewards", "disc-4.final-preparations.ozma-achievement"],
    missableIds: ["missable.disc-4.final-preparations.ozma-steals"],
    cutoffIds: ["cutoff.final-preparations.final-battle"],
    notes: ["Reach the Air Garden with a Sky Chocobo and examine the stone structure on the rear platform. The Friendly Creatures quest changes Ozma's physical reach and Shadow affinity, but is not required to reach the arena."],
  },
];

const targetEnemyEncounters: EnemyEncounter[] = [
  {
    id: "encounter.return-to-alexandria.type-c-escape",
    title: "Type C — Alexandria Castle escape pool",
    chapterId: returnToAlexandriaChapterId,
    location: "Alexandria Castle escape route after the rescue begins",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.type-c", quantity: null }],
    sourceIds: ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle", "ffwiki-type-c"],
    objectiveIds: [], missableIds: [], cutoffIds: [],
    notes: ["The escape walkthroughs identify Type C among the Alexandria Castle route enemies. This records pool membership without inventing a formation rate or exact count."],
  },
  {
    id: "encounter.return-to-alexandria.soldier-b-patrol",
    title: "Soldier [B] — Alexandria Castle rescue patrols",
    chapterId: returnToAlexandriaChapterId,
    location: "Alexandria Castle hallways during the rescue and escape sequence",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.soldier-b", quantity: null }],
    sourceIds: ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle", "ffwiki-soldier-ix"],
    objectiveIds: [], missableIds: [], cutoffIds: [],
    notes: ["The Level 9, 459-HP Alexandria Soldier variant (Soldier [B]) patrols Alexandria Castle hallways during the Disc II rescue alongside Bandersnatch and Type C."],
  },
  {
    id: "encounter.oeilvert.epitaph-pool",
    title: "Epitaph — Oeilvert interior pool",
    chapterId: forgottenContinentChapterId,
    location: "Oeilvert planetarium and interior rooms",
    kind: "random-pool",
    formation: [
      { enemyId: "enemy.epitaph", quantity: null },
      { enemyId: "enemy.zidane-mirror", quantity: null },
      { enemyId: "enemy.dagger-mirror", quantity: null },
      { enemyId: "enemy.vivi-mirror", quantity: null },
      { enemyId: "enemy.steiner-mirror", quantity: null },
      { enemyId: "enemy.freya-mirror", quantity: null },
      { enemyId: "enemy.quina-mirror", quantity: null },
      { enemyId: "enemy.eiko-mirror", quantity: null },
      { enemyId: "enemy.amarant-mirror", quantity: null },
    ],
    sourceIds: ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert", "ffwiki-epitaph", "ffwiki-zidane-mirror", "ffwiki-dagger-mirror", "ffwiki-vivi-mirror", "ffwiki-steiner-mirror", "ffwiki-freya-mirror", "ffwiki-quina-mirror", "ffwiki-eiko-mirror", "ffwiki-amarant-mirror"],
    objectiveIds: ["disc-3.forgotten-continent.oeilvert-treasures"], missableIds: [], cutoffIds: [],
    notes: ["Oeilvert route sources identify Epitaph in the interior encounter pool. Its Mirror action can create one of eight character-specific components; these are conditional summons, not a claim that all forms appear together. Dagger's form is source-reported only on a later Hilda Garde III return after her haircut. Exact formations and encounter rates are not inferred."],
  },
  {
    id: "encounter.aerial-exploration.vile-island-yan-pool",
    title: "Normal Yan — Vile Island pool",
    chapterId: aerialExplorationChapterId,
    location: "Vile Island forest and world-map terrain",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.yan", quantity: null }],
    sourceIds: ["gamefaqs-aerial-exploration-71891", "ffwiki-yan"],
    objectiveIds: [], missableIds: [], cutoffIds: [],
    notes: ["Normal Yan is the hostile Vile Island encounter; the source formation table permits one to three Yans and reports AP by formation, but this pool record does not invent encounter frequency."],
  },
  {
    id: "encounter.aerial-exploration.vile-island-friendly-yan",
    title: "Friendly Yan — Vile Island quest encounter",
    chapterId: aerialExplorationChapterId,
    location: "Vile Island forest after the other eight Friendly Creatures",
    kind: "fixed",
    formation: [{ enemyId: "enemy.friendly-yan", quantity: 1 }],
    sourceIds: ["gamefaqs-friendly-creatures-71891", "gamefaqs-aerial-exploration-71891", "jegged-friendly-monsters", "ffwiki-yan"],
    objectiveIds: ["disc-3.aerial-exploration.friendly-yan"], missableIds: [], cutoffIds: [],
    notes: ["Friendly Yan is a non-hostile quest encounter separate from the normal Yan pool. Give the Diamond for the documented quest reward; no hostile KO loot slot is modeled."],
  },
  {
    id: "encounter.portal-to-another-world.ring-leader-pool",
    title: "Ring Leader — Terra pool",
    chapterId: pandemoniumChapterId,
    location: "Terra route screens before Bran Bal",
    kind: "random-pool",
    formation: [{ enemyId: "enemy.ring-leader", quantity: null }],
    sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-four-shrines-terra", "ffwiki-ring-leader"],
    objectiveIds: [], missableIds: [], cutoffIds: [],
    notes: ["Terra route references list Ring Leader among the area enemies. Exact screen formations and encounter rates are not inferred."],
  },
  {
    id: "encounter.fossil-roo.armodullahan-chase",
    title: "Armodullahan — Fossil Roo chase",
    chapterId: fossilRooChapterId,
    location: "Fossil Roo passage where Armodullahan gives chase",
    kind: "boss",
    formation: [{ enemyId: "enemy.armodullahan", quantity: 1 }],
    sourceIds: ["gamefaqs-journey-to-outer-continent-71891", "jegged-fossil-roo", "ffwiki-armodullahan"],
    objectiveIds: [], missableIds: [], cutoffIds: [],
    notes: ["This is the chase encounter, not Lani's boss battle. The party can outrun it; defeating it temporarily immobilizes it and does not establish a normal reward route."],
  },
];

const ragtimeMouseSources = ["gamefaqs-ragtime-mouse-71891", "rpgsite-ragtime-mouse", "rpgclassics-ragtime-mouse", "cour89-ragtime-quiz", "ffwiki-ragtime-mouse"];
const ragtimeMouseEncounterId = "encounter.ragtime-mouse.world-map-forest-quiz";
const ragtimeMouseObjectiveId = "disc-3.aerial-exploration.ragtime-mouse";
const ragtimeMouseMissableId = "missable.disc-1.ice-cavern.ragtime-all-correct";

const ragtimeMouseEncounters: EnemyEncounter[] = [
  {
    id: ragtimeMouseEncounterId,
    title: "Ragtime Mouse — world-map forest quiz",
    chapterId: iceCavernChapterId,
    location: "World-map forests from the first post-Evil-Forest window through endgame",
    kind: "fixed",
    formation: [
      { enemyId: "enemy.ragtime-mouse", quantity: 1 },
      { enemyId: "enemy.ragtime-true", quantity: 1 },
      { enemyId: "enemy.ragtime-false", quantity: 1 },
    ],
    sourceIds: [...ragtimeMouseSources, "ffwiki-ragtime-true", "ffwiki-ragtime-false"],
    objectiveIds: [ragtimeMouseObjectiveId],
    missableIds: [ragtimeMouseMissableId],
    cutoffIds: ["cutoff.ragtime-mouse.first-quiz-window", "cutoff.ragtime-mouse.before-final-battle"],
    notes: ["This formation is a quiz interface, not ordinary combat. Attack only the red True or blue False target; striking Ragtime Mouse, timing out, or group-casting can invalidate or lose the response according to source-specific caveats. Encounter windows are cumulative and all questions remain available after Hilda Garde III."],
  },
];

const allEnemyEncounters: EnemyEncounter[] = [...alexandriaEncounters, ...evilForestEncounters, ...iceCavernEncounters, ...grottoEncounters, ...burmeciaEncounters, ...cleyraEncounters, ...returnToAlexandriaEncounters, ...tantarianEncounters, ...earlyDaliEncounters, ...cargoShipEncounters, ...trenoGriffinEncounters, ...trenoAmdusiasEncounters, ...trenoCatoblepasEncounters, ...trenoBehemothEncounters, ...summitStationEncounters, ...bentiniHeightsEncounters, ...garganRooEncounters, ...lindblumEncounters, ...lindblumRegionalEncounters, ...outerContinentEncounters, ...forgottenContinentFieldEncounters, ...mountainPathEncounters, ...pualeiPlainsEncounters, ...madainSariEncounters, ...pickingUpTrailEncounters, ...desertPalaceEncounters, ...ipsensCastleEncounters, ...earthGuardianEncounters, ...pinnacleRocksEncounters, ...fossilRooEncounters, ...lanarMarshEncounters, ...blairsurpassMarshEncounters, ...disc12MistContinentEncounters, ...disc3MistContinentEncounters, ...disc4MistContinentEncounters, ...disc4IslandEncounters, ...disc4WorldMapEncounters, ...lostContinentScopedEncounters, ...deadForestEncounters, ...mountGulugEncounters, ...pandemoniumEncounters, ...firstIifaTreeEncounters, ...returnMadainSariEncounters, ...battleIifaTreeEncounters, ...iifaTreeEncounters, ...memoriaEncounters, ...ozmaEncounters, ...finalBattleEncounters, ...targetEnemyEncounters, ...ragtimeMouseEncounters];

export const enemyEncounters: EnemyEncounter[] = allEnemyEncounters.map((encounter) => ({
  ...encounter,
  sourceIds: [...new Set(encounter.sourceIds)],
}));

const disc4WorldMapEnemyRecords: EnemyRecord[] = [
  disc4WorldMapEnemy({
    id: "enemy.bandersnatch",
    name: "Bandersnatch",
    encounterIds: [],
    stats: disc4WorldMapStats([["level", 14], ["HP", 899], ["MP", 464], ["EXP", 787], ["AP", 2], ["Gil", 347]], "rpgclassics-bestiary-a-c", "cour89-monster-index"),
    steals: [
      sourcedLoot("common", "game-item.potion", [enemyListSourceId, "rpgclassics-bestiary-a-c", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "rpgclassics-bestiary-a-c", "opatil-steal-list"]),
      enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-a-c", "opatil-drop-list"]),
      sourcedLoot("common", "game-item.ore", [enemyListSourceId, "rpgclassics-bestiary-a-c", "opatil-drop-list"]),
      enemyLoot("uncommon", null, "Nothing"), enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Beast", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("attack", "Tongue", [enemyListSourceId, "ffsky-monster-encyclopedia-b"], "Can inflict Sleep."),
      sourcedFact("attack", "Rush and Thundara", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
    ],
    blueMagic: [{ name: "Pumpkin Head", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }],
    strategies: [{ title: "Guard against Sleep and exploit Beast Killer", detail: "Tongue can put a character to sleep; Rush and Thundara deal damage. The source recommends Beast Killer.", sourceIds: [enemyListSourceId, "ffonline-enemies-a-b"] }],
    routeObjectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    notes: ["GameFAQs and RPGClassics agree on Level 14, HP 899, MP 464, 787 EXP, 347 Gil, Pumpkin Head, and the listed item identities; Cour89 independently matches GameFAQs' exact 2 AP. RPGClassics calls out Alexandria Castle and Alexandria Plateau; GameFAQs includes the plateau version in the Disc IV Mist Continent roster."],
  }, "rpgclassics-bestiary-a-c", ["opatil-steal-list", "opatil-drop-list", "cour89-monster-index"]),
  disc4WorldMapEnemy({
    id: "enemy.gigan-octopus",
    name: "Gigan Octopus",
    encounterIds: ["encounter.outer-continent.disc-2-3-beach-pool", "encounter.lost-continent.disc-3.beach-pool", "encounter.return-to-gaia.lost-continent-beach-pool"],
    stats: crossCheckedStats([["level", 31], ["HP", 3584], ["MP", 1044], ["EXP", 6096], ["AP", 3], ["Gil", 1840]], [enemyListSourceId, "rpgclassics-bestiary-c-g", "ffwiki-gigan-octopus"]),
    steals: [sourcedLoot("common", "game-item.eye-drops", [enemyListSourceId, "rpgclassics-bestiary-c-g", "ffwiki-gigan-octopus"]), sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-c-g", "ffwiki-gigan-octopus"]), enemyLoot("semi-rare", null, "Nothing"), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-c-g", "ffwiki-gigan-octopus"])],
    drops: [enemyLoot("always", null, "Nothing"), sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-c-g", "ffwiki-gigan-octopus"]), sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "ffwiki-gigan-octopus"]), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-weakness", "Lightning and Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-resistance", "Water damage halved; Earth nullified", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Ink", [enemyListSourceId, "ffsky-monster-encyclopedia-g"], "Deals damage and can inflict Darkness."),
      sourcedFact("attack", "Blizzaga and 6 Legs", [enemyListSourceId, "ffsky-monster-encyclopedia-g"], "Blizzaga is especially dangerous to a single target; 6 Legs drains HP from one character."),
      sourcedFact("attack", "Mighty Guard", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
    ],
    blueMagic: [{ name: "Mighty Guard", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Lightning and Wind", detail: "Both listed weaknesses exploit Gigan Octopus. Quina can learn Mighty Guard with Eat before the enemy is defeated.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-g", "ffonline-enemies-g-j"] }],
    routeObjectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    notes: ["GameFAQs' [Out1], [Lst1], and [Lst2] terrain tables list Gigan Octopus at named Disc II/III Outer Continent and Disc III/IV Lost Continent beaches; the scoped beach encounters preserve those earlier opportunities alongside Disc IV world-map rosters. Final Fantasy Wiki corroborates all core stats and all five item-bearing GameFAQs slots, including Uncommon Hi-Potion. RPGClassics gives the same core stats and all Mist Continent beaches on Disc IV, but its unranked Ether drop conflicts with GameFAQs/Final Fantasy Wiki's explicit Uncommon Hi-Potion and Rare Nothing slots."],
  }, "rpgclassics-bestiary-c-g", ["ffwiki-gigan-octopus"]),
  disc4WorldMapEnemy({
    id: "enemy.grand-dragon",
    name: "Grand Dragon",
    encounterIds: [],
    stats: disc4WorldMapStats([["level", 60], ["HP", 13206], ["MP", 2550], ["EXP", 35208], ["AP", 3], ["Gil", 2604]], "rpgclassics-bestiary-c-g", "cour89-monster-index"),
    steals: [sourcedLoot("common", "game-item.tent", [enemyListSourceId, "rpgclassics-bestiary-c-g"]), sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-c-g"]), enemyLoot("semi-rare", null, "Nothing"), sourcedLoot("rare", "game-item.rising-sun", [enemyListSourceId, "rpgclassics-bestiary-c-g"])],
    drops: [enemyLoot("always", null, "Nothing"), sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-c-g"]), sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-c-g"]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-c-g"])],
    facts: [
      sourcedFact("type", "Dragon", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-resistance", "Lightning damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Thundaga and Venom Breath", [enemyListSourceId, "ffwiki-grand-dragon", "jegged-bestiary-grand-dragon"], "Venom Breath can inflict Venom on the party."),
    ],
    blueMagic: [{ name: "LV3 Def-less", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }],
    strategies: [{ title: "Use LV5 Death if its level condition is met", detail: "GameFAQs recommends Quina's LV5 Death as a safe way to defeat Grand Dragon; its Level 60 is divisible by five. Otherwise exploit Ice and prepare for Thundaga and party-wide Venom.", sourceIds: [enemyListSourceId, "ffwiki-grand-dragon", "cour89-grand-dragon"] }],
    routeObjectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    notes: ["GameFAQs and RPGClassics agree on the stat profile, LV3 Def-less, and listed steal/drop item identities; Cour89 independently matches GameFAQs' exact 3 AP. RPGClassics gives Popos Heights, Salvage Archipelago, and Sacrobless Island as locations; the GameFAQs Disc IV continent rosters place the enemy on three continents."],
  }, "rpgclassics-bestiary-c-g", ["cour89-monster-index"]),
  disc4WorldMapEnemy({
    id: "enemy.whale-zombie",
    name: "Whale Zombie",
    encounterIds: ["encounter.outer-continent.disc-2-3-beach-pool", "encounter.lost-continent.disc-3.beach-pool", "encounter.return-to-gaia.lost-continent-beach-pool"],
    stats: disc4WorldMapStats([["level", 32], ["HP", 3730], ["MP", 1066], ["EXP", 6609], ["AP", 3], ["Gil", 1528]], "rpgclassics-bestiary-t-z", "cour89-monster-index"),
    steals: [sourcedLoot("common", "game-item.antidote", [enemyListSourceId, "rpgclassics-bestiary-t-z"]), sourcedLoot("uncommon", "game-item.magic-tag", [enemyListSourceId, "rpgclassics-bestiary-t-z"]), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]), enemyLoot("uncommon", null, "Nothing"), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-t-z"])],
    facts: [
      sourcedFact("type", "Aerial and Undead", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("elemental-weakness", "Fire, Lightning, Wind, and Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("elemental-resistance", "Earth nullified; Water and Shadow damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("attack", "Death and Zombie Powder", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("attack", "Venom Breath and Ultra Soundwave", [enemyListSourceId, "ffsky-monster-encyclopedia-w"], "Can inflict Venom and Mini."),
    ],
    blueMagic: [{ name: "LV5 Death", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }],
    strategies: [{ title: "Use curative damage and learn LV5 Death", detail: "Whale Zombie is Undead, so healing effects damage it. Quina can use Eat to learn LV5 Death; protect the party from its Death, Zombie, Venom, and Mini effects.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-w", "ffonline-enemies-t-z"] }],
    routeObjectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    notes: ["GameFAQs' [Out1], [Lst1], and [Lst2] terrain tables list Whale Zombie at named Disc II/III Outer Continent and Disc III/IV Lost Continent beaches; the scoped beach encounters preserve those earlier opportunities alongside Disc IV world-map rosters. RPGClassics agrees on the core stats, steal/drop item identities, and LV5 Death; Cour89 independently matches GameFAQs' exact 3 AP. RPGClassics lists broad world-beach locations across Discs III and IV rather than exact tiles or formations."],
  }, "rpgclassics-bestiary-t-z", ["cour89-monster-index"]),
  disc4WorldMapEnemy({
    id: "enemy.hecteyes",
    name: "Hecteyes",
    encounterIds: [],
    stats: disc4WorldMapStats([["level", 51], ["HP", 9567], ["MP", 2033], ["EXP", 17096], ["AP", 3], ["Gil", 2049]], "rpgclassics-kraken-bestiary", "cour89-monster-index"),
    steals: [sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("uncommon", "game-item.vaccine", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("uncommon", "game-item.vaccine", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-kraken-bestiary"])],
    facts: [
      sourcedFact("type", "Demon and Undead", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("elemental-weakness", "Fire and Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("elemental-resistance", "Shadow damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("attack", "Hypnotize and Roulette", [enemyListSourceId, "ffsky-monster-encyclopedia-h"], "Hypnotize can inflict Sleep; Roulette can KO a random target."),
      sourcedFact("attack", "Absorb", [enemyListSourceId, "ffsky-monster-encyclopedia-h"], "Deals damage and restores HP to Hecteyes."),
    ],
    blueMagic: [{ name: "Roulette", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }],
    strategies: [{ title: "Exploit Fire and Holy while watching for Roulette", detail: "Fire and Holy are listed weaknesses. Hypnotize can put a character to sleep, and Roulette can KO one random target.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-h", "ffonline-enemies-g-j"] }],
    routeObjectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    notes: ["RPGClassics cross-checks the profile, Roulette lesson, and listed loot, and says Hecteyes appears at various Disc IV locations; Cour89 independently matches GameFAQs' exact 3 AP. GameFAQs separately lists Hecteyes on the Outer, Lost, and Forgotten Continents."],
  }, "rpgclassics-kraken-bestiary", ["cour89-monster-index"]),
  disc4WorldMapEnemy({
    id: "enemy.land-worm",
    name: "Land Worm",
    encounterIds: ["encounter.picking-up-trail.kiera-desert-sand-pool"],
    stats: disc4WorldMapStats([["level", 29], ["HP", 5296], ["MP", 997], ["EXP", 5151], ["AP", 3], ["Gil", 1316]], "rpgclassics-kraken-bestiary", "cour89-monster-index"),
    steals: [sourcedLoot("common", "game-item.ore", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), enemyLoot("semi-rare", null, "Nothing"), sourcedLoot("rare", "game-item.phoenix-pinion", [enemyListSourceId, "rpgclassics-kraken-bestiary"])],
    drops: [sourcedLoot("always", "game-item.ore", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-kraken-bestiary"])],
    facts: [
      sourcedFact("type", "Bug", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("elemental-resistance", "Water absorbed", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("attack", "Sandstorm and Demi", [enemyListSourceId, "ffsky-monster-encyclopedia-l"], "Sandstorm damages the party; Demi reduces one target's maximum HP when it connects."),
      sourcedFact("attack", "Maelstrom", [enemyListSourceId, "ffsky-monster-encyclopedia-l"], "Can reduce one target to single-digit HP."),
    ],
    blueMagic: [{
      name: "Matra Magic",
      command: "Eat",
      sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-monster-list-20490"],
      objectiveIds: [disc4WorldMapBlueMagicObjectiveId],
      additionalTeacherLocations: [{
        chapterId: pickingUpTheTrailChapterId,
        objectiveIds: [desertPalaceBlueMagicObjectiveId],
        sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-monster-list-20490"],
      }],
    }],
    strategies: [{ title: "Watch for Maelstrom and learn Matra Magic", detail: "Heal a character reduced to single-digit HP by Maelstrom. Quina can learn Matra Magic with Eat; Water is absorbed, so do not use it as an attack element.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-l", "ffonline-enemies-k-o"] }],
    routeObjectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    notes: ["GameFAQs spells the name Land Worm; RPGClassics writes Landworm. The references agree on the core stats, loot, and Matra Magic; Cour89 independently matches GameFAQs' exact 3 AP. GameFAQs' terrain table and RPGClassics list Kiera Desert; the GameFAQs Enemy List separately places it in the Disc IV Outer Continent roster. GameFAQs' Monster List reports Matra Magic as the Kiera Desert form's Eat result, so the Quina tracker links both its Disc III Kiera Desert and Disc IV teacher locations."],
  }, "rpgclassics-kraken-bestiary", ["gamefaqs-monster-list-20490", "cour89-monster-index"]),
  disc4WorldMapEnemy({
    id: "enemy.vepal-green",
    name: "Vepal [Green]",
    encounterIds: [],
    stats: disc4WorldMapStats([["level", 34], ["HP", 4363], ["MP", 1188], ["EXP", 6434], ["AP", 2], ["Gil", 1270]], "rpgclassics-bestiary-t-z"),
    steals: [sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]), enemyLoot("uncommon", null, "Nothing"), sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-t-z"])],
    drops: [enemyLoot("always", null, "Nothing"), sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]), sourcedLoot("uncommon", "game-item.echo-screen", [enemyListSourceId, "rpgclassics-bestiary-t-z"]), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
      sourcedFact("elemental-weakness", "Fire and Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
      enemyFact("elemental-resistance", "Ice damage halved; Earth nullified"),
      sourcedFact("attack", "Body Ram, Blizzaga, and Freeze", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
    ],
    blueMagic: [{ name: "Aqua Breath", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Fire or Wind and prepare for Freeze", detail: "Fire and Wind exploit its weaknesses. Body Ram and Blizzaga can deal heavy damage, while Freeze can disable one character. Quina can learn Aqua Breath with Eat.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-v"] }],
    routeObjectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    notes: ["RPGClassics cross-checks the stats, Aqua Breath, weaknesses, and loot. It lists Mitmakis Ice Field; GameFAQs includes this form in the Disc IV Lost Continent roster. Keep it distinct from the Red Vepal at Mount Gulug."],
  }, "rpgclassics-bestiary-t-z"),
  disc4WorldMapEnemy({
    id: "enemy.mistodon-b",
    name: "Mistodon [B]",
    encounterIds: [],
    stats: disc4WorldMapStats([["level", 56], ["HP", 11434], ["MP", 2301], ["EXP", 24276], ["AP", 2], ["Gil", 2023]], "rpgclassics-kraken-bestiary", "ffsky-monster-encyclopedia-m"),
    steals: [sourcedLoot("common", "game-item.ore", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), sourcedLoot("common", "game-item.peridot", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "Undead", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-weakness", "Fire and Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-resistance", "Shadow damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
    ],
    blueMagic: [{ name: "Angel's Snack", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [disc4WorldMapBlueMagicObjectiveId] }],
    strategies: [{ title: "Exploit its Undead nature", detail: "Fire, Holy, and curative effects exploit this form's listed profile. Quina can learn Angel's Snack with Eat if the skill is still missing.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-m", "ffonline-enemies-k-o"] }],
    routeObjectiveIds: [disc4WorldMapBlueMagicObjectiveId],
    notes: ["This Disc IV version is distinct from Mistodon [A] at the Disc II Iifa Tree return. GameFAQs and RPGClassics agree on its core stats and listed loot. Do not copy the older version's attack profile onto Mistodon [B]; the inspected Disc IV enemy table does not provide one."],
  }, "rpgclassics-kraken-bestiary"),
];

const localEnemyRecords: EnemyRecord[] = [
  localEnemy({
    id: "enemy.grenade",
    name: "Grenade",
    encounterIds: ["encounter.mount-gulug.common-pool"],
    stats: [
      ...crossCheckedStats([["level", 36], ["HP", 4685], ["MP", 1240], ["EXP", 7459]], [enemyListSourceId, "ffwiki-grenade-ix"]),
      ...enemyStats([["AP", 2]]),
      ...crossCheckedStats([["Gil", 1336]], [enemyListSourceId, "ffwiki-grenade-ix"]),
    ],
    steals: [sourcedLoot("common", "game-item.ore", [enemyListSourceId, "ffwiki-grenade-ix"]), sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "ffwiki-grenade-ix"]), sourcedLoot("semi-rare", null, [enemyListSourceId, "ffwiki-grenade-ix"], "Nothing"), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "ffwiki-grenade-ix"])],
    drops: [sourcedLoot("always", null, [enemyListSourceId, "ffwiki-grenade-ix"], "Nothing"), sourcedLoot("common", "game-item.peridot", [enemyListSourceId, "ffwiki-grenade-ix"]), sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-grenade-ix"]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "ffwiki-grenade-ix"])],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-weakness", "Ice and Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-resistance", "Earth nullified; Fire damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      enemyFact("attack", "Firaga, Flame, and Canon", "Flame removes about 20% of each target's maximum HP; Canon halves current HP."),
    ],
    blueMagic: [quinaSkill("Mustard Bomb")],
    strategies: [{ title: "Exploit its elemental weaknesses", detail: "Ice and Wind attacks are effective. Quina can learn Mustard Bomb with Eat.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"] }],
    routeObjectiveIds: [],
    notes: ["Grenade appears in the common Mount Gulug random pool. Final Fantasy Wiki corroborates Level, HP, MP, EXP, Gil, and all six item-bearing loot slots while printing a 2–3 AP range; GameFAQs' exact 2 AP remains single-source."],
  }, ["ffwiki-grenade-ix"]),
  localEnemy({
    id: "enemy.vepal-red",
    name: "Vepal (Red)",
    encounterIds: ["encounter.mount-gulug.common-pool"],
    stats: [
      ...crossCheckedStats([["level", 35], ["HP", 4022], ["MP", 1214], ["EXP", 6933]], [enemyListSourceId, "ffwiki-vepal"]),
      ...enemyStats([["AP", 2]]),
      ...crossCheckedStats([["Gil", 1326]], [enemyListSourceId, "ffwiki-vepal"]),
    ],
    steals: [sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "ffwiki-vepal"]), sourcedLoot("uncommon", null, [enemyListSourceId, "ffwiki-vepal"], "Nothing"), sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "ffwiki-vepal"]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "ffwiki-vepal"])],
    drops: [sourcedLoot("always", null, [enemyListSourceId, "ffwiki-vepal"], "Nothing"), sourcedLoot("common", "game-item.topaz", [enemyListSourceId, "ffwiki-vepal"]), sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-vepal"]), sourcedLoot("rare", null, [enemyListSourceId, "ffwiki-vepal"], "Nothing")],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
      sourcedFact("elemental-weakness", "Ice and Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
      enemyFact("elemental-resistance", "Fire resisted; Earth nullified"),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
      enemyFact("attack", "Lava Gun, Mustard Bomb, Blizzaga, Twister, and Scorch", "Lava Gun deals heavy Fire-elemental physical damage; Mustard Bomb inflicts Heat. Scorch can nullify elemental damage."),
    ],
    blueMagic: [quinaSkill("Mustard Bomb")],
    strategies: [{ title: "Use Ice or Wind damage", detail: "Both elements exploit Vepal's weaknesses. Quina can learn Mustard Bomb with Eat.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"] }],
    routeObjectiveIds: [],
    notes: ["Vepal (Red) is the Mount Gulug form, not Vepal (Green). Final Fantasy Wiki corroborates Level, HP, MP, EXP, Gil, and all five item-bearing loot slots while printing a 2–3 AP range; exact 2 AP remains single-source."],
  }, ["ffwiki-vepal"]),
  localEnemy({
    id: "enemy.worm-hydra",
    name: "Worm Hydra",
    encounterIds: ["encounter.mount-gulug.building-pool"],
    stats: [
      ...crossCheckedStats([["level", 37], ["MP", 1268], ["EXP", 8010], ["AP", 3], ["Gil", 1345]], [enemyListSourceId, "ffwiki-worm-hydra"]),
      { field: "HP", value: 4846, sourceIds: [enemyListSourceId, "jegged-mount-gulug", "ffwiki-worm-hydra"], verification: "disputed" },
      { field: "HP", value: 4486, sourceIds: ["gamefaqs-lost-continent-71891"], verification: "disputed" },
    ],
    steals: [sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "ffwiki-worm-hydra"]), sourcedLoot("uncommon", "game-item.antidote", [enemyListSourceId, "ffwiki-worm-hydra"]), sourcedLoot("semi-rare", null, [enemyListSourceId, "ffwiki-worm-hydra"], "Nothing"), sourcedLoot("rare", null, [enemyListSourceId, "ffwiki-worm-hydra"], "Nothing")],
    drops: [sourcedLoot("always", null, [enemyListSourceId, "ffwiki-worm-hydra"], "Nothing"), sourcedLoot("common", null, [enemyListSourceId, "ffwiki-worm-hydra"], "Nothing"), sourcedLoot("uncommon", null, [enemyListSourceId, "ffwiki-worm-hydra"], "Nothing"), sourcedLoot("rare", null, [enemyListSourceId, "ffwiki-worm-hydra"], "Nothing")],
    facts: [
      sourcedFact("type", "Dragon", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("elemental-resistance", "Fire damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("attack", "Venom Breath, Cold Breath, Flame, Aero Breath, and Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-w"], "Venom Breath can inflict Venom; Cold Breath can inflict Freeze. Flame, Aero Breath, and Lightning each deal damage based on a portion of maximum HP."),
    ],
    blueMagic: [quinaSkill("Bad Breath")],
    strategies: [{ title: "Prepare for status and percentage damage", detail: "Antibody helps against Venom, Body Temp against Freeze, and Ice attacks exploit its weakness. Quina can learn Bad Breath with Eat.", sourceIds: [enemyListSourceId, "gamefaqs-lost-continent-71891", "gamefaqs-abilities-71891"] }],
    routeObjectiveIds: [],
    notes: ["HP is disputed: the GameFAQs enemy table, Jegged, and Final Fantasy Wiki list 4,846, while the GameFAQs Lost Continent walkthrough lists 4,486. Final Fantasy Wiki corroborates all remaining stats, both item-bearing steals, and the no-drop table. It appears only inside the Mount Gulug buildings in the documented local pool."],
  }, ["ffwiki-worm-hydra"]),
  localEnemy({
    id: "enemy.wraith-blue",
    name: "Wraith (Blue)",
    encounterIds: ["encounter.mount-gulug.outside-pool"],
    stats: crossCheckedStats([["level", 36], ["HP", 4686], ["MP", 1239], ["EXP", 8950], ["AP", 2], ["Gil", 1654]], [enemyListSourceId, "ffwiki-wraith-ix"]),
    steals: [sourcedLoot("common", "game-item.ore", [enemyListSourceId, "ffwiki-wraith-ix"]), sourcedLoot("uncommon", null, [enemyListSourceId, "ffwiki-wraith-ix"], "Nothing"), sourcedLoot("semi-rare", null, [enemyListSourceId, "ffwiki-wraith-ix"], "Nothing"), sourcedLoot("rare", null, [enemyListSourceId, "ffwiki-wraith-ix"], "Nothing")],
    drops: [sourcedLoot("always", "game-item.opal", [enemyListSourceId, "ffwiki-wraith-ix"]), sourcedLoot("common", null, [enemyListSourceId, "ffwiki-wraith-ix"], "Nothing"), sourcedLoot("uncommon", "game-item.echo-screen", [enemyListSourceId, "ffwiki-wraith-ix"]), sourcedLoot("rare", null, [enemyListSourceId, "ffwiki-wraith-ix"], "Nothing")],
    facts: [
      sourcedFact("type", "Aerial and Undead", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("elemental-weakness", "Fire, Wind, and Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("elemental-resistance", "Earth nullified; Ice and Shadow damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("attack", "Devil's Candle, Blizzaga, and Doom", [enemyListSourceId, "ffsky-monster-encyclopedia-w"], "Devil's Candle can inflict Freeze; Doom applies the Doom status."),
    ],
    blueMagic: [quinaSkill("Frost")],
    strategies: [{ title: "Use its Undead weakness", detail: "Healing effects and Fire attacks are especially effective. Quina can learn Frost with Eat.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"] }],
    routeObjectiveIds: [],
    notes: ["Both Wraith colors are listed outside the buildings. Final Fantasy Wiki independently corroborates all six Blue-form core stats and all three item-bearing loot slots."],
  }, ["ffwiki-wraith-ix"]),
  localEnemy({
    id: "enemy.wraith-red",
    name: "Wraith (Red)",
    encounterIds: ["encounter.mount-gulug.outside-pool"],
    stats: crossCheckedStats([["level", 37], ["HP", 4846], ["MP", 1268], ["EXP", 8010], ["AP", 2], ["Gil", 1345]], [enemyListSourceId, "ffwiki-wraith-ix"]),
    steals: [sourcedLoot("common", "game-item.topaz", [enemyListSourceId, "ffwiki-wraith-ix"]), sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "ffwiki-wraith-ix"]), sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "ffwiki-wraith-ix"]), sourcedLoot("rare", null, [enemyListSourceId, "ffwiki-wraith-ix"], "Nothing")],
    drops: [sourcedLoot("always", null, [enemyListSourceId, "ffwiki-wraith-ix"], "Nothing"), sourcedLoot("common", "game-item.topaz", [enemyListSourceId, "ffwiki-wraith-ix"]), sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "ffwiki-wraith-ix"]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "ffwiki-wraith-ix"])],
    facts: [
      sourcedFact("type", "Aerial and Undead", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("elemental-weakness", "Ice, Wind, and Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("elemental-resistance", "Earth nullified; Fire and Shadow damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("attack", "Devil's Candle, Firaga, and Doom", [enemyListSourceId, "ffsky-monster-encyclopedia-w"], "Devil's Candle can inflict Heat; Doom applies the Doom status."),
    ],
    blueMagic: [quinaSkill("Mustard Bomb")],
    strategies: [{ title: "Use Ice, Wind, or healing", detail: "Its Undead nature makes healing effective; Ice and Wind are listed weaknesses. Quina can learn Mustard Bomb with Eat.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"] }],
    routeObjectiveIds: [],
    notes: ["Wraith (Red) is one of two color variants outside the buildings. Final Fantasy Wiki independently corroborates all six Red-form core stats and all six item-bearing loot slots."],
  }, ["ffwiki-wraith-ix"]),
];

function pandemoniumMover(id: string, name: string, hp: number, mp: number): EnemyRecord {
  const isMiddle = id === "enemy.mover-middle";
  const isLeft = id === "enemy.mover-left";
  const wikiHp = isMiddle ? 7352 : isLeft ? 7353 : 3268;
  const cour89ComponentSource = "cour89-mover-components";
  const stats = [
    ...crossCheckedStats([["level", 52], ["MP", mp], ["AP", 3]], [enemyListSourceId, "ffwiki-mover-ix"]),
    ...(hp === wikiHp
      ? crossCheckedStats([["HP", hp]], [enemyListSourceId, "ffwiki-mover-ix"])
      : [
          { field: "HP" as const, value: hp, sourceIds: [enemyListSourceId, cour89ComponentSource], verification: "disputed" as const },
          { field: "HP" as const, value: wikiHp, sourceIds: ["ffwiki-mover-ix", ...(isMiddle ? ["opatil-enemies-list-5"] : []), ...(!isLeft ? ["ffsky-monster-encyclopedia-m"] : [])], verification: "disputed" as const },
        ]),
    ...(isMiddle
      ? crossCheckedStats([["EXP", 23801], ["Gil", 2300]], [enemyListSourceId, "ffwiki-mover-ix"])
      : [
          { field: "EXP" as const, value: 23801, sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-m"], verification: "disputed" as const },
          { field: "EXP" as const, value: 0, sourceIds: ["ffwiki-mover-ix", cour89ComponentSource], verification: "disputed" as const },
          { field: "Gil" as const, value: 2300, sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-m"], verification: "disputed" as const },
          { field: "Gil" as const, value: 0, sourceIds: ["ffwiki-mover-ix", cour89ComponentSource], verification: "disputed" as const },
        ]),
  ];
  return pandemoniumEnemy({
    id,
    name,
    encounterIds: ["encounter.pandemonium.mover-trio"],
    stats,
    steals: [sourcedLoot("common", "game-item.opal", [enemyListSourceId, ...(isMiddle ? ["ffwiki-mover-ix"] : [])]), sourcedLoot("uncommon", "game-item.vaccine", [enemyListSourceId, ...(isMiddle ? ["ffwiki-mover-ix"] : [])]), sourcedLoot("semi-rare", "game-item.tent", [enemyListSourceId, ...(isMiddle ? ["ffwiki-mover-ix"] : [])]), sourcedLoot("rare", null, [enemyListSourceId, ...(isMiddle ? ["ffwiki-mover-ix"] : [])], "Nothing")],
    drops: [sourcedLoot("always", "game-item.opal", [enemyListSourceId, ...(isMiddle ? ["ffwiki-mover-ix"] : [])]), sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, ...(isMiddle ? ["ffwiki-mover-ix"] : [])]), sourcedLoot("uncommon", "game-item.vaccine", [enemyListSourceId, ...(isMiddle ? ["ffwiki-mover-ix"] : [])]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, ...(isMiddle ? ["ffwiki-mover-ix"] : [])])],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-weakness", "Fire, Ice, Lightning, Wind, Water, Holy, and Shadow", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-resistance", "Earth nullified", [enemyListSourceId, "jegged-bestiary-mover", "cavesofnarshe-enemies", ...(isLeft ? ["ffsky-monster-encyclopedia-m"] : [])]),
      sourcedFact("attack", "Virus Combo", [enemyListSourceId, "ffwiki-mover-ix", "jegged-bestiary-mover"], "With two Movers alive, this attack inflicts Virus."),
      sourcedFact("attack", "Delta Attack", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "With all three Movers alive, this attack can inflict KO."),
      sourcedFact("attack", "Firaga", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Heavy Fire-elemental damage."),
    ],
    blueMagic: [],
    strategies: [{ title: "Break the trio before it can coordinate", detail: "Two living Movers can use Virus Combo; all three can use Delta Attack. Their broad elemental weaknesses make area attacks effective, while Earth damage is nullified.", sourceIds: [enemyListSourceId, "ffwiki-mover-ix"] }],
    routeObjectiveIds: [],
    notes: ["GameFAQs and Final Fantasy Wiki record Left, Middle, and Right separately. Final Fantasy Wiki corroborates Middle's seven item-bearing slots but lists no loot for Left/Right, conflicting with GameFAQs' shared tables. HP and Left/Right reward conflicts also remain source-scoped."],
  }, [...pandemoniumEnemySources, "ffwiki-mover-ix"]);
}

const pandemoniumEnemyRecords: EnemyRecord[] = [
  pandemoniumEnemy({
    id: "enemy.abadon-b",
    name: "Abadon [B]",
    encounterIds: ["encounter.pandemonium.random-pool"],
    stats: crossCheckedStats([["level", 58], ["HP", 12658], ["MP", 2479], ["EXP", 32073], ["AP", 4], ["Gil", 2604]], [enemyListSourceId, "rpgclassics-bestiary-a-c", "elitegrindlab-pandemonium", "ffwiki-abadon"]),
    steals: [sourcedLoot("common", "game-item.garnet", [enemyListSourceId, "rpgclassics-bestiary-a-c"]), sourcedLoot("uncommon", "game-item.vaccine", [enemyListSourceId, "rpgclassics-bestiary-a-c"]), sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "rpgclassics-bestiary-a-c"]), sourcedLoot("rare", "game-item.phoenix-pinion", [enemyListSourceId, "rpgclassics-bestiary-a-c"])],
    drops: [enemyLoot("always", null, "Nothing"), sourcedLoot("common", "game-item.garnet", [enemyListSourceId, "rpgclassics-bestiary-a-c"]), sourcedLoot("uncommon", "game-item.vaccine", [enemyListSourceId, "rpgclassics-bestiary-a-c"]), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "Aerial and Bug", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-weakness", "Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-resistance", "Earth nullified", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "High Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Party-wide attack."),
      sourcedFact("attack", "Virus Fly", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Can inflict Virus."),
      sourcedFact("attack", "Thundaga and Blade", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Thundaga is elemental damage; Blade targets one character."),
    ],
    blueMagic: [pandemoniumBlueMagic("Twister", [enemyListSourceId, "gamefaqs-portal-to-another-world-71891", "flactem-pandemonium"])],
    strategies: [{ title: "Learn Twister here if needed", detail: "Quina can Eat the repeatable Abadon [B]. The scripted Abadon is a separate encounter and is not listed as this Blue Magic source.", sourceIds: [enemyListSourceId, "flactem-pandemonium"] }],
    routeObjectiveIds: [pandemoniumBlueMagicObjectiveId],
    notes: ["The enemy list labels this random form Abadon [B]. It has different stats and loot from the level-54 scripted Abadon fought earlier in the area. RPGClassics separately lists the level-58 form and reports its Garnet/Vaccine drops plus Garnet/Vaccine/Phoenix Pinion steals without slot tiers; GameFAQs assigns those slots, including the separate Semi-Rare and Rare Phoenix Pinion slots."],
  }, [...pandemoniumEnemySources, "rpgclassics-bestiary-a-c", "ffwiki-abadon"]),
  pandemoniumEnemy({
    id: "enemy.malboro-pandemonium",
    name: "Malboro",
    encounterIds: ["encounter.pandemonium.random-pool"],
    stats: crossCheckedStats([["level", 57], ["HP", 11687], ["MP", 2334], ["EXP", 30579], ["AP", 3], ["Gil", 2572]], [enemyListSourceId, "rpgclassics-kraken-bestiary", "ffwiki-malboro-ix"]),
    steals: [sourcedLoot("common", "game-item.ore", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), sourcedLoot("uncommon", "game-item.vaccine", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [sourcedLoot("always", "game-item.ore", [enemyListSourceId, "rpgclassics-kraken-bestiary"]), enemyLoot("common", null, "Nothing"), enemyLoot("uncommon", null, "Nothing"), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-kraken-bestiary"])],
    facts: [
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("attack", "Bad Breath", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Malboro's signature attack can inflict multiple status effects."),
      sourcedFact("attack", "Virus Tentacle", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Inflicts Virus."),
      sourcedFact("attack", "Absorb and Osmose", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Drains HP or MP."),
    ],
    blueMagic: [pandemoniumBlueMagic("Bad Breath", [enemyListSourceId, "gamefaqs-portal-to-another-world-71891", "flactem-pandemonium"])],
    strategies: [{ title: "Disable it or finish quickly", detail: "Bad Breath and Virus Tentacle can disrupt the party. The source lists many status vulnerabilities; strong offense limits the number of turns it gets.", sourceIds: [enemyListSourceId, "ffonline-enemies-k-o"] }],
    routeObjectiveIds: [pandemoniumBlueMagicObjectiveId],
    notes: ["GameFAQs lists Ore and Vaccine steals plus Ore and Ether drops; its enemy table supplies the slot tiers. RPGClassics' H–M bestiary independently lists the same items and places Malboro in Pandemonium and various Disc IV locations, without assigning item tiers. GameFAQs gives no creature type or elemental weakness/resistance for this entry."],
  }, [...pandemoniumEnemySources, "rpgclassics-kraken-bestiary", "ffwiki-malboro-ix"]),
  pandemoniumEnemy({
    id: "enemy.shell-dragon-b",
    name: "Shell Dragon [B]",
    encounterIds: ["encounter.pandemonium.random-pool"],
    stats: crossCheckedStats([["level", 58], ["HP", 12661], ["MP", 2482], ["EXP", 32073], ["AP", 4], ["Gil", 2588]], [enemyListSourceId, "ffwiki-shell-dragon"]),
    steals: [enemyLoot("common", "game-item.hi-potion"), enemyLoot("uncommon", "game-item.vaccine"), enemyLoot("semi-rare", "game-item.tent"), enemyLoot("rare", "game-item.phoenix-pinion")],
    drops: [enemyLoot("always", "game-item.ore"), enemyLoot("common", "game-item.topaz"), enemyLoot("uncommon", null, "Nothing"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "Dragon", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Smash", [enemyListSourceId, "ffsky-monster-encyclopedia-s"], "Reduces one target to 1 HP."),
      sourcedFact("attack", "Earth Shake", [enemyListSourceId, "ffsky-monster-encyclopedia-s"], "Heavy Earth-elemental damage; Quina can learn it with Eat."),
      sourcedFact("attack", "Snort", [enemyListSourceId, "ffsky-monster-encyclopedia-s"], "Can eject one character from battle."),
      sourcedFact("attack", "Charge", [enemyListSourceId, "ffsky-monster-encyclopedia-s"], "Heavy physical damage."),
    ],
    blueMagic: [pandemoniumBlueMagic("Earth Shake", [enemyListSourceId, "gamefaqs-portal-to-another-world-71891", "flactem-pandemonium"])],
    strategies: [{ title: "Protect against its strongest attacks", detail: "Ice exploits its weakness. Prepare healing for Smash, and defend against Earth Shake; status attacks can also subdue it.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-s", "ffonline-enemies-p-s"] }],
    routeObjectiveIds: [pandemoniumBlueMagicObjectiveId],
    notes: ["This repeatable random form is listed separately from the fixed Shell Dragon story fight."],
  }, [...pandemoniumEnemySources, "ffwiki-shell-dragon"]),
  pandemoniumMover("enemy.mover-left", "Mover [Left]", 7353, 2062),
  pandemoniumMover("enemy.mover-middle", "Mover [Middle]", 7353, 2064),
  pandemoniumMover("enemy.mover-right", "Mover [Right]", 3677, 2065),
  pandemoniumBoss({
    id: "enemy.amdusias-fixed",
    name: "Amdusias",
    encounterIds: ["encounter.pandemonium.fixed-amdusias"],
    stats: [
      { field: "level", value: 54, sourceIds: ["gamefaqs-portal-to-another-world-71891", "ffwiki-amdusias", "cour89-amdusias-pandemonium"], verification: "disputed" },
      { field: "level", value: 42, sourceIds: ["jegged-pandemonium"], verification: "disputed" },
      { field: "HP", value: 10926, sourceIds: ["gamefaqs-portal-to-another-world-71891", "cour89-amdusias-pandemonium"], verification: "disputed" },
      { field: "HP", value: 20926, sourceIds: ["jegged-pandemonium", "elitegrindlab-pandemonium", "ffwiki-amdusias"], verification: "disputed" },
      ...crossCheckedStats([["MP", 9282], ["EXP", 26376], ["AP", 3], ["Gil", 2316]], ["gamefaqs-portal-to-another-world-71891", "ffwiki-amdusias"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.tent", ["gamefaqs-portal-to-another-world-71891", "ffwiki-amdusias"]),
      sourcedLoot("uncommon", "game-item.ether", ["gamefaqs-portal-to-another-world-71891", "ffwiki-amdusias"]),
      sourcedLoot("semi-rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-amdusias"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-amdusias"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.ether", ["gamefaqs-portal-to-another-world-71891", "ffwiki-amdusias"]),
      sourcedLoot("common", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-amdusias"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-amdusias"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-amdusias"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Aerial and Demon", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-weakness", "Wind", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-resistance", "Earth nullified", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Bio, Thundara, and Horn", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-a"], "Bio and Thundara are magic attacks; Horn is physical."),
    ],
    blueMagic: [],
    strategies: [{ title: "Stay alive until allies arrive", detail: "Zidane starts alone. Heal or defend until Freya and Amarant join, then use Jump and focused attacks.", sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium"] }],
    preparationGuidance: {
      levelRationale: "GameFAQs lists Level 54 and 10,926 HP for this encounter; Jegged lists Level 42 and 20,926 HP, and EliteGrindLab also reports 20,926 HP. These disputed enemy figures are not party-level targets; keep them source-scoped rather than treating either profile as a recommendation.",
      difficultyAssessment: "GameFAQs and Jegged describe the fight as manageable but caution that Zidane begins alone. The opening can be more demanding if Zidane is poorly equipped or injured; the sources provide no level threshold.",
      optionalGrinding: "No reviewed source gives an Amdusias-specific party-level or grind target. EliteGrindLab describes Pandemonium grinding as optional; prepare in Bran Bal because the fixed fights run consecutively without an equipment-change break.",
      setupAdvice: "Before entering Pandemonium, heal and check Zidane's equipment and healing items in Bran Bal; the forced sequence does not offer an equipment-change break between fights. As optional defense, consider Lightning reduction against Thundara and Antibody against Bio; this combines GameFAQs' general Pandemonium equipment advice with Amdusias' listed attacks. Zidane begins alone, so defend or heal as needed until Freya and Amarant join. Then Freya can Jump, Zidane can attack, and Amarant can use support or attack. Amdusias is weak to Wind and nullifies Earth. If you choose to steal, keep the source disagreement visible: GameFAQs assigns Common Tent/Uncommon Ether, while Jegged reverses those items; no slot label or attempt count is normalized. The next fixed fight begins immediately after victory.",
      confidence: "partial",
      sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium"],
    },
    routeObjectiveIds: [pandemoniumClimaxObjectiveId],
    notes: ["GameFAQs lists Level 54 and 10,926 HP; Final Fantasy Wiki lists Level 54, 20,926 HP, 9,282 MP, 26,376 EXP, 3 AP, and 2,316 Gil (separately placing Level 42 on the Treno arena form); Jegged lists Level 42 and 20,926 HP; EliteGrindLab also lists 20,926 HP. GameFAQs and Final Fantasy Wiki place Tent before Ether in steals while Jegged reverses them. These source-specific differences are preserved without selecting a level, HP value, or steal-slot mapping as settled."],
  }, [], [], [...pandemoniumEnemySources, "ffwiki-amdusias"]),
  pandemoniumBoss({
    id: "enemy.abadon-fixed",
    name: "Abadon (fixed fight)",
    encounterIds: ["encounter.pandemonium.fixed-abadon"],
    stats: [
      { field: "level", value: 54, sourceIds: ["gamefaqs-portal-to-another-world-71891", "ffwiki-abadon"], verification: "disputed" },
      { field: "level", value: 58, sourceIds: ["jegged-pandemonium", "elitegrindlab-pandemonium"], verification: "disputed" },
      { field: "HP", value: 10926, sourceIds: ["gamefaqs-portal-to-another-world-71891", "gamefaqs-pandemonium-79143", "ffwiki-abadon"], verification: "disputed" },
      { field: "HP", value: 12658, sourceIds: ["jegged-pandemonium", "elitegrindlab-pandemonium"], verification: "disputed" },
      ...crossCheckedStats([["MP", 9383], ["EXP", 26376], ["AP", 4], ["Gil", 2348]], ["gamefaqs-portal-to-another-world-71891", "ffwiki-abadon"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.vaccine", ["gamefaqs-portal-to-another-world-71891", "ffwiki-abadon"]),
      sourcedLoot("uncommon", "game-item.ether", ["gamefaqs-portal-to-another-world-71891", "ffwiki-abadon"]),
      sourcedLoot("semi-rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-abadon"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-abadon"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.ether", ["gamefaqs-portal-to-another-world-71891", "ffwiki-abadon"]),
      sourcedLoot("common", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-abadon"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-abadon"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-abadon"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Aerial and Bug", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-weakness", "Wind", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-resistance", "Earth nullified", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Blade, High Wind, and Thundaga", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-a"], "Blade targets one character; High Wind hits the party."),
    ],
    blueMagic: [],
    strategies: [{ title: "Survive the two-turn opening", detail: "Steiner and Quina begin the fight; defend and heal as needed while watching for High Wind, then attack with Zidane when he joins after Abadon's second turn. Quina can use White Wind or Mighty Guard if learned. The scripted form cannot be eaten for Twister; that skill comes from a random Abadon or Red Dragon.", sourceIds: ["gamefaqs-portal-to-another-world-71891", "gamefaqs-pandemonium-79143", "flactem-pandemonium"] }],
    preparationGuidance: {
      levelRationale: "GameFAQs' story walkthrough lists Level 54 and 10,926 HP for the fixed encounter; a separate GameFAQs battle guide also reports 10,926 HP. Jegged and EliteGrindLab print Level 58 and 12,658 HP under the boss entry, matching the separate random Abadon [B] record; the scripted-fight identity remains unresolved. None of these figures is a party-level target.",
      difficultyAssessment: "GameFAQs describes the fight as easier than Amdusias, but warns that High Wind damages the whole party heavily. Steiner and Quina have only the opening turns before Zidane joins, so keep them alive through that phase.",
      optionalGrinding: "No reviewed route sets an Abadon-specific party-level target. EliteGrindLab describes extra Pandemonium encounters as optional grinding, not a requirement for this scripted fight.",
      setupAdvice: "Before leaving Bran Bal, consider Coral Rings on Steiner and Quina to absorb Thundaga if available; the forced sequence offers no equipment-change break. Steiner and Quina start together. Defend for the first two enemy turns and heal as needed; High Wind hits the entire party hard, so avoid risking a KO to steal Vaccine or Ether. Zidane joins after Abadon's second turn; then use his attacks while Quina supports with White Wind or Mighty Guard if learned. If earning EXP/AP on all three matters, try to keep everyone alive without taking dangerous extra turns. Abadon is weak to Wind and nullifies Earth. Quina cannot Eat this scripted form for Twister; that opportunity is from a random Abadon or Red Dragon. GameFAQs lists Vaccine and Ether steals, but its strategy guide says they are not worth the risk; the next fixed Shell Dragon fight follows immediately.",
      confidence: "partial",
      sourceIds: ["gamefaqs-portal-to-another-world-71891", "gamefaqs-pandemonium-79143", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"],
    },
    routeObjectiveIds: [pandemoniumClimaxObjectiveId],
    notes: ["GameFAQs 71891 and Final Fantasy Wiki list the scripted boss fight at Level 54, 10,926 HP, 9,383 MP, 26,376 EXP, 4 AP, and 2,348 Gil (GameFAQs 79143 also reports 10,926 HP), while Final Fantasy Wiki separately lists random-encounter Abadon at Level 58 and 12,658 HP. Jegged and EliteGrindLab print Level 58 and 12,658 HP under the boss entry, matching the separate random Abadon [B]. Preserve both records and claims without substituting random-encounter stats into the fixed profile."],
  }, [], [], [...pandemoniumEnemySources, "ffwiki-abadon"]),
  pandemoniumBoss({
    id: "enemy.shell-dragon-fixed",
    name: "Shell Dragon (fixed fight)",
    encounterIds: ["encounter.pandemonium.fixed-shell-dragon"],
    stats: [
      ...crossCheckedStats([["level", 54], ["MP", 9335], ["EXP", 26376], ["AP", 4], ["Gil", 2332]], ["gamefaqs-portal-to-another-world-71891", "ffwiki-shell-dragon"]),
      { field: "HP", value: 10921, sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "ffwiki-shell-dragon"], verification: "disputed" },
      { field: "HP", value: 12500, sourceIds: ["gamefaqs-pandemonium-29957"], verification: "disputed" },
      { field: "HP", value: 20921, sourceIds: ["elitegrindlab-pandemonium"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.phoenix-down", ["gamefaqs-portal-to-another-world-71891", "rpgclassics-bestiary-n-s", "ffwiki-shell-dragon"]),
      sourcedLoot("uncommon", "game-item.elixir", ["gamefaqs-portal-to-another-world-71891", "rpgclassics-bestiary-n-s", "ffwiki-shell-dragon"]),
      sourcedLoot("semi-rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-shell-dragon"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-shell-dragon"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.elixir", ["gamefaqs-portal-to-another-world-71891", "ffwiki-shell-dragon"]),
      sourcedLoot("common", "game-item.hi-potion", ["gamefaqs-portal-to-another-world-71891", "ffwiki-shell-dragon"]),
      sourcedLoot("uncommon", "game-item.vaccine", ["gamefaqs-portal-to-another-world-71891", "rpgclassics-bestiary-n-s", "ffwiki-shell-dragon"]),
      sourcedLoot("rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-shell-dragon"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Dragon", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-weakness", "Ice", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Smash", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"], "Reduces one target to 1 HP."),
      sourcedFact("attack", "Earth Shake", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"], "Heavy Earth-elemental damage."),
      sourcedFact("attack", "Charge", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"], "Physical damage."),
    ],
    blueMagic: [],
    strategies: [{ title: "Survive the solo opening", detail: "Zidane begins alone. Once Dagger joins, use Float to prevent Earth Shake or equip Earth-absorbing protection, and heal promptly after Smash leaves a character at 1 HP. The fixed party is Zidane and Dagger, so Quina cannot use Eat in this encounter.", sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "gamefaqs-pandemonium-29957"] }],
    preparationGuidance: {
      levelRationale: "The older GameFAQs walkthrough suggests Zidane Level 42 and Dagger around Level 35, while listing that route's party at Levels 44 and 35; treat those as an optional, source-specific benchmark, not a requirement. The enemy Level 54 is a separate stat. No newer reviewed route sets a party-level target.",
      difficultyAssessment: "The older GameFAQs route calls Shell Dragon Semi-Hard and recommends Auto-Potion and Auto-Regen; newer routes emphasize surviving until Dagger joins. Zidane starts alone, and Smash can leave him at 1 HP.",
      optionalGrinding: "No reviewed route makes grinding mandatory. Andrew_Testa's older single-source suggestion of Zidane Level 42 and Dagger around Level 35 is an optional route benchmark, not a verified minimum or general party target.",
      setupAdvice: "Prepare in Bran Bal because the fixed fights continue without an equipment-change break. Check Zidane's HP and healing options before entering: the older GameFAQs route recommends Auto-Potion with Hi-Potions and Auto-Regen as optional defenses. Zidane begins alone; that route says Dagger joins after the third turn and heals after Smash, while other sources describe her arrival without fixing the turn. Once she joins, cast Float on both characters to prevent Earth Shake. As an alternative, the older route says Feather Boots absorb Earth Shake; if relying on absorption, do not enable Auto-Float. Heal promptly after Smash reduces a target to 1 HP, and use Ice damage against the dragon's weakness. The older route's Zidane 42/Dagger 35 suggestion is not a requirement. HP reports conflict: GameFAQs 71891 and Jegged list 10,921, Andrew_Testa lists 12,500, and EliteGrindLab lists 20,921.",
      confidence: "partial",
      sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium", "gamefaqs-pandemonium-29957"],
    },
    routeObjectiveIds: [pandemoniumClimaxObjectiveId],
    notes: ["GameFAQs 71891, Jegged, and Final Fantasy Wiki list the scripted boss at 10,921 HP; Andrew_Testa lists 12,500 and EliteGrindLab lists 20,921, so all three HP figures remain disputed. Final Fantasy Wiki separately lists random Shell Dragon at Level 58/12,661 HP. The structured fixed-fight item slots follow GameFAQs 71891 and are independently corroborated by Final Fantasy Wiki; Jegged agrees on the steals but assigns the drops to different tiers, Andrew_Testa lists a different steal table and later says there is nothing worth stealing, and RPGClassics lists identities without tiers. Keep these reports separate; no item rates are inferred. The fixed roster is Zidane and Dagger; Quina is absent and cannot Eat this version. The repeatable random Shell Dragon [B] is the documented Earth Shake teacher."],
  }, [], [], [...pandemoniumEnemySources, "gamefaqs-pandemonium-29957", "rpgclassics-bestiary-n-s", "ffwiki-shell-dragon"]),
  pandemoniumBoss({
    id: "enemy.silver-dragon",
    name: "Silver Dragon",
    encounterIds: ["encounter.pandemonium.silver-dragon"],
    stats: [
      { field: "level", value: 58, sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "ffwiki-silver-dragon"], verification: "cross-checked" },
      ...crossCheckedStats([["MP", 9999], ["EXP", 0], ["AP", 13], ["Gil", 5240]], ["gamefaqs-portal-to-another-world-71891", "ffwiki-silver-dragon"]),
      { field: "HP", value: 24056, sourceIds: ["gamefaqs-portal-to-another-world-71891", "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 24055, sourceIds: ["jegged-pandemonium", "ffwiki-silver-dragon"], verification: "disputed" },
      { field: "HP", value: 34055, sourceIds: ["elitegrindlab-pandemonium", "opatil-bosses-list-2"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.elixir", ["gamefaqs-portal-to-another-world-71891", "ffwiki-silver-dragon"]),
      sourcedLoot("uncommon", "game-item.dragon-mail", ["gamefaqs-portal-to-another-world-71891", "ffwiki-silver-dragon"]),
      sourcedLoot("semi-rare", "game-item.kaiser-knuckles", ["gamefaqs-portal-to-another-world-71891", "ffwiki-silver-dragon"]),
      sourcedLoot("rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-silver-dragon"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.wing-edge", ["gamefaqs-portal-to-another-world-71891", "ffwiki-silver-dragon"]),
      sourcedLoot("common", "game-item.elixir", ["gamefaqs-portal-to-another-world-71891", "ffwiki-silver-dragon"]),
      sourcedLoot("uncommon", "game-item.elixir", ["gamefaqs-portal-to-another-world-71891", "ffwiki-silver-dragon"]),
      sourcedLoot("rare", "game-item.elixir", ["gamefaqs-portal-to-another-world-71891", "ffwiki-silver-dragon"]),
    ],
    facts: [
      sourcedFact("type", "Dragon and Aerial", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-weakness", "Ice and Wind", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-resistance", "Earth nullified", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "Darkness, Silence, Sleep, and Slow", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Twister and Aerial Slash", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"], "Both attacks deal Wind-elemental damage."),
      sourcedFact("attack", "Shockwave and Claw", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-s"], "Physical attacks; Shockwave can hit multiple targets."),
    ],
    blueMagic: [],
    strategies: [{ title: "Prepare Wind protection and attempt every steal", detail: "Wind resistance reduces its strongest attacks. Sleep, Slow, Silence, and Blind can create safer turns for Zidane to steal Dragon Mail and Kaiser Knuckles; Freya's Dragon Killer is an optional damage boost.", sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "flactem-pandemonium"] }],
    preparationGuidance: {
      levelRationale: "GameFAQs and Jegged list Level 58 as Silver Dragon's enemy stat; neither sets a party-level target. HP reports differ: 24,056 from GameFAQs, 24,055 from Jegged, and 34,055 from EliteGrindLab.",
      difficultyAssessment: "Silver Dragon opens a three-boss sequence without a shop or equipment break. Twister and Aerial Slash deal Wind damage, with Shockwave also hitting multiple characters; Wind reduction and the listed status weaknesses can ease the fight.",
      optionalGrinding: "No reviewed route sets a Silver Dragon party-level or grinding target. Use the Mozme save/Tent checkpoint and prepare the selected team and abilities there before starting the consecutive fights.",
      setupAdvice: "At Mozme, save, use a Tent, select the party, and finish equipment and ability setup before entering the no-break Silver Dragon/Garland/Kuja sequence. Wind resistance reduces Twister and Aerial Slash; Locomotion protects against Garland's Stop. Do not equip Auto-Reflect for this sequence: GameFAQs and Jegged warn that Reflect triggers Kuja's Flare Star, although Flactem lists Auto-Reflect among its general setup suggestions. Give Zidane Bandit and Master Thief if learned; use Freya's Dragon Killer and Reis's Wind if she is in the team, or Auto-Regen on another party. Silver Dragon is weak to Ice and Wind and nullifies Earth. Silence, Darkness/Blind, Sleep, and Slow are listed vulnerabilities that can lower risk while Zidane attempts Elixir, Dragon Mail, and Kaiser Knuckles. GameFAQs and Jegged both print Level 58 as the enemy stat, not a party target; their HP figures conflict with EliteGrindLab's report.",
      confidence: "partial",
      sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"],
    },
    routeObjectiveIds: [pandemoniumStealsObjectiveId, pandemoniumClimaxObjectiveId],
    notes: ["HP claims remain disputed: GameFAQs lists 24,056; Jegged and Final Fantasy Wiki list 24,055; EliteGrindLab lists 34,055. Final Fantasy Wiki independently corroborates all other stats and ordered steal/drop identities. The guaranteed Wing Edge drop remains separate from the listed conditional Elixir slots."],
  }, [pandemoniumStealsMissableId], [pandemoniumCutoffId], [...pandemoniumEnemySources, "ffwiki-silver-dragon"]),
  pandemoniumBoss({
    id: "enemy.garland",
    name: "Garland",
    encounterIds: ["encounter.pandemonium.garland"],
    stats: [
      { field: "level", value: 62, sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "ffwiki-garland-boss"], verification: "cross-checked" },
      ...crossCheckedStats([["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-portal-to-another-world-71891", "ffwiki-garland-boss"]),
      { field: "HP", value: 40729, sourceIds: ["gamefaqs-portal-to-another-world-71891", "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 40728, sourceIds: ["jegged-pandemonium", "elitegrindlab-pandemonium", "ffwiki-garland-boss"], verification: "disputed" },
      { field: "HP", value: 50728, sourceIds: ["elitegrindlab-pandemonium", "cavesofnarshe-enemies"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.battle-boots", ["gamefaqs-portal-to-another-world-71891", "ffwiki-garland-boss"]),
      sourcedLoot("uncommon", "game-item.ninja-gear", ["gamefaqs-portal-to-another-world-71891", "ffwiki-garland-boss"]),
      sourcedLoot("semi-rare", "game-item.dark-gear", ["gamefaqs-portal-to-another-world-71891", "ffwiki-garland-boss"]),
      sourcedLoot("rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-garland-boss"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-garland-boss"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-garland-boss"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-garland-boss"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-garland-boss"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-g"]),
      sourcedFact("status-vulnerability", "Darkness, Silence, and Slow", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Flare and Stop", ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "ffwiki-garland-boss"], "Silence prevents his dangerous spell casting; Locomotion blocks Stop."),
      pandemoniumFact("attack", "Wave and Psychokinesis", "Physical attacks; Psychokinesis is unblockable."),
    ],
    blueMagic: [],
    strategies: [{ title: "Silence Garland and keep Locomotion active", detail: "Silence suppresses Flare and Stop; Locomotion blocks Stop if it lands. Darkness and Slow are also listed vulnerabilities. Attempt all three steals before moving to Kuja.", sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"] }],
    preparationGuidance: {
      levelRationale: "GameFAQs and Jegged list Level 62 as Garland's enemy stat; neither sets a party-level target. HP reports conflict: 40,729 from GameFAQs, 40,728 from Jegged, and 50,728 from EliteGrindLab.",
      difficultyAssessment: "Garland is the second fight in the consecutive Silver Dragon/Garland/Kuja sequence. Flare and Stop are his main threats; Silence suppresses both, while Locomotion blocks Stop. He has no listed elemental weakness.",
      optionalGrinding: "EliteGrindLab calls Pandemonium's random encounters a good optional grinding location, but no reviewed source sets a Garland party-level target or says extra battles are required.",
      setupAdvice: "Finish party, equipment, and ability setup with Mozme before the consecutive Silver Dragon/Garland/Kuja fights. Keep Wind and Lightning protection for the full sequence, leave Auto-Reflect off for Kuja, and equip Locomotion to block Garland's Stop. During Garland, prioritize Silence to suppress Flare and Stop; Darkness can make Wave miss more often, and Slow is another listed vulnerability. He has no listed elemental weakness, so use strong attacks rather than spending turns testing elements. Give Zidane Bandit and Master Thief if learned and attempt Battle Boots, Ninja Gear, and Dark Gear before moving to Kuja. Level 62 is Garland's enemy stat, not a party-level recommendation; HP reports remain source-specific.",
      confidence: "partial",
      sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"],
    },
    routeObjectiveIds: [pandemoniumStealsObjectiveId, pandemoniumClimaxObjectiveId],
    notes: ["HP claims remain disputed: GameFAQs lists 40,729; Jegged, EliteGrindLab's lower report, and Final Fantasy Wiki list 40,728; EliteGrindLab also lists 50,728. Final Fantasy Wiki independently corroborates all other stats, the three ordered steals, and no drops."],
  }, [pandemoniumStealsMissableId], [pandemoniumCutoffId], [...pandemoniumEnemySources, "ffwiki-garland-boss"]),
  pandemoniumBoss({
    id: "enemy.kuja",
    name: "Kuja",
    encounterIds: ["encounter.pandemonium.kuja"],
    stats: [
      { field: "level", value: 64, sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "ffwiki-kuja-boss"], verification: "cross-checked" },
      ...crossCheckedStats([["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-portal-to-another-world-71891", "ffwiki-kuja-boss"]),
      { field: "HP", value: 42383, sourceIds: ["gamefaqs-portal-to-another-world-71891", "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 42382, sourceIds: ["jegged-pandemonium", "elitegrindlab-pandemonium", "ffwiki-kuja-boss"], verification: "disputed" },
      { field: "HP", value: 52382, sourceIds: ["elitegrindlab-pandemonium", "cavesofnarshe-enemies"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.ether", ["gamefaqs-portal-to-another-world-71891", "ffwiki-kuja-boss"]),
      sourcedLoot("uncommon", "game-item.carabini-mail", ["gamefaqs-portal-to-another-world-71891", "ffwiki-kuja-boss"]),
      sourcedLoot("semi-rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-kuja-boss"], "Nothing"),
      sourcedLoot("rare", "game-item.light-robe", ["gamefaqs-portal-to-another-world-71891", "ffwiki-kuja-boss", "opatil-steal-list"]),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-kuja-boss"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-kuja-boss"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-kuja-boss"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-portal-to-another-world-71891", "ffwiki-kuja-boss"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-k"]),
      sourcedFact("status-vulnerability", "Darkness and Slow", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-k"]),
      sourcedFact("attack", "Demi and Thundaga", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-k"], "Demi deals a portion of maximum HP as damage; Thundaga is Thunder-elemental."),
      sourcedFact("attack", "Flare Star", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-k"], "Can become frequent if the party uses Reflect or reduces Kuja's MP to zero."),
      sourcedFact("attack", "Ultima", ["gamefaqs-portal-to-another-world-71891", "ffsky-monster-encyclopedia-k"], "A scripted attack follows the battle and reduces the party to 1 HP."),
    ],
    blueMagic: [],
    strategies: [{ title: "Use Shell and avoid provoking Flare Star", detail: "Shell helps against Kuja's magic. Do not cast Reflect or use Carbuncle's Reflect effect; GameFAQs also warns that reducing his MP to zero provokes repeated Flare Star. Attempt to steal Ether, Carabini Mail, and Light Robe before victory.", sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"] }],
    preparationGuidance: {
      levelRationale: "GameFAQs and Jegged list Level 64 as Kuja's enemy stat; neither sets a party-level target. HP reports conflict: 42,383 from GameFAQs, 42,382 from Jegged, and 52,382 from EliteGrindLab.",
      difficultyAssessment: "Kuja is the last fight in Pandemonium's consecutive boss sequence and relies on magic such as Demi and Thundaga. Reflect or reducing his MP to zero can provoke repeated Flare Star; a scripted Ultima follows his defeat.",
      optionalGrinding: "EliteGrindLab describes Pandemonium's random encounters as a good optional grinding location, but no reviewed source sets a Kuja party-level target or requires extra battles.",
      setupAdvice: "Prepare with Mozme before the Silver Dragon/Garland/Kuja sequence; there is no shop or equipment break between the fights. Keep Wind and Lightning protection and Locomotion equipped, but leave Auto-Reflect off. During Kuja, use Shell to reduce his magic damage and do not cast Reflect, use Carbuncle's Reflect effect, or reduce his MP to zero because these can provoke repeated Flare Star. Zidane can attempt Ether, Carabini Mail, and the rare Light Robe before victory; Master Thief can improve the Light Robe steal chance. Darkness and Slow are listed vulnerabilities, with Slow the useful status counter to try. Level 64 is Kuja's enemy stat, not a party-level recommendation; HP reports remain source-specific. After his HP reaches zero, the scripted Ultima reduces the party to 1 HP and ends the fight.",
      confidence: "partial",
      sourceIds: ["gamefaqs-portal-to-another-world-71891", "jegged-pandemonium", "elitegrindlab-pandemonium", "flactem-pandemonium"],
    },
    routeObjectiveIds: [pandemoniumStealsObjectiveId, pandemoniumClimaxObjectiveId],
    notes: ["HP claims remain disputed: GameFAQs lists 42,383; Jegged, EliteGrindLab's lower report, and Final Fantasy Wiki list 42,382; EliteGrindLab also lists 52,382. Final Fantasy Wiki independently corroborates all other stats, the ordered steal table, no drops, and the scripted battle ending."],
  }, [pandemoniumStealsMissableId], [pandemoniumCutoffId], [...pandemoniumEnemySources, "opatil-steal-list", "ffwiki-kuja-boss"]),
];

const firstIifaTreeEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.dracozombie",
    name: "Dracozombie",
    encounterIds: [
      "encounter.iifa-tree.tree-roots-pool",
      "encounter.iifa-tree.inner-roots-pool",
      "encounter.iifa-tree.fixed-dracozombie",
    ],
    stats: crossCheckedStats([["level", 24], ["HP", 2179], ["MP", 760], ["EXP", 3229], ["AP", 3], ["Gil", 941]], [enemyListSourceId, "ffwiki-dracozombie"]),
    steals: [
      enemyLoot("common", "game-item.magic-tag"),
      enemyLoot("uncommon", "game-item.hi-potion"),
      enemyLoot("semi-rare", null, "Nothing"),
      enemyLoot("rare", "game-item.ether"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"),
      enemyLoot("common", "game-item.hi-potion"),
      enemyLoot("uncommon", "game-item.phoenix-down"),
      enemyLoot("rare", "game-item.ether"),
    ],
    facts: [
      sourcedFact("type", "Dragon and Undead", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("elemental-weakness", "Fire, Ice, and Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("elemental-resistance", "Shadow damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("status-vulnerability", "Berserk, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("attack", "Zombie Breath", [enemyListSourceId, "ffsky-monster-encyclopedia-d"], "Can inflict Zombie on one character."),
      sourcedFact("attack", "LV5 Death", [enemyListSourceId, "ffonline-enemies-c-f"], "KOs characters whose levels are multiples of five."),
    ],
    blueMagic: [{ name: "LV5 Death", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [firstIifaTreeLv5DeathObjectiveId] }],
    strategies: [
      { title: "Use undead damage while watching for two status attacks", detail: "Life defeats Dracozombie outright, and curative magic or items damage it. Zombie Breath can inflict Zombie; LV5 Death targets party members whose levels are multiples of five. Quina can use Eat to learn LV5 Death if the skill is still needed.", sourceIds: firstIifaTreeEnemySources },
    ],
    routeObjectiveIds: [firstIifaTreeLv5DeathObjectiveId],
    notes: ["GameFAQs lists Fire, Ice, and Holy as weaknesses. EliteGrindLab reports its field-data read as Fire, Thunder, and Holy, while its Caves of Narshe cross-check reports Fire and Ice; retain the disagreement pending direct verification. Final Fantasy Wiki independently corroborates all six core stats."],
  }, firstIifaTreeChapterId, [...firstIifaTreeEnemySources, "cavesofnarshe-enemies", "gamefaqs-abilities-71891", "ffwiki-dracozombie"]),
  chapterEnemy({
    id: "enemy.stroper",
    name: "Stroper",
    encounterIds: ["encounter.iifa-tree.tree-roots-pool", "encounter.iifa-tree.inner-roots-pool"],
    stats: crossCheckedStats([["level", 21], ["HP", 1840], ["MP", 697], ["EXP", 2346], ["AP", 2], ["Gil", 915]], [enemyListSourceId, "ffwiki-stroper-ix"]),
    steals: [
      enemyLoot("common", "game-item.soft"),
      enemyLoot("uncommon", "game-item.peridot"),
      enemyLoot("semi-rare", "game-item.phoenix-down"),
      enemyLoot("rare", "game-item.peridot"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"),
      enemyLoot("common", "game-item.peridot"),
      enemyLoot("uncommon", "game-item.phoenix-down"),
      enemyLoot("rare", "game-item.peridot"),
    ],
    facts: [
      sourcedFact("type", "Stone", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-weakness", "Fire", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Silence", [enemyListSourceId, "ffsky-monster-encyclopedia-s"], "Can silence the party."),
      sourcedFact("attack", "Gradual Petrify", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Slap and Sweep", [enemyListSourceId, "ffsky-monster-encyclopedia-s"], "Physical attacks against one or all characters."),
    ],
    blueMagic: [{ name: "LV5 Death", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [firstIifaTreeLv5DeathObjectiveId] }],
    strategies: [{ title: "Use Soft; Stona does not work", detail: "A Soft instantly defeats Stroper. Its other notable threats are Silence and Gradual Petrify. Quina can use Eat to learn LV5 Death if the skill is still needed.", sourceIds: firstIifaTreeEnemySources }],
    routeObjectiveIds: [firstIifaTreeLv5DeathObjectiveId],
    notes: ["GameFAQs lists Stroper in both the Tree Roots and Inner Roots; the lower-root screen remains a later LV5 Death learning opportunity when Quina is available. Final Fantasy Wiki independently corroborates all six core stats."],
  }, firstIifaTreeChapterId, [...firstIifaTreeEnemySources, "gamefaqs-abilities-71891", "ffwiki-stroper-ix"]),
  chapterEnemy({
    id: "enemy.zombie",
    name: "Zombie",
    encounterIds: [
      "encounter.iifa-tree.tree-roots-pool",
      "encounter.iifa-tree.inner-roots-pool",
      "encounter.iifa-tree.fixed-zombie-trio",
    ],
    stats: [
      ...crossCheckedStats([["level", 19], ["HP", 973], ["MP", 603], ["EXP", 1445]], [enemyListSourceId, "ffwiki-zombie-ix"]),
      { field: "AP", value: 2, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "AP", value: 1, sourceIds: ["ffwiki-zombie-ix", "ffsky-monster-encyclopedia-z"], verification: "disputed" },
      ...crossCheckedStats([["Gil", 708]], [enemyListSourceId, "ffwiki-zombie-ix"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.magic-tag", [enemyListSourceId, "rpgclassics-bestiary-t-z", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "rpgclassics-bestiary-t-z", "opatil-steal-list"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-t-z", "opatil-steal-list"]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.magic-tag", [enemyListSourceId, "rpgclassics-bestiary-t-z", "opatil-drop-list"]),
      sourcedLoot("uncommon", "game-item.soft", [enemyListSourceId, "rpgclassics-bestiary-t-z", "opatil-drop-list"]),
      sourcedLoot("rare", null, [enemyListSourceId, "opatil-drop-list"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Undead", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("elemental-weakness", "Fire and Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("elemental-resistance", "Shadow damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("attack", "Roulette", [enemyListSourceId, "ffsky-monster-encyclopedia-z"], "Can KO one random unit; Quina can learn this Blue Magic with Eat."),
      sourcedFact("attack", "Melt", [enemyListSourceId, "ffwiki-zombie-ix"], "Kills the Zombie and deals its remaining HP as damage to one target."),
    ],
    blueMagic: [{ name: "Roulette", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-iifa-tree-71891", "rpgclassics-bestiary-t-z"], objectiveIds: ["disc-3.on-the-high-seas.blue-magic"] }],
    strategies: [{ title: "End the fight quickly with undead damage", detail: "Life defeats Zombie outright, and curative magic or items damage it. Roulette can KO a random unit, while Melt can deal the Zombie's remaining HP as damage to a target.", sourceIds: firstIifaTreeEnemySources }],
    routeObjectiveIds: ["disc-3.on-the-high-seas.blue-magic"],
    notes: ["The GameFAQs enemy table lists Fire and Holy weaknesses. EliteGrindLab reports the same Fire/Holy read from its field data but says Caves of Narshe lists Holy alone; retain the disagreement pending direct verification.", "RPGClassics lists broad Iifa Tree and Gunitas Basin locations and also claims Daines-horse Basin; the PAL GameFAQs [Mst3] terrain tables place Zombie in Gunitas, Edgecry, Togull, Eleanor, and Zamo, but do not list it at Daines-horse. Exact encounter rates are not provided.", "Opa-Til reports 100% Magic Tag, 25% Tent, and 0.39% Ether steal rates, plus 37.5% Magic Tag and 12.5% Soft drop rates; these are source-reported values, not release-verified measurements."],
  }, firstIifaTreeChapterId, [...firstIifaTreeEnemySources, "cavesofnarshe-enemies", "gamefaqs-abilities-71891", "rpgclassics-bestiary-t-z", "opatil-steal-list", "opatil-drop-list", "ffwiki-zombie-ix"]),
  chapterBoss({
    id: "enemy.soulcage",
    name: "Soulcage",
    encounterIds: ["encounter.iifa-tree.soulcage"],
    stats: [
      ...crossCheckedStats([["level", 26], ["HP", 9765]], ["gamefaqs-iifa-tree-71891", "jegged-iifa-tree", "elitegrindlab-iifa-tree", "ffwiki-soulcage"]),
      ...crossCheckedStats([["MP", 862], ["EXP", 0], ["AP", 9], ["Gil", 3800]], ["gamefaqs-iifa-tree-71891", "ffwiki-soulcage"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.oak-staff", firstIifaTreeEnemySources),
      sourcedLoot("uncommon", "game-item.magician-cloak", firstIifaTreeEnemySources),
      sourcedLoot("semi-rare", "game-item.brigandine", firstIifaTreeEnemySources),
      sourcedLoot("rare", null, firstIifaTreeEnemySources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-pinion", [...firstIifaTreeEnemySources, "opatil-drop-list"]),
      sourcedLoot("common", "game-item.elixir", [...firstIifaTreeEnemySources, "opatil-drop-list"]),
      sourcedLoot("uncommon", "game-item.elixir", firstIifaTreeEnemySources),
      sourcedLoot("rare", "game-item.elixir", firstIifaTreeEnemySources),
    ],
    facts: [
      sourcedFact("type", "Undead", firstIifaTreeEnemySources),
      sourcedFact("elemental-weakness", "Fire and Holy", firstIifaTreeEnemySources),
      sourcedFact("elemental-resistance", "Shadow damage halved", firstIifaTreeEnemySources),
      sourcedFact("status-vulnerability", "Darkness, Sleep, and Slow", firstIifaTreeEnemySources),
      sourcedFact("attack", "LV5 Death", firstIifaTreeEnemySources, "KOs characters whose levels are multiples of five."),
      sourcedFact("attack", "Mustard Bomb", firstIifaTreeEnemySources, "Inflicts Heat; a character who acts while heated is KO'd. Body Temp prevents Heat."),
      sourcedFact("attack", "Shockwave and Leaf Swirl", firstIifaTreeEnemySources, "Party-wide damage."),
      sourcedFact("attack", "Fira", firstIifaTreeEnemySources, "Single-target Fire damage."),
      sourcedFact("attack", "Fire Blades counter", firstIifaTreeEnemySources, "Fire damage or a reflected Fira can trigger an accelerated phase that uses this powerful party-wide attack; Ice damage returns Soulcage to normal."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Steal before using Life", detail: "Attempt Oak Staff, Magician Cloak, and Brigandine before ending the one-time fight. Life defeats Soulcage immediately, so it closes the steal window; the nearby Brigandine chest remains a guaranteed copy. A normal KO victory guarantees a Phoenix Pinion and checks three conditional Elixir drop slots.", sourceIds: [...firstIifaTreeEnemySources, "opatil-drop-list"] },
      { title: "Avoid Fire despite the listed weakness", detail: "Fire damage, including Soulcage's reflected Fira, triggers the Fire Blades counter. Use non-Fire damage or its Sleep, Slow, and Darkness vulnerabilities while Zidane steals; Life is a fast finish after stealing is complete.", sourceIds: firstIifaTreeEnemySources },
    ],
    preparationGuidance: soulcagePreparationGuidance,
    routeObjectiveIds: [firstIifaTreeStealsObjectiveId],
    notes: ["GameFAQs, Jegged, EliteGrindLab, and Final Fantasy Wiki agree on Level 26 and 9,765 HP; Final Fantasy Wiki also corroborates MP, EXP, AP, and Gil. Published steal odds vary by rarity and rounding convention and are intentionally omitted. GameFAQs lists three separate conditional Elixir drop slots; Opa-Til lists the Always Phoenix Pinion and one Common Elixir slot only. The Fire weakness is a tactical trap because Fire triggers the Fire Blades counter."],
  }, firstIifaTreeChapterId, [...soulcagePreparationSources, "ffwiki-soulcage", "opatil-drop-list"], [firstIifaTreeStealsMissableId], [firstIifaTreeStealsCutoffId]),
];

const battleIifaTreeEnemyRecords: EnemyRecord[] = [
  {
    ...chapterEnemy({
      id: "enemy.mistodon-a",
      name: "Mistodon [A] (Disc II)",
      encounterIds: ["encounter.iifa-tree-return.mistodon-upper-pair", "encounter.iifa-tree-return.mistodon-after-dagger", "encounter.iifa-tree-return.mistodon-kouryaku-midpoint", "encounter.iifa-tree-return.mistodon-kouryaku-before-summoning-mound", "encounter.iifa-tree-return.mistodon-reported-downhill-pool"],
      stats: [
        ...crossCheckedStats([["level", 19], ["HP", 1473]], [enemyListSourceId, "gamefaqs-monster-list-20490", "jegged-iifa-tree-revisited", "cour89-mistodon-disc-2-3"]),
        ...crossCheckedStats([["MP", 602], ["EXP", 2548], ["Gil", 747]], [enemyListSourceId, "gamefaqs-monster-list-20490", "cour89-mistodon-disc-2-3"]),
        ...sourcedStats([["AP", 2]], [enemyListSourceId]),
      ],
      steals: [
        sourcedLoot("common", "game-item.ore", [enemyListSourceId, "gamefaqs-monster-list-20490", "cour89-mistodon-disc-2-3"]),
        sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "gamefaqs-monster-list-20490", "cour89-mistodon-disc-2-3"]),
        enemyLoot("semi-rare", null, "Nothing"),
        enemyLoot("rare", null, "Nothing"),
      ],
      drops: [
        enemyLoot("always", null, "Nothing"),
        sourcedLoot("common", "game-item.peridot", [enemyListSourceId, "gamefaqs-monster-list-20490", "cour89-mistodon-disc-2-3"]),
        sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "gamefaqs-monster-list-20490", "cour89-mistodon-disc-2-3"]),
        sourcedLoot("rare", "game-item.peridot", [enemyListSourceId, "gamefaqs-monster-list-20490", "cour89-mistodon-disc-2-3"]),
      ],
      facts: [
        sourcedFact("type", "Undead", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
        sourcedFact("elemental-weakness", "Fire and Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
        sourcedFact("elemental-resistance", "Shadow damage halved", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
        sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
        sourcedFact("attack", "Mist", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Can inflict Sleep on the party."),
      ],
      blueMagic: [{ name: "Angel's Snack", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-monster-list-20490"], objectiveIds: [battleIifaTreeAngelSnackObjectiveId] }],
      strategies: [{ title: "Prepare for Sleep and exploit its undead nature", detail: "Mist can put the party to Sleep, so equip Insomniac where available. Life or Phoenix Down defeats Mistodon quickly; use those only after any desired Hi-Potion/Ore steals or Quina's Angel's Snack Eat attempt. Conditional Peridot/Ether drops require a normal KO victory, so do not use an undead-kill shortcut if pursuing those drop slots.", sourceIds: battleIifaTreeEnemySources }],
      preparationGuidance: battleIifaTreePreparationGuidance,
      routeObjectiveIds: [battleIifaTreeMistodonStealsObjectiveId, battleIifaTreeAngelSnackObjectiveId],
      notes: ["GameFAQs, Jegged, and Cour89 agree on the Disc II variant's level and HP; Cour89 also matches GameFAQs on MP, EXP, and Gil. GameFAQs reports AP 2, while Cour89 and the older PAL PlayStation Monster List report AP 2–3; retain each published value as a source-specific discrepancy. Cour89's page lists Ore at 100% and Hi-Potion at 25% for steals, then Peridot at 37.5%/approximately 0.4% and Ether at 12.5% for drops; the older PAL table reports corresponding 256/256, 64/256, 96/256, 1/256, and 32/256 values. These are published table rates, not measured or release-verified behavior. GameFAQs assigns Peridot to Common and Rare drop slots and Ether to Uncommon; Jegged reports those same item identities at Uncommon Peridot, Rare Ether, and Very Rare Peridot, with differing source-reported rates. Cour89's table lists no Eat result, while GameFAQs lists Angel's Snack. Preserve these source-scoped disagreements. The fixed pair and solo fight are separate from the later random downhill encounters reported by GameFAQs; whether that pool repeats the same loot table after leaving and re-entering remains disputed, so the linked cutoff is not a conclusive permanent-loss claim."],
    }, battleIifaTreeChapterId, battleIifaTreeMistodonReferenceSources),
    missableIds: [battleIifaTreeMistodonStealsMissableId],
    cutoffIds: [battleIifaTreeMistodonStealsCutoffId],
  },
];

const returnMadainSariEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.scarlet-hair",
    name: "Scarlet Hair",
    encounterIds: ["encounter.return-madain-sari.scarlet-hair"],
    stats: [
      ...crossCheckedStats([["level", 22], ["EXP", 0], ["Gil", 4790]], ["gamefaqs-return-to-madain-sari-71891", "rpgclassics-bestiary-n-s", "elitegrindlab-madain-sari-eidolon-wall"]),
      ...crossCheckedStats([["AP", 9]], ["gamefaqs-return-to-madain-sari-71891", "elitegrindlab-madain-sari-eidolon-wall"]),
      { field: "MP", value: 5865, sourceIds: ["gamefaqs-return-to-madain-sari-71891", "elitegrindlab-madain-sari-eidolon-wall", "cour89-scarlet-hair"], verification: "disputed" },
      { field: "HP", value: 8985, sourceIds: ["jegged-return-to-madain-sari", "rpgclassics-bestiary-n-s", "elitegrindlab-madain-sari-eidolon-wall"], verification: "disputed" },
      { field: "HP", value: 8986, sourceIds: ["gamefaqs-return-to-madain-sari-71891", "cour89-scarlet-hair"], verification: "disputed" },
      { field: "HP", value: 18985, sourceIds: ["elitegrindlab-madain-sari-eidolon-wall", "cavesofnarshe-enemies"], verification: "disputed" },
      { field: "HP", value: 6800, sourceIds: ["elitegrindlab-madain-sari-eidolon-wall"], verification: "disputed" },
      { field: "MP", value: 5685, sourceIds: ["rpgclassics-bestiary-n-s"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.ether", scarletHairSources),
      sourcedLoot("uncommon", "game-item.poison-knuckles", scarletHairSources),
      sourcedLoot("semi-rare", null, scarletHairSources, "Nothing"),
      sourcedLoot("rare", null, scarletHairSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.tent", scarletHairSources),
      sourcedLoot("common", null, scarletHairSources, "Nothing"),
      sourcedLoot("uncommon", null, scarletHairSources, "Nothing"),
      sourcedLoot("rare", null, scarletHairSources, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", scarletHairSources),
      sourcedFact("status-vulnerability", "Silence, Sleep, and Slow", ["gamefaqs-return-to-madain-sari-71891", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Physical attack and Counter", ["gamefaqs-return-to-madain-sari-71891", "ffwiki-scarlet-hair"], "GameFAQs lists these as Scarlet Hair's two attacks; their damage depends on Zidane's current equipment."),
      sourcedFact("attack", "Evasive movement", ["gamefaqs-return-to-madain-sari-71891", "jegged-return-to-madain-sari", "gamerguides-revisiting-madain-sari"], "Scarlet Hair jumps around and is harder to hit while moving; use the spoken attack cue to time an attack or steal attempt."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Attempt both steals before winning", detail: "Ether is in the Common slot and Poison Knuckles in the Uncommon slot. The encounter is one-time, but both item types are obtainable from other sources; no steal odds or number of attempts is promised here.", sourceIds: scarletHairSources },
      { title: "Time attacks for the return cue", detail: "Scarlet Hair spends time jumping around with higher evasion. Use the spoken “Here I go” cue as an opening to attack or try another steal, and keep Zidane healed during the solo fight.", sourceIds: ["gamefaqs-return-to-madain-sari-71891", "jegged-return-to-madain-sari", "gamerguides-revisiting-madain-sari"] },
    ],
    preparationGuidance: scarletHairPreparationGuidance,
    routeObjectiveIds: [scarletHairStealsObjectiveId],
    notes: [
      "Published HP values conflict: sources list 8,985, 8,986, 18,985, and 6,800. No value is selected for the walkthrough.",
      "MP is listed as 5,865 by GameFAQs and EliteGrindLab's comparison, while RPGClassics prints 5,685. Level, EXP, AP, and Gil are cross-checked; steal odds vary by source and are intentionally omitted.",
    ],
  }, returnMadainSariChapterId, scarletHairSources, [scarletHairStealsMissableId], [scarletHairStealsCutoffId]),
];

const iifaTreeEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.nova-dragon",
    name: "Nova Dragon",
    encounterIds: ["encounter.iifa-tree.nova-dragon"],
    stats: [
      ...crossCheckedStats([["level", 67], ["MP", 9999], ["EXP", 0], ["AP", 13], ["Gil", 9506]], ["gamefaqs-second-battle-iifa-tree-71891", "ffwiki-nova-dragon"]),
      { field: "HP", value: 54941, sourceIds: ["gamefaqs-second-battle-iifa-tree-71891", "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 54940, sourceIds: ["jegged-memoria-nova-dragon", "ffwiki-nova-dragon"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.remedy", novaDragonSources),
      sourcedLoot("uncommon", "game-item.dragon-wrist", novaDragonSources),
      sourcedLoot("semi-rare", null, novaDragonSources, "Nothing"),
      { ...sourcedLoot("rare", "game-item.grand-armor", novaDragonSources), note: "GameFAQs lists Grand Armor in the Rare slot; Jegged describes it as Very Rare. This display follows the GameFAQs table and keeps the wording conflict visible." },
    ],
    drops: [
      sourcedLoot("always", "game-item.wing-edge", novaDragonSources),
      sourcedLoot("common", "game-item.ether", novaDragonSources),
      sourcedLoot("uncommon", "game-item.elixir", novaDragonSources),
      sourcedLoot("rare", null, ["gamefaqs-second-battle-iifa-tree-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Dragon and Aerial", novaDragonSources),
      sourcedFact("elemental-weakness", "Ice and Wind", novaDragonSources),
      sourcedFact("elemental-resistance", "Earth nullified", novaDragonSources),
      sourcedFact("status-vulnerability", "Darkness, Silence, Sleep, and Slow", novaDragonSources),
      sourcedFact("attack", "Twister", novaDragonSources, "Wind damage to the party."),
      sourcedFact("attack", "Aerial Slash", novaDragonSources, "Wind damage to the party."),
      sourcedFact("attack", "Tidal Wave", novaDragonSources, "Water damage to the party."),
      sourcedFact("attack", "Shockwave", ["gamefaqs-second-battle-iifa-tree-71891", "ffsky-monster-encyclopedia-n"], "Physical damage to the party."),
      sourcedFact("attack", "Psychokinesis", ["gamefaqs-second-battle-iifa-tree-71891"], "Unblockable single-target attack."),
      sourcedFact("attack", "Counter", ["gamefaqs-second-battle-iifa-tree-71891", "ffsky-monster-encyclopedia-n"], "Can retaliate after taking damage."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Prioritize Wind and Water protection", detail: "Equip Wind resistance first, then Water resistance. Ribbons absorb both elements; Protect Rings reduce elemental damage. Bird Killer also increases damage against this Aerial enemy.", sourceIds: novaDragonSources },
      { title: "Use Sleep during the Grand Armor steal attempt", detail: "Sleep can keep Nova Dragon from attacking while Zidane tries to steal. Ultima Weapon's Soul Blade can inflict Sleep; Master Thief improves the very-rare steal chance. Silence may shift attacks toward Shockwave and Psychokinesis when Wind is already nullified.", sourceIds: novaDragonSources },
    ],
    preparationGuidance: novaDragonPreparationGuidance,
    routeObjectiveIds: [novaDragonStealsObjectiveId, memoriaEntryObjectiveId],
    notes: [
      "HP claims conflict by one point: GameFAQs lists 54,941, while Jegged and Final Fantasy Wiki list 54,940. Both values remain disputed; Final Fantasy Wiki corroborates all remaining core stats.",
      "The encounter is one-time. The linked Grand Armor warning describes the conditional Black Mage Village synthesis fallback when a Mythril Sword was retained.",
    ],
  }, iifaTreeChapterId, [...novaDragonSources, "ffwiki-nova-dragon"], [novaDragonMissableId], [novaDragonCutoffId]),
];

const memoriaEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.tiamat-crystal-world",
    name: "Tiamat [B]",
    encounterIds: [crystalTiamatEncounterId, memoriaGuardianReanimationPoolId],
    stats: crossCheckedStats([["level", 71], ["HP", 24127], ["MP", 3338], ["EXP", 0], ["AP", 7], ["Gil", 2956]], [enemyListSourceId, "ffwiki-tiamat"]),
    steals: [
      sourcedLoot("common", "game-item.ether", [enemyListSourceId, "ffwiki-tiamat"]),
      sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "ffwiki-tiamat"]),
      sourcedLoot("semi-rare", "game-item.wing-edge", [enemyListSourceId, "ffwiki-tiamat"]),
      sourcedLoot("rare", "game-item.wing-edge", [enemyListSourceId, "ffwiki-tiamat"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.remedy", [enemyListSourceId, "ffwiki-tiamat"]),
      sourcedLoot("common", "game-item.peridot", [enemyListSourceId, "ffwiki-tiamat"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-tiamat"]),
      sourcedLoot("rare", "game-item.echo-screen", [enemyListSourceId, "ffwiki-tiamat"]),
    ],
    facts: [
      sourcedFact("type", "Dragon", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-resistance", "Wind absorbed", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("attack", "Twister", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Wind-elemental damage to the party."),
      sourcedFact("attack", "Absorb MP, Absorb Magic, and Absorb Strength", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Drain MP or lower one character's Magic or Strength."),
      sourcedFact("attack", "Jet Fire", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Fire damage with a chance to inflict Heat."),
      sourcedFact("attack", "Silent Claw", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Physical damage with a chance to inflict Silence."),
    ],
    blueMagic: [{ name: "Twister", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-memoria-71891"], objectiveIds: [memoriaQuinaBlueMagicObjectiveId, twisterObjectiveId] }],
    strategies: [{ title: "Recover Twister with Quina", detail: "If Quina missed Twister from the fixed Red Dragon fights in Mount Gulug, use Eat on a weakened Tiamat [B] before Deathguise. The Crystal World opportunity is repeatable, but its optional loot table remains disputed against GameFAQs' Memoria prose.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-memoria-71891"] }],
    routeObjectiveIds: [memoriaQuinaBlueMagicObjectiveId, twisterObjectiveId],
    notes: [
      "GameFAQs and Final Fantasy Wiki's Crystal World table both list Tiamat [B] at Level 71, 24,127 HP, 3,338 MP, 0 EXP, 7 AP, and 2,956 Gil. GameFAQs says this version lacks Float and Snort, so those Time Interval boss attacks are not copied here.",
      "The Enemy List and Final Fantasy Wiki's Crystal table agree on Ether/Wing Edge steals and Remedy/Peridot/Phoenix Down/Echo Screen drops. GameFAQs' Memoria prose says revived guardians lack steals and drops; the contradiction remains visible, and no live or release-specific behavior is claimed.",
    ],
  }, memoriaChapterId, [...crystalTiamatSources, "ffwiki-tiamat"]),
  chapterEnemy({
    id: "enemy.memoria-ash",
    name: "Ash",
    encounterIds: [memoriaMainEnemyPoolId],
    stats: crossCheckedStats([["level", 66], ["HP", 21591], ["MP", 3014], ["EXP", 40329], ["AP", 4], ["Gil", 2748]], [enemyListSourceId, "ffwiki-ash"]),
    steals: [
      sourcedLoot("common", "game-item.tent", [enemyListSourceId, "ffwiki-ash"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "ffwiki-ash"]),
      sourcedLoot("semi-rare", "game-item.tent", [enemyListSourceId, "ffwiki-ash"]),
      sourcedLoot("rare", "game-item.tent", [enemyListSourceId, "ffwiki-ash"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.hi-potion", [enemyListSourceId, "ffwiki-ash"]),
      sourcedLoot("common", "game-item.lapis-lazuli", [enemyListSourceId, "ffwiki-ash"]),
      sourcedLoot("uncommon", "game-item.vaccine", [enemyListSourceId, "ffwiki-ash"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "ffwiki-ash"]),
    ],
    facts: [
      sourcedFact("type", "Aerial and Demon", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-weakness", "Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-resistance", "Earth (nullifies)", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Doom, Death, Stop, Snowstorm, and Reflect", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Ash uses several status and magic attacks and can cast Reflect on itself."),
    ],
    blueMagic: [{ name: "Doom", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [memoriaQuinaBlueMagicObjectiveId] }],
    strategies: [],
    routeObjectiveIds: [memoriaQuinaBlueMagicObjectiveId],
    notes: ["GameFAQs lists Ash among the ordinary Memoria pool and identifies Doom as its Eat result. The source describes this pool by area, not exact formations or encounter rates."],
  }, memoriaChapterId, [...memoriaAreaEnemySources, "ffwiki-ash"]),
  chapterEnemy({
    id: "enemy.memoria-behemoth-b",
    name: "Behemoth [B]",
    encounterIds: [memoriaMainEnemyPoolId],
    stats: crossCheckedStats([["level", 71], ["HP", 24123], ["MP", 3338], ["EXP", 53168], ["AP", 4], ["Gil", 2764]], [enemyListSourceId, "ffwiki-behemoth"]),
    steals: [
      enemyLoot("common", "game-item.phoenix-pinion"),
      enemyLoot("uncommon", "game-item.phoenix-pinion"),
      enemyLoot("semi-rare", "game-item.phoenix-pinion"),
      sourcedLoot("rare", "game-item.phoenix-pinion", [enemyListSourceId, "ffwiki-behemoth"]),
    ],
    drops: [
      enemyLoot("always", "game-item.phoenix-down"),
      enemyLoot("common", "game-item.lapis-lazuli"),
      enemyLoot("uncommon", "game-item.echo-screen"),
      enemyLoot("rare", "game-item.ether"),
    ],
    facts: [
      sourcedFact("type", "Beast", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("attack", "Physical attacks and Meteor Counter", [enemyListSourceId, "ffsky-monster-encyclopedia-b"], "Meteor Counter can damage the entire party."),
    ],
    blueMagic: [{ name: "Angel's Snack", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [memoriaQuinaBlueMagicObjectiveId] }],
    strategies: [],
    routeObjectiveIds: [memoriaQuinaBlueMagicObjectiveId],
    notes: ["GameFAQs says this Behemoth form begins appearing on some late Memoria screens and teaches Angel's Snack. Final Fantasy Wiki corroborates only the Rare Phoenix Pinion steal: its first three steal slots are Nothing and it reports no drops, conflicting with GameFAQs' four-Phoenix-Pinion steal and four-item drop table. Keep the remaining GameFAQs slots source-scoped; exact screens and rates are not supplied."],
  }, memoriaChapterId, [...memoriaAreaEnemySources, "ffwiki-behemoth"]),
  chapterEnemy({
    id: "enemy.memoria-chimera",
    name: "Chimera",
    encounterIds: [memoriaMainEnemyPoolId],
    stats: crossCheckedStats([["level", 67], ["HP", 21901], ["MP", 3053], ["EXP", 42785], ["AP", 4], ["Gil", 2732]], [enemyListSourceId, "ffwiki-chimera"]),
    steals: [
      sourcedLoot("common", "game-item.vaccine", [enemyListSourceId, "ffwiki-chimera"]),
      sourcedLoot("uncommon", "game-item.garnet", [enemyListSourceId, "ffwiki-chimera"]),
      sourcedLoot("semi-rare", "game-item.remedy", [enemyListSourceId, "ffwiki-chimera"]),
      sourcedLoot("rare", "game-item.remedy", [enemyListSourceId, "ffwiki-chimera"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-chimera"]),
      sourcedLoot("common", "game-item.antidote", [enemyListSourceId, "ffwiki-chimera"]),
      sourcedLoot("uncommon", "game-item.vaccine", [enemyListSourceId, "ffwiki-chimera"]),
      sourcedLoot("rare", null, [enemyListSourceId, "ffwiki-chimera"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Demon", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      enemyFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom"),
      sourcedFact("attack", "Firaga, Lightning, Cold Breath, Virus Crunch, and Venom Breath", [enemyListSourceId, "ffsky-monster-encyclopedia-c"], "Cold Breath can inflict Freeze; Virus Crunch can inflict Virus."),
    ],
    blueMagic: [{ name: "Frost", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [memoriaQuinaBlueMagicObjectiveId] }],
    strategies: [],
    routeObjectiveIds: [memoriaQuinaBlueMagicObjectiveId],
    notes: ["GameFAQs lists Chimera among the ordinary Memoria pool and identifies Frost as its Eat result. The source describes this pool by area, not exact formations or encounter rates."],
  }, memoriaChapterId, [...memoriaAreaEnemySources, "ffwiki-chimera"]),
  chapterEnemy({
    id: "enemy.memoria-iron-man",
    name: "Iron Man",
    encounterIds: [memoriaMainEnemyPoolId],
    stats: crossCheckedStats([["level", 68], ["HP", 21217], ["MP", 3091], ["EXP", 42996], ["AP", 4], ["Gil", 2796]], [enemyListSourceId, "ffwiki-iron-man"]),
    steals: [
      sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-iron-man"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-iron-man"]),
      sourcedLoot("semi-rare", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-iron-man"]),
      sourcedLoot("rare", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-iron-man"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-iron-man"]),
      sourcedLoot("common", "game-item.sapphire", [enemyListSourceId, "ffwiki-iron-man"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-iron-man"]),
      { ...sourcedLoot("rare", null, [enemyListSourceId], "Nothing"), note: "GameFAQs lists Nothing; Final Fantasy Wiki lists Ether in this Rare slot. The guide preserves the disagreement without inventing a second simultaneous slot." },
    ],
    facts: [
      sourcedFact("type", "Demon and Human", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("elemental-weakness", "Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("attack", "Fist, Cleave, Helm Divide, Protect, Vanish, and Might", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
    ],
    blueMagic: [],
    strategies: [],
    routeObjectiveIds: [memoriaQuinaBlueMagicObjectiveId],
    notes: ["GameFAQs lists Iron Man among the ordinary Memoria pool and says Eat grants no Blue Magic. Final Fantasy Wiki corroborates all seven item-bearing GameFAQs slots but lists Ether in the Rare drop slot where GameFAQs lists Nothing; both Rare outcomes remain source-scoped pending direct/release verification."],
  }, memoriaChapterId, [...memoriaAreaEnemySources, "ffwiki-iron-man"]),
  chapterEnemy({
    id: "enemy.memoria-stilva",
    name: "Stilva",
    encounterIds: [memoriaMainEnemyPoolId],
    stats: [
      ...crossCheckedStats([["level", 67], ["HP", 21906], ["MP", 3053], ["EXP", 42785], ["AP", 4]], [enemyListSourceId, "ffwiki-stilva"]),
      { field: "Gil", value: 2785, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "Gil", value: 2780, sourceIds: ["ffwiki-stilva", "cour89-stilva"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.ether", [enemyListSourceId, "ffwiki-stilva"]),
      sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "ffwiki-stilva"]),
      sourcedLoot("semi-rare", "game-item.ether", [enemyListSourceId, "ffwiki-stilva"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "ffwiki-stilva"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.tent", [enemyListSourceId, "ffwiki-stilva"]),
      sourcedLoot("common", "game-item.garnet", [enemyListSourceId, "ffwiki-stilva"]),
      sourcedLoot("uncommon", "game-item.antidote", [enemyListSourceId, "ffwiki-stilva"]),
      sourcedLoot("rare", "game-item.tent", [enemyListSourceId, "ffwiki-stilva"]),
    ],
    facts: [
      sourcedFact("type", "Demon", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-weakness", "Water", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "Berserk, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Sting, Firaga, and Red Clipper", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
    ],
    blueMagic: [{ name: "Auto-Life", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [memoriaQuinaBlueMagicObjectiveId] }],
    strategies: [],
    routeObjectiveIds: [memoriaQuinaBlueMagicObjectiveId],
    notes: ["GameFAQs says Stilva begins appearing on some late Memoria screens and teaches Auto-Life. Final Fantasy Wiki corroborates Level, HP, MP, EXP, and AP, but lists 2,780 Gil against GameFAQs' 2,785 Gil; both Gil figures stay disputed. Neither source specifies exact screen formations or encounter rates."],
  }, memoriaChapterId, [...memoriaAreaEnemySources, "ffwiki-stilva"]),
  chapterEnemy({
    id: "enemy.memoria-kraken-b",
    name: "Kraken [B]",
    encounterIds: [memoriaGuardianReanimationPoolId],
    stats: crossCheckedStats([["level", 72], ["HP", 23354], ["MP", 3381], ["EXP", 0], ["AP", 7], ["Gil", 4338]], [enemyListSourceId, "ffwiki-kraken"]),
    steals: [
      sourcedLoot("common", "game-item.annoyntment", [enemyListSourceId, "ffwiki-kraken"]),
      sourcedLoot("uncommon", "game-item.annoyntment", [enemyListSourceId, "ffwiki-kraken"]),
      sourcedLoot("semi-rare", "game-item.eye-drops", [enemyListSourceId, "ffwiki-kraken"]),
      sourcedLoot("rare", "game-item.annoyntment", [enemyListSourceId, "ffwiki-kraken"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.remedy", [enemyListSourceId, "ffwiki-kraken"]),
      sourcedLoot("common", "game-item.annoyntment", [enemyListSourceId, "ffwiki-kraken"]),
      sourcedLoot("uncommon", "game-item.amethyst", [enemyListSourceId, "ffwiki-kraken"]),
      sourcedLoot("rare", "game-item.elixir", [enemyListSourceId, "ffwiki-kraken"]),
    ],
    facts: [
      sourcedFact("type", "Demon", [enemyListSourceId, "ffsky-monster-encyclopedia-k"]),
      sourcedFact("elemental-weakness", "Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-k"]),
      sourcedFact("elemental-resistance", "Water (absorbs); Ice (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-k"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Heat, Mini, Petrify, Poison, Silence, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-k"]),
      sourcedFact("attack", "Leg, Water-gun, Ink, and Trouble Counter", [enemyListSourceId, "ffwiki-kraken"], "The regular form swaps its boss Leg attack for Trouble Counter."),
    ],
    blueMagic: [{ name: "Frost", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [memoriaQuinaBlueMagicObjectiveId] }],
    strategies: [],
    routeObjectiveIds: [memoriaQuinaBlueMagicObjectiveId],
    notes: ["This ordinary reanimation is separate from the one-time Kraken boss. The Enemy List and Final Fantasy Wiki Crystal table agree on all eight loot slots, while GameFAQs' Memoria prose says reanimated guardians lack loot. Retain that unresolved conflict and do not claim release parity."],
  }, memoriaChapterId, [...crystalTiamatSources, "ffwiki-kraken"]),
  chapterEnemy({
    id: "enemy.memoria-lich-b",
    name: "Lich [B]",
    encounterIds: [memoriaGuardianReanimationPoolId],
    stats: crossCheckedStats([["level", 68], ["HP", 22218], ["MP", 3091], ["EXP", 0], ["AP", 7], ["Gil", 2828]], [enemyListSourceId, "ffwiki-lich"]),
    steals: [
      sourcedLoot("common", "game-item.ore", [enemyListSourceId, "ffwiki-lich"]),
      sourcedLoot("uncommon", "game-item.ore", [enemyListSourceId, "ffwiki-lich"]),
      sourcedLoot("semi-rare", "game-item.ore", [enemyListSourceId, "ffwiki-lich"]),
      sourcedLoot("rare", "game-item.ore", [enemyListSourceId, "ffwiki-lich"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.tent", [enemyListSourceId, "ffwiki-lich"]),
      sourcedLoot("common", "game-item.topaz", [enemyListSourceId, "ffwiki-lich"]),
      sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "ffwiki-lich"]),
      sourcedLoot("rare", "game-item.elixir", [enemyListSourceId, "ffwiki-lich"]),
    ],
    facts: [
      sourcedFact("type", "Demon", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("elemental-weakness", "Fire, Wind, and Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("elemental-resistance", "Earth (absorbs); Shadow (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("status-vulnerability", "Berserk, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "cavesofnarshe-enemies"]),
      sourcedFact("attack", "Death, Earth attacks, Doom, and Stop", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
    ],
    blueMagic: [{ name: "LV5 Death", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [memoriaQuinaBlueMagicObjectiveId] }],
    strategies: [],
    routeObjectiveIds: [memoriaQuinaBlueMagicObjectiveId],
    notes: ["This ordinary reanimation is separate from the one-time Lich boss. The Enemy List and Final Fantasy Wiki Crystal table agree on all eight loot slots, while GameFAQs' Memoria prose says reanimated guardians lack loot. Retain that unresolved conflict and do not claim release parity."],
  }, memoriaChapterId, [...crystalTiamatSources, "ffwiki-lich"]),
  chapterEnemy({
    id: "enemy.memoria-maliris-b",
    name: "Maliris [B]",
    encounterIds: [memoriaGuardianReanimationPoolId],
    stats: [
      { field: "level", value: 69, sourceIds: [enemyListSourceId, "cour89-maliris-crystal"], verification: "cross-checked" },
      ...crossCheckedStats([["HP", 22535], ["MP", 3127], ["EXP", 0], ["AP", 7], ["Gil", 2860]], [enemyListSourceId, "ffwiki-maliris", "cour89-maliris-crystal"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-maliris", "cour89-maliris-crystal"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-maliris", "cour89-maliris-crystal"]),
      sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "ffwiki-maliris", "cour89-maliris-crystal"]),
      sourcedLoot("rare", "game-item.phoenix-pinion", [enemyListSourceId, "ffwiki-maliris", "cour89-maliris-crystal"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-maliris", "cour89-maliris-crystal"]),
      sourcedLoot("common", "game-item.opal", [enemyListSourceId, "ffwiki-maliris", "cour89-maliris-crystal"]),
      sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "ffwiki-maliris", "cour89-maliris-crystal"]),
      sourcedLoot("rare", "game-item.elixir", [enemyListSourceId, "ffwiki-maliris", "cour89-maliris-crystal"]),
    ],
    facts: [
      sourcedFact("type", "Demon", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-resistance", "Fire (absorbs)", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("status-vulnerability", "Berserk, KO, Doom, Freeze, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      enemyFact("attack", "Mustard Bomb, Fire attacks, and Trouble Counter", "Unlike the boss form, this reanimation lacks the Raining Swords final attack."),
    ],
    blueMagic: [{ name: "Mustard Bomb", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [memoriaQuinaBlueMagicObjectiveId] }],
    strategies: [],
    routeObjectiveIds: [memoriaQuinaBlueMagicObjectiveId],
    notes: ["This ordinary reanimation is separate from the one-time Maliris boss and lacks Raining Swords. Cour89's Crystal table corroborates Level 69 alongside GameFAQs Enemy List (Final Fantasy Wiki displays '**' for Level), and all three sources agree on HP, MP, EXP, AP, Gil, and all eight loot slots. GameFAQs' Memoria prose says reanimated guardians lack loot; retain that unresolved conflict and do not claim release parity."],
  }, memoriaChapterId, [...crystalTiamatSources, "ffwiki-maliris", "cour89-maliris-crystal"]),
  chapterBoss({
    id: "enemy.hades",
    name: "Hades",
    encounterIds: ["encounter.memoria.hades"],
    stats: [
      ...crossCheckedStats([["level", 92], ["MP", 9999], ["EXP", 65535], ["AP", 30], ["Gil", 9638]], ["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades", "ffonline-hades-optional-boss", "ffwiki-hades"]),
      { field: "HP", value: 55535, sourceIds: ["gamefaqs-master-synthesist-71891", "ffonline-hades-optional-boss", "ffwiki-hades"], verification: "disputed" },
      { field: "HP", value: 65535, sourceIds: ["cavesofnarshe-hades"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.reflect-ring", ["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades", "ffwiki-hades", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.running-shoes", ["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades", "ffwiki-hades", "opatil-steal-list"]),
      sourcedLoot("semi-rare", "game-item.battle-boots", ["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades", "ffwiki-hades", "opatil-steal-list"]),
      sourcedLoot("rare", "game-item.robe-of-lords", ["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades", "ffwiki-hades", "opatil-steal-list"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.wing-edge", ["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades", "ffwiki-hades"]),
      sourcedLoot("common", "game-item.elixir", ["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades", "ffwiki-hades"]),
      sourcedLoot("uncommon", "game-item.elixir", ["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades", "ffwiki-hades"]),
      sourcedLoot("rare", "game-item.elixir", ["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades", "ffwiki-hades"]),
    ],
    facts: [
      sourcedFact("type", "Demon", ["gamefaqs-master-synthesist-71891", "ffsky-monster-encyclopedia-h"]),
      sourcedFact("type", "Aerial", ["gamefaqs-master-synthesist-71891", "ffsky-monster-encyclopedia-h"]),
      sourcedFact("elemental-weakness", "Holy", ["gamefaqs-master-synthesist-71891", "ffsky-monster-encyclopedia-h"]),
      sourcedFact("elemental-resistance", "Shadow absorbed; Earth nullified", ["gamefaqs-master-synthesist-71891", "ffsky-monster-encyclopedia-h"]),
      sourcedFact("status-vulnerability", "Slow", ["gamefaqs-master-synthesist-71891", "ffsky-monster-encyclopedia-h"]),
      sourcedFact("attack", "Freeze", ["gamefaqs-master-synthesist-71891", "ffwiki-hades"], "Can inflict Freeze; Body Temp prevents the status."),
      sourcedFact("attack", "Mustard Bomb", ["gamefaqs-master-synthesist-71891", "ffwiki-hades"], "Inflicts Heat; a character who acts while heated is KO'd."),
      sourcedFact("attack", "Cleave", ["gamefaqs-master-synthesist-71891", "ffsky-monster-encyclopedia-h"], "Powerful physical attack against the party."),
      sourcedFact("attack", "Judgment Sword", ["gamefaqs-master-synthesist-71891"], "Reduces one character's HP to 1; may miss."),
      sourcedFact("attack", "Powering Sword", ["gamefaqs-master-synthesist-71891", "ffsky-monster-encyclopedia-h"], "Counts down for three turns, then Hades uses Curse after odd-numbered countdowns or Doomsday after even-numbered countdowns."),
      sourcedFact("attack", "Curse", ["gamefaqs-master-synthesist-71891", "ffsky-monster-encyclopedia-h"], "Deals party damage and can inflict Darkness, Confuse, Mini, Poison, or Slow."),
      sourcedFact("attack", "Doomsday", ["gamefaqs-master-synthesist-71891"], "Deals heavy Shadow damage and heals Hades for 9,999 HP."),
      sourcedFact("attack", "Reflect", ["gamefaqs-master-synthesist-71891", "ffsky-monster-encyclopedia-h"], "Hades can cast Reflect on himself."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Nullify or absorb Shadow", detail: "Doomsday deals heavy Shadow damage and can heal Hades. Use equipment that nullifies or absorbs Shadow; halving Shadow damage is not enough according to the source strategy.", sourceIds: ["gamefaqs-master-synthesist-71891", "cavesofnarshe-hades-guide"] },
      { title: "Steal before finishing the fight", detail: "The four equipment steals are available only during this optional one-time encounter. Slow can help control Hades while Zidane attempts the selected steals; protect against Heat and status effects.", sourceIds: hadesEncounterSources },
    ],
    preparationGuidance: hadesPreparationGuidance,
    routeObjectiveIds: ["disc-4.memoria.hades", "disc-4.memoria.hades-steals"],
    notes: [
      "GameFAQs lists Elixir in the Common, Uncommon, and Rare drop slots as well as an Always Wing Edge drop. The item-path record captures the Elixir source without assuming a drop probability or total quantity.",
      "Caves of Narshe independently lists the same steal/drop item identities in numbered slot order; the named Common, Uncommon, Semi-Rare, and Rare labels follow GameFAQs, and Opa-Til supplies the source-reported rates.",
      "GameFAQs, Final Fantasy Online, and Final Fantasy Wiki list Hades at 55,535 HP (with Final Fantasy Wiki's published AI script ending the fight at HP <= 10,000); Caves of Narshe lists 65,535 HP. Level 92, MP 9,999, EXP 65,535, AP 30, and Gil 9,638 match across all four tables. Preserve both HP claims; no direct game or release-specific verification was made.",
      "RPGClassics confirms Hades's location and four steals but describes a two-Pumice-Piece handoff before shop access; GameFAQs says the shop opens after victory. The source register preserves this trigger difference pending direct game verification.",
    ],
  }, memoriaChapterId, hadesEnemySources, ["missable.disc-4.memoria.hades-shop", "missable.disc-4.memoria.hades-running-shoes"], ["cutoff.final-preparations.final-battle"]),
  memoriaBoss({
    id: "enemy.maliris",
    name: "Maliris",
    encounterIds: ["encounter.memoria.maliris"],
    stats: [
      { field: "level", value: 72, sourceIds: [...memoriaEnemySources, "ffwiki-maliris"], verification: "cross-checked" },
      { field: "HP", value: 56497, sourceIds: ["gamefaqs-memoria-71891"], verification: "disputed" },
      { field: "HP", value: 59497, sourceIds: ["jegged-memoria-nova-dragon", "ffwiki-maliris"], verification: "disputed" },
      ...crossCheckedStats([["MP", 3381], ["EXP", 0], ["AP", 10], ["Gil", 8532]], ["gamefaqs-memoria-71891", "ffwiki-maliris"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.genji-armor", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.ultima-sword", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-steal-list"]),
      sourcedLoot("semi-rare", "game-item.masamune", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-steal-list"]),
      memoriaLoot("rare", null, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-pinion", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-drop-list"]),
      sourcedLoot("common", "game-item.phoenix-down", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-drop-list"]),
      sourcedLoot("uncommon", "game-item.ether", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-drop-list"]),
      sourcedLoot("rare", "game-item.elixir", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-drop-list"]),
    ],
    facts: [
      memoriaFact("type", "Demon"),
      memoriaFact("elemental-weakness", "Ice"),
      memoriaFact("elemental-resistance", "Fire absorbed"),
      memoriaFact("status-vulnerability", "Sleep and Slow"),
      memoriaFact("attack", "Firaga and Flame Slash", "Fire-elemental damage to one character."),
      memoriaFact("attack", "Sword Quiver", "Physical damage to the party."),
      memoriaFact("attack", "Mustard Bomb", "Inflicts Heat; a character who acts while heated is immediately KO'd."),
      memoriaFact("attack", "Raining Swords", "A heavy party-wide attack triggered at the end of the fight."),
      memoriaFact("attack", "Reflect", "Maliris can cast Reflect on herself."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Protect against Fire and Heat", detail: "Use Fire-resistant or absorbing equipment and Body Temp. Keep the party's HP high before finishing the fight because Raining Swords follows the defeat.", sourceIds: memoriaEnemySources },
      { title: "Sleep while Zidane steals", detail: "Ultima Weapon's Soul Blade can inflict Sleep. Attempt the three equipment steals before using Ice attacks to finish Maliris.", sourceIds: memoriaEnemySources },
    ],
    preparationGuidance: malirisMemoriaPreparationGuidance,
    routeObjectiveIds: ["disc-4.memoria.maliris-steals"],
    notes: [
      "HP claims conflict: GameFAQs lists 56,497 while Jegged and Final Fantasy Wiki list 59,497. Both values remain disputed pending direct game verification; Final Fantasy Wiki corroborates the remaining core stats.",
      "Steal and drop slot labels follow GameFAQs's four-slot table. Jegged labels Masamune as Rare rather than Semi-Rare and uses different rarity terms for the Phoenix Down, Ether, and Elixir drops.",
    ],
  }, "missable.disc-4.memoria.maliris-steals", "cutoff.memoria.maliris-steals", [...memoriaMalirisSources, "opatil-steal-list", "opatil-drop-list"]),
  memoriaBoss({
    id: "enemy.tiamat-memoria",
    name: "Tiamat",
    encounterIds: ["encounter.memoria.tiamat"],
    stats: [
      { field: "level", value: 72, sourceIds: [...memoriaEnemySources, "ffwiki-tiamat"], verification: "cross-checked" },
      { field: "HP", value: 56497, sourceIds: ["gamefaqs-memoria-71891"], verification: "disputed" },
      { field: "HP", value: 59494, sourceIds: ["jegged-memoria-nova-dragon", "ffwiki-tiamat", "cour89-tiamat"], verification: "disputed" },
      ...crossCheckedStats([["MP", 3381], ["EXP", 0], ["AP", 10]], ["gamefaqs-memoria-71891", "ffwiki-tiamat"]),
      { field: "Gil", value: 8532, sourceIds: ["gamefaqs-memoria-71891"], verification: "disputed" },
      { field: "Gil", value: 8820, sourceIds: ["ffwiki-tiamat", "cour89-tiamat"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.blood-sword", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.feather-boots", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-steal-list"]),
      memoriaLoot("semi-rare", null, "Nothing"),
      sourcedLoot("rare", "game-item.grand-helm", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-steal-list"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.wing-edge", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-drop-list"]),
      sourcedLoot("common", "game-item.phoenix-down", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-drop-list"]),
      sourcedLoot("uncommon", "game-item.ether", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-drop-list"]),
      sourcedLoot("rare", "game-item.elixir", ["gamefaqs-memoria-71891", "rpgclassics-bestiary-t-z", "opatil-drop-list"]),
    ],
    facts: [
      memoriaFact("type", "Dragon"),
      memoriaFact("elemental-weakness", "Ice"),
      memoriaFact("elemental-resistance", "Wind absorbed"),
      memoriaFact("status-vulnerability", "Silence, Sleep, and Slow"),
      memoriaFact("attack", "Twister", "Wind-elemental damage to the party."),
      memoriaFact("attack", "Float", "Floats party members; attacking a floating character can trigger Snort."),
      memoriaFact("attack", "Absorb MP, Absorb Magic, and Absorb Strength", "Drain MP or lower one character's Magic or Strength."),
      memoriaFact("attack", "Jet Fire", "Fire damage with a chance to inflict Heat."),
      memoriaFact("attack", "Silent Claw", "Physical damage with a chance to inflict Silence."),
      memoriaFact("attack", "Snort", "A counter that removes a floating character from the battle when that character is attacked."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Sleep the guardian during the steal attempt", detail: "Sleep can suppress Tiamat while Zidane works through the one-fight steal table. Keep Body Temp equipped for Jet Fire's Heat effect.", sourceIds: memoriaEnemySources },
      { title: "Avoid the Snort counter", detail: "Do not attack Tiamat while a party member is floating. Wait for Float to expire or use Dispel before attacking; prepare Wind and Fire protection.", sourceIds: memoriaEnemySources },
    ],
    preparationGuidance: tiamatMemoriaPreparationGuidance,
    routeObjectiveIds: ["disc-4.memoria.tiamat-steals"],
    notes: [
      "HP claims conflict: GameFAQs lists 56,497 while Jegged and Final Fantasy Wiki list 59,494. Gil reports also differ: GameFAQs lists 8,532 and Final Fantasy Wiki lists 8,820. Preserve both source-scoped disputes; no direct gameplay verification was made.",
      "Steal and drop slot labels follow GameFAQs's four-slot table. Jegged labels Grand Helm Very Rare and uses different rarity terms for the Phoenix Down, Ether, and Elixir drops.",
    ],
  }, "missable.disc-4.memoria.tiamat-steals", "cutoff.memoria.tiamat-steals", [...memoriaTiamatSources, "opatil-steal-list", "opatil-drop-list"]),
  memoriaBoss({
    id: "enemy.kraken-memoria",
    name: "Kraken",
    encounterIds: ["encounter.memoria.kraken"],
    stats: [
      { field: "level", value: 72, sourceIds: [...memoriaEnemySources, "ffwiki-kraken"], verification: "cross-checked" },
      { field: "HP", value: 55536, sourceIds: ["gamefaqs-memoria-71891", "ffwiki-kraken", "cour89-kraken"], verification: "disputed" },
      { field: "HP", value: 59496, sourceIds: ["jegged-memoria-nova-dragon", "opatil-bosses-list-2"], verification: "disputed" },
      ...crossCheckedStats([["MP", 3380], ["EXP", 0], ["AP", 10]], ["gamefaqs-memoria-71891", "ffwiki-kraken"]),
      { field: "Gil", value: 17376, sourceIds: ["gamefaqs-memoria-71891", "cour89-kraken"], verification: "disputed" },
      { field: "Gil", value: 8628, sourceIds: ["ffwiki-kraken", "opatil-bosses-list-2"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.genji-helmet", ["gamefaqs-memoria-71891", "rpgclassics-kraken-bestiary", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.wizard-rod", ["gamefaqs-memoria-71891", "rpgclassics-kraken-bestiary", "opatil-steal-list"]),
      memoriaLoot("semi-rare", null, "Nothing"),
      sourcedLoot("rare", "game-item.gluttons-robe", ["gamefaqs-memoria-71891", "rpgclassics-kraken-bestiary", "opatil-steal-list"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-pinion", ["gamefaqs-memoria-71891", "rpgclassics-kraken-bestiary", "opatil-drop-list"]),
      sourcedLoot("common", "game-item.phoenix-down", ["gamefaqs-memoria-71891", "rpgclassics-kraken-bestiary", "opatil-drop-list"]),
      sourcedLoot("uncommon", "game-item.ether", ["gamefaqs-memoria-71891", "rpgclassics-kraken-bestiary", "opatil-drop-list"]),
      sourcedLoot("rare", "game-item.elixir", ["gamefaqs-memoria-71891", "rpgclassics-kraken-bestiary", "opatil-drop-list"]),
    ],
    facts: [
      memoriaFact("type", "Dragon"),
      memoriaFact("elemental-weakness", "Lightning"),
      memoriaFact("elemental-resistance", "Water absorbed; Ice damage halved"),
      memoriaFact("status-vulnerability", "Slow"),
      memoriaFact("attack", "Water-gun", "Single-target Water damage; enabled by a tentacle. Guides disagree about which side uses it.", ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon", "gamerguides-memoria-kraken"]),
      memoriaFact("attack", "Ink", "Can inflict Darkness; enabled by a tentacle. Guides disagree about which side uses it.", ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon", "gamerguides-memoria-kraken"]),
      memoriaFact("attack", "Leg", "Physical damage to one character; becomes available after a tentacle is defeated and can counter attacks."),
      memoriaFact("attack", "Freeze", "Inflicts Freeze; Body Temp prevents the status."),
      memoriaFact("attack", "Waterga", "Heavy Water-elemental damage."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Equip Water protection and Body Temp", detail: "Water resistance or absorption sharply reduces Kraken's main damage. Body Temp prevents Freeze; Bright Eyes helps with Ink's Darkness.", sourceIds: memoriaEnemySources },
      { title: "Use Lightning after Zidane finishes stealing", detail: "Lightning exploits Kraken's weakness. The two tentacles enable Water-gun and Ink; each can be targeted separately. Their individual stats and loot appear in the component records.", sourceIds: memoriaEnemySources },
    ],
    preparationGuidance: krakenMemoriaPreparationGuidance,
    routeObjectiveIds: ["disc-4.memoria.kraken-steals"],
    notes: [
      "HP claims conflict: GameFAQs and Final Fantasy Wiki list 55,536 while Jegged lists 59,496. Gil reports also differ: GameFAQs lists 17,376 and Final Fantasy Wiki lists 8,628. Preserve both source-scoped disputes; no direct gameplay verification was made.",
      "Steal and drop slot labels follow GameFAQs's four-slot table. The GameFAQs item reference calls Genji Helmet Genji Helm, while the walkthroughs use Genji Helmet. Jegged labels Glutton's Robe Very Rare and gives percentages for the conditional Phoenix Down, Ether, and Elixir drops. Tentacle HP and right-side steal claims conflict across the GameFAQs walkthrough, its older monster list, and RPGClassics; the component dossiers preserve those claims separately.",
    ],
  }, "missable.disc-4.memoria.kraken-steals", "cutoff.memoria.kraken-steals", [...memoriaEnemySources, "ffwiki-kraken", "gamerguides-memoria-kraken", "gamefaqs-monster-list-20490", "rpgclassics-kraken-bestiary", "opatil-steal-list", "opatil-drop-list"]),
  memoriaComponent({
    id: "enemy.kraken-left-tentacle",
    name: "Kraken — Left Tentacle",
    encounterIds: ["encounter.memoria.kraken"],
    stats: [
      { field: "level", value: 71, sourceIds: ["gamefaqs-monster-list-20490", "ffwiki-kraken-left-tentacle"], verification: "cross-checked" },
      { field: "HP", value: 10001, sourceIds: ["gamefaqs-memoria-71891", "gamefaqs-monster-list-20490", "ffwiki-kraken-left-tentacle", "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 18169, sourceIds: ["rpgclassics-kraken-bestiary", "drslice-kraken-left-tentacle"], verification: "disputed" },
      ...crossCheckedStats([["MP", 3339], ["EXP", 0]], ["gamefaqs-monster-list-20490", "ffwiki-kraken-left-tentacle"]),
      { field: "AP", value: 0, sourceIds: ["gamefaqs-monster-list-20490", "cour89-monster-index"], verification: "cross-checked" },
      { field: "Gil", value: 0, sourceIds: ["gamefaqs-monster-list-20490", "cour89-monster-index", "drslice-kraken-left-tentacle"], verification: "disputed" },
      { field: "Gil", value: 4386, sourceIds: ["ffwiki-kraken-left-tentacle", "ffsky-monster-encyclopedia-k"], verification: "disputed" },
    ],
    steals: [
      {
        ...sourcedLoot("common", "game-item.elixir", ["gamefaqs-memoria-71891", "gamefaqs-monster-list-20490", "rpgclassics-kraken-bestiary", "opatil-steal-list"]),
        note: "The older GameFAQs Monster List calls this Very Common; the newer Memoria walkthrough calls the shared tentacle steal Common. The profile normalizes the slot to Common.",
      },
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-monster-list-20490"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-monster-list-20490"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-monster-list-20490"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-monster-list-20490"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Demon", ["gamefaqs-monster-list-20490", "ffsky-monster-encyclopedia-k"]),
      sourcedFact("elemental-weakness", "Lightning", ["gamefaqs-monster-list-20490", "ffsky-monster-encyclopedia-k"]),
      sourcedFact("elemental-resistance", "Water absorbed; Ice damage halved", ["gamefaqs-monster-list-20490", "ffsky-monster-encyclopedia-k"]),
      sourcedFact("status-vulnerability", "None", ["gamefaqs-memoria-71891", "gamefaqs-monster-list-20490"], "GameFAQs says the tentacles have no status weaknesses; its enemy table marks their listed status effects immune."),
      sourcedFact("attack", "Tentacle-activated attacks", ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon", "gamerguides-memoria-kraken"], "GameFAQs lists Water-gun and Ink as Kraken attacks but does not assign them to a side. Jegged and Gamer Guides give opposite left/right assignments."),
    ],
    blueMagic: [],
    strategies: [],
    routeObjectiveIds: [],
    notes: [
      "GameFAQs, Final Fantasy Wiki, and Cour89 list 10,001 HP (Final Fantasy Wiki footnotes 18,169 programmed HP with an early AI-script KO), while RPGClassics and Drslice list 18,169 HP. Gil also conflicts between the Monster List/Cour89/Drslice value of 0 and Final Fantasy Wiki's 4,386. Cour89 independently matches GameFAQs' exact 0 AP. Preserve both HP and Gil values pending direct verification.",
      "The older GameFAQs monster list and Opa-Til give the Left Tentacle a Common Elixir steal; Opa-Til lists a 100% table rate. The current GameFAQs walkthrough reports a Common Elixir steal with shared tentacle details but does not print side-specific tables. The PAL PlayStation Monster List shows all four item-drop tiers blank for this tentacle; modern-release behavior is not verified.",
    ],
  }, [...memoriaTentacleSources, "ffwiki-kraken-left-tentacle", "cour89-monster-index"]),
  memoriaComponent({
    id: "enemy.kraken-right-tentacle",
    name: "Kraken — Right Tentacle",
    encounterIds: ["encounter.memoria.kraken"],
    stats: [
      { field: "level", value: 71, sourceIds: ["gamefaqs-monster-list-20490", "ffwiki-kraken-right-tentacle"], verification: "cross-checked" },
      { field: "HP", value: 10001, sourceIds: ["gamefaqs-memoria-71891", "gamefaqs-monster-list-20490", "ffwiki-kraken-right-tentacle", "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 18168, sourceIds: ["rpgclassics-kraken-bestiary", "drslice-kraken-right-tentacle"], verification: "disputed" },
      ...crossCheckedStats([["MP", 3338], ["EXP", 0]], ["gamefaqs-monster-list-20490", "ffwiki-kraken-right-tentacle"]),
      { field: "AP", value: 0, sourceIds: ["gamefaqs-monster-list-20490", "cour89-monster-index"], verification: "cross-checked" },
      { field: "Gil", value: 0, sourceIds: ["gamefaqs-monster-list-20490", "cour89-monster-index", "drslice-kraken-right-tentacle"], verification: "disputed" },
      { field: "Gil", value: 4362, sourceIds: ["ffwiki-kraken-right-tentacle", "ffsky-monster-encyclopedia-k"], verification: "disputed" },
    ],
    steals: [
      {
        ...sourcedLoot("common", "game-item.elixir", ["gamefaqs-memoria-71891", "gamefaqs-monster-list-20490", "rpgclassics-kraken-bestiary", "opatil-steal-list"]),
        note: "Disputed Common-slot claim: the newer GameFAQs walkthrough reports Elixir with shared tentacle details but does not assign a side; the older GameFAQs Monster List calls Right Tentacle Wing Edge Very Common, while RPGClassics and Opa-Til also list Wing Edge for Right. The profile normalizes the old label to Common; Opa-Til reports 100%.",
      },
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-monster-list-20490"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-monster-list-20490"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-monster-list-20490"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-monster-list-20490"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Demon", ["gamefaqs-monster-list-20490", "ffsky-monster-encyclopedia-k"]),
      sourcedFact("elemental-weakness", "Lightning", ["gamefaqs-monster-list-20490", "ffsky-monster-encyclopedia-k"]),
      sourcedFact("elemental-resistance", "Water absorbed; Ice damage halved", ["gamefaqs-monster-list-20490", "ffsky-monster-encyclopedia-k"]),
      sourcedFact("status-vulnerability", "None", ["gamefaqs-memoria-71891", "gamefaqs-monster-list-20490"], "GameFAQs says the tentacles have no status weaknesses; its enemy table marks their listed status effects immune."),
      sourcedFact("attack", "Tentacle-activated attacks", ["gamefaqs-memoria-71891", "jegged-memoria-nova-dragon", "gamerguides-memoria-kraken"], "GameFAQs lists Water-gun and Ink as Kraken attacks but does not assign them to a side. Jegged and Gamer Guides give opposite left/right assignments."),
    ],
    blueMagic: [],
    strategies: [],
    routeObjectiveIds: [],
    notes: [
      "GameFAQs, Final Fantasy Wiki, and Cour89 list 10,001 HP (Final Fantasy Wiki footnotes 18,168 programmed HP with an early AI-script KO), while RPGClassics and Drslice list 18,168 HP. Gil also conflicts between the Monster List/Cour89/Drslice value of 0 and Final Fantasy Wiki's 4,362. Cour89 independently matches GameFAQs' exact 0 AP. Preserve both HP and Gil values pending direct verification.",
      "The Right Tentacle's normalized Common steal is disputed: the GameFAQs Memoria walkthrough reports an Elixir steal alongside shared tentacle details but does not name a side; its older Monster List calls the Right Wing Edge slot Very Common, and RPGClassics/Opa-Til also list Wing Edge for Right. Opa-Til's 100% rate is a source-reported table value, not game-verified.",
      "The PAL PlayStation Monster List shows all four item-drop tiers blank for this tentacle; modern-release behavior is not verified.",
    ],
  }, [...memoriaTentacleSources, "ffwiki-kraken-right-tentacle", "cour89-monster-index"]),
  memoriaBoss({
    id: "enemy.lich-memoria",
    name: "Lich",
    encounterIds: ["encounter.memoria.lich"],
    stats: [
      { field: "level", value: 71, sourceIds: [...memoriaEnemySources, "ffwiki-lich"], verification: "cross-checked" },
      { field: "HP", value: 58554, sourceIds: [...memoriaEnemySources, "ffwiki-lich"], verification: "cross-checked" },
      ...crossCheckedStats([["MP", 9999], ["EXP", 0], ["AP", 10], ["Gil", 8436]], ["gamefaqs-memoria-71891", "ffwiki-lich"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.genji-gloves", ["gamefaqs-memoria-71891", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.sirens-flute", ["gamefaqs-memoria-71891", "opatil-steal-list"]),
      sourcedLoot("semi-rare", "game-item.black-robe", ["gamefaqs-memoria-71891", "opatil-steal-list"]),
      memoriaLoot("rare", null, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-pinion", ["gamefaqs-memoria-71891", "opatil-drop-list"]),
      sourcedLoot("common", "game-item.phoenix-down", ["gamefaqs-memoria-71891", "opatil-drop-list"]),
      sourcedLoot("uncommon", "game-item.ether", ["gamefaqs-memoria-71891", "opatil-drop-list"]),
      sourcedLoot("rare", "game-item.elixir", ["gamefaqs-memoria-71891", "opatil-drop-list"]),
    ],
    facts: [
      memoriaFact("type", "Demon"),
      memoriaFact("elemental-weakness", "Fire, Wind, and Holy"),
      memoriaFact("elemental-resistance", "Earth absorbed; Shadow damage halved"),
      memoriaFact("status-vulnerability", "Slow"),
      memoriaFact("attack", "LV5 Death", "KOs characters whose levels are multiples of five."),
      memoriaFact("attack", "Death", "Can instantly KO one character."),
      memoriaFact("attack", "Earthquake and Earth Shake", "Earth-elemental damage to the party."),
      memoriaFact("attack", "Death Cutter", "Physical damage with a chance to inflict Doom."),
      memoriaFact("attack", "Doom and Stop", "Status attacks that apply their named effects."),
      memoriaFact("attack", "Venom Powder", "Inflicts Venom."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Prepare for Earth and level-based status attacks", detail: "Use Float or Earth-absorbing/resistant equipment, equip Locomotion and Antibody, and check whether character levels are multiples of five before entering.", sourceIds: memoriaEnemySources },
      { title: "Use Slow and avoid Doomsday", detail: "Slow is effective, and Fire, Wind, or Holy attacks exploit Lich's weaknesses. Do not cast Doomsday while Lich absorbs Earth and halves Shadow damage.", sourceIds: memoriaEnemySources },
    ],
    preparationGuidance: lichMemoriaPreparationGuidance,
    routeObjectiveIds: ["disc-4.memoria.lich-steals"],
    notes: [
      "GameFAQs, Jegged, and Final Fantasy Wiki agree on Lich's 58,554 HP and Level 71; Final Fantasy Wiki also corroborates MP, EXP, AP, and Gil. The separate checkpoint 14 warning is linked to the approach immediately before this encounter.",
      "Steal and drop slot labels follow GameFAQs's four-slot table. Jegged labels Black Robe Rare rather than Semi-Rare and uses different rarity terms for the Phoenix Down, Ether, and Elixir drops.",
    ],
  }, "missable.disc-4.memoria.lich-steals", "cutoff.memoria.lich-steals", [...memoriaEnemySources, "ffwiki-lich", "opatil-steal-list", "opatil-drop-list"]),
  memoriaBoss({
    id: "enemy.deathguise",
    name: "Deathguise",
    encounterIds: ["encounter.memoria.deathguise"],
    stats: [
      { field: "level", value: 74, sourceIds: [...deathguiseEnemySources], verification: "cross-checked" },
      { field: "HP", value: 55535, sourceIds: [...deathguiseEnemySources], verification: "cross-checked" },
      ...crossCheckedStats([["MP", 9999], ["EXP", 0], ["Gil", 8916]], ["gamefaqs-memoria-71891", "ffwiki-deathguise"]),
      { field: "AP", value: 0, sourceIds: ["gamefaqs-memoria-71891", "cour89-monster-index"], verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.elixir", ["gamefaqs-memoria-71891", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.black-belt", ["gamefaqs-memoria-71891", "opatil-steal-list"]),
      memoriaLoot("semi-rare", null, "Nothing"),
      sourcedLoot("rare", "game-item.duel-claws", ["gamefaqs-memoria-71891", "opatil-steal-list"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.wing-edge", ["gamefaqs-memoria-71891", "opatil-drop-list"]),
      sourcedLoot("common", "game-item.phoenix-down", ["gamefaqs-memoria-71891", "opatil-drop-list"]),
      sourcedLoot("uncommon", "game-item.ether", ["gamefaqs-memoria-71891", "opatil-drop-list"]),
      sourcedLoot("rare", "game-item.elixir", ["gamefaqs-memoria-71891", "opatil-drop-list"]),
    ],
    facts: [
      memoriaFact("type", "Demon and Aerial", undefined, deathguiseEnemySources),
      memoriaFact("elemental-weakness", "Ice and Wind", undefined, deathguiseEnemySources),
      memoriaFact("elemental-resistance", "Earth nullified", undefined, deathguiseEnemySources),
      memoriaFact("status-vulnerability", "Sleep and Slow", undefined, deathguiseEnemySources),
      memoriaFact("attack", "Meteor", "Deathguise opens the battle with this party-wide non-elemental attack.", deathguiseEnemySources),
      memoriaFact("attack", "Spin", "Physical damage to the whole party while Deathguise is open.", deathguiseEnemySources),
      memoriaFact("attack", "Demon's Claw", "Physical damage to one character while Deathguise is open.", deathguiseEnemySources),
      memoriaFact("attack", "Death and LV5 Death", "Can KO a target; LV5 Death affects characters whose levels are multiples of five.", deathguiseEnemySources),
      memoriaFact("attack", "Twister", "Wind-elemental damage to the party while Deathguise is closed.", deathguiseEnemySources),
    ],
    blueMagic: [],
    strategies: [
      { title: "Protect against Wind and the opening Meteor", detail: "Equip Wind resistance and heal after the opening Meteor. Check levels that are multiples of five before the fight to reduce the risk from LV5 Death.", sourceIds: deathguiseEnemySources },
      { title: "Use Sleep while attempting the steals", detail: "Sleep and Slow are effective. Keep Zidane stealing through the Elixir, Black Belt, and Duel Claws slots before using strong attacks to finish the fight.", sourceIds: deathguiseEnemySources },
    ],
    preparationGuidance: deathguisePreparationGuidance,
    routeObjectiveIds: ["disc-4.memoria.deathguise-steals"],
    notes: [
      "GameFAQs, Jegged, and Final Fantasy Wiki agree on 55,535 HP and Level 74; Final Fantasy Wiki also corroborates MP, EXP, and Gil but displays no AP value. The attack pattern changes between open and closed forms.",
      "Steal and drop slot labels follow GameFAQs's four-slot table. Jegged labels Duel Claws Very Rare and uses different rarity terms for the Phoenix Down, Ether, and Elixir drops; the steal opportunity closes after this one-time battle.",
    ],
  }, "missable.disc-4.memoria.deathguise-steals", "cutoff.memoria.deathguise-steals", [...deathguiseEnemySources, "opatil-steal-list", "opatil-drop-list", "cour89-monster-index"]),
];

const finalBattleEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.trance-kuja",
    name: "Trance Kuja",
    encounterIds: ["encounter.final-battle.trance-kuja"],
    stats: [
      { field: "level", value: 76, sourceIds: [...finalBattleStatsSources, "ffwiki-trance-kuja"], verification: "cross-checked" },
      { field: "HP", value: 55536, sourceIds: ["gamefaqs-the-final-battle-71891", "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 55535, sourceIds: ["jegged-kuja-necron-final-showdown", "ffwiki-trance-kuja"], verification: "disputed" },
      ...crossCheckedStats([["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-the-final-battle-71891", "ffwiki-trance-kuja"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.ether", ["gamefaqs-the-final-battle-71891", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.white-robe", ["gamefaqs-the-final-battle-71891", "opatil-steal-list"]),
      sourcedLoot("semi-rare", null, ["gamefaqs-the-final-battle-71891"], "Nothing"),
      sourcedLoot("rare", "game-item.rebirth-ring", ["gamefaqs-the-final-battle-71891", "opatil-steal-list"]),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-the-final-battle-71891"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-the-final-battle-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-the-final-battle-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-the-final-battle-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", ["gamefaqs-the-final-battle-71891", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("type", "Aerial", ["gamefaqs-the-final-battle-71891", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-weakness", "None", ["gamefaqs-the-final-battle-71891", "cavesofnarshe-enemies"]),
      sourcedFact("elemental-resistance", "None", ["gamefaqs-the-final-battle-71891", "cavesofnarshe-enemies"]),
      sourcedFact("status-vulnerability", "Darkness and Slow", ["gamefaqs-the-final-battle-71891", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("attack", "Flare, Holy, Ultima, and Reflect", ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"], "Mostly magical attacks; Kuja can cast Reflect on himself."),
      sourcedFact("attack", "Curaga", ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"], "Kuja can heal himself."),
      sourcedFact("attack", "Flare Star", ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"], "Party-wide damage equal to 35 times each character's level; may occur as a counter, especially at low HP."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Attempt selected steals before dealing damage", detail: "Trance Kuja's one-fight table includes Ether, White Robe, and Rebirth Ring. No return to the save point is possible after this encounter, so complete selected steals before finishing him.", sourceIds: ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"] },
      { title: "Keep the party healed near the end", detail: "Flare Star can punish the party near Kuja's defeat. Keep HP high and avoid Auto-Reflect, which the source warns can lead to dangerous counters.", sourceIds: ["gamefaqs-the-final-battle-71891", "ffonline-final-battle"] },
    ],
    preparationGuidance: tranceKujaPreparationGuidance,
    routeObjectiveIds: ["disc-4.the-final-battle.trance-kuja", "disc-4.the-final-battle.trance-kuja-steals"],
    notes: ["HP reports differ by one point: GameFAQs lists 55,536, while Jegged and Final Fantasy Wiki list 55,535. Both values remain disputed; Final Fantasy Wiki corroborates all remaining core stats."],
  }, finalBattleChapterId, [...finalBattleEnemySources, "ffwiki-trance-kuja", "opatil-steal-list"], ["missable.disc-4.the-final-battle.trance-kuja-steals"], ["cutoff.final-battle.trance-kuja-steals"]),
  chapterBoss({
    id: "enemy.necron",
    name: "Necron",
    encounterIds: ["encounter.final-battle.necron"],
    stats: [
      { field: "level", value: 69, sourceIds: finalBattleEnemySources, verification: "cross-checked" },
      { field: "HP", value: 54100, sourceIds: [...finalBattleStatsSources, "ffwiki-necron-boss"], verification: "cross-checked" },
      ...crossCheckedStats([["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-the-final-battle-71891", "ffwiki-necron-boss"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.elixir", ["gamefaqs-the-final-battle-71891", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.elixir", ["gamefaqs-the-final-battle-71891", "opatil-steal-list"]),
      sourcedLoot("semi-rare", "game-item.elixir", ["gamefaqs-the-final-battle-71891", "opatil-steal-list"]),
      sourcedLoot("rare", "game-item.elixir", ["gamefaqs-the-final-battle-71891", "opatil-steal-list"]),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-the-final-battle-71891"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-the-final-battle-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-the-final-battle-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-the-final-battle-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Aerial", ["gamefaqs-the-final-battle-71891", "ffsky-monster-encyclopedia-n"]),
      sourcedFact("elemental-weakness", "Wind and Holy", ["gamefaqs-the-final-battle-71891", "ffsky-monster-encyclopedia-n"]),
      sourcedFact("elemental-resistance", "Earth nullified", ["gamefaqs-the-final-battle-71891", "ffsky-monster-encyclopedia-n"]),
      sourcedFact("status-vulnerability", "Slow", ["gamefaqs-the-final-battle-71891", "ffsky-monster-encyclopedia-n"]),
      sourcedFact("attack", "Firaga, Blizzaga, Thundaga, Flare, Holy, and Meteor", ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"], "Can use elemental spells against one target or the whole party; Meteor deals heavy party damage."),
      sourcedFact("attack", "Blue Shockwave", ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"], "Reduces one character's HP to 1."),
      sourcedFact("attack", "Neutron Ring", ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"], "Heavy physical damage to the party."),
      sourcedFact("attack", "Grand Cross", ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"], "Can inflict a wide range of status effects on the party."),
      sourcedFact("attack", "Curaga, Shell, and Protect", ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"], "Necron can use these spells on itself."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Protect against status effects and major elements", detail: "Grand Cross can inflict many status effects. Prepare status defenses and protect against Fire, Ice, Lightning, and Holy before leaving the party menu after Kuja.", sourceIds: ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"] },
      { title: "Check the four Elixir steal tiers", detail: "GameFAQs lists Elixir in all four steal slots. Jegged lists a single Common Elixir slot with its own probability; the discrepancy is recorded rather than collapsed.", sourceIds: ["gamefaqs-the-final-battle-71891", "jegged-kuja-necron-final-showdown"] },
    ],
    preparationGuidance: necronPreparationGuidance,
    routeObjectiveIds: ["disc-4.the-final-battle.necron-steals"],
    notes: ["The steal tables disagree: GameFAQs and Final Fantasy Wiki list Elixir in Common, Uncommon, Semi-Rare, and Rare slots; Jegged lists one Common Elixir steal at 70%. Final Fantasy Wiki displays no numeric enemy level and therefore does not corroborate the guide's Level 69 claim."],
  }, finalBattleChapterId, [...finalBattleEnemySources, "ffwiki-necron-boss", "opatil-steal-list"], ["missable.disc-4.the-final-battle.necron-steals"], ["cutoff.final-battle.necron-steals"]),
];

const ozmaEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.ozma",
    name: "Ozma",
    encounterIds: ["encounter.final-preparations.ozma"],
    stats: crossCheckedStats([["level", 99], ["HP", 55535], ["MP", 9999], ["EXP", 65535], ["AP", 100], ["Gil", 18312]], ["gamefaqs-ultimate-monster-71891", "ffwiki-ozma"]),
    steals: [
      sourcedLoot("common", "game-item.elixir", ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "ffwiki-ozma"]),
      sourcedLoot("uncommon", "game-item.robe-of-lords", ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "ffwiki-ozma"]),
      sourcedLoot("semi-rare", "game-item.dark-matter", ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "ffwiki-ozma"]),
      sourcedLoot("rare", "game-item.pumice-piece", ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "ffwiki-ozma"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.pumice", ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "ffwiki-ozma"]),
      sourcedLoot("common", "game-item.dark-matter", ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "ffwiki-ozma"]),
      sourcedLoot("uncommon", "game-item.dark-matter", ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "ffwiki-ozma"]),
      sourcedLoot("rare", "game-item.dark-matter", ["gamefaqs-ultimate-monster-71891", "gamefaqs-items-71891", "ffwiki-ozma"]),
    ],
    facts: [
      sourcedFact("type", "Aerial", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"]),
      sourcedFact("elemental-weakness", "Wind and Holy; Shadow after Friendly Creatures", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"], "Completing the Friendly Creatures quest changes Ozma's Shadow affinity from absorption to weakness."),
      sourcedFact("elemental-resistance", "Earth nullified; Shadow absorbed if Friendly Creatures is incomplete", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"]),
      sourcedFact("status-vulnerability", "Darkness and Slow", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"]),
      sourcedFact("attack", "Doomsday", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"], "Heavy party-wide Shadow damage. After Friendly Creatures, Ozma becomes weak to Shadow but still casts Doomsday, which can damage it."),
      sourcedFact("attack", "Flare, Holy, and LV4 Holy", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"], "Powerful elemental or non-elemental magic; LV4 Holy checks character levels divisible by four."),
      sourcedFact("attack", "Absorb MP", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"], "Drains a character's MP."),
      sourcedFact("attack", "Mini, Death, and LV5 Death", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"], "Mini targets the party; Death can KO one character; LV5 Death targets characters at levels divisible by five."),
      sourcedFact("attack", "Esuna", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"], "Removes status ailments from Ozma."),
      sourcedFact("attack", "Curse", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"], "Heavy party damage and Darkness, Confuse, Mini, Poison, and Slow."),
      sourcedFact("attack", "Flare Star", ["gamefaqs-ultimate-monster-71891", "cour89-ozma", "ffwiki-ozma"], "Damage equal to 50 times the target's level; can miss."),
      sourcedFact("attack", "Meteor", ["gamefaqs-ultimate-monster-71891", "ffwiki-ozma"], "Unblockable party-wide damage with a wide random range."),
      sourcedFact("attack", "Curaga and Berserk counters", ["gamefaqs-ultimate-monster-71891", "ffsky-monster-encyclopedia-o"], "Ozma can counter damage by healing itself with Curaga or inflicting Berserk on the attacker."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Complete Friendly Creatures before the fight", detail: "Finishing the creature quest makes Ozma physically reachable and changes its Shadow affinity from absorbing Shadow to being weak to it. The sidequest makes the fight easier but is not required to reach the Air Garden.", sourceIds: ["gamefaqs-ultimate-monster-71891", "ffwiki-ozma"] },
      { title: "Choose an elemental and level-multiple strategy", detail: "Protect against Shadow and Holy and cover Curse's status effects. Caves of Narshe recommends Shadow/Holy absorption for key party members; the GameFAQs AI analysis advises at least one character nullify rather than absorb each element so Ozma keeps those attacks in its move pool. Caves advises avoiding levels divisible by four or five, RPGClassics advises avoiding multiples of five, while the GameFAQs sidequest guide recommends at least one multiple of four and exactly one multiple of five to broaden Ozma's move pool. These are source-specific tradeoffs, not a universal party-level target.", sourceIds: ["gamefaqs-ultimate-monster-71891", "cavesofnarshe-ozma", "rpgclassics-ozma"] },
      { title: "Finish the selected steals before attacking", detail: "Ozma can fill its ATB and act before a command when it is idle. Delay attacks until Zidane completes the selected steals; Dark Matter and Pumice Piece occupy its rare slots.", sourceIds: ["gamefaqs-ultimate-monster-71891", "cavesofnarshe-ozma"] },
      { title: "Do not rely on Slow for extra turns", detail: "Slow is listed as a vulnerability, but the GameFAQs AI analysis says Ozma can fill its ATB and act before a command when idle, making Slow of little value. Where possible, fit actions into its spell animation instead of treating Slow as a safety window.", sourceIds: ["gamefaqs-ultimate-monster-71891", "ffwiki-ozma", "cour89-ozma"] },
    ],
    preparationGuidance: ozmaPreparationGuidance,
    routeObjectiveIds: ["disc-4.final-preparations.ozma-steals", "disc-4.final-preparations.ozma-defeated", "disc-4.final-preparations.ozma-rewards"],
    notes: [
      "The GameFAQs table lists Dark Matter in all three conditional drop slots in addition to a Semi-Rare steal and the one-time Treno auction. The separate drop paths preserve the slots without treating any conditional drop as guaranteed.",
      "Friendly Creatures changes physical reach and Shadow affinity. Exact character level is not required by the route; level-multiple warnings describe Ozma's LV4 Holy and LV5 Death targeting rules.",
      "Final Fantasy Wiki independently corroborates Ozma's six core stats (Level 99, 55,535 HP, 9,999 MP, 65,535 EXP, 100 AP, 18,312 Gil) and ordered steal/drop identities; GameFAQs supplies the named rarity labels, and no direct game or release-specific verification was made.",
    ],
  }, finalPreparationsChapterId, ozmaEnemySources, ["missable.disc-4.final-preparations.ozma-steals"], ["cutoff.final-preparations.final-battle"]),
];

const alexandriaEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.masked-man-opening",
    name: "Masked Man (opening Baku)",
    encounterIds: ["encounter.alexandria.masked-man-opening"],
    stats: [
      { field: "level", value: 1, sourceIds: ["gamefaqs-alexandria-71891", "jegged-prima-vista", "ffwiki-masked-man"], verification: "cross-checked" },
      { field: "HP", value: 188, sourceIds: ["gamefaqs-alexandria-71891", "jegged-prima-vista", "ffwiki-masked-man", "cour89-masked-man"], verification: "disputed" },
      { field: "HP", value: 160, sourceIds: ["gamefaqs-walkthrough-15690"], verification: "disputed" },
      ...crossCheckedStats([["MP", 223], ["EXP", 0]], ["gamefaqs-alexandria-71891", "ffwiki-masked-man"]),
      { field: "AP", value: 0, sourceIds: ["gamefaqs-alexandria-71891", "cour89-monster-index"], verification: "cross-checked" },
      { field: "Gil", value: 0, sourceIds: ["gamefaqs-alexandria-71891", "cour89-masked-man"], verification: "disputed" },
      { field: "Gil", value: 805, sourceIds: ["ffwiki-masked-man", "drslice-masked-man"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.potion", ["gamefaqs-alexandria-71891", "ffwiki-masked-man"]),
      sourcedLoot("uncommon", "game-item.wrist", ["gamefaqs-alexandria-71891", "ffwiki-masked-man"]),
      sourcedLoot("semi-rare", "game-item.mage-masher", ["gamefaqs-alexandria-71891", "ffwiki-masked-man"]),
      sourcedLoot("rare", null, ["gamefaqs-alexandria-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-alexandria-71891"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-alexandria-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-alexandria-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-alexandria-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", ["gamefaqs-alexandria-71891", "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-weakness", "None listed", ["gamefaqs-alexandria-71891", "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-resistance", "None listed", ["gamefaqs-alexandria-71891", "ffsky-monster-encyclopedia-m"]),
      sourcedFact("status-vulnerability", "None listed", ["gamefaqs-alexandria-71891", "ffsky-monster-encyclopedia-m"]),
      sourcedFact("attack", "Ow", ["gamefaqs-alexandria-71891", "jegged-prima-vista"], "The Masked Man trips and loses his turn."),
    ],
    blueMagic: [],
    strategies: [{
      title: "Steal the three useful items before finishing the fight",
      detail: "All four starting characters can use Steal; take Potion, Wrist, and Mage Masher before attacking, prioritizing Mage Masher as Zidane's early weapon upgrade. Baku's weak physical attacks and occasional trip make the opening tutorial low pressure. The items have later recovery routes, so these are valuable early copies rather than permanent item-type losses.",
      sourceIds: maskedManSources,
    }],
    preparationGuidance: maskedManPreparationGuidance,
    routeObjectiveIds: ["disc-1.alexandria.masked-man-steals"],
    notes: [
      "GameFAQs 71891, Jegged, Final Fantasy Wiki, and Cour89 list 188 HP, while GheddonLN's older FAQ lists 160 HP; both claims remain disputed. Final Fantasy Wiki and Drslice report 805 Gil against GameFAQs/Cour89's 0; Final Fantasy Wiki corroborates Level 1, 223 MP, and 0 EXP, while AP remains unsupported by the wiki table.",
      "RPGClassics identifies the Masked Man as Baku after this encounter. Its later Crash Site fight has its own profile and different steal table.",
    ],
  }, alexandriaChapterId, [...maskedManSources, "ffwiki-masked-man", "cour89-monster-index"], ["missable.disc-1.alexandria.masked-man-steals"], ["cutoff.alexandria.masked-man-steals"]),
];
const kingLeoEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.king-leo-stage",
    name: "King Leo (Prima Vista stage)",
    encounterIds: ["encounter.alexandria.king-leo-stage"],
    stats: [
      ...crossCheckedStats([["level", 1], ["MP", 373], ["EXP", 0], ["Gil", 0]], ["ffwiki-king-leo", "cour89-king-leo"]),
      { field: "HP", value: 186, sourceIds: ["ffwiki-king-leo", "cour89-king-leo"], verification: "disputed" },
      { field: "HP", value: 188, sourceIds: ["video-games-museum-king-leo-26767"], verification: "disputed" },
    ],
    steals: [],
    drops: [],
    facts: [
      sourcedFact("type", "Humanoid and Heavy", ["ffwiki-king-leo"]),
      sourcedFact("elemental-resistance", "Healing is absorbed; all listed attack elements take normal damage", ["ffwiki-king-leo"]),
      sourcedFact("attack", "Taste steel! and Poly", ["ffwiki-king-leo", "ffsky-monster-encyclopedia-k"]),
    ],
    blueMagic: [],
    strategies: [{ title: "Use regular attacks; SFX is performance only", detail: "King Leo's stage battle ends after ordinary attacks. SFX options are performance effects and do not damage the enemy; there are no modeled steals, drops, or normal battle rewards.", sourceIds: ["ffwiki-king-leo", "jegged-alexandria", "cour89-king-leo"] }],
    preparationGuidance: { levelRationale: "King Leo's Level 1 is a stage-enemy stat, not a party-level recommendation. The forced opening performance gives no separate preparation window.", optionalGrinding: "No reviewed source recommends grinding for this scripted stage encounter.", setupAdvice: "Use ordinary attacks to end the mock battle. Do not spend turns on SFX expecting damage, and do not expect steal, drop, EXP, AP, or Gil rewards.", confidence: "partial", sourceIds: ["ffwiki-king-leo"] },
    routeObjectiveIds: [],
    notes: ["Final Fantasy Wiki and Cour89 corroborate Level 1, 373 MP, 0 EXP, 0 Gil, and 186 HP (Cour89 lists 0 AP while Final Fantasy Wiki leaves AP blank, so no scalar AP is modeled). A published PlayStation walkthrough reports 188 HP; both HP claims remain disputed. King Leo, Zenero, and Benero are distinct components of the same forced stage formation; each has a separate profile with no modeled loot."],
  }, alexandriaChapterId, ["ffwiki-king-leo", "cour89-king-leo", "video-games-museum-king-leo-26767"]),
  chapterBoss({
    id: "enemy.zenero-stage",
    name: "Zenero (Prima Vista stage)",
    encounterIds: ["encounter.alexandria.king-leo-stage"],
    stats: crossCheckedStats([["level", 1], ["HP", 32], ["MP", 149], ["EXP", 0], ["Gil", 0]], ["ffwiki-zenero-stage", "opatil-zenero-stage"]),
    steals: [], drops: [],
    facts: [sourcedFact("type", "Humanoid and Heavy", ["ffwiki-zenero-stage"]), sourcedFact("elemental-resistance", "Healing is absorbed; all listed attack elements take normal damage", ["ffwiki-zenero-stage"])],
    blueMagic: [],
    strategies: [{ title: "Use regular attacks; SFX is performance only", detail: "Zenero is part of the forced stage trio. SFX options do not deal damage; the published tables list no steals, drops, or normal battle rewards.", sourceIds: ["ffwiki-zenero-stage", "jegged-alexandria", "cour89-zenero-stage"] }],
    preparationGuidance: { levelRationale: "Zenero's Level 1 is a stage-enemy stat, not a party-level recommendation. The forced opening performance gives no separate preparation window.", optionalGrinding: "No reviewed source recommends grinding for this scripted stage encounter.", setupAdvice: "Use ordinary attacks to finish the stage fight. Do not use SFX expecting damage, and do not expect loot, EXP, AP, or Gil rewards.", confidence: "partial", sourceIds: ["ffwiki-zenero-stage"] },
    routeObjectiveIds: [],
    notes: ["Final Fantasy Wiki and OpaTil corroborate Level 1, 32 HP, 149 MP, 0 EXP, and 0 Gil. OpaTil lists 0 AP while Final Fantasy Wiki leaves the field blank, so no scalar AP is modeled. The component remains distinct from King Leo and Benero."],
  }, alexandriaChapterId, ["ffwiki-zenero-stage", "opatil-zenero-stage"]),
  chapterBoss({
    id: "enemy.benero-stage",
    name: "Benero (Prima Vista stage)",
    encounterIds: ["encounter.alexandria.king-leo-stage"],
    stats: crossCheckedStats([["level", 1], ["HP", 28], ["MP", 149], ["EXP", 0], ["Gil", 0]], ["ffwiki-benero-stage", "cour89-benero-stage"]),
    steals: [], drops: [],
    facts: [sourcedFact("type", "Humanoid and Heavy", ["ffwiki-benero-stage"]), sourcedFact("elemental-resistance", "Healing is absorbed; all listed attack elements take normal damage", ["ffwiki-benero-stage"])],
    blueMagic: [],
    strategies: [{ title: "Use regular attacks; SFX is performance only", detail: "Benero is part of the forced stage trio. SFX options do not deal damage; the published table lists no steals, drops, or normal battle rewards.", sourceIds: ["ffwiki-benero-stage", "jegged-alexandria", "cour89-benero-stage"] }],
    preparationGuidance: { levelRationale: "Benero's Level 1 is a stage-enemy stat, not a party-level recommendation. The forced opening performance gives no separate preparation window.", optionalGrinding: "No reviewed source recommends grinding for this scripted stage encounter.", setupAdvice: "Use ordinary attacks to finish the stage fight. Do not use SFX expecting damage, and do not expect loot, EXP, AP, or Gil rewards.", confidence: "partial", sourceIds: ["ffwiki-benero-stage"] },
    routeObjectiveIds: [],
    notes: ["Final Fantasy Wiki and Cour89 corroborate Level 1, 28 HP, 149 MP, 0 EXP, 0 Gil, and no steals/drops. Cour89 lists 0 AP while Final Fantasy Wiki leaves AP blank, so no scalar AP is modeled. The component remains distinct from King Leo and Zenero."],
  }, alexandriaChapterId, ["ffwiki-benero-stage", "cour89-benero-stage"]),

];
const steinerStageRematchEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.steiner-stage-rematch", name: "Steiner (Prima Vista stage rematch)", encounterIds: ["encounter.alexandria.steiner-stage-rematch"],
    stats: [...crossCheckedStats([["level", 1], ["MP", 620], ["EXP", 0]], ["ffwiki-steiner-stage-rematch", "cour89-steiner-stage-rematch"]), { field: "HP", value: 167, sourceIds: ["ffwiki-steiner-stage-rematch", "opatil-enemies-list-1", "drslice-steiner-stage-rematch"], verification: "disputed" }, { field: "HP", value: 168, sourceIds: ["cour89-steiner-stage-rematch", "ffsky-monster-encyclopedia-s"], verification: "disputed" }, { field: "Gil", value: 355, sourceIds: ["ffwiki-steiner-stage-rematch", "opatil-enemies-list-1"], verification: "disputed" }, { field: "Gil", value: 0, sourceIds: ["cour89-steiner-stage-rematch", "drslice-steiner-stage-rematch", "ffsky-monster-encyclopedia-s"], verification: "disputed" }],
    steals: [], drops: [], facts: [sourcedFact("type", "Humanoid and Heavy", ["ffwiki-steiner-stage-rematch"]), sourcedFact("elemental-resistance", "Healing is absorbed; all listed attack elements take normal damage", ["ffwiki-steiner-stage-rematch"])], blueMagic: [],
    strategies: [{ title: "Defeat the two Knights, then focus Steiner", detail: "Vivi and Garnet join this stage rematch. The source-modelled Haagen and Weimar flee after physical attacks; then use ordinary attacks or Fire against Steiner. No steal, drop, or AP claim is inferred from blank table fields.", sourceIds: ["ffwiki-steiner-stage-rematch", "ffwiki-haagen-stage", "ffwiki-weimar-stage"] }],
    preparationGuidance: { levelRationale: "This Steiner form's Level 1 is a stage-enemy stat, not a party-level recommendation. Vivi and Garnet join as part of the scripted scene.", optionalGrinding: "No reviewed source recommends grinding for this scripted stage rematch.", setupAdvice: "Use physical attacks to remove Haagen and Weimar, then attack Steiner; Fire is a documented route option. Do not expect steals, drops, or an AP reward from blank table fields.", confidence: "partial", sourceIds: ["ffwiki-steiner-stage-rematch", "ffwiki-haagen-stage", "ffwiki-weimar-stage"] },
    routeObjectiveIds: [], notes: ["Final Fantasy Wiki (#6) and Cour89 corroborate Level 1, 620 MP, 0 EXP, and empty loot while disagreeing on HP (167 on Final Fantasy Wiki/OpaTil/Drslice vs. 168 on Cour89) and Gil (355 on Final Fantasy Wiki/OpaTil vs. 0 on Cour89/Drslice); both conflicts remain disputed. Cour89 and OpaTil list 0 AP while Final Fantasy Wiki leaves AP blank, so no scalar AP is modeled."],
  }, alexandriaChapterId, ["ffwiki-steiner-stage-rematch", "cour89-steiner-stage-rematch", "ffwiki-haagen-stage", "ffwiki-weimar-stage"]),
  chapterBoss({
    id: "enemy.haagen-stage", name: "Haagen (Prima Vista stage)", encounterIds: ["encounter.alexandria.steiner-stage-rematch"],
    stats: [...crossCheckedStats([["level", 1], ["MP", 673], ["EXP", 0]], ["ffwiki-haagen-stage", "cour89-haagen-stage"]), { field: "HP", value: 33, sourceIds: ["ffwiki-haagen-stage", "opatil-enemies-list-1"], verification: "disputed" }, { field: "HP", value: 34, sourceIds: ["cour89-haagen-stage", "ffsky-monster-encyclopedia-h"], verification: "disputed" }, { field: "Gil", value: 72, sourceIds: ["ffwiki-haagen-stage", "opatil-enemies-list-1"], verification: "disputed" }, { field: "Gil", value: 0, sourceIds: ["cour89-haagen-stage", "ffsky-monster-encyclopedia-h"], verification: "disputed" }],
    steals: [], drops: [], facts: [sourcedFact("type", "Humanoid and Heavy", ["ffwiki-haagen-stage"]), sourcedFact("elemental-resistance", "Healing is absorbed; all listed attack elements take normal damage", ["ffwiki-haagen-stage"])], blueMagic: [],
    strategies: [{ title: "One physical attack makes Haagen flee", detail: "Haagen is a component of the forced Steiner stage rematch. A physical attack makes him flee; no loot or AP is inferred from the table's blank AP field.", sourceIds: ["ffwiki-haagen-stage", "cour89-haagen-stage"] }],
    preparationGuidance: { levelRationale: "Haagen's Level 1 is a stage-enemy stat, not a party-level recommendation.", optionalGrinding: "No reviewed source recommends grinding for this scripted stage rematch.", setupAdvice: "Use a physical attack to make Haagen flee, then continue the required stage battle. Do not expect steal, drop, or AP rewards from blank table fields.", confidence: "partial", sourceIds: ["ffwiki-haagen-stage"] },
    routeObjectiveIds: [], notes: ["Final Fantasy Wiki and Cour89 corroborate Level 1, 673 MP, 0 EXP, and empty loot while disagreeing on HP (33 on Final Fantasy Wiki/OpaTil vs. 34 on Cour89) and Gil (72 on Final Fantasy Wiki/OpaTil vs. 0 on Cour89); both conflicts remain disputed. Cour89 and OpaTil list 0 AP while Final Fantasy Wiki leaves AP blank, so no scalar AP is modeled."],
  }, alexandriaChapterId, ["ffwiki-haagen-stage", "cour89-haagen-stage"]),
  chapterBoss({
    id: "enemy.weimar-stage", name: "Weimar (Prima Vista stage)", encounterIds: ["encounter.alexandria.steiner-stage-rematch"],
    stats: [...crossCheckedStats([["level", 1], ["MP", 721], ["EXP", 0]], ["ffwiki-weimar-stage", "cour89-weimar-stage"]), { field: "HP", value: 38, sourceIds: ["ffwiki-weimar-stage", "opatil-enemies-list-1", "ffsky-monster-encyclopedia-w"], verification: "disputed" }, { field: "HP", value: 39, sourceIds: ["cour89-weimar-stage"], verification: "disputed" }, { field: "Gil", value: 73, sourceIds: ["ffwiki-weimar-stage", "opatil-enemies-list-1"], verification: "disputed" }, { field: "Gil", value: 0, sourceIds: ["cour89-weimar-stage", "ffsky-monster-encyclopedia-w"], verification: "disputed" }],
    steals: [], drops: [], facts: [sourcedFact("type", "Humanoid and Heavy", ["ffwiki-weimar-stage"]), sourcedFact("elemental-resistance", "Healing is absorbed; all listed attack elements take normal damage", ["ffwiki-weimar-stage"])], blueMagic: [],
    strategies: [{ title: "One physical attack normally makes Weimar flee", detail: "Weimar is a component of the forced Steiner stage rematch. A physical attack normally makes him flee; no loot or AP is inferred from the table's blank AP field.", sourceIds: ["ffwiki-weimar-stage", "cour89-weimar-stage"] }],
    preparationGuidance: { levelRationale: "Weimar's Level 1 is a stage-enemy stat, not a party-level recommendation.", optionalGrinding: "No reviewed source recommends grinding for this scripted stage rematch.", setupAdvice: "Use a physical attack to make Weimar flee, then continue the required stage battle. Do not expect steal, drop, or AP rewards from blank table fields.", confidence: "partial", sourceIds: ["ffwiki-weimar-stage"] },
    routeObjectiveIds: [], notes: ["Final Fantasy Wiki and Cour89 corroborate Level 1, 721 MP, 0 EXP, and empty loot while disagreeing on HP (38 on Final Fantasy Wiki/OpaTil vs. 39 on Cour89) and Gil (73 on Final Fantasy Wiki/OpaTil vs. 0 on Cour89); both conflicts remain disputed. Cour89 and OpaTil list 0 AP while Final Fantasy Wiki leaves AP blank, so no scalar AP is modeled."],
  }, alexandriaChapterId, ["ffwiki-weimar-stage", "cour89-weimar-stage"]),
];
const remainingSteinerStageEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.steiner-pole-room", name: "Steiner (Prima Vista Pole Room)", encounterIds: ["encounter.alexandria.steiner-pole-room"],
    stats: [...crossCheckedStats([["level", 1], ["HP", 169], ["MP", 523]], ["ffwiki-steiner-stage-rematch", "ign-steiner-boss-faq", "cour89-steiner-pole-room"]), ...crossCheckedStats([["EXP", 0], ["Gil", 0]], ["ffwiki-steiner-stage-rematch", "cour89-steiner-pole-room"])],
    steals: [sourcedLoot("common", "game-item.leather-hat", ["ffwiki-steiner-stage-rematch", "cour89-steiner-pole-room"]), sourcedLoot("uncommon", "game-item.silk-shirt", ["ffwiki-steiner-stage-rematch", "cour89-steiner-pole-room"]), sourcedLoot("semi-rare", null, ["ffwiki-steiner-stage-rematch", "cour89-steiner-pole-room"], "Nothing"), sourcedLoot("rare", null, ["ffwiki-steiner-stage-rematch", "cour89-steiner-pole-room"], "Nothing")],
    drops: [], facts: [sourcedFact("type", "Humanoid and Heavy", ["ffwiki-steiner-stage-rematch"]), sourcedFact("elemental-resistance", "Healing is absorbed; all listed attack elements take normal damage", ["ffwiki-steiner-stage-rematch"]), sourcedFact("attack", "Attack and Moonlight Slash", ["ffwiki-steiner-stage-rematch", "ffsky-monster-encyclopedia-s"])], blueMagic: [],
    strategies: [{ title: "Steal the Leather Hat and Silk Shirt before finishing", detail: "The Pole Room is the only opening Steiner form with modeled steals. Take its guaranteed Leather Hat and chance-based Silk Shirt before using ordinary attacks to finish the scripted fight.", sourceIds: ["ffwiki-steiner-stage-rematch", "jegged-alexandria-castle"] }],
    preparationGuidance: { levelRationale: "This Steiner form's Level 1 is an enemy stat, not a party-level target.", optionalGrinding: "No reviewed source recommends grinding for the scripted Pole Room battle.", setupAdvice: "Use the starting party's Steal command for Leather Hat and Silk Shirt before attacking. The item types have later routes, so this is an early-copy opportunity rather than a permanent item-type loss.", confidence: "partial", sourceIds: ["ffwiki-steiner-stage-rematch"] },
    routeObjectiveIds: [], notes: ["Final Fantasy Wiki, IGN, and Cour89 corroborate Level 1, 169 HP, and 523 MP; Final Fantasy Wiki and Cour89 also corroborate 0 EXP, 0 Gil, and the ordered Leather Hat/Silk Shirt steals. Cour89 lists 0 AP while Final Fantasy Wiki leaves AP blank, so no scalar AP is modeled. This form is distinct from Steiner's stage rematch and Bomb-assisted final escape."],
  }, alexandriaChapterId, ["ffwiki-steiner-stage-rematch", "ign-steiner-boss-faq", "cour89-steiner-pole-room"]),
  chapterBoss({
    id: "enemy.steiner-final-stage", name: "Steiner (Prima Vista final escape)", encounterIds: ["encounter.alexandria.steiner-final-bomb"],
    stats: [...crossCheckedStats([["level", 1], ["MP", 770]], ["ffwiki-steiner-stage-rematch", "ign-steiner-boss-faq", "cour89-steiner-final-stage"]), { field: "HP", value: 162, sourceIds: ["ffwiki-steiner-stage-rematch", "ign-steiner-boss-faq"], verification: "cross-checked" }, ...crossCheckedStats([["EXP", 0], ["Gil", 0]], ["ffwiki-steiner-stage-rematch", "cour89-steiner-final-stage"])],
    steals: [], drops: [], facts: [sourcedFact("type", "Humanoid and Heavy", ["ffwiki-steiner-stage-rematch"]), sourcedFact("elemental-resistance", "Healing is absorbed; all listed attack elements take normal damage", ["ffwiki-steiner-stage-rematch"]), sourcedFact("attack", "Attack and Freaked out", ["ffwiki-steiner-stage-rematch"])], blueMagic: [],
    strategies: [{ title: "Attack Steiner or wait for the Bomb", detail: "The third Steiner battle ends when the paired Bomb detonates after a duration and sufficient damage to Steiner. Steiner has no source-listed steals in this form; SFX is not part of this combat boundary.", sourceIds: ["ffwiki-steiner-stage-rematch", "ffwiki-bomb-ix"] }],
    preparationGuidance: { levelRationale: "This Steiner form's Level 1 is a scripted enemy stat, not a party-level target.", optionalGrinding: "No reviewed source recommends grinding for the timed final escape fight.", setupAdvice: "Focus ordinary attacks on Steiner or defend until the paired Bomb explodes. Do not expect steals, drops, or AP from blank table fields.", confidence: "partial", sourceIds: ["ffwiki-steiner-stage-rematch", "ffwiki-bomb-ix"] },
    routeObjectiveIds: [], notes: ["Final Fantasy Wiki, IGN, and Cour89 corroborate Level 1 and 770 MP; Final Fantasy Wiki and IGN corroborate 162 HP (Cour89 leaves HP blank '-' because Steiner cannot be defeated before the Bomb explodes), and Final Fantasy Wiki and Cour89 corroborate 0 EXP, 0 Gil, and empty loot. AP remains unmodeled because Final Fantasy Wiki leaves AP blank. This final form is distinct from the Pole Room and Knight-rematch Steiner profiles."],
  }, alexandriaChapterId, ["ffwiki-steiner-stage-rematch", "ffwiki-bomb-ix", "ign-steiner-boss-faq", "cour89-steiner-final-stage"]),
  chapterBoss({
    id: "enemy.bomb-prima-vista-stage", name: "Bomb (Prima Vista stage)", encounterIds: ["encounter.alexandria.steiner-final-bomb"],
    stats: crossCheckedStats([["level", 1], ["HP", 38], ["MP", 823], ["EXP", 0], ["Gil", 0]], ["ffwiki-bomb-ix", "opatil-bosses-list-1"]),
    steals: [], drops: [], facts: [sourcedFact("type", "Heavy", ["ffwiki-bomb-ix"]), sourcedFact("elemental-weakness", "Ice, Water, and Wind", ["ffwiki-bomb-ix", "ffsky-monster-encyclopedia-b"]), sourcedFact("elemental-resistance", "Fire (absorbed), Earth (nullified), and Healing (absorbed)", ["ffwiki-bomb-ix"]), sourcedFact("attack", "Grow", ["ffwiki-bomb-ix", "cour89-steiner-final-stage", "cour89-prima-vista"])], blueMagic: [],
    strategies: [{ title: "Let the scripted Bomb detonate", detail: "This predetermined stage Bomb grows behind Steiner. The battle ends after Bomb uses Grow three times; Cour89 says the Bomb cannot be selected as a target. It is not the ordinary world-map Bomb form.", sourceIds: ["ffwiki-bomb-ix", "cour89-steiner-final-stage", "cour89-prima-vista"] }],
    preparationGuidance: { levelRationale: "The stage Bomb's Level 1 is a scripted enemy stat, not a party-level target.", optionalGrinding: "No reviewed source recommends grinding for this predetermined sequence.", setupAdvice: "Attack Steiner or defend while the untargetable stage Bomb uses Grow three times. Do not treat this as the ordinary Bomb Blue Magic or loot encounter.", confidence: "partial", sourceIds: ["ffwiki-bomb-ix", "cour89-steiner-final-stage", "cour89-prima-vista"] },
    routeObjectiveIds: [], notes: ["Final Fantasy Wiki and OpaTil independently corroborate this scripted form's Level 1, 38 HP, 823 MP, 0 EXP/Gil, weaknesses, and empty loot; Final Fantasy Wiki leaves AP blank while OpaTil reports 0, so no scalar AP is modeled. Cour89 independently identifies the third-Steiner partner as an untargetable Bomb that uses Grow three times before the battle ends. The 526-HP ordinary Bomb remains a separate enemy form."],
  }, alexandriaChapterId, ["ffwiki-bomb-ix", "opatil-bosses-list-1", "cour89-steiner-final-stage", "cour89-prima-vista"]),
];




const prisonCageCaptiveComponents: EnemyRecord[] = [
  componentEnemy({ id: "enemy.garnet-prison-cage-captive", name: "Garnet (Prison Cage captive)", encounterIds: ["encounter.evil-forest.prison-cage-garnet"], stats: crossCheckedStats([["level", 2], ["HP", 68], ["MP", 1135], ["EXP", 0], ["Gil", 0]], ["ffwiki-garnet-captive", "cour89-garnet-captive"]), steals: [], drops: [], facts: [sourcedFact("type", "Humanoid and Heavy captive", ["ffwiki-garnet-captive"]), sourcedFact("attack", "KO causes Game Over", ["ffwiki-garnet-captive", "cour89-garnet-captive"])], blueMagic: [], strategies: [{ title: "Keep Garnet alive", detail: "Garnet is the first Prison Cage captive target. Restore her HP if Absorb drains it; her KO ends the battle in Game Over.", sourceIds: ["ffwiki-garnet-captive", "cour89-garnet-captive"] }], routeObjectiveIds: [], notes: ["Component only: Final Fantasy Wiki and Cour89 corroborate Level 2, 68 HP, 1,135 MP, 0 EXP, 0 Gil, and KO -> Game Over. Cour89 lists 0 AP while Final Fantasy Wiki leaves AP blank, so no AP, loot, drop, or ordinary battle reward is modeled."], }, evilForestChapterId, ["ffwiki-garnet-captive", "cour89-garnet-captive"]),
  componentEnemy({ id: "enemy.vivi-prison-cage-captive", name: "Vivi (Prison Cage captive)", encounterIds: ["encounter.evil-forest.prison-cage-vivi"], stats: crossCheckedStats([["level", 2], ["HP", 67], ["MP", 1651], ["EXP", 0], ["Gil", 0]], ["ffwiki-vivi-captive", "cour89-vivi-captive"]), steals: [], drops: [], facts: [sourcedFact("type", "Humanoid and Heavy captive", ["ffwiki-vivi-captive"]), sourcedFact("attack", "Automatic Fire; KO causes Game Over", ["ffwiki-vivi-captive", "cour89-vivi-captive"])], blueMagic: [], strategies: [{ title: "Keep Vivi alive", detail: "Vivi automatically casts Fire during the second Prison Cage battle. Restore his HP if Absorb drains it; his KO ends the battle in Game Over.", sourceIds: ["ffwiki-vivi-captive", "cour89-vivi-captive"] }], routeObjectiveIds: [], notes: ["Component only: Final Fantasy Wiki and Cour89 corroborate Level 2, 67 HP, 1,651 MP, 0 EXP, 0 Gil, automatic Fire, and KO -> Game Over. Cour89 lists 0 AP while Final Fantasy Wiki leaves AP blank, so no AP, loot, drop, or ordinary battle reward is modeled."], }, evilForestChapterId, ["ffwiki-vivi-captive", "cour89-vivi-captive"]),
];
const evilForestEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.prison-cage-garnet",
    name: "Prison Cage (Garnet)",
    encounterIds: ["encounter.evil-forest.prison-cage-garnet"],
    stats: [
      ...crossCheckedStats([["level", 2], ["MP", 1083], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-evil-forest-71891", "ffwiki-prison-cage"]),
      { field: "HP", value: 513, sourceIds: [...evilForestBossSources, "ffwiki-prison-cage"], verification: "disputed" },
      { field: "HP", value: 512, sourceIds: ["ffsky-etoh-excalibur-ii"], verification: "disputed" },
    ],
    steals: [
      evilForestLoot("common", null, "Nothing"), evilForestLoot("uncommon", null, "Nothing"),
      evilForestLoot("semi-rare", null, "Nothing"), evilForestLoot("rare", null, "Nothing"),
    ],
    drops: [
      evilForestLoot("always", null, "Nothing"), evilForestLoot("common", null, "Nothing"),
      evilForestLoot("uncommon", null, "Nothing"), evilForestLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("elemental-weakness", "Fire", evilForestBossSources),
      sourcedFact("attack", "Absorb", evilForestBossSources, "Drains Garnet's HP; her KO causes a Game Over."),
      sourcedFact("attack", "Tidal Flame", ["gamefaqs-evil-forest-71891", "jegged-evil-forest"], "Can hit Garnet as well as the party; avoid using it in this rescue fight."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Keep Garnet alive", detail: "Absorb drains Garnet's HP. Heal her before a third successful drain can cause a Game Over, and use Zidane's automatic Trance on the cage rather than Tidal Flame.", sourceIds: evilForestBossSources },
    ],
    preparationGuidance: prisonCageSequencePreparationGuidance,
    routeObjectiveIds: ["disc-1.evil-forest.getting-emotional"],
    notes: ["GameFAQs and Final Fantasy Wiki list 513 HP for the first Garnet-captive form; Etoh-21's archived route reports 512 for its first Prison Cage fight. Both values remain source-reported disputes. The first scripted boss fight begins with Zidane in Trance and is the supported Steam Getting Emotional trigger."],
  }, evilForestChapterId, [...evilForestBossSources, "ffwiki-prison-cage", "steam-achievements"]),
  chapterBoss({
    id: "enemy.prison-cage-vivi",
    name: "Prison Cage (Vivi)",
    encounterIds: ["encounter.evil-forest.prison-cage-vivi"],
    stats: [
      ...crossCheckedStats([["level", 2], ["MP", 1186], ["EXP", 0], ["Gil", 436]], ["gamefaqs-evil-forest-71891", "ffwiki-prison-cage"]),
      { field: "HP", value: 533, sourceIds: ["gamefaqs-evil-forest-71891", "ffwiki-prison-cage"], verification: "disputed" },
      { field: "HP", value: 513, sourceIds: ["jegged-evil-forest", "opatil-enemies-list-1"], verification: "disputed" },
      { field: "HP", value: 532, sourceIds: ["ffsky-etoh-excalibur-ii"], verification: "disputed" },
      { field: "AP", value: 3, sourceIds: ["gamefaqs-evil-forest-71891", "cour89-monster-index"], verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.broadsword", prisonCageViviStealSources),
      sourcedLoot("uncommon", "game-item.leather-wrist", prisonCageViviStealSources),
      evilForestLoot("semi-rare", null, "Nothing"), evilForestLoot("rare", null, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.eye-drops", [enemyListSourceId, "ffwiki-prison-cage"]), sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-prison-cage"]),
      evilForestLoot("uncommon", null, "Nothing"), evilForestLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("elemental-weakness", "Fire", evilForestBossSources),
      sourcedFact("attack", "Absorb", evilForestBossSources, "Drains the captive's HP; Vivi's KO causes a Game Over."),
      sourcedFact("attack", "Vivi's automatic Fire", evilForestBossSources, "Vivi casts Fire on Prison Cage each turn while captive."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Attempt both equipment steals", detail: "The second battle is the first Prison Cage encounter with stealable equipment. Broadsword is Common and Leather Wrist is Uncommon; either attempt can fail. Heal Vivi after repeated Absorb attacks and retry before finishing the boss.", sourceIds: prisonCageViviStealSources },
    ],
    preparationGuidance: prisonCageSequencePreparationGuidance,
    routeObjectiveIds: ["disc-1.evil-forest.prison-cage-steals"],
    notes: [
      "GameFAQs and Final Fantasy Wiki list 533 HP for the second form, Jegged and OpaTil repeat 513, and Etoh-21's archived route reports 532 for its second Prison Cage fight; all values remain disputed. Final Fantasy Wiki corroborates Level 2, 1,186 MP, 0 EXP, and 436 Gil but displays no AP value; Cour89's numbered index independently matches GameFAQs' exact 3 AP (OpaTil's printed AP 0 and EXP 3 values were not imported into modeled AP/EXP provenance).",
      "GameFAQs and enemy tables list Broadsword as Common and Leather Wrist as Uncommon. Jegged reports 70%/23% per connected attempt, while Opa-Til lists 100%/25%; these rates remain source-specific.",
    ],
  }, evilForestChapterId, [...prisonCageViviStealSources, "ffwiki-prison-cage", "cour89-monster-index"], ["missable.disc-1.evil-forest.prison-cage-steals"], ["cutoff.evil-forest.escape"]),

  chapterBoss({
    id: "enemy.plant-brain",
    name: "Plant Brain",
    encounterIds: ["encounter.evil-forest.plant-brain"],
    stats: [
      ...crossCheckedStats([["level", 7], ["HP", 916], ["MP", 1431], ["EXP", 0], ["Gil", 468]], ["gamefaqs-evil-forest-71891", "ffwiki-plant-brain"]),
      { field: "AP", value: 5, sourceIds: ["gamefaqs-evil-forest-71891", "cour89-monster-index"], verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.eye-drops", plantBrainEyeDropsStealSources),
      sourcedLoot("uncommon", "game-item.iron-helm", plantBrainIronHelmStealSources),
      evilForestLoot("semi-rare", null, "Nothing"), evilForestLoot("rare", null, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-down", ["gamefaqs-enemy-list-71891", "gamefaqs-evil-forest-71891", "jegged-evil-forest"]),
      sourcedLoot("common", "game-item.potion", ["gamefaqs-enemy-list-71891", "gamefaqs-evil-forest-71891", "jegged-evil-forest"]),
      sourcedLoot("uncommon", "game-item.potion", ["gamefaqs-enemy-list-71891", "gamefaqs-evil-forest-71891", "jegged-evil-forest"]),
      sourcedLoot("rare", "game-item.potion", ["gamefaqs-enemy-list-71891", "gamefaqs-evil-forest-71891", "jegged-evil-forest"]),
    ],
    facts: [
      sourcedFact("elemental-weakness", "Fire", evilForestBossSources),
      sourcedFact("status-vulnerability", "Berserk, Darkness, Silence, Sleep, and Slow", ["gamefaqs-evil-forest-71891", "ffsky-monster-encyclopedia-p"]),
      sourcedFact("attack", "Thunder", ["gamefaqs-evil-forest-71891", "ffsky-monster-encyclopedia-p"], "Its main damage threat during the early boss fight."),
      sourcedFact("attack", "Pollen", ["gamefaqs-evil-forest-71891", "cour89-plant-brain"], "Deals damage and may inflict Darkness."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Use Fire and steal before defeating it", detail: "Vivi's Fire and Steiner's Fire Sword exploit Plant Brain's weakness. Steal Eye Drops and Iron Helm before the one-time battle ends; Blank joins during the fight if the party needs another thief.", sourceIds: evilForestBossSources },
      { title: "Tent can disable its magic", detail: "GameFAQs describes a 50% chance for a thrown Tent to inflict Darkness and Silence, but the item also restores Plant Brain to full HP. This is an optional tactic, not a completion requirement.", sourceIds: ["gamefaqs-evil-forest-71891"] },
    ],
    preparationGuidance: plantBrainPreparationGuidance,
    routeObjectiveIds: ["disc-1.evil-forest.plant-brain-steals", "disc-1.evil-forest.plant-brain-drops"],
    notes: ["GameFAQs and Jegged agree on 916 HP. The Hellplant/Plant Brain type is not assigned because the inspected boss table does not list a type.", "GameFAQs lists one guaranteed Phoenix Down and Common/Uncommon/Rare Potion slots. Jegged lists a guaranteed Phoenix Down and conditional Potion rates of 37.5%, 12.5%, and 0.4% under different rarity labels; the extra drops remain chance-based and exact slot mapping is unresolved.", "GameFAQs and Gamer Guides label Plant Brain's Iron Helm steal Uncommon; Jegged labels it Rare and reports 6% per connected attempt. The Eye Drops Common label is consistent across the inspected tables. Keep the Iron Helm rarity and odds source-scoped; no normalized rate is asserted."],
  }, evilForestChapterId, [...evilForestBossSources, "ffwiki-plant-brain", "gamefaqs-evil-forest-79143", "gamerguides-evil-forest", "vgkami-evil-forest", "gamefaqs-no-equipment-29826", "gamefaqs-perfect-game-41181", "cour89-monster-index"], ["missable.disc-1.evil-forest.plant-brain-steals"], ["cutoff.evil-forest.escape"]),
  chapterBoss({
    id: "enemy.baku-crash-site",
    name: "Baku (Prima Vista Crash Site)",
    encounterIds: ["encounter.evil-forest.baku-crash-site"],
    stats: [
      ...crossCheckedStats([["level", 2], ["MP", 1285], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-evil-forest-71891", "jegged-evil-forest", "rpgclassics-bestiary-a-c", "cour89-baku-crash-site"]),
      { field: "HP", value: 202, sourceIds: ["gamefaqs-evil-forest-71891", "jegged-evil-forest", "rpgclassics-bestiary-a-c", "vgkami-evil-forest", "cour89-baku-crash-site"], verification: "disputed" },
      { field: "HP", value: 160, sourceIds: ["gamefaqs-walkthrough-15690"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.hi-potion", ["gamefaqs-evil-forest-71891", "rpgclassics-bestiary-a-c", "vgkami-evil-forest"]),
      sourcedLoot("uncommon", "game-item.iron-sword", ["gamefaqs-evil-forest-71891", "rpgclassics-bestiary-a-c", "vgkami-evil-forest"]),
      sourcedLoot("semi-rare", null, ["gamefaqs-evil-forest-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-evil-forest-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-evil-forest-71891", "rpgclassics-bestiary-a-c"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-evil-forest-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-evil-forest-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-evil-forest-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", ["gamefaqs-evil-forest-71891", "rpgclassics-bestiary-a-c"]),
      sourcedFact("elemental-weakness", "Fire", ["gamefaqs-evil-forest-71891", "rpgclassics-bestiary-a-c"]),
      sourcedFact("elemental-resistance", "None listed", ["gamefaqs-evil-forest-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("status-vulnerability", "Slow", ["gamefaqs-evil-forest-71891", "vgkami-evil-forest"]),
      sourcedFact("attack", "YEOWWW! / trip", ["jegged-evil-forest", "vgkami-evil-forest"], "Baku falls over and loses his turn; Jegged also notes he can miss his attack entirely."),
      sourcedFact("attack", "Physical attacks", ["gamefaqs-evil-forest-71891", "jegged-evil-forest", "vgkami-evil-forest"], "Baku targets solo Zidane; GameFAQs averages about 30 damage, while Jegged reports roughly 25–35."),
    ],
    blueMagic: [],
    strategies: [{
      title: "Steal the Iron Sword, then heal as needed",
      detail: "Zidane fights alone. Attempt the Hi-Potion and Iron Sword steals before ending the battle; the Iron Sword is useful for Steiner after he joins. GameFAQs, RPGClassics, and VGKAMI label the Iron Sword Uncommon; Jegged labels it Rare and reports a 6% chance per connected attempt, versus 70% for the Common Hi-Potion. Keep those source-specific rarity and rate claims separate. Heal with a Potion if Zidane drops below roughly 60 HP.",
      sourceIds: crashSiteBakuSources,
    }],
    preparationGuidance: crashSiteBakuPreparationGuidance,
    routeObjectiveIds: ["disc-1.evil-forest.baku-steals"],
    notes: [
      "GameFAQs, RPGClassics, VGKAMI, and Cour89 list 202 HP. GheddonLN's older FAQ estimates about 160 HP for this later fight; no independent form-specific source found corroborates that estimate, so it remains a disputed source claim.",
      "Jegged lists the Iron Sword as a Rare steal at 6% per connected attempt and the Hi-Potion as Common at 70%; GameFAQs, RPGClassics, and VGKAMI label the Iron Sword Uncommon. The guide preserves the conflicting slot/rate reports rather than combining them.",
      "This post-crash fight is a separate profile from the opening Masked Man, even though both encounters involve Baku.",
    ],
  }, evilForestChapterId, crashSiteBakuSources, ["missable.disc-1.evil-forest.baku-steals"], ["cutoff.evil-forest.escape"]),
  chapterEnemy({
    id: "enemy.dendrobium",
    name: "Dendrobium",
    encounterIds: ["encounter.evil-forest.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 2], ["HP", 174], ["MP", 186], ["EXP", 39]], [enemyListSourceId, "ffwiki-dendrobium"]),
      ...crossCheckedStats([["AP", 2]], [enemyListSourceId, "cour89-monster-index"]),
      ...crossCheckedStats([["Gil", 99]], [enemyListSourceId, "ffwiki-dendrobium"]),
    ],
    steals: [evilForestLoot("common", "game-item.eye-drops"), evilForestLoot("uncommon", "game-item.tent"), evilForestLoot("semi-rare", "game-item.ore"), evilForestLoot("rare", null, "Nothing")],
    drops: [evilForestLoot("always", null, "Nothing"), evilForestLoot("common", "game-item.eye-drops"), evilForestLoot("uncommon", "game-item.potion"), evilForestLoot("rare", "game-item.phoenix-down")],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("elemental-weakness", "Wind", [enemyListSourceId, "jegged-bestiary-dendrobium", "cavesofnarshe-enemies"]),
      sourcedFact("elemental-resistance", "Earth nullified", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("attack", "Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-d"], "A stronger early-game magical attack."),
    ],
    blueMagic: [],
    strategies: [{ title: "Watch for its early Wind spell", detail: "GameFAQs notes that Wind is stronger than the magic you have likely faced this early; keep the party's HP in view. It otherwise describes Dendrobium as uncomplicated.", sourceIds: [enemyListSourceId] }],
    routeObjectiveIds: [],
    notes: ["Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil but displays no AP value; Cour89 independently matches GameFAQs' exact 2 AP."],
  }, evilForestChapterId, [...evilForestEnemySources, "ffwiki-dendrobium", "cour89-monster-index"]),
  chapterEnemy({
    id: "enemy.fang-a",
    name: "Fang [A]",
    encounterIds: ["encounter.evil-forest.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 1], ["HP", 68], ["MP", 170], ["EXP", 23]], [enemyListSourceId, "ffwiki-fang-enemy"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "cour89-monster-index"]),
      ...crossCheckedStats([["Gil", 90]], [enemyListSourceId, "ffwiki-fang-enemy"]),
    ],
    steals: [evilForestLoot("common", "game-item.potion"), evilForestLoot("uncommon", "game-item.phoenix-down"), evilForestLoot("semi-rare", "game-item.hi-potion"), evilForestLoot("rare", "game-item.phoenix-pinion")],
    drops: [evilForestLoot("always", null, "Nothing"), evilForestLoot("common", "game-item.eye-drops"), evilForestLoot("uncommon", "game-item.phoenix-down"), evilForestLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "Beast", [enemyListSourceId, "ffsky-monster-encyclopedia-f"]),
      sourcedFact("elemental-weakness", "Fire", [enemyListSourceId, "ffsky-monster-encyclopedia-f"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-f"]),
      sourcedFact("attack", "Physical attacks", [enemyListSourceId, "ffsky-monster-encyclopedia-f"], "Weak single-target physical damage."),
    ],
    blueMagic: [],
    strategies: [{ title: "Use Fire or Beast Killer", detail: "Fang has low HP and is vulnerable to Fire; Beast Killer is also effective.", sourceIds: [enemyListSourceId, "ffonline-enemies-c-f"] }],
    routeObjectiveIds: [],
    notes: [
      "Fang [A] is kept separate from the later Festival of the Hunt variant Fang [B].",
      "Final Fantasy Wiki's #11 early Fang table corroborates Level, HP, MP, EXP, and Gil but displays no AP value; Cour89 independently matches GameFAQs' exact 1 AP.",
    ],
  }, evilForestChapterId, [...evilForestEnemySources, "ffwiki-fang-enemy", "cour89-monster-index"]),
  chapterEnemy({
    id: "enemy.goblin",
    name: "Goblin",
    encounterIds: ["encounter.evil-forest.random-pool", "encounter.gunitas-basin.world-map-pool"],
    stats: [
      ...crossCheckedStats([["level", 5], ["HP", 33], ["MP", 172], ["EXP", 23]], [enemyListSourceId, "ffwiki-goblin"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "cour89-monster-index"]),
      ...crossCheckedStats([["Gil", 88]], [enemyListSourceId, "ffwiki-goblin"]),
    ],
    steals: [evilForestLoot("common", "game-item.potion"), evilForestLoot("uncommon", null, "Nothing"), evilForestLoot("semi-rare", null, "Nothing"), evilForestLoot("rare", null, "Nothing")],
    drops: [evilForestLoot("always", null, "Nothing"), evilForestLoot("common", "game-item.potion"), evilForestLoot("uncommon", "game-item.echo-screen"), evilForestLoot("rare", "game-item.phoenix-down")],
    facts: [sourcedFact("elemental-weakness", "Fire", [enemyListSourceId, "ffsky-monster-encyclopedia-g"])],
    blueMagic: [{ name: "Goblin Punch", command: "Eat", sourceIds: [enemyListSourceId], objectiveIds: [] }],
    strategies: [{ title: "Use any available attack", detail: "GameFAQs describes Goblin as a low-threat enemy whose attacks usually deal about 10 damage or less; it says to dispatch Goblins however you prefer. The enemy table also lists a Fire weakness.", sourceIds: [enemyListSourceId] }],
    routeObjectiveIds: [],
    notes: [
      "Goblin's Eat result is Goblin Punch. Quina is not yet available in the Evil Forest, so the early record is a bestiary source; GameFAQs also lists Goblin in Gunitas Basin.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil but displays no AP value; Cour89 independently matches GameFAQs' exact 1 AP.",
    ],
  }, evilForestChapterId, [...new Set([...evilForestEnemySources, ...gunitasBasinSources, "elitegrindlab-evil-forest", "ffwiki-goblin", "cour89-monster-index"])]),
  chapterEnemy({
    id: "enemy.plant-spider",
    name: "Plant Spider",
    encounterIds: ["encounter.evil-forest.escape-plant-spiders"],
    stats: [
      ...crossCheckedStats([["level", 1], ["HP", 33], ["MP", 173], ["EXP", 22]], [enemyListSourceId, "ffwiki-plant-spider"]),
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 91]], [enemyListSourceId, "ffwiki-plant-spider"]),
    ],
    steals: [evilForestLoot("common", "game-item.potion"), evilForestLoot("uncommon", "game-item.ore"), evilForestLoot("semi-rare", "game-item.hi-potion"), evilForestLoot("rare", null, "Nothing")],
    drops: [evilForestLoot("always", null, "Nothing"), evilForestLoot("common", "game-item.potion"), evilForestLoot("uncommon", "game-item.eye-drops"), evilForestLoot("rare", "game-item.potion")],
    facts: [
      sourcedFact("type", "Bug", [enemyListSourceId, "ffsky-monster-encyclopedia-p"]),
      sourcedFact("elemental-weakness", "Fire", [enemyListSourceId, "ffsky-monster-encyclopedia-p"]),
      sourcedFact("attack", "Thunder", [enemyListSourceId, "ffsky-monster-encyclopedia-p"], "Uses weaker Thunder spells than Plant Brain during the escape route."),
    ],
    blueMagic: [],
    strategies: [{ title: "Finish each spider quickly", detail: "GameFAQs says one attack from any party member should defeat a Plant Spider. They use Thunder, but their spells are much weaker than Plant Brain's.", sourceIds: [enemyListSourceId] }],
    routeObjectiveIds: [],
    notes: [
      "Jegged lists a mandatory escape battle against three Plant Spiders after Plant Brain.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil but displays no AP value; the 1 AP claim remains single-source.",
    ],
  }, evilForestChapterId, [...evilForestEnemySources, "ffwiki-plant-spider"]),
];

const iceCavernEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.cave-imp",
    name: "Cave Imp",
    encounterIds: ["encounter.ice-cavern.mist-jet-pool"],
    stats: [
      ...crossCheckedStats([["level", 2], ["HP", 74], ["MP", 186], ["EXP", 35]], [enemyListSourceId, "ffwiki-cave-imp"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      ...crossCheckedStats([["Gil", 118]], [enemyListSourceId, "ffwiki-cave-imp"]),
    ],
    steals: [
      enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.phoenix-down"),
      enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.ore"),
      enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("rare", "game-item.tent"),
    ],
    facts: [
      sourcedFact("elemental-resistance", "Ice (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("attack", "Sleeping Juice", ["gamefaqs-enemy-list-71891", "gamefaqs-ice-cavern-71891"], "Can inflict Sleep on one character."),
    ],
    blueMagic: [],
    strategies: [{ title: "Use physical attacks or Fire", detail: "Cave Imp is vulnerable to ordinary physical damage; Vivi's Fire is effective. Watch for Sleeping Juice against a solo or low-status-resistance party member.", sourceIds: ["gamefaqs-enemy-list-71891", "gamefaqs-ice-cavern-71891"] }],
    routeObjectiveIds: [],
    notes: [
      "The Ice Cavern area list places Cave Imp among the mist-jet encounters; no encounter frequency or formation rate is inferred.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil but displays no AP value; the 1 AP claim remains single-source.",
    ],
  }, iceCavernChapterId, [...iceCavernEnemySources, "ffwiki-cave-imp"]),
  chapterEnemy({
    id: "enemy.flan-ice-cavern",
    name: "Flan",
    encounterIds: ["encounter.ice-cavern.mist-jet-pool"],
    stats: [
      ...crossCheckedStats([["level", 2], ["HP", 75], ["MP", 183], ["EXP", 41]], [enemyListSourceId, "ffwiki-flan-ix"]),
      ...crossCheckedStats([["AP", 2]], [enemyListSourceId, "cour89-monster-index"]),
      ...crossCheckedStats([["Gil", 110]], [enemyListSourceId, "ffwiki-flan-ix"]),
    ],
    steals: [
      enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.ore"),
      enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"),
      enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("elemental-weakness", "Fire", [enemyListSourceId, "ffsky-monster-encyclopedia-f"]),
      sourcedFact("elemental-resistance", "Ice (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-f"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-f"]),
      sourcedFact("attack", "Blizzard", ["gamefaqs-enemy-list-71891", "gamefaqs-ice-cavern-71891"], "Can deal ice-elemental damage to the party."),
    ],
    blueMagic: [],
    strategies: [{ title: "Exploit its Fire weakness", detail: "Vivi's Fire is effective against Flan and avoids spending attacks into its ice resistance. Keep Vivi's MP for the boss route and other ice cavern enemies.", sourceIds: ["gamefaqs-enemy-list-71891", "gamefaqs-ice-cavern-71891"] }],
    routeObjectiveIds: [],
    notes: [
      "The Ice Cavern route lists Flan among mist-jet encounters; no encounter frequency or formation rate is inferred.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil but displays no AP value; Cour89 independently matches GameFAQs' exact 2 AP.",
    ],
  }, iceCavernChapterId, [...iceCavernEnemySources, "ffwiki-flan-ix", "cour89-monster-index"]),
  chapterEnemy({
    id: "enemy.wyerd",
    name: "Wyerd",
    encounterIds: ["encounter.ice-cavern.mist-jet-pool"],
    stats: crossCheckedStats([["level", 2], ["HP", 129], ["MP", 183], ["EXP", 45], ["AP", 1], ["Gil", 116]], [enemyListSourceId, "ffwiki-wyerd"]),
    steals: [
      enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.tent"),
      enemyLoot("semi-rare", "game-item.phoenix-down"), enemyLoot("rare", null, "Nothing"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"),
      enemyLoot("uncommon", "game-item.ether"), enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Beast", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("elemental-weakness", "Fire", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("elemental-resistance", "Ice (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-w"]),
    ],
    blueMagic: [],
    strategies: [{ title: "Use Fire or physical attacks", detail: "GameFAQs describes Wyerd as a straightforward brawler and recommends Fire or a few physical hits.", sourceIds: ["gamefaqs-enemy-list-71891"] }],
    routeObjectiveIds: [],
    notes: ["The Ice Cavern area list places Wyerd among the mist-jet encounters; no encounter frequency or formation rate is inferred. Final Fantasy Wiki independently corroborates all six core stats."],
  }, iceCavernChapterId, [...iceCavernEnemySources, "ffwiki-wyerd"]),
  chapterBoss({
    id: "enemy.black-waltz-1",
    name: "Black Waltz 1",
    encounterIds: ["encounter.ice-cavern.black-waltz-1-sealion"],
    stats: [
      ...crossCheckedStats([["level", 2], ["HP", 229], ["MP", 9999], ["EXP", 0], ["AP", 5]], ["gamefaqs-ice-cavern-71891", "ffwiki-black-waltz-1"]),
      { field: "Gil", value: 339, sourceIds: ["gamefaqs-ice-cavern-71891", "cour89-black-waltz-1"], verification: "disputed" },
      { field: "Gil", value: 134, sourceIds: ["ffwiki-black-waltz-1", "opatil-bosses-list-1"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.remedy", ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern"]),
      sourcedLoot("uncommon", "game-item.silk-shirt", ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern", "rpgclassics-ice-cavern"]),
      sourcedLoot("semi-rare", null, ["gamefaqs-ice-cavern-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-ice-cavern-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.hi-potion", ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern"]),
      sourcedLoot("common", null, ["gamefaqs-ice-cavern-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-ice-cavern-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-ice-cavern-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", ["gamefaqs-ice-cavern-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-weakness", "Fire and Ice", ["gamefaqs-ice-cavern-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("status-vulnerability", "Freeze and Slow", ["gamefaqs-ice-cavern-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("attack", "Summon Sealion", ["gamefaqs-ice-cavern-71891", "rpgclassics-ice-cavern"], "Calls Sealion into the one-character boss battle."),
      sourcedFact("attack", "Heal Sealion", ["gamefaqs-ice-cavern-71891"], "While Black Waltz 1 remains alive, it can heal Sealion; if Sealion is defeated first, Waltz can summon another."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Finish Waltz before Sealion", detail: "Black Waltz 1 supports and can resummon Sealion. Steal the selected items first, then defeat Waltz before attacking Sealion.", sourceIds: ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern", "rpgclassics-ice-cavern"] },
      { title: "Keep Zidane healed during the solo fight", detail: "Only Zidane enters the waterfall battle. Heal before pushing Sealion into its later orb phases, which add stronger ice and water attacks.", sourceIds: ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern"] },
    ],
    preparationGuidance: iceCavernBossPreparationGuidance,
    routeObjectiveIds: [iceCavernStealsObjectiveId, iceCavernDropsObjectiveId],
    notes: ["GameFAQs, Jegged, and Final Fantasy Wiki agree on Level 2 and 229 HP; Final Fantasy Wiki also corroborates MP, EXP, and AP but reports 134 Gil against GameFAQs' 339. Both Gil claims remain source-scoped. The checked sources identify this as a solo Zidane fight; original PlayStation data has not been compared against remastered releases."],
  }, iceCavernChapterId, [...iceCavernPreparationSources, "ffwiki-black-waltz-1"], [iceCavernStealsMissableId], [iceCavernStealsCutoffId]),
  chapterBoss({
    id: "enemy.sealion",
    name: "Sealion",
    encounterIds: ["encounter.ice-cavern.black-waltz-1-sealion"],
    stats: [
      ...crossCheckedStats([["level", 3], ["HP", 472], ["MP", 9999], ["EXP", 0]], ["gamefaqs-ice-cavern-71891", "ffwiki-sealion"]),
      { field: "AP", value: 0, sourceIds: ["gamefaqs-ice-cavern-71891", "cour89-sealion"], verification: "disputed" },
      { field: "AP", value: 5, sourceIds: ["ffwiki-sealion", "opatil-bosses-list-1"], verification: "disputed" },
      { field: "Gil", value: 0, sourceIds: ["gamefaqs-ice-cavern-71891", "cour89-sealion"], verification: "disputed" },
      { field: "Gil", value: 205, sourceIds: ["ffwiki-sealion", "opatil-bosses-list-1"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.ether", ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern"]),
      sourcedLoot("uncommon", "game-item.mythril-dagger", ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern", "rpgclassics-ice-cavern"]),
      sourcedLoot("semi-rare", null, ["gamefaqs-ice-cavern-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-ice-cavern-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.phoenix-down", ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern"]),
      sourcedLoot("common", null, ["gamefaqs-ice-cavern-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-ice-cavern-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-ice-cavern-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Aerial", ["gamefaqs-ice-cavern-71891", "cavesofnarshe-enemies"]),
      sourcedFact("elemental-weakness", "Fire", ["gamefaqs-ice-cavern-71891", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-resistance", "Absorbs Ice; nullifies Water and Earth", ["gamefaqs-ice-cavern-71891", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "Slow", ["gamefaqs-ice-cavern-71891", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Wing", ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern"], "Physical damage used during the early orb phase."),
      sourcedFact("attack", "Blizzard and Blizzara", ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern"], "The guides differ on which spell appears in the blue and yellow orb phases; both describe stronger ice attacks as the orb changes."),
      sourcedFact("attack", "Tsunami", ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern"], "A later orb phase adds a party-wide Water attack; Sealion is unaffected by its own Water damage."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Steal the Mythril Dagger early", detail: "The uncommon steal is an important Zidane weapon and teaches Bandit. The steal can be missed when the one-time boss battle ends; the dagger has later purchase paths.", sourceIds: ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern", "rpgclassics-ice-cavern"] },
      { title: "Delay damage until ready to finish the boss", detail: "Sealion changes orb phases as it takes damage. Keep Zidane healed and use Tidal Flame after Trance if available; the guides agree that the late red phase adds Tsunami.", sourceIds: ["gamefaqs-ice-cavern-71891", "jegged-ice-cavern", "rpgclassics-ice-cavern"] },
    ],
    preparationGuidance: iceCavernBossPreparationGuidance,
    routeObjectiveIds: [iceCavernStealsObjectiveId, iceCavernDropsObjectiveId],
    notes: ["Orb-color behavior differs between the two walkthroughs: GameFAQs lists Blizzard and then Blizzara across phases, while Jegged gives regular attacks in blue and Blizzard in yellow. The exact spell timing is left source-specific."],
  }, iceCavernChapterId, [...iceCavernSealionSources, "ffwiki-sealion"], [iceCavernStealsMissableId], [iceCavernStealsCutoffId]),
];

const grottoEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.hornet",
    name: "Hornet",
    encounterIds: ["encounter.gizamaluke-grotto.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 7], ["HP", 293], ["MP", 281], ["EXP", 89]], [enemyListSourceId, "ffwiki-hornet"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      ...crossCheckedStats([["Gil", 194]], [enemyListSourceId, "ffwiki-hornet"]),
    ],
    steals: [enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", null, "Nothing"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", null, "Nothing"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "Bug and Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("elemental-weakness", "Lightning and Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("elemental-resistance", "Earth (nullified)", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("attack", "Buzz", [enemyListSourceId, "ffsky-monster-encyclopedia-h"], "Can inflict Berserk."),
      sourcedFact("attack", "Stinger", [enemyListSourceId, "ffsky-monster-encyclopedia-h"], "Weak single-target physical damage."),
    ],
    blueMagic: [{ name: "Vanish", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "rpgclassics-gizamaluke"], objectiveIds: [] }],
    strategies: [{ title: "Use Lightning or Wind", detail: "Hornet is weak to both elements. Watch for Buzz, which can Berserk a party member; Stinger is a comparatively weak physical attack.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-h", "ffonline-enemies-g-j"] }],
    routeObjectiveIds: [],
    notes: [
      "The Grotto enemy table lists Hornet as Bug and Aerial, with Vanish as Quina's Eat skill.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, journeyToBurmeciaChapterId, [...grottoEnemySources, "ffwiki-hornet"]),
  chapterEnemy({
    id: "enemy.lamia",
    name: "Lamia",
    encounterIds: ["encounter.gizamaluke-grotto.random-pool"],
    stats: crossCheckedStats([["level", 10], ["HP", 994], ["MP", 358], ["EXP", 204], ["AP", 2], ["Gil", 494]], [enemyListSourceId, "ffwiki-lamia"]),
    steals: [enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", "game-item.potion"), enemyLoot("common", "game-item.phoenix-down"), enemyLoot("uncommon", "game-item.ether"), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("elemental-weakness", "Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("elemental-resistance", "Water (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("attack", "Entice", [enemyListSourceId, "ffsky-monster-encyclopedia-l"], "Can inflict Confuse."),
      sourcedFact("attack", "Might", [enemyListSourceId, "ffwiki-lamia"], "Raises its physical damage; multiple casts make Slash dangerous."),
      sourcedFact("attack", "Cure and Slash", [enemyListSourceId, "ffsky-monster-encyclopedia-l"], "Cure restores Lamia's HP; Slash deals physical damage."),
    ],
    blueMagic: [{ name: "LV3 Def-less", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "rpgclassics-gizamaluke"], objectiveIds: [] }],
    strategies: [{ title: "Take it down before Might stacks", detail: "Lamia is a local difficulty spike: it can Confuse a character with Entice, heal itself, and strengthen Slash with Might. Lightning exploits its weakness, and Quina can learn LV3 Def-less with Eat.", sourceIds: [enemyListSourceId, "rpgclassics-gizamaluke"] }],
    routeObjectiveIds: [],
    notes: ["GameFAQs calls Lamia the most dangerous ordinary enemy in the Grotto and specifically warns that repeated Might casts make Slash much stronger. Final Fantasy Wiki independently corroborates all six core stats."],
  }, journeyToBurmeciaChapterId, [...grottoEnemySources, "ffwiki-lamia"]),
  chapterEnemy({
    id: "enemy.type-a",
    name: "Type A",
    encounterIds: ["encounter.gizamaluke-grotto.type-a-first-pair", "encounter.gizamaluke-grotto.type-a-second-pair", "encounter.burmecia.type-a-pair"],
    stats: crossCheckedStats([["level", 8], ["HP", 398], ["MP", 293], ["EXP", 115], ["AP", 2], ["Gil", 199]], [enemyListSourceId, "ffwiki-type-a"]),
    steals: [enemyLoot("common", "game-item.phoenix-down"), enemyLoot("uncommon", "game-item.tent"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "Human", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("attack", "Fire, Blizzard, Thunder, and Strike", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Elemental spells deal modest single-target damage; Strike is physical."),
    ],
    blueMagic: [],
    strategies: [{ title: "Silence the scripted pair if needed", detail: "Silence works against Type A. The mandatory pairs use spells and Strike, but the enemy table describes their attacks as modest compared with the Grotto's Lamia.", sourceIds: [enemyListSourceId, "gamefaqs-grotto-south-gate-79143"] }],
    routeObjectiveIds: [],
    notes: ["Type A is the name used by the enemy list; the route walkthroughs call these Black Mages. The two Grotto pairs and Burmecia's separate scripted pair are tracked independently. Final Fantasy Wiki corroborates all six core stats; EliteGrindLab notes that Game8 prints 155 EXP/two steal slots while Caves of Narshe prints 115 EXP/four slots, and the table discrepancy remains explicit."],
  }, journeyToBurmeciaChapterId, [...grottoEnemySources, ...burmeciaEnemySources, "cavesofnarshe-enemies", "ffwiki-type-a"]),
  chapterBoss({
    id: "enemy.gizamaluke",
    name: "Gizamaluke",
    encounterIds: ["encounter.gizamaluke-grotto.gizamaluke"],
    stats: crossCheckedStats([["level", 16], ["HP", 3175], ["MP", 502], ["EXP", 0], ["AP", 5], ["Gil", 800]], ["cavesofnarshe-gizamaluke", "ffonline-gizamaluke-boss"]),
    steals: [
      sourcedLoot("common", "game-item.elixir", ["gamefaqs-grotto-south-gate-79143", "jegged-gizamaluke", "rpgclassics-gizamaluke"]),
      sourcedLoot("uncommon", "game-item.magus-hat", ["gamefaqs-grotto-south-gate-79143", "jegged-gizamaluke", "rpgclassics-gizamaluke"]),
      sourcedLoot("semi-rare", "game-item.ice-staff", ["gamefaqs-grotto-south-gate-79143", "jegged-gizamaluke", "rpgclassics-gizamaluke"]),
      sourcedLoot("rare", null, ["gamefaqs-grotto-south-gate-79143"], "Nothing"),
    ],
    drops: [sourcedLoot("always", "game-item.tent", ["cavesofnarshe-gizamaluke", "ffonline-gizamaluke-boss"])],
    facts: [
      sourcedFact("type", "Flying", ["cavesofnarshe-gizamaluke", "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-weakness", "Thunder and Wind", ["ffonline-gizamaluke-boss", "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-resistance", "Water damage halved; Earth nullified", ["ffonline-gizamaluke-boss", "ffsky-monster-encyclopedia-g"]),
      sourcedFact("status-vulnerability", "Darkness, Mini, Silence, Sleep, and Slow", ["ffonline-gizamaluke-boss", "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Crash", ["ffonline-gizamaluke-boss", "ffsky-monster-encyclopedia-g"], "Heavy single-target physical damage; it can also counter physical attacks."),
      sourcedFact("attack", "Water", ["ffonline-gizamaluke-boss", "gamefaqs-grotto-south-gate-79143"], "Can target one character or the party."),
      sourcedFact("attack", "Silent Voice", ["ffonline-gizamaluke-boss", "ffsky-monster-encyclopedia-g"], "Inflicts Silence on a character."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Protect the party while Zidane steals", detail: "Crash hits hard and Water can target the party, so keep a character ready to heal. Vivi's Thunder exploits the listed weakness; Freya can Jump to avoid attacks during her turn.", sourceIds: ["gamefaqs-grotto-south-gate-79143", "rpgclassics-gizamaluke"] },
      { title: "Treat the Tent trick as a gamble", detail: "A Tent may inflict Darkness and Silence, but a failed Tent can fully heal the boss. Save first if trying this tactic, and avoid repeating it when you would rather preserve the boss's current HP.", sourceIds: ["gamefaqs-grotto-south-gate-79143", "jegged-gizamaluke"] },
    ],
    preparationGuidance: gizamalukePreparationGuidance,
    routeObjectiveIds: [gizamalukeStealsObjectiveId, gizamalukeDropsObjectiveId],
    notes: ["The boss drops a Tent. Route sources agree on the three named steals, but their printed steal rates differ; no probabilities or attempt counts are asserted."],
  }, journeyToBurmeciaChapterId, gizamalukePreparationSources, [gizamalukeStealsMissableId], [gizamalukeStealsCutoffId]),
];

const burmeciaEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.basilisk",
    name: "Basilisk",
    encounterIds: ["encounter.burmecia.city-random-pool"],
    stats: [
      ...crossCheckedStats([["level", 6], ["HP", 346], ["MP", 267], ["EXP", 167]], [enemyListSourceId, "ffwiki-basilisk"]),
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 233]], [enemyListSourceId, "ffwiki-basilisk"]),
    ],
    steals: [enemyLoot("common", "game-item.soft"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", "game-item.potion"), enemyLoot("common", "game-item.soft"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("rare", "game-item.soft")],
    facts: [
      sourcedFact("type", "Beast", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("attack", "Tongue", [enemyListSourceId, "ffsky-monster-encyclopedia-b"], "Basic physical damage."),
      sourcedFact("attack", "Slow and Gradual Petrify", [enemyListSourceId], "Gradual Petrify counts down to petrification; defeat the Basilisk before the timer expires or remove the effect with a Soft."),
    ],
    blueMagic: [{ name: "Pumpkin Head", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Use Ice and watch the petrification timer", detail: "Ice exploits its weakness. A Soft can remove Gradual Petrify, but ending the battle before the timer expires also prevents petrification.", sourceIds: [enemyListSourceId, "elitegrindlab-burmecia"] }],
    routeObjectiveIds: [],
    notes: [
      "Burmecia's enemy table reports Basilisk's Gradual Petrify attack; the guide keeps it as a combat hazard rather than treating ordinary Petrify vulnerability as the same status.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, burmeciaChapterId, [...burmeciaEnemySources, "gamefaqs-abilities-71891", "ffwiki-basilisk"]),
  chapterEnemy({
    id: "enemy.magic-vice",
    name: "Magic Vice",
    encounterIds: ["encounter.burmecia.city-random-pool"],
    stats: [
      ...crossCheckedStats([["level", 7], ["HP", 297], ["MP", 278]], [enemyListSourceId, "ffwiki-magic-vice"]),
      { field: "EXP", value: 212, sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-m"], verification: "disputed" },
      { field: "EXP", value: 213, sourceIds: ["ffwiki-magic-vice", "cour89-magic-vice"], verification: "disputed" },
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 239]], [enemyListSourceId, "ffwiki-magic-vice"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.echo-screen", [enemyListSourceId, "jegged-burmecia"]),
      enemyLoot("uncommon", "game-item.ether"), enemyLoot("semi-rare", "game-item.ether"), enemyLoot("rare", "game-item.ether"),
    ],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.ether"), enemyLoot("uncommon", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, and Venom", [enemyListSourceId, "jegged-bestiary-magic-vice", "cavesofnarshe-enemies"]),
      sourcedFact("attack", "Magic Hammer", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Drains a random amount of one character's MP."),
      sourcedFact("attack", "Mug", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Deals minor damage, steals an item from the party, and may be followed by the enemy fleeing."),
    ],
    blueMagic: [{ name: "Magic Hammer", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: ["disc-1.burmecia.blue-magic"] }],
    strategies: [{ title: "Eat it promptly and protect inventory", detail: "Magic Vice has low HP and can flee after Mugging an item. Quina can learn Magic Hammer with Eat; use physical attacks to weaken it and check the inventory if it steals.", sourceIds: [enemyListSourceId, "gamefaqs-burmecia-71891"] }],
    routeObjectiveIds: ["disc-1.burmecia.blue-magic"],
    notes: [
      "GameFAQs and Jegged list Echo Screen as the first steal; EliteGrindLab records a publisher disagreement between Echo Screen and Eye Drops for that slot. This record follows the GameFAQs enemy table and leaves the alternate item unresolved.",
      "Published EXP claims differ by one point: GameFAQs lists 212 EXP while Final Fantasy Wiki lists 213 EXP (and Jegged also differs slightly on printed EXP/AP values). Both EXP claims remain disputed; Final Fantasy Wiki corroborates Level, HP, MP, and Gil while printing a 1–2 AP range, leaving GameFAQs' 1 AP claim single-source.",
    ],
  }, burmeciaChapterId, [...burmeciaEnemySources, "gamefaqs-abilities-71891", "ffwiki-magic-vice"]),
  chapterEnemy({
    id: "enemy.mimic",
    name: "Mimic",
    encounterIds: [
      "encounter.burmecia.suburb.mimic-chest-1",
      "encounter.burmecia.suburb.mimic-chest-2",
      "encounter.burmecia.uptown.mimic-chest",
      "encounter.disc4.burmecia.suburb.mimic-chest-1",
      "encounter.disc4.burmecia.suburb.mimic-chest-2",
      "encounter.disc4.burmecia.uptown.mimic-chest",
    ],
    stats: crossCheckedStats([["level", 8], ["HP", 346], ["MP", 295], ["EXP", 320], ["AP", 2], ["Gil", 777]], [enemyListSourceId, "ffwiki-mimic"]),
    steals: [enemyLoot("common", "game-item.hi-potion"), enemyLoot("uncommon", "game-item.antidote"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [sourcedLoot("always", "game-item.ether", [enemyListSourceId, "opatil-drop-list"]), sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "opatil-drop-list"]), sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "opatil-drop-list"]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "opatil-drop-list"])],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-weakness", "Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-resistance", "Shadow (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("status-vulnerability", "Darkness, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "jegged-bestiary-mimic", "cavesofnarshe-enemies"]),
      sourcedFact("attack", "Eat and Poison", [enemyListSourceId], "Eat deals weak physical damage; Poison can inflict the Poison status."),
      sourcedFact("attack", "Call", [enemyListSourceId, "elitegrindlab-burmecia"], "Summons a Magic Vice that may Mug an item from the party."),
    ],
    blueMagic: [],
    strategies: [{ title: "Treat the chests as optional fights", detail: "Three Burmecia chests are Mimics. If opened, the Mimic can summon a Magic Vice; focus it promptly to reduce the chance of an item being stolen.", sourceIds: [enemyListSourceId, "gamefaqs-burmecia-71891", "elitegrindlab-burmecia"] }],
    routeObjectiveIds: [],
    notes: ["Burmecia's three chest-triggered Mimics are modeled as separate fixed optional encounters, not as members of its ordinary random pool. A first-hand Disc IV run also records those chests as available on the return route when still unopened; prior-open and release-specific behavior is not established. Final Fantasy Wiki independently corroborates all six core stats."],
  }, burmeciaChapterId, [...burmeciaEnemySources, "megane-kangaroo-disc4-burmecia-recovery", "opatil-drop-list", "ffwiki-mimic"]),
  chapterEnemy({
    id: "enemy.lizard-man",
    name: "Lizard Man",
    encounterIds: ["encounter.burmecia-region.world-map-pool"],
    stats: [
      ...crossCheckedStats([["level", 10], ["HP", 589], ["MP", 359], ["EXP", 173]], [enemyListSourceId, "ffwiki-lizard-man"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      ...crossCheckedStats([["Gil", 218]], [enemyListSourceId, "ffwiki-lizard-man"]),
    ],
    steals: [enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.tent"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("elemental-weakness", "Ice and Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("elemental-resistance", "Water (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("attack", "Protect", [enemyListSourceId], "May raise its own physical defense; switch to magic while the effect is active."),
    ],
    blueMagic: [{ name: "LV3 Def-less", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Use Ice or Lightning", detail: "Either listed element is effective. If Lizard Man casts Protect, use magic rather than relying on physical damage.", sourceIds: [enemyListSourceId, "ffonline-enemies-k-o"] }],
    routeObjectiveIds: [],
    notes: [
      "GameFAQs places Lizard Man on the world map surrounding Burmecia and Cleyra; it is not part of the city's indoor random pool.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, journeyToBurmeciaChapterId, [...burmeciaRegionSources, "gamefaqs-abilities-71891", "ffwiki-lizard-man"]),
  chapterEnemy({
    id: "enemy.nymph",
    name: "Nymph",
    encounterIds: ["encounter.burmecia-region.world-map-pool"],
    stats: [
      ...crossCheckedStats([["level", 9], ["HP", 458], ["MP", 345], ["EXP", 329]], [enemyListSourceId, "ffwiki-nymph"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-n"]),
      ...crossCheckedStats([["Gil", 303]], [enemyListSourceId, "ffwiki-nymph"]),
    ],
    steals: [enemyLoot("common", "game-item.echo-screen"), enemyLoot("uncommon", "game-item.ore"), enemyLoot("semi-rare", "game-item.hi-potion"), enemyLoot("rare", "game-item.phoenix-pinion")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.annoyntment"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-n"]),
      sourcedFact("elemental-weakness", "Fire and Shadow", [enemyListSourceId, "ffsky-monster-encyclopedia-n"]),
      sourcedFact("elemental-resistance", "Holy (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-n"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-n"]),
      sourcedFact("attack", "Fira", [enemyListSourceId, "ffsky-monster-encyclopedia-n"], "Powerful Fire-elemental spell."),
    ],
    blueMagic: [{ name: "Night", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-journey-to-burmecia-71891"], objectiveIds: ["disc-1.journey-to-burmecia.blue-magic-night"] }],
    strategies: [{ title: "Use physical attacks and Fire or Shadow", detail: "Nymph is fairly resistant to magic overall but is weak to Fire and Shadow. Its Fira spell can be dangerous at this point; Quina can learn Night with Eat.", sourceIds: [enemyListSourceId, "gamefaqs-journey-to-burmecia-71891"] }],
    routeObjectiveIds: ["disc-1.journey-to-burmecia.blue-magic-night"],
    notes: [
      "GameFAQs lists Nymph in the Burmecia/Cleyra world-map region and the route identifies it in Daines-horse Basin. One guide also labels Nymph as a Burmecia city enemy; that location claim is not merged into the indoor city pool.",
      "Final Fantasy Wiki's Normal Nymph table corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, journeyToBurmeciaChapterId, [...burmeciaRegionSources, "gamefaqs-abilities-71891", "ffwiki-nymph"]),
  chapterEnemy({
    id: "enemy.sand-scorpion",
    name: "Sand Scorpion",
    encounterIds: ["encounter.burmecia-region.world-map-pool", "encounter.cleyra-trunk.quicksand.random-pool", "encounter.cleyra-trunk.quicksand-pit.sand-scorpion", "encounter.pinnacle-rocks.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 10], ["HP", 526], ["MP", 360], ["EXP", 400]], [enemyListSourceId, "ffwiki-sand-scorpion"]),
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 315]], [enemyListSourceId, "ffwiki-sand-scorpion"]),
    ],
    steals: [enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.antidote"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", "game-item.ether")],
    drops: [enemyLoot("always", "game-item.potion"), enemyLoot("common", "game-item.annoyntment"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("rare", "game-item.hi-potion")],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-resistance", "Water (absorbs)", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Fira", [enemyListSourceId, "ffsky-monster-encyclopedia-s"], "Strong single-target Fire-elemental damage."),
      sourcedFact("attack", "Poison Counter", [enemyListSourceId, "ffsky-monster-encyclopedia-s"], "Non-fatal damage can trigger a counter that deals damage and inflicts Poison."),
    ],
    blueMagic: [{ name: "LV3 Def-less", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Use Ice and avoid Water", detail: "Ice exploits its weakness, while it absorbs Water. Be ready to cure Poison if a non-fatal hit triggers Poison Counter.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-s", "ffonline-enemies-p-s"] }],
    routeObjectiveIds: [],
    notes: [
      "Sand Scorpion is part of the world-map regional roster around Burmecia and Cleyra, not the indoor Burmecia pool. Cleyra's Trunk also lists it in the quicksand-pit area and uses it for a separate forced pit-fall battle. Pinnacle Rocks route references list the same enemy there.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, journeyToBurmeciaChapterId, [...burmeciaRegionSources, "gamefaqs-abilities-71891", ...cleyraEncounterSources, "ffwiki-sand-scorpion"]),
  chapterEnemy({
    id: "enemy.yeti",
    name: "Yeti",
    encounterIds: ["encounter.burmecia-region.world-map-pool"],
    stats: [
      ...crossCheckedStats([["level", 9], ["HP", 463], ["MP", 342], ["EXP", 133]], [enemyListSourceId, "ffwiki-yeti"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-y"]),
      ...crossCheckedStats([["Gil", 221]], [enemyListSourceId, "ffwiki-yeti"]),
    ],
    steals: [enemyLoot("common", "game-item.eye-drops"), enemyLoot("uncommon", "game-item.ore"), enemyLoot("semi-rare", "game-item.hi-potion"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.eye-drops"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-y"]),
      sourcedFact("elemental-weakness", "Wind and Shadow", [enemyListSourceId, "ffsky-monster-encyclopedia-y"]),
      sourcedFact("elemental-resistance", "Earth (nullified); Holy (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-y"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "jegged-bestiary-yeti", "cavesofnarshe-enemies"]),
      sourcedFact("attack", "Bite, Blind Tail, and Blizzara", [enemyListSourceId, "ffsky-monster-encyclopedia-y"], "Bite deals physical damage, Blind Tail can inflict Darkness, and Blizzara is a heavy Ice spell."),
    ],
    blueMagic: [{ name: "Pumpkin Head", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Use Wind or Shadow and watch for Blizzara", detail: "Wind and Shadow exploit its weaknesses. Its defense is low, but Blizzara can deal heavy damage; Quina can learn Pumpkin Head by eating it.", sourceIds: [enemyListSourceId] }],
    routeObjectiveIds: [],
    notes: [
      "Yeti is listed for the surrounding Burmecia/Cleyra world-map areas; no exact map-tile formation or encounter rate is published.",
      "Final Fantasy Wiki's Normal Yeti table corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, journeyToBurmeciaChapterId, [...burmeciaRegionSources, "gamefaqs-abilities-71891", "ffwiki-yeti"]),
  chapterBoss({
    id: "enemy.beatrix-burmecia",
    name: "Beatrix (Burmecia)",
    encounterIds: ["encounter.burmecia.beatrix"],
    stats: [
      { field: "level", value: 14, sourceIds: ["cavesofnarshe-enemies", "jegged-burmecia", "elitegrindlab-burmecia"], verification: "disputed" },
      { field: "level", value: 16, sourceIds: ["gamefaqs-burmecia-71891", "elitegrindlab-burmecia"], verification: "disputed" },
      { field: "HP", value: 3630, sourceIds: ["cavesofnarshe-enemies", "jegged-burmecia", "elitegrindlab-burmecia"], verification: "disputed" },
      { field: "HP", value: 3360, sourceIds: ["gamefaqs-burmecia-71891", "elitegrindlab-burmecia"], verification: "disputed" },
      { field: "MP", value: 3467, sourceIds: ["cavesofnarshe-enemies", "elitegrindlab-burmecia"], verification: "disputed" },
      { field: "MP", value: 3367, sourceIds: ["gamefaqs-burmecia-71891", "elitegrindlab-burmecia"], verification: "disputed" },
      ...crossCheckedStats([["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-burmecia-71891", "cavesofnarshe-enemies"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.phoenix-down", burmeciaBossSources),
      sourcedLoot("uncommon", "game-item.chain-plate", burmeciaBossSources),
      sourcedLoot("semi-rare", null, burmeciaBossSources, "Nothing"),
      sourcedLoot("rare", "game-item.mythril-sword", burmeciaBossSources),
    ],
    drops: [
      sourcedLoot("always", null, burmeciaBossSources, "Nothing"),
      sourcedLoot("common", null, burmeciaBossSources, "Nothing"),
      sourcedLoot("uncommon", null, burmeciaBossSources, "Nothing"),
      sourcedLoot("rare", null, burmeciaBossSources, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", burmeciaBossSources),
      sourcedFact("elemental-weakness", "None listed", burmeciaBossSources),
      sourcedFact("elemental-resistance", "None listed", burmeciaBossSources),
      sourcedFact("status-vulnerability", "Slow", burmeciaBossSources),
      sourcedFact("attack", "Attack", ["gamefaqs-burmecia-71891", "jegged-burmecia"], "Strong physical damage."),
      sourcedFact("attack", "Thunder Slash", ["gamefaqs-burmecia-71891", "jegged-burmecia"], "Lightning-elemental attack; Coral Ring can absorb it and Silk Shirt reduces its damage."),
      sourcedFact("attack", "Shock", ["gamefaqs-burmecia-71891", "ffonline-bosses"], "Can deal enough damage to knock out an early-game character."),
      sourcedFact("attack", "Stock Break or Climhazzard", ["jegged-burmecia", "elitegrindlab-burmecia"], "Her scripted finisher leaves the party at 1 HP; publishers differ on which move appears."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Keep the party alive while Zidane steals", detail: "Use Slow if available and move the party to the back row. Coral Ring absorbs Thunder Slash, while Silk Shirt halves lightning damage if already owned. Heal with Potions or Hi-Potions and revive anyone Shock knocks out; attempt the selected steals before the scripted ending.", sourceIds: ["gamefaqs-burmecia-71891", "jegged-burmecia", "gamerguides-burmecia", "elitegrindlab-burmecia"] },
      { title: "Treat the Mythril Sword as an optional lottery", detail: "The Mythril Sword occupies the very rare fourth steal slot. The one-time turn window is short, and later sources provide the item type; prioritize Phoenix Down and Chain Plate if those copies matter to the chosen goal.", sourceIds: ["gamefaqs-burmecia-71891", "jegged-burmecia", "elitegrindlab-burmecia"] },
    ],
    preparationGuidance: burmeciaBeatrixPreparationGuidance,
    routeObjectiveIds: [burmeciaStealsObjectiveId],
    notes: ["Published Beatrix stat tables disagree: most reviewed publishers give Level 14, 3,630 HP, and 3,467 MP, while GameFAQs prints Level 16, 3,360 HP, and 3,367 MP. The fight's end condition is also described differently: some call it unwinnable, while others say it can end at 0 HP; the finisher and 1-HP party outcome are consistently described. Steal rates are not modeled."],
  }, burmeciaChapterId, burmeciaBossSources, [burmeciaStealsMissableId], [burmeciaStealsCutoffId]),
];

const cleyraEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.carrion-worm",
    name: "Carrion Worm",
    encounterIds: [
      "encounter.cleyra-trunk.path-to-cleyra.random-pool",
      "encounter.cleyra-trunk.sand-fork.random-pool",
      "encounter.cleyra-trunk.quicksand.random-pool",
    ],
    stats: crossCheckedStats([["level", 9], ["HP", 259], ["MP", 345], ["EXP", 329], ["AP", 2], ["Gil", 319]], [enemyListSourceId, "ffwiki-carrion-worm"]),
    steals: [enemyLoot("common", "game-item.annoyntment"), enemyLoot("uncommon", "game-item.tent"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", "game-item.potion"), enemyLoot("common", "game-item.eye-drops"), enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("rare", "game-item.phoenix-down")],
    facts: [
      sourcedFact("type", "Bug", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-weakness", "Ice and Water", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("attack", "Trouble Juice", [enemyListSourceId], "Inflicts Trouble; the status persists after battle unless cured."),
    ],
    blueMagic: [{ name: "Auto-Life", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [cleyraBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Ice or Water and learn Auto-Life", detail: "Carrion Worm is weak to Ice and Water. Quina can learn Auto-Life with Eat; cure Trouble with an Annoyntment because Trouble can remain after the fight.", sourceIds: [enemyListSourceId, "gamefaqs-cleyra-71891", "jegged-cleyra"] }],
    routeObjectiveIds: [cleyraBlueMagicObjectiveId],
    notes: ["Carrion Worm's Cleyra data is taken from the GameFAQs enemy table; its Blue Magic and HP are also called out by the chapter walkthroughs. No encounter odds or formation counts are inferred. Final Fantasy Wiki independently corroborates all six core stats."],
  }, cleyraChapterId, [...cleyraEnemySources, "ffwiki-carrion-worm"]),
  chapterEnemy({
    id: "enemy.dragonfly",
    name: "Dragonfly",
    encounterIds: [
      "encounter.cleyra-trunk.bottom-sand-base.random-pool",
      "encounter.cleyra-trunk.sandfall.random-pool",
      "encounter.cleyra-trunk.path-to-cleyra.random-pool",
      "encounter.cleyra-trunk.sand-fork.random-pool",
      "encounter.cleyra-trunk.quicksand.random-pool",
      "encounter.gargan-roo.random-pool",
    ],
    stats: [
      ...crossCheckedStats([["level", 8], ["HP", 348], ["MP", 295], ["EXP", 249]], [enemyListSourceId, "ffwiki-dragonfly"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      ...crossCheckedStats([["Gil", 307]], [enemyListSourceId, "ffwiki-dragonfly"]),
    ],
    steals: [enemyLoot("common", "game-item.eye-drops"), enemyLoot("uncommon", "game-item.tent"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.echo-screen"), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "Bug and Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("elemental-weakness", "Ice and Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("elemental-resistance", "Earth (nullified)", [enemyListSourceId, "ffsky-monster-encyclopedia-d"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "jegged-bestiary-dragonfly", "cavesofnarshe-enemies"]),
      sourcedFact("attack", "Buzz", [enemyListSourceId, "ffsky-monster-encyclopedia-d"], "Can inflict Berserk."),
      sourcedFact("attack", "Fira and physical attacks", [enemyListSourceId, "ffsky-monster-encyclopedia-d"], "Fira deals Fire-elemental magic damage; physical hits deal moderate damage."),
    ],
    blueMagic: [{ name: "Matra Magic", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [cleyraBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Ice or Wind and learn Matra Magic", detail: "Ice and Wind exploit Dragonfly's weaknesses. Quina can learn Matra Magic with Eat; watch for Buzz's Berserk and its Fira spell.", sourceIds: [enemyListSourceId, "gamefaqs-cleyra-71891", "jegged-cleyra"] }],
    routeObjectiveIds: [cleyraBlueMagicObjectiveId],
    notes: [
      "Dragonfly appears in every listed Cleyra Trunk pool and the Gargan Roo random pool. GameFAQs lists it alongside Carrion Worm and Sand Scorpion in the wider Cleyra reference, while room-specific routes distinguish the Trunk pools. Quina is absent during the Gargan Roo passage, so learn Matra Magic earlier in Cleyra if desired.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, cleyraChapterId, [...cleyraEnemySources, ...garganRooEnemySources, "ffwiki-dragonfly"]),
  chapterEnemy({
    id: "enemy.sand-golem",
    name: "Sand Golem",
    encounterIds: [
      "encounter.cleyra-trunk.bottom-sand-base.random-pool",
      "encounter.cleyra-trunk.sandfall.random-pool",
      "encounter.cleyra-trunk.sand-fork.random-pool",
    ],
    stats: [
      ...crossCheckedStats([["level", 11], ["MP", 376], ["EXP", 677], ["AP", 2], ["Gil", 589]], ["ffwiki-sand-golem", "cour89-sand-golem"]),
      { field: "HP", value: 342, sourceIds: ["ffwiki-sand-golem", "opatil-enemies-list-3"], verification: "disputed" },
      { field: "HP", value: 343, sourceIds: ["cour89-sand-golem", "ffsky-monster-encyclopedia-s"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.hi-potion", ["ffwiki-sand-golem", "cour89-sand-golem"]),
      sourcedLoot("uncommon", "game-item.eye-drops", ["ffwiki-sand-golem", "cour89-sand-golem"]),
      sourcedLoot("semi-rare", null, ["ffwiki-sand-golem", "cour89-sand-golem"], "Nothing"),
      sourcedLoot("rare", null, ["ffwiki-sand-golem", "cour89-sand-golem"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.potion", ["ffwiki-sand-golem", "cour89-sand-golem"]),
      sourcedLoot("common", "game-item.phoenix-down", ["ffwiki-sand-golem", "cour89-sand-golem"]),
      sourcedLoot("uncommon", "game-item.annoyntment", ["ffwiki-sand-golem", "cour89-sand-golem"]),
      sourcedLoot("rare", "game-item.ether", ["ffwiki-sand-golem", "cour89-sand-golem"]),
    ],
    facts: [
      sourcedFact("type", "Heavy", ["ffwiki-sand-golem"]),
      sourcedFact("elemental-weakness", "Ice", ["ffwiki-sand-golem", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-resistance", "Water (absorbs)", ["ffwiki-sand-golem", "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "None listed", ["ffwiki-sand-golem"]),
      sourcedFact("attack", "Fira, Sandstorm, and Counter", ["ffwiki-sand-golem", "ffsky-monster-encyclopedia-s"], "The body can counter physical and magical attacks against its Core while animate."),
    ],
    blueMagic: [],
    strategies: [{ title: "Immobilize the body, then destroy the Core", detail: "Reducing the body to zero HP only immobilizes it temporarily. Attack the separately targetable Core while the body is down; destroying the Core ends the battle.", sourceIds: ["ffwiki-sand-golem", "ffwiki-core-ix", "jegged-cleyra"] }],
    routeObjectiveIds: [],
    notes: ["This record preserves the Sand Golem body's own stats, rewards, and loot separately from enemy.sand-golem-core. Final Fantasy Wiki and Cour89 corroborate Level 11, 376 MP, 677 EXP, 2 AP, 589 Gil, and all six body loot slots, while disagreeing on HP (342 on Final Fantasy Wiki/OpaTil vs. 343 on Cour89); both HP claims remain disputed. It is paired with enemy.sand-golem-core in every modeled encounter; the Core is not a separate random spawn."],
  }, cleyraChapterId, [...cleyraEncounterSources, "ffwiki-sand-golem", "cour89-sand-golem", "ffwiki-core-ix"]),
  componentEnemy({
    id: "enemy.sand-golem-core",
    name: "Core (Sand Golem)",
    encounterIds: [
      "encounter.cleyra-trunk.bottom-sand-base.random-pool",
      "encounter.cleyra-trunk.sandfall.random-pool",
      "encounter.cleyra-trunk.sand-fork.random-pool",
    ],
    stats: [
      ...crossCheckedStats([["level", 11], ["HP", 1091], ["MP", 377], ["EXP", 0]], [enemyListSourceId, "ffwiki-core-ix"]),
      ...crossCheckedStats([["AP", 0]], [enemyListSourceId, "cour89-monster-index"]),
      ...crossCheckedStats([["Gil", 0]], [enemyListSourceId, "ffwiki-core-ix"]),
    ],
    steals: [enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.hi-potion"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("rare", "game-item.hi-potion")],
    facts: [
      enemyFact("type", "Heavy component"),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-resistance", "Water (absorbs)", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "No independent attacks", ["ffwiki-core-ix", "ffsky-monster-encyclopedia-s"], "Attacking the Core while its body is animate can trigger the Sand Golem's counterattack."),
    ],
    blueMagic: [],
    strategies: [{ title: "Destroy this target to end the battle", detail: "Immobilize the Sand Golem body first, then use Ice magic against the Core before it revives the body. Destroying the Core ends the encounter.", sourceIds: [enemyListSourceId, "ffwiki-core-ix", "ffwiki-sand-golem", "jegged-cleyra"] }],
    routeObjectiveIds: [],
    notes: [
      "GameFAQs explicitly labels 1,091 HP, 377 MP, Level 11, and zero individual rewards as Core statistics. Final Fantasy Wiki corroborates those displayed fields but shows no AP; Cour89 independently matches GameFAQs' exact 0 AP.",
      "The Core is a targetable component inside Sand Golem, not an independent random encounter. Its own Ore/Hi-Potion steals and three Hi-Potion drop slots remain distinct from the body's loot and battle rewards.",
    ],
  }, cleyraChapterId, [...cleyraEnemySources, "ffwiki-core-ix", "ffwiki-sand-golem", "cour89-monster-index"]),
  chapterEnemy({
    id: "enemy.zuu",
    name: "Zuu",
    encounterIds: [
      "encounter.cleyra-trunk.bottom-sand-base.random-pool",
      "encounter.cleyra-trunk.quicksand.random-pool",
    ],
    stats: crossCheckedStats([["level", 8], ["HP", 1149], ["MP", 293], ["EXP", 320], ["AP", 2], ["Gil", 384]], [enemyListSourceId, "ffwiki-zuu"]),
    steals: [enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.ore"), enemyLoot("semi-rare", "game-item.hi-potion"), enemyLoot("rare", "game-item.phoenix-pinion")],
    drops: [enemyLoot("always", "game-item.potion"), enemyLoot("common", "game-item.phoenix-down"), enemyLoot("uncommon", "game-item.ether"), enemyLoot("rare", "game-item.hi-potion")],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("elemental-weakness", "Ice, Wind, and Water", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("elemental-resistance", "Earth (nullified)", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("attack", "Aera and Swallow", [enemyListSourceId, "ffsky-monster-encyclopedia-z"], "Aera deals heavy Wind-elemental damage; Swallow ejects a character from battle."),
      sourcedFact("attack", "White Wind counter", [enemyListSourceId, "ffsky-monster-encyclopedia-z"], "Zuu can counter damage with White Wind."),
    ],
    blueMagic: [{ name: "White Wind", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [cleyraBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Ice, Wind, or Water and learn White Wind", detail: "Zuu is weak to Ice, Wind, and Water but nullifies Earth. Quina can learn White Wind with Eat; beware Aera damage and Swallow's eject effect.", sourceIds: [enemyListSourceId, "gamefaqs-cleyra-71891", "jegged-cleyra"] }],
    routeObjectiveIds: [cleyraBlueMagicObjectiveId],
    notes: ["Zuu is listed in the bottom/sand-base and quicksand/upper-climb Cleyra pools. The Cleyra walkthroughs identify it as Quina's White Wind teacher. Final Fantasy Wiki independently corroborates all six core stats."],
  }, cleyraChapterId, [...cleyraEnemySources, "ffwiki-zuu"]),
  chapterEnemy({
    id: "enemy.soldier-a",
    name: "Soldier [A]",
    encounterIds: [
      "encounter.cleyra-trunk.return.whirlpool-soldiers",
      "encounter.cleyra-trunk.return.sand-pit-soldiers",
      "encounter.cleyra-trunk.return.bridge-cave-soldiers",
      "encounter.cleyra-assault.first-soldiers",
      "encounter.cleyra-assault.soldiers-and-type-b",
      "encounter.cleyra-assault.final-soldiers",
    ],
    stats: [
      ...crossCheckedStats([["level", 10], ["HP", 523]], [enemyListSourceId, "cavesofnarshe-enemies", "ffwiki-soldier-ix"]),
      ...crossCheckedStats([["MP", 358], ["EXP", 400]], [enemyListSourceId, "ffwiki-soldier-ix"]),
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 311]], [enemyListSourceId, "ffwiki-soldier-ix"]),
    ],
    steals: [enemyLoot("common", "game-item.hi-potion"), enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("semi-rare", "game-item.echo-screen"), enemyLoot("rare", "game-item.phoenix-pinion")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "Human", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
    ],
    blueMagic: [],
    strategies: [{ title: "Use Man Eater or status control", detail: "The Cleyra Soldier is a Human-type enemy and appears in fixed groups during the Trunk return and settlement assault. Man Eater and status control help shorten these fights; conserve MP and healing for Antlion and Beatrix.", sourceIds: [enemyListSourceId, "gamefaqs-cleyra-71891", "cavesofnarshe-cleyra-walkthrough"] }],
    routeObjectiveIds: [],
    notes: [
      "This is the Level 10, 523-HP Cleyra variant (Soldier [A]), distinct from Soldier [B], the Level 9, 459-HP Alexandria variant. GameFAQs enemy list and independent tables place Soldier [A] in Cleyra; settlement fight guides often shorten its name to Soldier.",
      "Final Fantasy Wiki's Cleyra table corroborates Level, HP, MP, EXP, and Gil but displays no AP; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, cleyraChapterId, [...cleyraEnemySources, "ffwiki-soldier-ix"]),
  chapterEnemy({
    id: "enemy.soldier-b",
    name: "Soldier [B]",
    encounterIds: ["encounter.return-to-alexandria.soldier-b-patrol"],
    stats: [
      ...crossCheckedStats([["level", 9], ["HP", 459], ["MP", 342], ["EXP", 357], ["Gil", 292]], [enemyListSourceId, "ffwiki-soldier-ix"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffwiki-soldier-ix"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.potion", [enemyListSourceId, "ffwiki-soldier-ix"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-soldier-ix"]),
      sourcedLoot("semi-rare", "game-item.hi-potion", [enemyListSourceId, "ffwiki-soldier-ix"]),
      sourcedLoot("rare", "game-item.phoenix-pinion", [enemyListSourceId, "ffwiki-soldier-ix"]),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"),
      sourcedLoot("common", "game-item.potion", [enemyListSourceId, "ffwiki-soldier-ix"]),
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "ffwiki-soldier-ix"]),
      enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", [enemyListSourceId, "ffwiki-soldier-ix"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffwiki-soldier-ix"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffwiki-soldier-ix"]),
      sourcedFact("attack", "Slash, Blizzara, Escape", ["ffwiki-soldier-ix"]),
    ],
    blueMagic: [],
    strategies: [{ title: "Use Man Eater or fast physicals during the rescue", detail: "Soldier [B] is a Human-type Alexandria guard fought during the timed rescue. Man Eater and physical attacks clear patrols quickly; Zidane can steal Potions, Phoenix Downs, Hi-Potions, or a rare Phoenix Pinion.", sourceIds: ["ffwiki-soldier-ix", "gamefaqs-return-to-alexandria-71891"] }],
    routeObjectiveIds: [],
    notes: ["Level 9, 459-HP Alexandria Castle Soldier variant (Soldier [B]), distinct from the Level 10, 523-HP Cleyra variant (Soldier [A])."],
  }, returnToAlexandriaChapterId, [enemyListSourceId, "ffwiki-soldier-ix", "gamefaqs-return-to-alexandria-71891"]),
  chapterEnemy({
    id: "enemy.type-b",
    name: "Type B",
    encounterIds: [
      "encounter.cleyra-assault.entrance-type-b",
      "encounter.cleyra-assault.first-type-b-pair",
      "encounter.cleyra-assault.soldiers-and-type-b",
    ],
    stats: [
      ...crossCheckedStats([["level", 10], ["HP", 526], ["MP", 361], ["EXP", 373]], [enemyListSourceId, "ffwiki-type-b"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      ...crossCheckedStats([["Gil", 321]], [enemyListSourceId, "ffwiki-type-b"]),
    ],
    steals: [enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("semi-rare", "game-item.ether"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.remedy"), enemyLoot("rare", "game-item.phoenix-down")],
    facts: [
      sourcedFact("type", "Human", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
    ],
    blueMagic: [],
    strategies: [{ title: "Finish the scripted waves efficiently", detail: "Type B is a Human-type Black Mage and cannot be eaten by Quina. The Cleyra assault uses it in three fixed groups; Man Eater and ordinary attacks are effective options.", sourceIds: [enemyListSourceId, "gamefaqs-cleyra-71891", "jegged-cleyra"] }],
    routeObjectiveIds: [],
    notes: [
      "The Type B record uses the Cleyra enemy table's stats and loot. Its appearances are modeled as fixed assault groups rather than a random settlement pool.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, cleyraChapterId, [...cleyraEnemySources, "ffwiki-type-b"]),
  chapterBoss({
    id: "enemy.antlion-cleyra",
    name: "Antlion (Cleyra)",
    encounterIds: ["encounter.cleyra.antlion"],
    stats: [
      ...crossCheckedStats([["level", 16], ["HP", 3938], ["MP", 3950]], ["gamefaqs-cleyra-71891", "elitegrindlab-cleyra", "ffwiki-antlion-ix"]),
      ...crossCheckedStats([["EXP", 0], ["AP", 5], ["Gil", 1616]], [...cleyraBossSources, "ffwiki-antlion-ix"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.annoyntment", cleyraBossSources),
      sourcedLoot("uncommon", "game-item.mythril-vest", cleyraBossSources),
      sourcedLoot("semi-rare", "game-item.gold-helm", cleyraBossSources),
      sourcedLoot("rare", null, cleyraBossSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.annoyntment", cleyraBossSources),
      sourcedLoot("common", "game-item.ether", cleyraBossSources),
      sourcedLoot("uncommon", "game-item.ether", cleyraBossSources),
      sourcedLoot("rare", "game-item.ether", cleyraBossSources),
    ],
    facts: [
      sourcedFact("type", "None", cleyraBossSources),
      sourcedFact("elemental-weakness", "Ice", cleyraBossSources),
      sourcedFact("elemental-resistance", "Water (absorbs)", cleyraBossSources),
      sourcedFact("status-vulnerability", "Darkness, Silence, Sleep, and Slow", cleyraBossSources),
      sourcedFact("attack", "Sandstorm", cleyraBossSources, "Reduces the whole party to single-digit HP and inflicts Darkness."),
      sourcedFact("attack", "Trouble Mucous, Fira, and Counter Horn", cleyraBossSources, "Trouble Mucous inflicts Trouble; Fira deals Fire damage; Counter Horn can retaliate against damage."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Slow or Sleep it while Zidane steals", detail: "Try to steal Annoyntment, Mythril Vest, and Gold Helm before ending this one-time fight. Slow or Sleep can buy time if they land; use Ice and avoid Water, cure Trouble with Annoyntment, and heal immediately after Sandstorm. Remove Counter if equipped so an automatic physical counter does not provoke Counter Horn.", sourceIds: ["gamefaqs-cleyra-71891", "jegged-cleyra", "gamerguides-cleyra", "elitegrindlab-cleyra", "kamigame-antlion"] },
      { title: "Keep its drop table separate from steals", detail: "Annoyntment is the Always drop, while the three conditional drop slots list Ether. This is separate from the Annoyntment, Mythril Vest, and Gold Helm steal table.", sourceIds: ["gamefaqs-cleyra-71891", "elitegrindlab-cleyra", "cavesofnarshe-enemies"] },
    ],
    preparationGuidance: antlionPreparationGuidance,
    routeObjectiveIds: [cleyraAntlionStealsObjectiveId],
    notes: ["Final Fantasy Wiki independently corroborates all six Cleyra boss stats and separates this fight from stronger field Antlions. The boss table's three named steal targets remain linked to the existing one-time objective and recovery paths. GameFAQs and independent sources differ on steal probabilities; this record stores the item slots without publishing odds. Caves of Narshe reports Ether in all three conditional drop slots."],
  }, cleyraChapterId, [...antlionPreparationGuidance.sourceIds, "ffwiki-antlion-ix"], [cleyraAntlionStealsMissableId], [cleyraAntlionStealsCutoffId]),
  chapterBoss({
    id: "enemy.beatrix-cleyra",
    name: "Beatrix (Cleyra)",
    encounterIds: ["encounter.cleyra.beatrix"],
    stats: [
      ...crossCheckedStats([["level", 17], ["HP", 4736], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-cleyra-71891", "cavesofnarshe-enemies"]),
      { field: "MP", value: 3964, sourceIds: ["gamefaqs-cleyra-71891", "cavesofnarshe-enemies", "elitegrindlab-cleyra"], verification: "disputed" },
      { field: "MP", value: 3694, sourceIds: ["gamefaqs-boss-guide-31490"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.phoenix-down", cleyraBossSources),
      sourcedLoot("uncommon", "game-item.thunder-gloves", cleyraBossSources),
      sourcedLoot("semi-rare", "game-item.ice-brand", cleyraBossSources),
      sourcedLoot("rare", null, cleyraBossSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, cleyraBossSources, "Nothing"),
      sourcedLoot("common", null, cleyraBossSources, "Nothing"),
      sourcedLoot("uncommon", null, cleyraBossSources, "Nothing"),
      sourcedLoot("rare", null, cleyraBossSources, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", cleyraBossSources),
      sourcedFact("elemental-weakness", "None listed", cleyraBossSources),
      sourcedFact("elemental-resistance", "None listed", cleyraBossSources),
      sourcedFact("status-vulnerability", "Slow", cleyraBossSources),
      sourcedFact("attack", "Shock and Stock Break", cleyraBossSources, "Shock deals heavy single-target damage. At the end of the scripted battle, Stock Break reduces the party to 1 HP."),
      sourcedFact("attack", "Cure", ["gamefaqs-cleyra-71891", "ffsky-monster-encyclopedia-b"], "Beatrix can heal herself during this encounter."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Steal during the scripted ten-turn window", detail: "Try for Phoenix Down, Thunder Gloves, and Ice Brand. Slow Beatrix, put vulnerable characters in the back row, and keep the party alive; the battle ends after ten turns or if her HP reaches zero, followed by Stock Break.", sourceIds: ["gamefaqs-cleyra-71891", "jegged-cleyra", "gamerguides-cleyra", "elitegrindlab-cleyra"] },
      { title: "Treat Ice Brand as a meaningful one-time target", detail: "Ice Brand is in the Semi-Rare steal slot for this encounter. The window is still short, but the route sources consider it a reasonable target; the item remains obtainable later if missed.", sourceIds: ["gamefaqs-cleyra-71891", "gamefaqs-boss-guide-31490", "elitegrindlab-cleyra"] },
    ],
    preparationGuidance: {
      levelRationale: "Beatrix's Level 17 and 4,736 HP are cross-checked enemy stats, not party-level targets. MP reports conflict: 3,964 from GameFAQs, Caves of Narshe, and EliteGrindLab versus 3,694 from the older GameFAQs Boss Guide. The reviewed normal-route sources do not recommend a standard party level, and this scripted encounter has no normal victory condition.",
      difficultyAssessment: "One PlayStation boss FAQ labels this fight Rough. This is a subjective single-source rating of the encounter's pressure, not a level recommendation or a claim that Beatrix can be defeated.",
      optionalGrinding: "No reviewed route prescribes grinding for this encounter. The battle ends after ten turns or when Beatrix reaches 0 HP, followed by Stock Break; neither leveling nor damage creates a normal victory, so extra grinding is not a supported preparation goal.",
      setupAdvice: "Treat this as a scripted survival and steal window. If pursuing the one-time encounter steals, Slow Beatrix, place vulnerable characters in the back row, and have Zidane try for Phoenix Down, Thunder Gloves, and Ice Brand; Ice Brand is Semi-Rare and is the most patience-intensive target. Keep healing and revival available. The fight ends after ten turns or at 0 HP, then Stock Break leaves the party at 1 HP. Cleyra closes after this sequence, so finish the steal attempt before the battle ends; item-type recovery routes remain separate from these encounter copies.",
      confidence: "partial",
      sourceIds: [...cleyraBossSources, "gamefaqs-boss-guide-31490"],
    },
    routeObjectiveIds: [cleyraBeatrixStealsObjectiveId],
    notes: ["Cleyra Beatrix is distinct from her Burmecia profile. GameFAQs and Caves of Narshe cross-check Level 17, 4,736 HP, and 3,964 MP; the older Blackestmage boss guide prints 3,694 MP, retained here as a disputed claim. Sources agree on the one-time steal list, but published steal rates are omitted."],
  }, cleyraChapterId, [...cleyraBossSources, "gamefaqs-boss-guide-31490"], [cleyraBeatrixStealsMissableId], [cleyraBeatrixStealsCutoffId]),
];

const earlyDaliEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.carve-spider",
    name: "Carve Spider",
    encounterIds: ["encounter.nolrich-heights.world-map-pool", "encounter.lindblum-plateau.mountain-pool", "encounter.lindblum-plateau.forest-pool", "encounter.bentini-heights.world-map-pool"],
    stats: [
      ...crossCheckedStats([["level", 3]], [enemyListSourceId, "ffwiki-carve-spider"]),
      { field: "HP", value: 129, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "HP", value: 123, sourceIds: ["ffwiki-carve-spider", "cour89-carve-spider"], verification: "disputed" },
      ...crossCheckedStats([["MP", 199], ["EXP", 48]], [enemyListSourceId, "ffwiki-carve-spider"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      ...crossCheckedStats([["Gil", 124]], [enemyListSourceId, "ffwiki-carve-spider"]),
    ],
    steals: [
      enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.tent"),
      enemyLoot("semi-rare", "game-item.ore"), enemyLoot("rare", null, "Nothing"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.ore"),
      enemyLoot("uncommon", "game-item.eye-drops"), enemyLoot("rare", "game-item.phoenix-down"),
    ],
    facts: [
      sourcedFact("type", "Bug", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("attack", "Fire", [enemyListSourceId], "Can deal about 75 Fire damage."),
      sourcedFact("attack", "Web", [enemyListSourceId, "ffsky-monster-encyclopedia-c"], "Inflicts Slow."),
    ],
    blueMagic: [{ name: "LV3 Def-less", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Use Bug Killer and watch for Slow", detail: "Carve Spider is a sharp early difficulty spike if met before Dali; Bug Killer helps, while Web can inflict Slow. Quina can learn LV3 Def-less later by eating it.", sourceIds: [enemyListSourceId, "jegged-ice-cavern"] }],
    routeObjectiveIds: [],
    notes: [
      "The route sources list Carve Spider in the Nolrich Heights world-map pool; the record does not imply that every map tile uses the same encounter rate.",
      "Published HP claims conflict: GameFAQs lists 129 HP while Final Fantasy Wiki lists 123 HP. Both values remain disputed; Final Fantasy Wiki corroborates Level, MP, EXP, and Gil but displays no AP value, leaving 1 AP single-source.",
    ],
  }, iceCavernChapterId, [...nolrichEnemySources, "ffwiki-carve-spider"]),
  chapterEnemy({
    id: "enemy.mu",
    name: "Mu",
    encounterIds: ["encounter.nolrich-heights.world-map-pool", "encounter.gunitas-basin.world-map-pool", "encounter.bentini-heights.world-map-pool"],
    stats: [
      ...crossCheckedStats([["level", 2], ["HP", 77], ["MP", 183], ["EXP", 34]], [enemyListSourceId, "ffwiki-mu"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      ...crossCheckedStats([["Gil", 104]], [enemyListSourceId, "ffwiki-mu"]),
    ],
    steals: [
      enemyLoot("common", null, "Nothing"), enemyLoot("uncommon", "game-item.potion"),
      enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"),
      enemyLoot("uncommon", "game-item.echo-screen"), enemyLoot("rare", "game-item.phoenix-down"),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("attack", "Stone", [enemyListSourceId], "The attack can deal about 40 damage."),
    ],
    blueMagic: [{ name: "Limit Glove", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Finish it with an ordinary attack", detail: "The regular Mu has little HP; its Stone attack is its main threat. The friendly Mu encounter that asks for Ore is a separate sidequest event and is not a battle.", sourceIds: [enemyListSourceId, "jegged-ice-cavern"] }],
    routeObjectiveIds: [],
    notes: [
      "The listed combat form is the standard Mu. GameFAQs' Enemy List places it under Gunitas Basin, while the walkthrough and Jegged list the combat form around Nolrich Heights. Jegged separately describes the Friendly Monster Mu, which asks for Ore and rewards a Potion plus 10 AP.",
      "Final Fantasy Wiki's #20 Mu table corroborates Level, HP, MP, EXP, and Gil but displays no AP value; the 1 AP claim remains single-source.",
    ],
  }, iceCavernChapterId, [...new Set([...nolrichEnemySources, ...gunitasBasinSources, "ffwiki-mu"])]),
  chapterEnemy({
    id: "enemy.python",
    name: "Python",
    encounterIds: ["encounter.nolrich-heights.world-map-pool", "encounter.gunitas-basin.world-map-pool"],
    stats: [
      ...crossCheckedStats([["level", 2], ["HP", 75], ["MP", 184], ["EXP", 40]], [enemyListSourceId, "ffwiki-python"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-p"]),
      ...crossCheckedStats([["Gil", 106]], [enemyListSourceId, "ffwiki-python"]),
    ],
    steals: [
      enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.ore"),
      enemyLoot("semi-rare", "game-item.hi-potion"), enemyLoot("rare", "game-item.phoenix-pinion"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", null, "Nothing"),
      enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-p"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-p"]),
      sourcedFact("attack", "Thunder", [enemyListSourceId, "ffsky-monster-encyclopedia-p"], "Uses single-target Thunder."),
    ],
    blueMagic: [{ name: "Pumpkin Head", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Use Ice and avoid wasting turns", detail: "Python has low HP, is weak to Ice, and can use Thunder. Quina can learn Pumpkin Head by eating it later.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-p"] }],
    routeObjectiveIds: [],
    notes: [
      "The walkthrough and Jegged list Python in the Nolrich Heights world-map pool, while GameFAQs' Enemy List places it under Gunitas Basin; no frequency or formation rate is inferred.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil but displays no AP value; the 1 AP claim remains single-source.",
    ],
  }, iceCavernChapterId, [...new Set([...nolrichEnemySources, ...gunitasBasinSources, "ffwiki-python"])]),
  chapterEnemy({
    id: "enemy.ghost",
    name: "Ghost",
    encounterIds: ["encounter.dali-underground.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 4], ["HP", 118], ["MP", 9999], ["EXP", 48]], [enemyListSourceId, "ffwiki-ghost"]),
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 126]], [enemyListSourceId, "ffwiki-ghost"]),
    ],
    steals: [
      enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.ore"),
      enemyLoot("semi-rare", "game-item.hi-potion"), enemyLoot("rare", "game-item.phoenix-pinion"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", null, "Nothing"),
      enemyLoot("uncommon", "game-item.echo-screen"), enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Undead and Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-weakness", "Wind and Shadow", [enemyListSourceId, "ffwiki-ghost"], "The GameFAQs enemy table lists Shadow; Final Fantasy Wiki also lists Wind."),
      sourcedFact("elemental-resistance", "Holy (half damage); Earth (nullified)", [enemyListSourceId, "ffwiki-ghost"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Osmose", [enemyListSourceId, "ffsky-monster-encyclopedia-g"], "Drains MP."),
      sourcedFact("attack", "Fire and Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-g"], "Uses elemental spells against the party."),
    ],
    blueMagic: [{ name: "Roulette", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Use Cure or focus fire", detail: "GameFAQs recommends Cure against this undead enemy. Fire and Lightning are effective, and defeating it quickly limits its chance to drain MP with Osmose.", sourceIds: [enemyListSourceId] }],
    routeObjectiveIds: [],
    notes: [
      "Ghost is listed by the main Dali routes. Its rare Phoenix Pinion steal sits behind Potion, Ore, and Hi-Potion; the enemy table does not imply the steal is an efficient farm.",
      "Final Fantasy Wiki's Normal Ghost table corroborates Level, HP, MP, EXP, and Gil but displays no AP value; the 1 AP claim remains single-source.",
    ],
  }, daliChapterId, [...daliEnemySources, "ffwiki-ghost"]),
  chapterEnemy({
    id: "enemy.vice",
    name: "Vice",
    encounterIds: ["encounter.dali-underground.random-pool", "encounter.lindblum-area.lowlands-pool"],
    stats: [
      ...crossCheckedStats([["level", 4], ["HP", 129], ["MP", 209], ["EXP", 48]], [enemyListSourceId, "ffwiki-vice"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
      ...crossCheckedStats([["Gil", 128]], [enemyListSourceId, "ffwiki-vice"]),
    ],
    steals: [
      enemyLoot("common", "game-item.echo-screen"), enemyLoot("uncommon", "game-item.potion"),
      enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"),
      enemyLoot("uncommon", "game-item.echo-screen"), enemyLoot("rare", "game-item.phoenix-down"),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-v"]),
      sourcedFact("attack", "Fire", [enemyListSourceId], "Deals about 75 Fire damage."),
      sourcedFact("attack", "Steal", [enemyListSourceId, "ffsky-monster-encyclopedia-v"], "Can steal an item from a party member."),
    ],
    blueMagic: [{ name: "Vanish", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Take it out before it steals", detail: "Vice has no listed elemental weakness, but it is fragile. It can steal from the party and use Fire; ordinary attacks are sufficient.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-v", "ffonline-enemies-t-z"] }],
    routeObjectiveIds: [],
    notes: [
      "GameFAQs and Caves of Narshe list Vice in Dali's optional underground pool and on the plains below Lindblum. Opening the factory rear door is not required for its route or mandatory pickups.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil but displays no AP value; the 1 AP claim remains single-source.",
    ],
  }, daliChapterId, [...daliEnemySources, "ffwiki-vice"]),
  chapterEnemy({
    id: "enemy.skeleton",
    name: "Skeleton",
    encounterIds: ["encounter.dali-underground.random-pool", "encounter.gizamaluke-grotto.random-pool", "encounter.burmecia-region.world-map-pool"],
    stats: [
      ...crossCheckedStats([["level", 8], ["HP", 400], ["MP", 293], ["EXP", 104]], [enemyListSourceId, "ffwiki-skeleton"]),
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 209]], [enemyListSourceId, "ffwiki-skeleton"]),
    ],
    steals: [
      enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.hi-potion"),
      enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", "game-item.ether"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"),
      enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Undead", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-weakness", "Fire and Holy", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-resistance", "Shadow (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Whirl Slash", [enemyListSourceId], "Can hit front-row characters for about 100 damage."),
    ],
    blueMagic: [{ name: "Pumpkin Head", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "rpgclassics-gizamaluke"], objectiveIds: [] }],
    strategies: [{ title: "Use Vivi's Fire and watch the HP spike", detail: "At 400 HP this is much tougher than nearby Disc I enemies. Fire and Holy exploit its weaknesses; Whirl Slash can deal heavy damage to front-row characters.", sourceIds: [enemyListSourceId, "elitegrindlab-dali"] }],
    routeObjectiveIds: [],
    notes: [
      "The enemy table and RPGClassics list Skeleton in Gizamaluke's Grotto, and GameFAQs separately includes Skeletons on the Burmecia/Cleyra surrounding world map. Its Dali underground appearance is a distinct dispute: Jegged and EliteGrindLab include it; GameFAQs, Caves of Narshe, and Final Fantasy Wiki omit it. Final Fantasy Wiki lists Gizamaluke's Grotto and Vube Desert but not Dali; that omission is conflict evidence, not proof of absence. EliteGrindLab reports it only in Dali formations paired with Vice.",
      "Direct inspection of Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range rather than an exact 1 AP; GameFAQs' 1 AP claim remains single-source.",
    ],
  }, daliChapterId, [...new Set([...daliEnemySources, "ffwiki-skeleton", ...grottoEnemySources, ...burmeciaRegionSources])]),
  chapterBoss({
    id: "enemy.black-waltz-2",
    name: "Black Waltz 2",
    encounterIds: ["encounter.dali.black-waltz-2"],
    stats: [
      { field: "level", value: 6, sourceIds: ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies", "elitegrindlab-dali"], verification: "cross-checked" },
      { field: "HP", value: 1030, sourceIds: ["gamefaqs-dali-71891", "jegged-dali", "gamerguides-dali", "cavesofnarshe-dali-enemies", "elitegrindlab-dali"], verification: "cross-checked" },
      { field: "MP", value: 3017, sourceIds: ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies"], verification: "cross-checked" },
      { field: "EXP", value: 0, sourceIds: ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies"], verification: "cross-checked" },
      { field: "AP", value: 5, sourceIds: ["gamefaqs-dali-71891", "ffwiki-black-waltz-2"], verification: "cross-checked" },
      { field: "Gil", value: 441, sourceIds: ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies"], verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.steepled-hat", blackWaltz2StealSources),
      sourcedLoot("uncommon", "game-item.leather-plate", blackWaltz2StealSources),
      sourcedLoot("semi-rare", null, ["gamefaqs-dali-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-dali-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.ether", ["gamefaqs-dali-71891", "jegged-dali", "cavesofnarshe-dali-enemies"]),
      sourcedLoot("common", "game-item.ether", ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies", "elitegrindlab-dali"]),
      sourcedLoot("uncommon", "game-item.ether", ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies", "elitegrindlab-dali"]),
      sourcedLoot("rare", "game-item.ether", ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies", "elitegrindlab-dali"]),
    ],
    facts: [
      sourcedFact("type", "Human and Aerial", ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies"]),
      sourcedFact("elemental-weakness", "Wind", ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies", "elitegrindlab-dali"]),
      sourcedFact("elemental-resistance", "Earth (nullified)", ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies"]),
      sourcedFact("status-vulnerability", "Darkness and Slow", ["gamefaqs-dali-71891", "cavesofnarshe-dali-enemies"]),
      sourcedFact("status-vulnerability", "Mini", ["gamefaqs-dali-71891", "ffwiki-black-waltz-2"], "GameFAQs lists Mini as a vulnerability; Final Fantasy Wiki lists it among the boss's immunities."),
      sourcedFact("attack", "Teleport", ["gamefaqs-dali-71891", "ffsky-monster-encyclopedia-b"], "Basic physical attack against one of the male characters."),
      sourcedFact("attack", "Fire, Blizzard, and Thunder", ["gamefaqs-dali-71891", "jegged-dali", "ffwiki-black-waltz-2"], "Uses the basic elemental spells; casting a spell at Waltz can trigger an -ara counter."),
      sourcedFact("attack", "Fira counter", ["gamefaqs-dali-71891", "jegged-dali"], "Uses party-target Fira as a counter when an attack takes it below half HP."),
      sourcedFact("attack", "Hypnotize", ["gamefaqs-dali-71891", "jegged-dali"], "If Dagger is the only surviving party member, puts her to Sleep and ends the battle in a Game Over."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Steal before attacking", detail: "Try for the Steepled Hat and Leather Plate before ending this one-time encounter. Both item types have later purchase sources, but the boss copies cannot be reclaimed.", sourceIds: ["gamefaqs-dali-71891", "jegged-dali", "elitegrindlab-dali"] },
      { title: "Use physical attacks and keep the party up", detail: "Steiner's Bird Killer helps against the aerial boss. Vivi's spells can draw -ara counters, and crossing the half-HP threshold triggers Fira. Keep the other characters alive so Hypnotize cannot end the fight.", sourceIds: ["gamefaqs-dali-71891", "jegged-dali", "gamerguides-dali"] },
    ],
    preparationGuidance: blackWaltz2PreparationGuidance,
    routeObjectiveIds: [blackWaltz2StealsObjectiveId, "disc-1.village-of-dali.black-waltz-2-ether-drop"],
    notes: [
      "Black Waltz 2's four drop slots all list Ether: one guaranteed slot plus up to three conditional additional copies. Caves of Narshe summarizes this as Ether ×4; Jegged's route summary lists one Ether. The collection objective tracks the guaranteed copy and keeps the extra slots chance-based.",
      "GameFAQs lists Mini as a vulnerability, while Final Fantasy Wiki lists Mini among immunities. The catalog keeps the disagreement rather than resolving it without a direct game check.",
      "HP is listed as 1,030 by the cross-checked sources; StrategyWiki's 1,000 figure is an apparent rounding or transcription difference and is not selected as the record value.",
      "Walkthroughs differ on the encounter's field location. The dossier uses the Dali story chapter and keeps Observatory Mountain versus cargo-ship loading-area claims explicit in its encounter note.",
      "GameFAQs 71891 and 79143, Jegged, and Caves of Narshe list Steepled Hat in Common and Leather Plate in Uncommon. Jegged reports 70%/23% per connected steal attempt; EliteGrindLab and Opa-Til report 100%/25%. These are source-reported rates with different scopes, so no single probability is selected.",
    ],
  }, daliChapterId, blackWaltz2PreparationSources, [blackWaltz2StealsMissableId], [blackWaltz2StealsCutoffId]),
];

const cargoShipEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.black-waltz-3-cargo-ship",
    name: "Black Waltz 3 (Cargo Ship)",
    encounterIds: ["encounter.cargo-ship.black-waltz-3"],
    stats: [
      { field: "level", value: 7, sourceIds: ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship", "rpgclassics-bestiary-a-c"], verification: "cross-checked" },
      { field: "HP", value: 1128, sourceIds: ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship", "rpgclassics-bestiary-a-c"], verification: "cross-checked" },
      { field: "MP", value: 2080, sourceIds: ["gamefaqs-cargo-ship-71891", "rpgclassics-bestiary-a-c"], verification: "cross-checked" },
      { field: "EXP", value: 0, sourceIds: ["gamefaqs-cargo-ship-71891", "elitegrindlab-cargo-ship"], verification: "cross-checked" },
      { field: "AP", value: 0, sourceIds: ["gamefaqs-cargo-ship-71891", "elitegrindlab-cargo-ship"], verification: "cross-checked" },
      { field: "Gil", value: 0, sourceIds: ["gamefaqs-cargo-ship-71891", "elitegrindlab-cargo-ship"], verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.steepled-hat", ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship", "rpgclassics-bestiary-a-c", "elitegrindlab-cargo-ship"]),
      sourcedLoot("uncommon", "game-item.linen-cuirass", ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship", "rpgclassics-bestiary-a-c", "elitegrindlab-cargo-ship"]),
      sourcedLoot("semi-rare", "game-item.silver-gloves", ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship", "rpgclassics-bestiary-a-c", "elitegrindlab-cargo-ship"]),
      sourcedLoot("rare", null, ["gamefaqs-cargo-ship-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-cargo-ship-71891"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-cargo-ship-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-cargo-ship-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-cargo-ship-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human, Aerial", ["gamefaqs-cargo-ship-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-weakness", "None listed", ["gamefaqs-cargo-ship-71891", "ffonline-bosses"]),
      sourcedFact("elemental-weakness", "Wind (reported by other walkthroughs)", ["cavesofnarshe-cargo-ship", "elitegrindlab-cargo-ship", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-resistance", "None listed", ["gamefaqs-cargo-ship-71891", "ffonline-bosses"]),
      sourcedFact("status-vulnerability", "Darkness, Mini, and Slow", ["gamefaqs-cargo-ship-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("attack", "Hit, Fira, Blizzard, and Thundara", ["gamefaqs-cargo-ship-71891", "ffwiki-black-waltz-3"]),
      sourcedFact("attack", "Airborne Thundara", ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship"], "When airborne, its Thundara can target the entire party; standard physical attacks miss while it is in the air."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Attempt the three one-time steals before finishing the battle", detail: "Use Zidane to attempt Steepled Hat, Linen Cuirass, and Silver Gloves while Vivi and Steiner manage damage and healing. Silver Gloves is the rare steal; the encounter ends when Black Waltz 3 flees, and Lindblum later stocks all three item types.", sourceIds: cargoShipEnemySources },
      { title: "Prepare for its airborne Thundara", detail: "Keep the party's HP safe when Black Waltz 3 takes flight and casts Thundara on everyone. Standard physical attacks will miss while it is airborne; Vivi begins the battle in Trance.", sourceIds: ["gamefaqs-cargo-ship-71891", "jegged-cargo-ship"] },
    ],
    preparationGuidance: cargoShipBlackWaltz3PreparationGuidance,
    routeObjectiveIds: [cargoShipBlackWaltzStealsObjectiveId],
    notes: [
      "This Level 7, 1,128-HP record is the Cargo Ship form, distinct from the Level 9 South Gate rematch and its different three-item steal table.",
      "GameFAQs lists no elemental weakness, while Caves of Narshe and EliteGrindLab report Wind. The route does not depend on that disputed weakness. Published steal odds differ in wording and rounding, so only the source slot classes are modeled.",
      "RPGClassics' bestiary table lists Silver Gloves, matching GameFAQs, Jegged, and EliteGrindLab; its separate Cargo Ship walkthrough says Silver Greaves. The item route follows the cross-checked Gloves name and keeps the prose discrepancy visible.",
    ],
  }, cargoShipChapterId, cargoShipEnemySources, [cargoShipBlackWaltzStealsMissableId], [cargoShipBlackWaltzStealsCutoffId]),
];

const trenoGriffinEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.griffin-treno-arena",
    name: "Griffin (Treno arena)",
    encounterIds: ["encounter.treno.griffin-challenge"],
    stats: [
      ...crossCheckedStats([["level", 16], ["HP", 1470]], ["elitegrindlab-treno", "ffwiki-griffin", "cour89-griffin"]),
      { field: "MP", value: 602, sourceIds: ["ffwiki-griffin", "cour89-griffin"], verification: "cross-checked" },
      ...crossCheckedStats([["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-griffin"]),
    ],
    steals: [],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-griffin"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-griffin"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-griffin"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-griffin"], "Nothing"),
    ],
    facts: [],
    blueMagic: [],
    strategies: [
      { title: "Use Steiner's recommended equipment", detail: "Jegged recommends Blood Sword, Gold Choker, and Bird Killer: the sword restores HP on each hit, the accessory halves Wind damage, and Bird Killer increases damage against the Griffin.", sourceIds: ["jegged-treno"] },
      { title: "Choose Quina if Twister is ready", detail: "RPGClassics also recommends fighting with Quina and casting Twister if the spell has been learned.", sourceIds: ["rpgclassics-treno-monsters"] },
    ],
    preparationGuidance: trenoGriffinPreparationGuidance,
    routeObjectiveIds: [trenoGriffinObjectiveId],
    notes: [
      "EliteGrindLab, Final Fantasy Wiki, and Cour89 corroborate the arena combat profile at Level 16 and 1,470 HP, and Final Fantasy Wiki and Cour89 corroborate 602 MP (Cour89's shared Griffin table prints field EXP/AP/Gil, so it is excluded from the 0 EXP/AP/Gil arena reward claims). Keep this as a separate arena record because its reward and battle-result behavior differ.",
      "GameFAQs says Treno arena monsters award no EXP, AP, Gil, or item drops beyond their fixed victory prize. The Tonberry Card is linked to the separate card objective; the normal Griffin's Ore steal and Peridot/Hi-Potion/Ether drops are not copied here. The reviewed arena sources do not provide a separate steal table.",
      "This is the first, Disc II Knight's House challenge. Skipping it permanently removes the arena fight and its direct reward event; the Tonberry Card type remains recoverable from other sources.",
    ],
  }, trenoChapterId, [...trenoGriffinSources, "cour89-griffin"], [trenoGriffinMissableId], [trenoGriffinCutoffId]),
];

const trenoAmdusiasEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.amdusias-treno-arena",
    name: "Amdusias (Treno arena)",
    encounterIds: ["encounter.treno.amdusias-challenge"],
    stats: [
      ...crossCheckedStats([["level", 42], ["HP", 6578]], ["elitegrindlab-treno", "ffwiki-amdusias", "cour89-amdusias-treno-arena"]),
      { field: "MP", value: 1568, sourceIds: ["ffwiki-amdusias", "cour89-amdusias-treno-arena"], verification: "cross-checked" },
      ...crossCheckedStats([["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-amdusias", "cour89-amdusias-treno-arena"]),
    ],
    steals: [],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-amdusias"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-amdusias"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-amdusias"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-amdusias"], "Nothing"),
    ],
    facts: [
      sourcedFact("status-vulnerability", "Petrify, Silence, Blind, and Bad Breath", ["gamefaqs-weapon-shop-monsters-71891"], "The arena guide recommends these status tactics for this form."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Petrify or use the listed status tactics", detail: "GameFAQs recommends Sargatanas with Zidane's Soul Blade, or a Tent, Dagger's Silence or Blind, or Quina's Bad Breath. EliteGrindLab and Final Fantasy Wiki cross-check Level 42 and 6,578 HP as arena enemy stats, not a party-level target; GameFAQs publishes no separate arena steal table.", sourceIds: ["gamefaqs-weapon-shop-monsters-71891", "elitegrindlab-treno", "ffwiki-amdusias"] },
    ],
    preparationGuidance: trenoAmdusiasChallengePreparationGuidance,
    routeObjectiveIds: [trenoAmdusiasObjectiveId],
    notes: [
      "GameFAQs places this arena stage after Mount Gulug and lists Running Shoes as its fixed victory reward. It says arena monsters give no EXP, AP, Gil, or item drops aside from the fixed prize.",
      "EliteGrindLab, Final Fantasy Wiki, and Cour89's arena-specific Amdusias table corroborate Level 42 and 6,578 HP; Final Fantasy Wiki and Cour89 also corroborate 1,568 MP and 0 EXP/AP/Gil (and both list Hi-Potion/Antidote/Phoenix Pinion/Ether steals, whereas GameFAQs publishes no arena steal table). These are enemy stats, not a party-level target. Keep this record separate from the Pandemonium Amdusias encounter.",
    ],
  }, aerialExplorationChapterId, [...trenoAmdusiasSources, "cour89-amdusias-treno-arena"], [trenoAmdusiasMissableId], [trenoAmdusiasCutoffId]),
];

const trenoCatoblepasEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.catoblepas-treno-arena",
    name: "Catoblepas (Treno arena)",
    encounterIds: ["encounter.treno.catoblepas-challenge"],
    stats: [
      ...crossCheckedStats([["level", 32], ["HP", 3727]], ["elitegrindlab-treno", "ffwiki-catoblepas", "cour89-catoblepas"]),
      { field: "MP", value: 1069, sourceIds: ["ffwiki-catoblepas", "cour89-catoblepas"], verification: "cross-checked" },
      ...crossCheckedStats([["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-catoblepas"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.soft", ["flactem-disc-3-treno", enemyListSourceId, "ffwiki-catoblepas"]),
      sourcedLoot("uncommon", "game-item.hi-potion", ["flactem-disc-3-treno", enemyListSourceId, "ffwiki-catoblepas"]),
      sourcedLoot("semi-rare", "game-item.phoenix-pinion", ["flactem-disc-3-treno", enemyListSourceId, "ffwiki-catoblepas"]),
      sourcedLoot("rare", "game-item.ether", ["flactem-disc-3-treno", enemyListSourceId, "ffwiki-catoblepas"]),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-catoblepas"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-catoblepas"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-catoblepas"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-catoblepas"], "Nothing"),
    ],
    facts: [
      sourcedFact("elemental-weakness", "None listed", ["flactem-disc-3-treno", "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-resistance", "None listed", ["flactem-disc-3-treno", "ffsky-monster-encyclopedia-c"]),
    ],
    preparationGuidance: trenoCatoblepasChallengePreparationGuidance,
    blueMagic: [],
    strategies: [
      { title: "Prevent Petrify and bring beast damage", detail: "The Treno route suggests Jelly protection and Beast Killer; Coral Ring, Auto-Reflect, or Auto-Float are listed as support options. EliteGrindLab and Final Fantasy Wiki cross-check Level 32 and 3,727 HP for the arena form; these are enemy stats, not a party-level recommendation.", sourceIds: ["gamefaqs-card-tournament-71891", "flactem-disc-3-treno", "elitegrindlab-treno-tournament", "elitegrindlab-treno", "ffwiki-catoblepas"] },
    ],
    routeObjectiveIds: [trenoCatoblepasObjectiveId],
    notes: [
      "Flactem lists Soft, Hi-Potion, Phoenix Pinion, and Ether as steals for this challenge but gives no challenge-specific rates. The standard slot labels follow the ordered Catoblepas entries in the Enemy List for crosswalk purposes; they are not arena-specific probability claims.",
      "EliteGrindLab, Final Fantasy Wiki, and Cour89 corroborate Level 32 and 3,727 HP, and Final Fantasy Wiki and Cour89 corroborate 1,069 MP (Cour89's shared Catoblepas table prints field EXP/AP/Gil, so it is excluded from the 0 EXP/AP/Gil arena reward claims); they are enemy values, not a party-level recommendation. GameFAQs and Final Fantasy Wiki report no EXP, AP, Gil, or item drops beyond the fixed victory prize. The 15,000-Gil prize is collected from the shopkeeper and remains linked to the separate objective; arena-specific steal rates remain unverified.",
    ],
  }, "disc-3.card-tournament", [...trenoCatoblepasSources, "cour89-catoblepas"], [trenoCatoblepasMissableId], [trenoCatoblepasCutoffId]),
];

const trenoBehemothEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.behemoth-treno-arena",
    name: "Behemoth (Treno arena)",
    encounterIds: ["encounter.treno.behemoth-challenge"],
    stats: [
      ...crossCheckedStats([["level", 71], ["HP", 24123]], ["elitegrindlab-treno", "ffwiki-behemoth", "cour89-behemoth-treno-arena"]),
      { field: "MP", value: 3338, sourceIds: ["ffwiki-behemoth", "cour89-behemoth-treno-arena"], verification: "cross-checked" },
      { field: "EXP", value: 53168, sourceIds: ["elitegrindlab-treno", "cavesofnarshe-enemies"], verification: "disputed" },
      { field: "EXP", value: 0, sourceIds: ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-behemoth", "cour89-behemoth-treno-arena"], verification: "disputed" },
      ...crossCheckedStats([["AP", 0], ["Gil", 0]], ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-behemoth", "cour89-behemoth-treno-arena"]),
    ],
    steals: [],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-behemoth"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-behemoth"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-behemoth"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-weapon-shop-monsters-71891", "ffwiki-behemoth"], "Nothing"),
    ],
    facts: [],
    preparationGuidance: trenoBehemothChallengePreparationGuidance,
    blueMagic: [],
    strategies: [],
    routeObjectiveIds: [trenoBehemothObjectiveId],
    notes: [
      "The Disc IV Weapon Shop stage replaces Treno's earlier Amdusias challenge and awards a fixed Circlet prize. It gives no EXP, AP, Gil, or item drops beyond that reward.",
      "EliteGrindLab, Final Fantasy Wiki, and Cour89's arena-specific Behemoth table corroborate Level 71 and 24,123 HP, and Final Fantasy Wiki and Cour89 corroborate 3,338 MP. GameFAQs, Final Fantasy Wiki, and Cour89 report 0 EXP, AP, and Gil beyond the fixed Circlet reward (Final Fantasy Wiki and Cour89 assign 53,168 EXP only to regular Memoria Behemoths), conflicting with EliteGrindLab's 53,168-EXP arena claim; keep both EXP claims source-scoped. The fixed Circlet is not a drop, and no arena steal table is published. Keep this form distinct from Memoria Behemoth [B].",
    ],
  }, returnToGaiaChapterId, [...trenoBehemothSources, "cour89-behemoth-treno-arena"]),
];

const summitStationEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.black-waltz-3-rematch",
    name: "Black Waltz 3 (Summit Station rematch)",
    encounterIds: ["encounter.summit-station.black-waltz-3-rematch"],
    stats: [
      { field: "level", value: 9, sourceIds: ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "ffwiki-black-waltz-3"], verification: "cross-checked" },
      { field: "HP", value: 1292, sourceIds: ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "ffwiki-black-waltz-3"], verification: "disputed" },
      { field: "HP", value: 1300, sourceIds: ["strategywiki-summit-station"], verification: "disputed" },
      ...crossCheckedStats([["MP", 344], ["EXP", 0], ["AP", 5], ["Gil", 864]], ["gamefaqs-journey-to-treno-71891", "ffwiki-black-waltz-3"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.steepled-hat", ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station"]),
      sourcedLoot("uncommon", "game-item.lightning-staff", ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station"]),
      sourcedLoot("semi-rare", "game-item.flame-staff", ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station"]),
      sourcedLoot("rare", null, ["gamefaqs-journey-to-treno-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-journey-to-treno-71891"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-journey-to-treno-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-journey-to-treno-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-journey-to-treno-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", ["gamefaqs-journey-to-treno-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-weakness", "None listed", ["gamefaqs-journey-to-treno-71891", "jegged-summit-station"]),
      sourcedFact("elemental-resistance", "None listed", ["gamefaqs-journey-to-treno-71891", "jegged-summit-station"]),
      sourcedFact("status-vulnerability", "Darkness, Mini, Sleep, and Slow", ["gamefaqs-journey-to-treno-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("attack", "Fire, Blizzard, Thunder, and Hit", ["gamefaqs-journey-to-treno-71891", "ffsky-monster-encyclopedia-b"], "The rematch retains the basic Level 1 elemental spells and physical Hit attack."),
      sourcedFact("attack", "Freeze", ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station"], "Inflicts Freeze; a physical hit while the target remains frozen causes an instant KO."),
      sourcedFact("attack", "Self-targeting attack", ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station"], "Black Waltz 3 does not target Dagger. If she is the only survivor, it attacks itself each turn."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Steal before ending the one-time fight", detail: "Have Marcus attempt Steepled Hat, Lightning Staff, and Flame Staff before attacking to finish the encounter. Exact steal percentages are omitted because the references differ in their labels and rates.", sourceIds: ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station"] },
      { title: "Let Dagger heal and protect frozen allies", detail: "Black Waltz 3 ignores Dagger, so use her to heal the others. Freeze prevents actions, and a normal physical hit can instantly KO a frozen ally; use Shell on Marcus and Steiner if available.", sourceIds: ["gamefaqs-journey-to-treno-71891", "jegged-summit-station", "gamerguides-summit-station"] },
    ],
    preparationGuidance: blackWaltz3RematchPreparationGuidance,
    routeObjectiveIds: [summitStationBlackWaltzStealsObjectiveId],
    notes: [
      "The rematch is a distinct enemy version from the Cargo Ship fight. GameFAQs and Jegged list Level 9 and 1,292 HP; StrategyWiki reports 1,300 HP, which appears to be a rounded value.",
      "GameFAQs places Flame Staff in the semi-rare steal slot; Jegged and Gamer Guides describe it as the rare steal. Exact rates and this slot-label difference are retained as source disagreements rather than normalized.",
      "The enemy and encounter are based on PlayStation walkthrough sources; parity with remastered releases has not been audited.",
    ],
  }, summitStationChapterId, [...summitStationEnemySources, "ffwiki-black-waltz-3"], [summitStationBlackWaltzStealsMissableId], [summitStationBlackWaltzStealsCutoffId]),
  chapterEnemy({
    id: "enemy.trick-sparrow",
    name: "Trick Sparrow",
    encounterIds: [
      "encounter.bentini-heights.world-map-pool",
      "encounter.mist-continent-disc-1-2.bentini-heights",
      "encounter.mist-continent-disc-3.bentini-heights",
      "encounter.mist-continent-disc-3.bohden-heights",
      "encounter.mist-continent-disc-4.bentini-heights",
      "encounter.mist-continent-disc-4.bohden-heights",
      "encounter.return-to-gaia.mist-continent-world-map",
    ],
    stats: [
      ...crossCheckedStats([["level", 5], ["HP", 191], ["MP", 250], ["EXP", 65]], [enemyListSourceId, "ffwiki-trick-sparrow"]),
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 198]], [enemyListSourceId, "ffwiki-trick-sparrow"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.ore", [enemyListSourceId]),
      sourcedLoot("uncommon", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("uncommon", "game-item.echo-screen", [enemyListSourceId]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-weakness", "Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-resistance", "Earth (nullified)", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("attack", "Drain", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "The enemy table identifies Drain; damage depends on the encountered version and target."),
    ],
    blueMagic: [{ name: "Matra Magic", command: "Eat", sourceIds: [enemyListSourceId], objectiveIds: [] }],
    strategies: [
      { title: "Use Wind and watch for Drain", detail: "Wind exploits Trick Sparrow's listed weakness, while its Drain spell can recover HP. Quina can learn Matra Magic by eating it when she is in the party; she is not part of the immediate Summit Station team.", sourceIds: [enemyListSourceId, "gamefaqs-journey-to-treno-71891"] },
    ],
    routeObjectiveIds: [],
    notes: [
      "GameFAQs describes Trick Sparrow as the same enemy across areas and says the Festival version differs only in drops. Its ordinary table is linked to the Bentini Heights pool and the PAL Monster List's Disc III/IV terrain pools; the separate Hunt record preserves the event-specific reward and steal disagreement.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil but displays no AP; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, summitStationChapterId, [...bentiniHeightsEnemySources, "gamefaqs-monster-list-20490", "ffwiki-trick-sparrow"]),
];

const garganRooEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.crawler",
    name: "Crawler",
    encounterIds: ["encounter.gargan-roo.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 10], ["HP", 625], ["MP", 358], ["EXP", 480]], [enemyListSourceId, "ffwiki-crawler-ix"]),
      ...crossCheckedStats([["AP", 2]], [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      ...crossCheckedStats([["Gil", 323]], [enemyListSourceId, "ffwiki-crawler-ix"]),
    ],
    steals: [
      enemyLoot("common", "game-item.antidote"),
      enemyLoot("uncommon", "game-item.phoenix-down"),
      enemyLoot("semi-rare", "game-item.hi-potion"),
      enemyLoot("rare", "game-item.phoenix-pinion"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"),
      enemyLoot("common", "game-item.ore"),
      enemyLoot("uncommon", "game-item.ether"),
      enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Bug", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("status-vulnerability", "Berserk, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("attack", "Claws", [enemyListSourceId], "A physical attack that typically deals around 100 damage."),
      sourcedFact("attack", "Stomach", [enemyListSourceId], "A physical attack that typically deals around 100 damage; GameFAQs describes it as slightly stronger than Claws."),
      sourcedFact("attack", "Drain", [enemyListSourceId], "A physical attack that typically deals around 100 damage; GameFAQs describes it as slightly stronger than Claws."),
    ],
    blueMagic: [],
    strategies: [{ title: "Use Ice and defeat it before its attacks add up", detail: "Crawler is weak to Ice. Its Claws, Stomach, and Drain attacks can each deal roughly 100 damage, so remove it promptly if the party is under-geared.", sourceIds: [enemyListSourceId, "gamefaqs-treno-71891", "jegged-gargan-roo"] }],
    routeObjectiveIds: [],
    notes: [
      "The GameFAQs enemy table supplies the stat, steal, drop, type, and weakness profile. Gargan Roo is also described as an optional grinding area; its Crawler formations and encounter rates are not modeled here.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil but displays no AP; GameFAQs' exact 2 AP claim remains single-source.",
    ],
  }, garganRooChapterId, [...garganRooEnemySources, "ffwiki-crawler-ix"]),
  chapterBoss({
    id: "enemy.ralvurahva",
    name: "Ralvurahva",
    encounterIds: ["encounter.gargan-roo.ralvurahva"],
    stats: [
      { field: "level", value: 13, sourceIds: ["gamefaqs-treno-71891", "jegged-gargan-roo", "elitegrindlab-gargan-roo", "ffwiki-ralvurahva"], verification: "cross-checked" },
      { field: "HP", value: 2296, sourceIds: ["gamefaqs-treno-71891", "jegged-gargan-roo", "elitegrindlab-gargan-roo", "ffwiki-ralvurahva"], verification: "disputed" },
      { field: "HP", value: 2200, sourceIds: ["elitegrindlab-gargan-roo"], verification: "disputed" },
      { field: "HP", value: 2500, sourceIds: ["elitegrindlab-gargan-roo"], verification: "disputed" },
      ...crossCheckedStats([["MP", 3649], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-treno-71891", "ffwiki-ralvurahva"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.bone-wrist", garganRooBossSources),
      sourcedLoot("uncommon", "game-item.mythril-fork", garganRooBossSources),
      sourcedLoot("semi-rare", null, ["gamefaqs-treno-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-treno-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, garganRooBossSources, "Nothing"),
      sourcedLoot("common", null, garganRooBossSources, "Nothing"),
      sourcedLoot("uncommon", null, garganRooBossSources, "Nothing"),
      sourcedLoot("rare", null, garganRooBossSources, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "None", ["gamefaqs-treno-71891", "ffsky-monster-encyclopedia-r"]),
      sourcedFact("elemental-weakness", "Ice", ["gamefaqs-treno-71891", "elitegrindlab-gargan-roo"]),
      sourcedFact("elemental-resistance", "None listed", ["gamefaqs-treno-71891", "ffsky-monster-encyclopedia-r"]),
      sourcedFact("status-vulnerability", "Darkness and Slow", ["gamefaqs-treno-71891", "jegged-gargan-roo"]),
      sourcedFact("attack", "String", ["gamefaqs-treno-71891"], "Deals roughly 170 damage and can inflict Slow."),
      sourcedFact("attack", "Devil's Kiss", ["gamefaqs-treno-71891"], "Deals roughly 140 damage and can inflict Poison."),
      sourcedFact("attack", "Blizzara", ["gamefaqs-treno-71891"], "Deals roughly 125 damage."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Take the steals before reducing it to 0 HP", detail: "Marcus can use Attack, Steal, and Item but has no abilities. Keep him attempting Bone Wrist and Mythril Fork while Dagger heals with Cure or tries Blind; Steiner can handle most of the damage after the steals. Ralvurahva escapes at 0 HP and awards no spoils.", sourceIds: garganRooBossSources },
      { title: "Protect the temporary party from status effects", detail: "Equip Antibody on Dagger and Steiner if available. Blind and Slow are listed vulnerabilities; the boss can inflict Slow with String and Poison with Devil's Kiss.", sourceIds: ["gamefaqs-treno-71891", "jegged-gargan-roo", "gamerguides-gargan-roo"] },
    ],
    preparationGuidance: {
      levelRationale: "Ralvurahva's Level 13 is the enemy stat, not a party-level target. HP reports remain source-scoped: GameFAQs, Jegged, and EliteGrindLab list 2,296, while EliteGrindLab also preserves 2,200 and 2,500 readings from compared sources. Gamer Guides' Lv. 12–13 advice is a single-source optional stopping point for the earlier Gargan Roo segment with Dagger, Steiner, and Marcus; it does not set a separate level for this return-ride fight or a universal minimum. The source does not say whether its number is an average or a target for each character.",
      difficultyAssessment: "Gamer Guides characterizes the fight as simple. That is a subjective, single-source description, not a gameplay-tested difficulty rating.",
      optionalGrinding: "Gargan Roo's Crawler and Dragonfly encounters provide an optional grind before the one-way ride. Gamer Guides suggests party Lv. 12–13 as a stopping point for Dagger, Steiner, and Marcus at that earlier checkpoint; it is not required preparation for this return-ride fight. As a separate advanced stat-growth detour, GameFAQs says Marcus's stat gains transfer to a later character but his level does not, and recommends KO'ing Dagger and Steiner to focus EXP on Marcus; Gamer Guides also reports that Marcus's level influences a later character's stats. This source-reported effect is not gameplay-tested here or confirmed across releases, and the detour costs time. Skip it for ordinary completion or follow the selected timer/low-EXP plan instead.",
      setupAdvice: "Before the outbound ride, equip Antibody on Dagger and Steiner if available. During the fight, Marcus has only Attack, Steal, and Item and cannot equip abilities; keep Dagger ready to apply Blind and heal with Cure. Blind can make attacks miss, but Marcus remains vulnerable to Poison from Devil's Kiss. Have Marcus attempt Bone Wrist and Mythril Fork before Steiner reduces Ralvurahva to 0 HP; it escapes without spoils, so prioritize survival over repeated failed attempts.",
      confidence: "partial",
      sourceIds: garganRooPreparationSources,
    },
    routeObjectiveIds: [garganRooRalvurahvaObjectiveId],
    notes: [
      "GameFAQs, Jegged, and EliteGrindLab's publisher comparison support Level 13 and HP 2,296. EliteGrindLab also reports outlier HP claims of 2,200 and 2,500 from other references, so all three values remain marked disputed.",
      "The boss's steal tiers are Bone Wrist then Mythril Fork, but published odds disagree: some route tables print 70%/23%, while other sources imply 100%/25%. The catalog records the items and tiers without encoding percentages.",
      "The temporary party is Dagger, Steiner, and Marcus. Quina is not available for the Gargan Roo Dragonfly encounter; the area random pool records the roster without formation probabilities.",
      "Ralvurahva escapes at 0 HP, so it grants no EXP, AP, Gil, or drops. The item steals are the only rewards from this encounter.",
      "The profile is based on PlayStation walkthrough sources; parity with remastered releases has not been audited.",
    ],
  }, garganRooChapterId, [...garganRooBossSources, "ffwiki-ralvurahva"], [garganRooRalvurahvaMissableId], [garganRooRalvurahvaCutoffId]),
];

const lindblumEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.axe-beak",
    name: "Axe Beak",
    encounterIds: ["encounter.lindblum-plateau.mountain-pool", "encounter.lindblum-plateau.forest-pool"],
    stats: [
      ...crossCheckedStats([["level", 6], ["HP", 241], ["MP", 267], ["EXP", 123]], [enemyListSourceId, "ffwiki-axe-beak"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      ...crossCheckedStats([["Gil", 224]], [enemyListSourceId, "ffwiki-axe-beak"]),
    ],
    steals: [enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("semi-rare", "game-item.ether"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.echo-screen"), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "Beast", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Beak", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Weak physical damage."),
      sourcedFact("attack", "Thundara", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "A stronger Lightning spell than its physical attack."),
      sourcedFact("attack", "Glowing Eyes", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Can inflict Sleep."),
    ],
    blueMagic: [{ name: "Limit Glove", command: "Eat", sourceIds: [enemyListSourceId], objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"] }],
    strategies: [{ title: "Watch for Sleep and Thundara", detail: "Beast Killer helps against Axe Beak. Glowing Eyes can put a character to Sleep; Quina can learn Limit Glove by eating it after it is weakened.", sourceIds: [enemyListSourceId, "cavesofnarshe-lindblum-walkthrough"] }],
    routeObjectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    notes: [
      "Axe Beak appears on both mountain and forest terrain on the plateau; it shares the same table as the later Treno-area enemy entry.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil but displays no AP value; the 1 AP claim remains single-source.",
    ],
  }, exploringLindblumChapterId, [...lindblumPlateauSources, "ffwiki-axe-beak"]),
  chapterEnemy({
    id: "enemy.bomb",
    name: "Bomb",
    encounterIds: ["encounter.lindblum-plateau.forest-pool"],
    stats: crossCheckedStats([["level", 10], ["HP", 526], ["MP", 359], ["EXP", 178], ["AP", 1], ["Gil", 235]], [enemyListSourceId, "ffwiki-bomb-ix"]),
    steals: [enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", "game-item.ether")],
    drops: [enemyLoot("always", "game-item.potion"), enemyLoot("common", "game-item.hi-potion"), enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-weakness", "Ice, Water, and Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-resistance", "Fire (absorbs); Earth (nullifies)", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("attack", "Grow and Blow Up", [enemyListSourceId, "ffsky-monster-encyclopedia-b"], "After growing several times, Bomb can use Blow Up for damage based on its remaining HP."),
      enemyFact("attack", "Charge and Fire", "Both attacks can deal heavy damage at this early point in the game."),
    ],
    blueMagic: [{ name: "Mustard Bomb", command: "Eat", sourceIds: [enemyListSourceId], objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"] }],
    strategies: [{ title: "Use Ice, Water, or Wind and finish quickly", detail: "Bomb absorbs Fire and nullifies Earth. Its Grow sequence can lead into Blow Up for damage based on its remaining HP; Quina can learn Mustard Bomb by eating it in the plateau forests.", sourceIds: [enemyListSourceId, "cavesofnarshe-lindblum-walkthrough"] }],
    routeObjectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    notes: ["Bomb is limited to forest terrain on Lindblum Plateau; it is not part of the plateau mountain pool. Final Fantasy Wiki's regular Enemy table independently corroborates all six core stats."],
  }, exploringLindblumChapterId, [...lindblumPlateauSources, "ffwiki-bomb-ix"]),
  chapterEnemy({
    id: "enemy.fang-b",
    name: "Fang [B] (Festival of the Hunt)",
    encounterIds: ["encounter.lindblum.festival-random-pool"],
    stats: crossCheckedStats([["level", 5], ["HP", 216], ["MP", 253], ["EXP", 0], ["AP", 0], ["Gil", 0]], huntLootSources),
    steals: [
      sourcedLoot("common", null, huntLootSources, "Nothing"), sourcedLoot("uncommon", null, huntLootSources, "Nothing"),
      sourcedLoot("semi-rare", null, huntLootSources, "Nothing"), sourcedLoot("rare", null, huntLootSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, huntLootSources, "Nothing"), sourcedLoot("common", null, huntLootSources, "Nothing"),
      sourcedLoot("uncommon", null, huntLootSources, "Nothing"), sourcedLoot("rare", null, huntLootSources, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Beast", huntLootSources),
      sourcedFact("elemental-weakness", "Fire", huntLootSources),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-f"]),
      sourcedFact("attack", "Physical attacks", [enemyListSourceId], "The Hunt variant is described as the strongest of the regular Festival animals."),
    ],
    blueMagic: [],
    strategies: [{ title: "Prioritize Fang for points", detail: "GameFAQs describes Fangs as the highest-value regular Festival animals. The Hunt variant is stronger than Fang [A], but its table lists no steals or drops.", sourceIds: ["gamefaqs-hunt-minigame-71891", enemyListSourceId, "cavesofnarshe-hunt-enemies"] }],
    routeObjectiveIds: [],
    notes: ["This level-5, 216-HP Hunt-only form is distinct from the level-1 Fang [A] in the Evil Forest. The Hunt version awards no EXP, AP, or Gil and has no item drops in the inspected tables."],
  }, lindblumChapterId, huntEnemySources),
  chapterEnemy({
    id: "enemy.mu-b",
    name: "Mu [B] (Festival of the Hunt)",
    encounterIds: ["encounter.lindblum.festival-random-pool"],
    stats: crossCheckedStats([["level", 5], ["HP", 201], ["MP", 253], ["EXP", 0], ["AP", 0], ["Gil", 0]], huntLootSources),
    steals: [
      sourcedLoot("common", null, huntLootSources, "Nothing"), sourcedLoot("uncommon", null, huntLootSources, "Nothing"),
      sourcedLoot("semi-rare", null, huntLootSources, "Nothing"), sourcedLoot("rare", null, huntLootSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, huntLootSources, "Nothing"), sourcedLoot("common", null, huntLootSources, "Nothing"),
      sourcedLoot("uncommon", null, huntLootSources, "Nothing"), sourcedLoot("rare", null, huntLootSources, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "None", huntLootSources),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-weakness", "Shadow", ["cavesofnarshe-hunt-enemies", "opatil-enemies-list-2"], "Caves of Narshe and OpaTil list Shadow as a weakness for Mu (Hunt), while GameFAQs and FFSKY list no weakness."),
      sourcedFact("elemental-resistance", "Holy", ["cavesofnarshe-hunt-enemies"], "Caves of Narshe lists Holy as a resistance; GameFAQs lists no resistance."),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("attack", "Stone", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "The standard Mu attack is also described for the Hunt form."),
    ],
    blueMagic: [],
    strategies: [{ title: "Treat the hunt form as a separate opponent", detail: "Mu [B] has 201 HP, compared with standard Mu's 77 HP, and yields Festival points instead of ordinary battle rewards. Sources disagree on whether this Hunt form resists Holy and is weak to Shadow.", sourceIds: huntEnemySources }],
    routeObjectiveIds: [],
    notes: ["The Festival version is level 5 with 201 HP and no ordinary rewards. Caves of Narshe lists Holy resistance and Shadow weakness; GameFAQs lists neither, so both claims are retained."],
  }, lindblumChapterId, huntEnemySources),
  chapterEnemy({
    id: "enemy.trick-sparrow-hunt",
    name: "Trick Sparrow (Festival of the Hunt)",
    encounterIds: ["encounter.lindblum.festival-random-pool"],
    stats: [
      ...crossCheckedStats([["level", 5], ["HP", 191], ["MP", 250]], huntLootSources),
      { field: "EXP", value: 65, sourceIds: [enemyListSourceId, "cavesofnarshe-hunt-enemies"], verification: "disputed" },
      { field: "EXP", value: 0, sourceIds: ["gamefaqs-hunt-minigame-71891", "ffsky-monster-encyclopedia-t"], verification: "disputed" },
      { field: "AP", value: 1, sourceIds: [enemyListSourceId, "cavesofnarshe-hunt-enemies"], verification: "disputed" },
      { field: "AP", value: 0, sourceIds: ["gamefaqs-hunt-minigame-71891", "ffsky-monster-encyclopedia-t"], verification: "disputed" },
      { field: "Gil", value: 198, sourceIds: [enemyListSourceId, "cavesofnarshe-hunt-enemies"], verification: "disputed" },
      { field: "Gil", value: 0, sourceIds: ["gamefaqs-hunt-minigame-71891", "ffsky-monster-encyclopedia-t"], verification: "disputed" },
    ],
    steals: [
      { slot: "common", itemId: "game-item.ore", sourceIds: trickSparrowHuntStealSources, note: "GameFAQs' Enemy List carries over the ordinary Ore slot and EliteGrindLab reports one Ore steal; the GameFAQs Festival text says Hunt battles give no item rewards and Caves of Narshe lists no steals." },
      sourcedLoot("uncommon", null, huntLootSources, "Nothing"), sourcedLoot("semi-rare", null, huntLootSources, "Nothing"), sourcedLoot("rare", null, huntLootSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, huntLootSources, "Nothing"), sourcedLoot("common", null, huntLootSources, "Nothing"),
      sourcedLoot("uncommon", null, huntLootSources, "Nothing"), sourcedLoot("rare", null, huntLootSources, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Aerial", huntLootSources),
      sourcedFact("elemental-weakness", "Wind", huntLootSources),
      sourcedFact("elemental-resistance", "Earth (nullifies)", huntLootSources),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "cavesofnarshe-hunt-enemies"]),
      sourcedFact("attack", "Drain", [enemyListSourceId], "Can drain roughly 50 HP from Zidane during the Festival."),
    ],
    blueMagic: [{ name: "Matra Magic", command: "Eat", sourceIds: [enemyListSourceId], objectiveIds: [] }],
    strategies: [{ title: "Keep its points in context", detail: "Trick Sparrow is a weaker point source than Fang. Sources disagree on its ordinary EXP/AP/Gil and whether the Common Ore steal applies during the Festival: EliteGrindLab reports one Ore, while GameFAQs' Festival text says Hunt battles give no item rewards and Caves of Narshe lists no steal.", sourceIds: [...huntEnemySources, "elitegrindlab-lindblum"] }],
    routeObjectiveIds: [],
    notes: ["The normal Trick Sparrow table lists an Ore steal, 65 EXP, 1 AP, and 198 Gil. The Festival minigame reference says Hunt enemies award no EXP/AP/Gil/items, while Caves of Narshe's Hunt row repeats the normal EXP/AP/Gil but lists no steals or drops. EliteGrindLab reports a single Ore steal for Trick Sparrow (Hunt). This event-only record preserves the conflict instead of treating the base loot table as certain Hunt behavior."],
  }, lindblumChapterId, [...huntEnemySources, "elitegrindlab-lindblum"]),
  chapterBoss({
    id: "enemy.zaghnol-hunt",
    name: "Zaghnol (Festival of the Hunt)",
    encounterIds: ["encounter.lindblum.festival-zaghnol"],
    stats: crossCheckedStats([["level", 9], ["HP", 1574], ["MP", 2342], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies"]),
    steals: [
      sourcedLoot("common", "game-item.mythril-gloves", ["gamefaqs-hunt-minigame-71891", "jegged-lindblum", "gamerguides-lindblum"]),
      sourcedLoot("uncommon", "game-item.needle-fork", ["gamefaqs-hunt-minigame-71891", "jegged-lindblum", "gamerguides-lindblum"]),
      sourcedLoot("semi-rare", null, ["gamefaqs-hunt-minigame-71891"], "Nothing"), sourcedLoot("rare", null, ["gamefaqs-hunt-minigame-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies"], "Nothing"), sourcedLoot("common", null, ["gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies"], "Nothing"), sourcedLoot("rare", null, ["gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Beast", ["gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies"]),
      sourcedFact("elemental-weakness", "Water", ["gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies"]),
      sourcedFact("elemental-resistance", "Lightning (half damage)", ["gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, Mini, Silence, Sleep, and Slow", ["gamefaqs-hunt-minigame-71891", "cavesofnarshe-hunt-enemies"]),
      sourcedFact("attack", "Heave", ["gamefaqs-hunt-minigame-71891", "ffsky-monster-encyclopedia-z"], "Strong single-target physical attack."),
      sourcedFact("attack", "Electrocute and Thunder", ["gamefaqs-hunt-minigame-71891", "ffsky-monster-encyclopedia-z"], "Electrocute enables single-target or multi-target Thunder."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Steal both items before choosing the winner", detail: "The one-time battle is the early source for Mythril Gloves and Needle Fork. GameFAQs and route walkthroughs list both steals; Caves of Narshe's Hunt table says no stolen items, so the route retains the practical steal check while flagging that source conflict.", sourceIds: ["gamefaqs-hunt-minigame-71891", "jegged-lindblum", "gamerguides-lindblum", "cavesofnarshe-hunt-enemies"] },
      { title: "Use Freya to control the finish", detail: "Freya joins Zidane for the battle and can Jump while Zidane steals; route guides also describe her healing him. The winner depends on who defeats Zaghnol, and Freya's finishing behavior is version-sensitive, so follow the selected outcome route rather than assuming a universal score threshold.", sourceIds: ["gamefaqs-hunt-minigame-71891", "jegged-lindblum", "gamerguides-lindblum", "cavesofnarshe-hunt-walkthrough"] },
    ],
    preparationGuidance: zaghnolHuntPreparationGuidance,
    routeObjectiveIds: ["disc-1.lindblum.zaghnol-steals"],
    notes: ["The Hunt-specific form is Level 9 with 1,574 HP, 2,342 MP, and no EXP/AP/Gil. GameFAQs lists Mythril Gloves and Needle Fork in its steal table and multiple route guides tell the player to steal both; Caves of Narshe's event table lists no stolen items. The ordinary world-map Zaghnol has different stats and loot and is not represented by this event record.", "GameFAQs lists Water weakness, half Lightning resistance, and Berserk/Confuse/Darkness/Mini/Silence/Sleep/Slow vulnerabilities for the Festival form. Caves of Narshe's Hunt table lists additional status immunities; no exhaustive immunity model is available in the current data type."],
  }, lindblumChapterId, zaghnolHuntSources, ["missable.disc-1.lindblum.zaghnol-steals", "missable.disc-1.lindblum.festival-vivi"], ["cutoff.lindblum-festival.vivi-outcome"]),
];

const lindblumAreaEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.clipper",
    name: "Clipper",
    encounterIds: ["encounter.lindblum-area.lowlands-pool"],
    stats: [
      ...crossCheckedStats([["level", 7], ["HP", 294], ["MP", 278], ["EXP", 80]], [enemyListSourceId, "ffwiki-clipper"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      ...crossCheckedStats([["Gil", 190]], [enemyListSourceId, "ffwiki-clipper"]),
    ],
    steals: [enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.echo-screen"), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("elemental-weakness", "Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-resistance", "Water (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("attack", "Bubbles, Crush, and Water", [enemyListSourceId, "ffsky-monster-encyclopedia-c"], "Bubbles hits the party; Crush deals physical damage to one character; Water is its elemental spell."),
    ],
    blueMagic: [{ name: "Aqua Breath", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"] }],
    strategies: [{ title: "Use Lightning", detail: "Clipper is weak to Lightning and only partly resists Water; its modest HP and Bubbles/Crush/Water moves make it less threatening than Ironite.", sourceIds: [enemyListSourceId] }],
    routeObjectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    notes: [
      "Clipper is listed in the Lindblum lowlands and around Qu's Marsh; its regional appearances share this battle table.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, exploringLindblumChapterId, [...lindblumLowlandSources, "ffwiki-clipper"]),
  chapterEnemy({
    id: "enemy.hedgehog-pie",
    name: "Hedgehog Pie",
    encounterIds: ["encounter.lindblum-area.lowlands-pool"],
    stats: [
      ...crossCheckedStats([["level", 7], ["HP", 295], ["MP", 281], ["EXP", 119]], [enemyListSourceId, "ffwiki-hedgehog-pie"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      ...crossCheckedStats([["Gil", 187]], [enemyListSourceId, "ffwiki-hedgehog-pie"]),
    ],
    steals: [enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", "game-item.phoenix-pinion")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.phoenix-down"), enemyLoot("uncommon", null, "Nothing"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-h"]),
      sourcedFact("attack", "Fat Press", [enemyListSourceId, "ffsky-monster-encyclopedia-h"], "Moderate single-target physical damage."),
    ],
    blueMagic: [{ name: "Pumpkin Head", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"] }],
    strategies: [{ title: "Finish it before Fat Press adds pressure", detail: "Hedgehog Pie has no listed elemental defense; ordinary attacks are sufficient, and Quina can learn Pumpkin Head by eating it.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-h", "ffonline-enemies-g-j"] }],
    routeObjectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    notes: [
      "GameFAQs lists Hedgehog Pie around the Lindblum lowlands and in forests near Qu's Marsh.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, exploringLindblumChapterId, [...lindblumLowlandSources, "ffwiki-hedgehog-pie"]),
  chapterEnemy({
    id: "enemy.ironite",
    name: "Ironite",
    encounterIds: ["encounter.lindblum-area.lowlands-pool", "encounter.burmecia.city-random-pool"],
    stats: crossCheckedStats([["level", 11], ["HP", 889], ["MP", 374], ["EXP", 577], ["AP", 2], ["Gil", 269]], [enemyListSourceId, "ffwiki-ironite"]),
    steals: [enemyLoot("common", "game-item.hi-potion"), enemyLoot("uncommon", "game-item.soft"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", "game-item.hi-potion"), enemyLoot("common", "game-item.phoenix-down"), enemyLoot("uncommon", "game-item.soft"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "Aerial and Dragon", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("elemental-weakness", "Ice and Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("elemental-resistance", "Earth (nullified)", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("attack", "Wings, Flame, and Thundara", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"], "Flame deals a large fraction of max HP as Fire damage; Wings is physical."),
    ],
    blueMagic: [{ name: "Angel's Snack", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"] }],
    strategies: [{ title: "Treat Ironite as the high-risk lowland encounter", detail: "Flame deals percentage-based Fire damage, while Wings and Thundara add pressure. Ice/Wind attacks, Dragon Killer, Bird Killer, and status effects are recommended by GameFAQs.", sourceIds: [enemyListSourceId] }],
    routeObjectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    notes: ["Ironite appears in both Lindblum's lowland pool and Burmecia's city pool; the same stat and battle table is used for both appearances. Final Fantasy Wiki independently corroborates all six core stats."],
  }, exploringLindblumChapterId, [...lindblumLowlandSources, ...burmeciaEnemySources, "ffwiki-ironite"]),
  chapterEnemy({
    id: "enemy.ladybird",
    name: "Ladybird (Ladybug in non-PAL versions)",
    encounterIds: ["encounter.lindblum-area.lowlands-pool", "encounter.bentini-heights.world-map-pool"],
    stats: [
      ...crossCheckedStats([["level", 6], ["HP", 244], ["MP", 266], ["EXP", 89]], [enemyListSourceId, "ffwiki-ladybug"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      ...crossCheckedStats([["Gil", 193]], [enemyListSourceId, "ffwiki-ladybug"]),
    ],
    steals: [enemyLoot("common", "game-item.eye-drops"), enemyLoot("uncommon", "game-item.tent"), enemyLoot("semi-rare", "game-item.hi-potion"), enemyLoot("rare", "game-item.phoenix-pinion")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.tent"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "Aerial and Bug", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("elemental-weakness", "Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("elemental-resistance", "Earth (nullified)", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-l"]),
      sourcedFact("attack", "Spear and Fire", [enemyListSourceId, "ffsky-monster-encyclopedia-l"], "Spear deals modest physical damage."),
    ],
    blueMagic: [{ name: "Pumpkin Head", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"] }],
    strategies: [{ title: "Exploit Wind and killer abilities", detail: "Wind is effective; Bird Killer and Bug Killer both apply. The enemy is otherwise a low-threat encounter in this area.", sourceIds: [enemyListSourceId, "ffonline-enemies-k-o"] }],
    routeObjectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    notes: [
      "GameFAQs calls the enemy Ladybird and notes that it is called Ladybug in non-PAL versions; the display name preserves both forms.",
      "Final Fantasy Wiki's Normal table corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, exploringLindblumChapterId, [...lindblumLowlandSources, "ffwiki-ladybug"]),
  chapterEnemy({
    id: "enemy.mandragora",
    name: "Mandragora",
    encounterIds: ["encounter.lindblum-area.lowlands-pool", "encounter.bentini-heights.world-map-pool"],
    stats: [
      ...crossCheckedStats([["level", 9], ["HP", 662]], [enemyListSourceId, "ffwiki-mandragora"]),
      { field: "MP", value: 342, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "MP", value: 344, sourceIds: ["ffwiki-mandragora", "cour89-mandragora"], verification: "disputed" },
      ...crossCheckedStats([["EXP", 307]], [enemyListSourceId, "ffwiki-mandragora"]),
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 595]], [enemyListSourceId, "ffwiki-mandragora"]),
    ],
    steals: [enemyLoot("common", "game-item.echo-screen"), enemyLoot("uncommon", "game-item.tent"), enemyLoot("semi-rare", "game-item.hi-potion"), enemyLoot("rare", "game-item.phoenix-pinion")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.tent"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("elemental-weakness", "Fire", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("attack", "Blizzara and Shriek", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Blizzara deals Ice damage; Shriek can inflict Silence."),
      sourcedFact("attack", "Chestnut", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Deals damage based on the HP Mandragora has lost."),
    ],
    blueMagic: [{ name: "Limit Glove", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"] }],
    strategies: [{ title: "Use Fire and protect spellcasters from Silence", detail: "Fire is effective. Shriek can silence Vivi or Dagger, and Chestnut's damage increases with the HP Mandragora has lost.", sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-m"] }],
    routeObjectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    notes: [
      "GameFAQs lists Mandragora among the lowland enemies below Lindblum; it is distinct from plant-family enemies in the Evil Forest.",
      "Published MP claims conflict: GameFAQs lists 342 MP while Final Fantasy Wiki lists 344 MP. Both values remain disputed; Final Fantasy Wiki corroborates Level, HP, EXP, and Gil but displays no AP value, leaving 1 AP single-source.",
    ],
  }, exploringLindblumChapterId, [...lindblumLowlandSources, "ffwiki-mandragora"]),
  chapterEnemy({
    id: "enemy.serpion",
    name: "Serpion",
    encounterIds: ["encounter.lindblum-area.lowlands-pool"],
    stats: [
      ...crossCheckedStats([["level", 8], ["HP", 397], ["MP", 295], ["EXP", 139]], [enemyListSourceId, "ffwiki-serpion"]),
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 184]], [enemyListSourceId, "ffwiki-serpion"]),
    ],
    steals: [enemyLoot("common", "game-item.antidote"), enemyLoot("uncommon", null, "Nothing"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", "game-item.ether")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.eye-drops"), enemyLoot("uncommon", null, "Nothing"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("type", "Dragon", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-weakness", "Ice", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("attack", "Stab, Blizzard, and Cure", [enemyListSourceId, "ffsky-monster-encyclopedia-s"], "Stab is its main physical move; it may also cast Blizzard or Cure."),
      sourcedFact("attack", "Poison Stab", [enemyListSourceId, "ffwiki-serpion"], "A counter used in its Attacking Stance that can inflict Poison."),
    ],
    blueMagic: [{ name: "Mighty Guard", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"] }],
    strategies: [{ title: "Eat one for Mighty Guard", detail: "Quina can learn Mighty Guard from Serpion. Ice attacks exploit its weakness; watch for Poison Stab counters while it is in Attacking Stance.", sourceIds: [enemyListSourceId, "ffwiki-serpion"] }],
    routeObjectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    notes: [
      "Serpion appears in the Lindblum lowlands and around Qu's Marsh; its battle table is shared across those areas.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, exploringLindblumChapterId, [...lindblumLowlandSources, "ffwiki-serpion"]),
  chapterEnemy({
    id: "enemy.axolotl",
    name: "Axolotl",
    encounterIds: ["encounter.qus-marsh.disc-1-interior-pool"],
    stats: [
      ...crossCheckedStats([["level", 6], ["HP", 211], ["MP", 266], ["EXP", 106]], [enemyListSourceId, "ffwiki-axolotl"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      ...crossCheckedStats([["Gil", 236]], [enemyListSourceId, "ffwiki-axolotl"]),
    ],
    steals: [enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.hi-potion"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", "game-item.phoenix-pinion")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("elemental-weakness", "Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-resistance", "Water (nullified)", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Water", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Uses Water against the party."),
      sourcedFact("attack", "Aqua Breath", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Deals a fraction of each target's max HP and can be more dangerous than its Water spell."),
    ],
    blueMagic: [{ name: "Aqua Breath", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"] }],
    strategies: [{ title: "Learn Aqua Breath and exploit Lightning", detail: "Axolotl is the early Qu's Marsh source for Aqua Breath. It nullifies Water and is weak to Lightning; Aqua Breath itself deals percentage-based damage if it connects.", sourceIds: [enemyListSourceId, "elitegrindlab-qus-marsh"] }],
    routeObjectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    notes: [
      "Axolotl appears only in the first, Mist Continent Qu's Marsh. Later marshes contain other enemy forms, so this record is scoped to the Disc I pool.",
      "Final Fantasy Wiki corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, exploringLindblumChapterId, [...qusMarshSources, "ffwiki-axolotl"]),
  chapterEnemy({
    id: "enemy.gigan-toad-a",
    name: "Gigan Toad [A]",
    encounterIds: ["encounter.qus-marsh.disc-1-interior-pool"],
    stats: [
      ...crossCheckedStats([["level", 6], ["HP", 242], ["MP", 264], ["EXP", 139]], [enemyListSourceId, "ffwiki-gigan-toad"]),
      ...enemyStats([["AP", 1]]),
      ...crossCheckedStats([["Gil", 292]], [enemyListSourceId, "ffwiki-gigan-toad"]),
    ],
    steals: [enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.tent"), enemyLoot("semi-rare", "game-item.hi-potion"), enemyLoot("rare", "game-item.phoenix-pinion")],
    drops: [enemyLoot("always", null, "Nothing"), enemyLoot("common", "game-item.potion"), enemyLoot("uncommon", "game-item.ore"), enemyLoot("rare", "game-item.ether")],
    facts: [
      sourcedFact("elemental-weakness", "Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-resistance", "Water (absorbs)", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Glowing Eyes", [enemyListSourceId, "ffsky-monster-encyclopedia-g"], "Can inflict Sleep."),
      enemyFact("attack", "Water and Blizzara", "Both are less damaging than expected against this Water-absorbing enemy."),
    ],
    blueMagic: [{ name: "Frog Drop", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"] }],
    strategies: [{ title: "Learn Frog Drop and use Lightning", detail: "Quina learns Frog Drop by eating Gigan Toad [A]. Lightning exploits its weakness; leave Water-absorbing equipment off the enemy-facing action plan.", sourceIds: [enemyListSourceId, "elitegrindlab-qus-marsh"] }],
    routeObjectiveIds: ["disc-1.exploring-lindblum-kingdom.blue-magic"],
    notes: [
      "GameFAQs distinguishes this 242-HP Disc I form from a later level-7 Gigan Toad [B] with 297 HP and a different steal/drop table. Other guides conflate the forms; this bestiary keeps the first-marsh variant separate.",
      "Final Fantasy Wiki's #45 table corroborates Level, HP, MP, EXP, and Gil while printing a 1–2 AP range; GameFAQs' exact 1 AP claim remains single-source.",
    ],
  }, exploringLindblumChapterId, [...qusMarshSources, "ffwiki-gigan-toad"]),
  chapterEnemy({
    id: "enemy.sahagin",
    name: "Sahagin",
    encounterIds: ["encounter.qus-marsh.outer-continent-disc-ii-pool"],
    stats: crossCheckedStats([["level", 18], ["HP", 1375], ["MP", 585], ["EXP", 1368], ["AP", 2], ["Gil", 684]], [enemyListSourceId, "ffwiki-sahagin-ix"]),
    steals: [
      sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "opatil-steal-list"]),
      enemyLoot("uncommon", null, "Nothing"),
      enemyLoot("semi-rare", null, "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "opatil-steal-list"]),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"),
      enemyLoot("common", null, "Nothing"),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "opatil-drop-list"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "opatil-drop-list"]),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-weakness", "Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("elemental-resistance", "Water (absorbs)", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-s"]),
      enemyFact("attack", "Water-Gun", "The enemy-list route warns that this attack can deal around 400 damage when Sahagin is first encountered on the Outer Continent."),
      sourcedFact("attack", "Shell", [enemyListSourceId, "ffwiki-sahagin-ix"], "Sahagin can hide in its shell and negate physical attacks."),
      sourcedFact("attack", "Water", [enemyListSourceId, "ffsky-monster-encyclopedia-s"], "Uses the Water spell against the party."),
    ],
    blueMagic: [{ name: "Aqua Breath", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "flactem-disc-2-fossil-roo-outer-continent"], objectiveIds: [outerContinentMarshBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Lightning and watch its shell", detail: "Sahagin is weak to Lightning and absorbs Water. Water-Gun can be dangerous at the party's first Outer Continent visit, and its shell stance can negate physical attacks; Quina can learn Aqua Breath with Eat if it is still missing.", sourceIds: [enemyListSourceId, "elitegrindlab-qus-marsh", "flactem-disc-2-fossil-roo-outer-continent"] }],
    routeObjectiveIds: [outerContinentMarshBlueMagicObjectiveId],
    notes: ["Sahagin is the Outer Continent Qu's Marsh teacher for Aqua Breath; Axolotl teaches the same spell in the first, Mist Continent marsh. The profile keeps the later area-specific form and HP cross-check separate."],
  }, outerContinentMarshChapterId, [...outerContinentMarshSources, "opatil-steal-list", "opatil-drop-list", "ffwiki-sahagin-ix"]),
  chapterEnemy({
    id: "enemy.gigan-toad-b",
    name: "Gigan Toad [B]",
    encounterIds: ["encounter.qus-marsh.outer-continent-disc-ii-pool"],
    stats: [
      ...crossCheckedStats([["level", 7], ["HP", 297]], [enemyListSourceId, "elitegrindlab-qus-marsh", "rpgclassics-bestiary-c-g", "ffwiki-gigan-toad"]),
      ...crossCheckedStats([["MP", 280]], [enemyListSourceId, "ffwiki-gigan-toad"]),
      { field: "EXP", value: 0, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "EXP", value: 178, sourceIds: ["ffwiki-gigan-toad", "cour89-gigan-toad-a"], verification: "disputed" },
      ...sourcedStats([["AP", 0]], [enemyListSourceId]),
      { field: "Gil", value: 0, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "Gil", value: 288, sourceIds: ["ffwiki-gigan-toad", "cour89-gigan-toad-a"], verification: "disputed" },
    ],
    steals: [sourcedLoot("common", "game-item.ore", [enemyListSourceId, "rpgclassics-bestiary-c-g"]), enemyLoot("uncommon", null, "Nothing"), enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing")],
    drops: [enemyLoot("always", null, "Nothing"), sourcedLoot("common", "game-item.potion", [enemyListSourceId, "rpgclassics-bestiary-c-g"]), sourcedLoot("uncommon", "game-item.echo-screen", [enemyListSourceId, "rpgclassics-bestiary-c-g"]), enemyLoot("rare", null, "Nothing")],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-weakness", "Lightning", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-resistance", "Water (absorbs)", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Glowing Eyes", [enemyListSourceId, "ffsky-monster-encyclopedia-g"], "Can inflict Sleep."),
      enemyFact("attack", "Water and Blizzara", "The enemy-list strategy cautions that both are less effective than expected against this form."),
    ],
    blueMagic: [{ name: "Frog Drop", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "flactem-disc-2-fossil-roo-outer-continent"], objectiveIds: [outerContinentMarshBlueMagicObjectiveId] }],
    strategies: [{ title: "Learn Frog Drop and use Lightning", detail: "This stronger, level-7 table is a later variant of Gigan Toad [A], not a replacement for the first-marsh form. It is weak to Lightning, absorbs Water, and can put a character to sleep with Glowing Eyes. Quina can learn Frog Drop by eating it if the skill is still missing.", sourceIds: [enemyListSourceId, "elitegrindlab-qus-marsh", "flactem-disc-2-fossil-roo-outer-continent"] }],
    routeObjectiveIds: [outerContinentMarshBlueMagicObjectiveId],
    notes: [
      "GameFAQs identifies Gigan Toad [B] as a distinct level-7 variant with 297 HP and a different steal/drop table from the level-6, 242-HP Gigan Toad [A]. RPGClassics independently lists a level-7, 297-HP Gigan Toad with an Ore steal plus Potion/Echo Screen drops, but does not identify the [A]/[B] label or slot tiers; EliteGrindLab distinguishes the higher-level later-marsh form. This record is scoped to the Outer Continent marsh encounter.",
      "Final Fantasy Wiki's #46 table corroborates Level 7, 297 HP, and 280 MP, but lists 178 EXP, 288 Gil, and a 1–2 AP range against GameFAQs' 0 EXP, 0 Gil, and 0 AP. Both EXP and Gil disagreements remain disputed, and GameFAQs' 0 AP claim stays single-source.",
    ],
  }, outerContinentMarshChapterId, [...outerContinentMarshSources, "rpgclassics-bestiary-c-g", "ffwiki-gigan-toad"]),
  chapterBoss({
    id: "enemy.quale",
    name: "Quale",
    encounterIds: ["encounter.qus-marsh.quale-99-frogs"],
    stats: crossCheckedStats([["level", 76], ["HP", 65535], ["MP", 3680], ["EXP", 65535], ["AP", 10], ["Gil", 10800]], qualeSources),
    steals: [
      sourcedLoot("common", "game-item.elixir", qualeSources), sourcedLoot("uncommon", "game-item.ninja-gear", qualeSources),
      sourcedLoot("semi-rare", "game-item.gluttons-robe", qualeSources), sourcedLoot("rare", "game-item.robe-of-lords", qualeSources),
    ],
    drops: [
      sourcedLoot("always", "game-item.elixir", qualeSources), sourcedLoot("common", "game-item.elixir", qualeSources),
      sourcedLoot("uncommon", "game-item.elixir", qualeSources), sourcedLoot("rare", "game-item.elixir", qualeSources),
    ],
    facts: [
      sourcedFact("type", "Human", qualeSources), sourcedFact("elemental-weakness", "Lightning", qualeSources),
      sourcedFact("elemental-resistance", "Water (absorbs)", qualeSources), sourcedFact("status-vulnerability", "Slow", qualeSources),
      sourcedFact("attack", "Rolling Attack", ["gamefaqs-frog-catching-71891", "ffsky-monster-encyclopedia-q"], "Heavy single-target physical damage."),
      sourcedFact("attack", "Water and Aqua Breath", ["gamefaqs-frog-catching-71891", "ffsky-monster-encyclopedia-q"], "Water damage can be dangerous without protection; Aqua Breath deals percentage-based damage."),
      sourcedFact("attack", "Blind, Confuse, Mini, Poison, and Silence", ["gamefaqs-frog-catching-71891", "ffsky-monster-encyclopedia-q"], "Status spells can disable characters without suitable support abilities."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Steal the four slots before finishing", detail: "The optional boss has Elixir, Ninja Gear, Glutton's Robe, and Robe of Lords in its steal table. EliteGrindLab reports table rates of 100%, 25%, 6.25%, and 0.39% respectively; the Rare Robe of Lords rate is a source report and has not been tested on modern releases. Equip Master Thief if available. Glutton's Robe has a later synthesis route; the item catalog lists recovery paths for the other items.", sourceIds: qualeSources },
      { title: "Save before frog 99 and protect against Water and status", detail: "The 99th frog triggers the fight. GameFAQs recommends saving at 98 frogs and preparing water resistance and status protection before returning to the pond.", sourceIds: ["gamefaqs-frog-catching-71891", "elitegrindlab-qus-marsh"] },
    ],
    preparationGuidance: qualePreparationGuidance,
    routeObjectiveIds: ["disc-4.return-to-gaia.frog-catching"],
    notes: ["The optional battle triggers on the shared 99-frog count. All four drop slots list Elixir; victory also awards Gastro Fork, a quest reward rather than a battle-table drop. The printed 65,535 HP is shared by the reviewed references, though EliteGrindLab notes that this equals the 16-bit maximum and does not resolve the game's stored-value behavior."],
  }, returnToGaiaChapterId, qualeSources),
];

const lanarMarshEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.anemone",
    name: "Anemone",
    encounterIds: ["encounter.lanar-island.qus-marsh.anemone-opportunity", "encounter.blairsurpass.qus-marsh.anemone-opportunity"],
    stats: [
      ...crossCheckedStats([["level", 31], ["HP", 3586], ["MP", 1045], ["EXP", 5080], ["Gil", 1137]], [enemyListSourceId, "gamefaqs-item-locations-54996"]),
      { field: "AP", value: 2, sourceIds: [enemyListSourceId, "ffsky-monster-encyclopedia-a"], verification: "disputed" },
      { field: "AP", value: 3, sourceIds: ["gamefaqs-item-locations-54996"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.ore", [enemyListSourceId, "gamefaqs-item-locations-54996"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "gamefaqs-item-locations-54996"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "gamefaqs-item-locations-54996"]),
      sourcedLoot("uncommon", "game-item.eye-drops", [enemyListSourceId, "gamefaqs-item-locations-54996"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "gamefaqs-item-locations-54996"]),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-weakness", "Lightning", [enemyListSourceId, "gamefaqs-item-locations-54996"]),
      sourcedFact("elemental-resistance", "Water (halved)", [enemyListSourceId, "gamefaqs-item-locations-54996"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Water and Blizzara", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Water and ice-elemental damage."),
      sourcedFact("attack", "Muccus", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Can inflict Berserk."),
    ],
    blueMagic: [{ name: "Bad Breath", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-on-the-high-seas-71891", "jegged-blue-narciss", "gamerguides-side-questing-2", "gamefaqs-forgotten-continent-71891", "gamefaqs-qus-marsh-60521", "rpgclassics-disc-3-walkthrough"], objectiveIds: [lostContinentBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Quina to learn Bad Breath", detail: "Anemone is a repeatable Bad Breath teacher inside both Lanar Island and Blairsurpass Plains Qu's Marsh. It is weak to Lightning and can use Muccus to inflict Berserk; no one-time battle window is documented.", sourceIds: anemoneMarshSources }],
    routeObjectiveIds: [lostContinentBlueMagicObjectiveId],
    notes: [
      "The GameFAQs Enemy List gives 2 AP; the GameFAQs Item Location Guide gives 2–3 AP. Both source claims are retained as disputed.",
      "The Item Location Guide lists Anemone in both Lanar Island and Blairsurpass Plains Qu's Marshes; both repeatable Bad Breath opportunities are now modeled. Neither scoped opportunity claims a complete marsh roster, and Gigan Toad variant placements remain unresolved.",
    ],
  }, lanarMarshChapterId, anemoneMarshSources),
];

const outerContinentEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.cactuar",
    name: "Cactuar",
    encounterIds: [
      "encounter.outer-continent.dirt-pool", "encounter.forgotten-continent.blairsurpass-dirt-pool",
      "encounter.forgotten-continent.pilkiras-island-dirt-pool", "encounter.forgotten-continent.seaways-dirt-pool",
      "encounter.forgotten-continent.seaways-sunrise-dirt-pool", "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool",
      "encounter.return-to-gaia.outer-continent-world-map",
    ],
    stats: [
      { field: "level", value: 1, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "level", value: 30, sourceIds: ["gamefaqs-monster-list-20490", "jegged-world-map-cactuar", "cour89-cactuar"], verification: "disputed" },
      { field: "HP", value: 1939, sourceIds: cactuarStatSources, verification: "cross-checked" },
      { field: "MP", value: 1018, sourceIds: cactuarStatSources, verification: "cross-checked" },
      { field: "EXP", value: 4208, sourceIds: cactuarStatSources, verification: "cross-checked" },
      { field: "AP", value: 2, sourceIds: [enemyListSourceId, "jegged-world-map-cactuar"], verification: "disputed" },
      { field: "AP", value: 3, sourceIds: ["gamefaqs-monster-list-20490"], verification: "disputed" },
      { field: "Gil", value: 1021, sourceIds: cactuarStatSources, verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, "jegged-world-map-cactuar"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "jegged-world-map-cactuar"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "jegged-world-map-cactuar"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.hi-potion", [enemyListSourceId, "jegged-world-map-cactuar"]),
      sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, "jegged-world-map-cactuar"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "jegged-world-map-cactuar"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "jegged-world-map-cactuar"]),
    ],
    facts: [
      sourcedFact("type", "None", cactuarStatSources),
      sourcedFact("elemental-weakness", "Fire", cactuarStatSources),
      sourcedFact("elemental-resistance", "Water (absorbs)", cactuarStatSources),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("attack", "1,000 Needles", [enemyListSourceId, "jegged-world-map-cactuar"], "GameFAQs describes it as a counter; its fixed damage can be dangerous this early."),
      sourcedFact("attack", "Confuse", [enemyListSourceId, "jegged-world-map-cactuar"], "Can disrupt the party while attempting to Eat the Cactuar."),
      sourcedFact("attack", "Haste", ["jegged-world-map-cactuar", "ffsky-monster-encyclopedia-c"], "Can cast Haste on itself."),
    ],
    blueMagic: [{ name: "1,000 Needles", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "jegged-world-map-cactuar"], objectiveIds: [outerContinentBlueMagicObjectiveId, forgottenContinentBlueMagicRecoveryObjectiveId] }],
    strategies: [{ title: "Eat before finishing the Cactuar", detail: "Quina can learn 1,000 Needles with Eat. Its 1,000 Needles counter and Confuse can make the attempt costly; use Fire, prepare to heal, and cure Confuse as needed.", sourceIds: [enemyListSourceId, "jegged-world-map-cactuar"] }],
    routeObjectiveIds: [outerContinentBlueMagicObjectiveId, forgottenContinentBlueMagicRecoveryObjectiveId],
    notes: ["The later GameFAQs Enemy List gives Level 1 and AP 2; Jegged and the older GameFAQs Monster List give Level 30, and that older list prints AP 2–3. HP, MP, EXP, and Gil agree. The older terrain tables place Disc III Cactuar on Blairsurpass and Pilkiras dirt, Seaways dirt (including its separate Sunrise row), and Gusty Valley Sunrise dirt. Jegged's broad location list includes Magdalene Forest, but the detailed GameFAQs terrain table does not list Cactuar in that forest roster; that location difference remains unresolved."],
  }, outerContinentChapterId, cactuarSources),
  chapterEnemy({
    id: "enemy.goblin-mage",
    name: "Goblin Mage",
    encounterIds: ["encounter.outer-continent.dirt-pool", "encounter.outer-continent.grass-pool", "encounter.conde-petie-mountain-path.lucid-plains-pool", "encounter.journey-to-iifa-tree.pualei-plains-pool"],
    stats: [
      { field: "level", value: 15, sourceIds: goblinMageStatSources, verification: "cross-checked" },
      { field: "HP", value: 983, sourceIds: goblinMageStatSources, verification: "cross-checked" },
      { field: "MP", value: 485, sourceIds: goblinMageStatSources, verification: "cross-checked" },
      { field: "EXP", value: 913, sourceIds: goblinMageStatSources, verification: "cross-checked" },
      { field: "AP", value: 0, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "AP", value: 1, sourceIds: ["gamefaqs-monster-list-20490", "jegged-world-map-goblin-mage"], verification: "disputed" },
      { field: "AP", value: 2, sourceIds: ["gamefaqs-monster-list-20490", "jegged-world-map-goblin-mage"], verification: "disputed" },
      { field: "Gil", value: 568, sourceIds: goblinMageStatSources, verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.potion", [enemyListSourceId, "jegged-world-map-goblin-mage"]),
      sourcedLoot("uncommon", "game-item.ore", [enemyListSourceId, "jegged-world-map-goblin-mage"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("uncommon", "game-item.echo-screen", [enemyListSourceId, "jegged-world-map-goblin-mage"]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "None", goblinMageStatSources),
      sourcedFact("elemental-weakness", "None listed", goblinMageStatSources),
      sourcedFact("elemental-resistance", "None listed", goblinMageStatSources),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Vanish", [enemyListSourceId, "jegged-world-map-goblin-mage"], "The GameFAQs table warns that it may cast Vanish on itself, making magic useful."),
      sourcedFact("attack", "Axe and Thundara", ["jegged-world-map-goblin-mage", "ffsky-monster-encyclopedia-g"]),
    ],
    blueMagic: [{ name: "Goblin Punch", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "jegged-world-map-goblin-mage"], objectiveIds: [outerContinentBlueMagicObjectiveId] }],
    strategies: [{ title: "Eat if Goblin Punch is missing", detail: "Weaken the Goblin Mage and use Quina's Eat command. It may cast Vanish on itself, so keep a magical attack available if it does." , sourceIds: [enemyListSourceId, "jegged-world-map-goblin-mage"] }],
    routeObjectiveIds: [outerContinentBlueMagicObjectiveId],
    notes: ["GameFAQs lists 0 AP, while the older Monster List and Jegged report 1 or 2 AP. Jegged's broad location list includes Magdalene Forest, but the detailed GameFAQs terrain table does not list Goblin Mage in that forest roster; that location difference remains unresolved. Both listed steals and the Echo Screen uncommon drop are retained; formation-dependent appearance counts are recorded only in the terrain notes."],
  }, outerContinentChapterId, goblinMageSources),
  chapterEnemy({
    id: "enemy.griffin",
    name: "Griffin",
    encounterIds: [
      "encounter.outer-continent.dirt-pool", "encounter.outer-continent.grass-pool",
      "encounter.outer-continent.marsh-pool", "encounter.outer-continent.forest-pool",
      "encounter.outer-continent.beach-pool", "encounter.magdalene-forest.outer-forest-pool",
      "encounter.magdalene-forest.dead-forest-pool", "encounter.fossil-roo.random-pool",
    ],
    stats: crossCheckedStats([["level", 16], ["HP", 1470], ["MP", 602], ["EXP", 1858], ["AP", 2], ["Gil", 602]], griffinStatSources),
    steals: [
      sourcedLoot("common", "game-item.ore", [enemyListSourceId, "jegged-world-map-griffin", "opatil-steal-list"]),
      sourcedLoot("uncommon", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.peridot", [enemyListSourceId, "jegged-world-map-griffin", "opatil-drop-list"]),
      sourcedLoot("common", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "jegged-world-map-griffin", "opatil-drop-list"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "jegged-world-map-griffin", "opatil-drop-list"]),
    ],
    facts: [
      sourcedFact("type", "Aerial", griffinStatSources),
      sourcedFact("elemental-weakness", "Wind", griffinStatSources),
      sourcedFact("elemental-resistance", "Earth (nullifies)", griffinStatSources),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Aera", [enemyListSourceId, "jegged-world-map-griffin"], "GameFAQs calls Aera its main threat and recommends defeating the Griffin before it can do repeated damage."),
    ],
    blueMagic: [{ name: "White Wind", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "jegged-world-map-griffin", "rpgclassics-outer-continent", "jegged-fossil-roo", "rpgclassics-fossil-roo"], objectiveIds: [outerContinentBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Wind and eat it if White Wind is missing", detail: "Wind exploits the listed weakness. Quina can learn White Wind from Griffin in Fossil Roo or on the Outer Continent, or from Zemzelett in the Dead Forest if it was missed from Zuu in Cleyra's Trunk; Aera is the main danger if the fight lasts." , sourceIds: [...griffinSources, "gamefaqs-cleyra-71891", "jegged-cleyra", "jegged-fossil-roo", "rpgclassics-fossil-roo"] }],
    routeObjectiveIds: [outerContinentBlueMagicObjectiveId],
    notes: ["Griffin's published stats and table are also used for its Fossil Roo entry. Its Dead Forest appearance is a separate field encounter from the Outer Continent and Magdalene Forest world-map pools."],
  }, outerContinentChapterId, [...griffinSources, "gamefaqs-cleyra-71891", "jegged-cleyra", "jegged-fossil-roo", "rpgclassics-fossil-roo", "opatil-steal-list", "opatil-drop-list"]),
  chapterEnemy({
    id: "enemy.myconid",
    name: "Myconid",
    encounterIds: ["encounter.magdalene-forest.dead-forest-pool", "encounter.iifa-tree.tree-roots-pool"],
    stats: [
      ...crossCheckedStats([["level", 20], ["HP", 1372], ["MP", 584], ["EXP", 1368]], [enemyListSourceId, "ffwiki-myconid"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      ...crossCheckedStats([["Gil", 726]], [enemyListSourceId, "ffwiki-myconid"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.eye-drops", [enemyListSourceId, "rpgclassics-kraken-bestiary", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "rpgclassics-kraken-bestiary", "opatil-steal-list"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.echo-screen", [enemyListSourceId, "rpgclassics-kraken-bestiary", "opatil-drop-list"]),
      sourcedLoot("uncommon", null, [enemyListSourceId, "opatil-drop-list"], "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-kraken-bestiary", "opatil-drop-list"]),
    ],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-weakness", "Fire and Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("elemental-resistance", "Earth (nullifies)", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-m"]),
      sourcedFact("attack", "Saw", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Moderate physical damage."),
      sourcedFact("attack", "Blizzara", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Ice-elemental damage."),
      sourcedFact("attack", "Spore", [enemyListSourceId, "ffsky-monster-encyclopedia-m"], "Inflicts Darkness on the party."),
    ],
    blueMagic: [{ name: "Mighty Guard", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [outerContinentBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Fire and eat one for Mighty Guard", detail: "Myconid is weak to Fire and Wind, nullifies Earth, and Quina can learn Mighty Guard with Eat. Spore can inflict Darkness on the party.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"] }],
    routeObjectiveIds: [outerContinentBlueMagicObjectiveId],
    notes: ["The Enemy List's Dead Forest table lists Eye Drops and Tent steals, Echo Screen and Ether drop slots, and Mighty Guard as its Eat result. RPGClassics confirms the item identities and lists Myconid in both the Dead Forest and Iifa Tree without assigning slot tiers. Opa-Til reports the same steals and Ether drop, but lists a Phoenix Down drop where the Enemy List says Common Echo Screen and Uncommon Nothing; preserve that disagreement. The Iifa Tree walkthrough also lists Myconid in its Tree Roots pool; this reuses the same enemy record rather than creating a duplicate."],
  }, magdaleneForestChapterId, [...deadForestEnemySources, "gamefaqs-iifa-tree-71891", "jegged-iifa-tree", "rpgclassics-kraken-bestiary", "opatil-steal-list", "opatil-drop-list", "ffwiki-myconid"]),
  chapterEnemy({
    id: "enemy.zemzelett",
    name: "Zemzelett",
    encounterIds: ["encounter.magdalene-forest.dead-forest-pool"],
    stats: crossCheckedStats([["level", 20], ["HP", 1571], ["MP", 625], ["EXP", 2093], ["AP", 2], ["Gil", 889]], [enemyListSourceId, "ffwiki-zemzelett"]),
    steals: [
      sourcedLoot("common", "game-item.ore", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("uncommon", "game-item.eye-drops", [enemyListSourceId, "rpgclassics-bestiary-t-z"]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Aerial", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("elemental-weakness", "Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("elemental-resistance", "Earth (nullifies)", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("attack", "White Wind", [enemyListSourceId, "ffsky-monster-encyclopedia-z"], "The spell heals the Zemzelett as well as being Quina's learnable Blue Magic."),
      sourcedFact("attack", "Rainbow Wind", [enemyListSourceId], "Deals multi-elemental damage; Earth resistance helps against it."),
      sourcedFact("attack", "Psychokinesis", [enemyListSourceId, "ffwiki-zemzelett"], "Used mainly as a counter to physical attacks."),
      sourcedFact("attack", "Aero", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
    ],
    blueMagic: [{ name: "White Wind", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [outerContinentBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Wind and eat one for White Wind", detail: "Wind exploits Zemzelett's listed weakness. It can counter physical attacks with Psychokinesis and can heal itself with White Wind; Quina can learn the spell with Eat.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"] }],
    routeObjectiveIds: [outerContinentBlueMagicObjectiveId],
    notes: ["The Dead Forest table lists Ore, Hi-Potion, and Ether steals, Hi-Potion and Eye Drops drop slots, and White Wind as its Eat result. Its printed status list includes Silence among its vulnerabilities."],
  }, magdaleneForestChapterId, [...deadForestEnemySources, "rpgclassics-bestiary-t-z", "ffwiki-zemzelett"]),
  chapterEnemy({
    id: "enemy.zaghnol-b",
    name: "Zaghnol [B] (regular world-map form)",
    encounterIds: [
      "encounter.outer-continent.dirt-pool", "encounter.outer-continent.grass-pool",
      "encounter.outer-continent.marsh-pool", "encounter.outer-continent.forest-pool",
      "encounter.outer-continent.beach-pool", "encounter.magdalene-forest.outer-forest-pool",
      "encounter.pinnacle-rocks.random-pool", "encounter.forgotten-continent.gusty-valley-forest-pool",
    ],
    stats: [
      { field: "level", value: 16, sourceIds: worldMapZaghnolStatSources, verification: "cross-checked" },
      { field: "HP", value: 1189, sourceIds: worldMapZaghnolStatSources, verification: "cross-checked" },
      { field: "MP", value: 489, sourceIds: [enemyListSourceId], verification: "disputed" },
      { field: "MP", value: 499, sourceIds: ["gamefaqs-monster-list-20490", "jegged-world-map-zaghnol"], verification: "disputed" },
      { field: "EXP", value: 1261, sourceIds: worldMapZaghnolStatSources, verification: "cross-checked" },
      { field: "AP", value: 2, sourceIds: [enemyListSourceId, "gamefaqs-monster-list-20490"], verification: "disputed" },
      { field: "AP", value: 3, sourceIds: ["jegged-world-map-zaghnol", "ffsky-monster-encyclopedia-z"], verification: "disputed" },
      { field: "Gil", value: 546, sourceIds: worldMapZaghnolStatSources, verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.ore", [enemyListSourceId, "jegged-world-map-zaghnol", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "jegged-world-map-zaghnol", "opatil-steal-list"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "jegged-world-map-zaghnol", "opatil-steal-list"]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId], "Nothing"),
      sourcedLoot("common", "game-item.eye-drops", [enemyListSourceId, "jegged-world-map-zaghnol", "opatil-drop-list"]),
      sourcedLoot("uncommon", "game-item.ether", [enemyListSourceId, "jegged-world-map-zaghnol", "opatil-drop-list"]),
      sourcedLoot("rare", null, [enemyListSourceId], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Beast", worldMapZaghnolStatSources),
      sourcedFact("elemental-weakness", "Water", worldMapZaghnolStatSources),
      sourcedFact("elemental-resistance", "Lightning (half damage)", worldMapZaghnolStatSources),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-z"]),
      sourcedFact("attack", "Thunder", [enemyListSourceId, "jegged-world-map-zaghnol"], "Can target one character or the party."),
      sourcedFact("attack", "Heave", ["jegged-world-map-zaghnol", "ffsky-monster-encyclopedia-z"]),
    ],
    blueMagic: [{ name: "Matra Magic", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "gamefaqs-monster-list-20490", "jegged-world-map-zaghnol", "rpgclassics-outer-continent"], objectiveIds: [outerContinentBlueMagicObjectiveId] }],
    strategies: [{ title: "Use Water and avoid Lightning", detail: "Water exploits Zaghnol's weakness, while it halves Lightning damage. Quina can learn Matra Magic from this world-map form if it was missed from Dragonfly in Cleyra's Trunk.", sourceIds: [...worldMapZaghnolSources, "gamefaqs-cleyra-71891", "jegged-cleyra"] }],
    routeObjectiveIds: [outerContinentBlueMagicObjectiveId],
    notes: ["This is the standard Zaghnol [B] table shared by the Outer Continent, Magdalene Forest world map, Gusty Valley forest, and Pinnacle Rocks area; it is not the one-time Festival of the Hunt boss. The Enemy List gives MP 489/AP 2; Jegged and the older Monster List give MP 499, while AP is printed as 3 by Jegged and 2–3 in the older Monster List. Jegged reports connected-steal odds of 70.0% Ore, 23.3% Tent, and 0.4% Ether, and drops of 32.8% Eye Drops and 12.5% Ether. Opa-Til reports 100% Ore and 25% Tent, gives no Rare Ether steal probability, and reports 37.5% Eye Drops and 12.5% Ether drops. Keep these source-reported rates distinct; the published Common-drop figures disagree and no live-game odds were verified."],
  }, outerContinentChapterId, [...worldMapZaghnolSources, "gamefaqs-cleyra-71891", "jegged-cleyra", "opatil-steal-list", "opatil-drop-list"]),
  {
    id: "enemy.friendly-ladybird",
    name: "Friendly Ladybird (Ladybug)",
    kind: "friendly",
    chapterId: outerContinentChapterId,
    versionScope: "PlayStation walkthrough data; the Friendly Creature label and name vary by version. Remastered parity has not been audited.",
    encounterIds: ["encounter.outer-continent.grass-pool", "encounter.outer-continent.forest-pool", "encounter.magdalene-forest.outer-forest-pool"],
    stats: [
      ...crossCheckedStats([["level", 6]], ["gamefaqs-monster-list-20490", "ffwiki-ladybug"]),
      { field: "HP", value: 244, sourceIds: ["ffwiki-ladybug", "drslice-friendly-ladybug"], verification: "disputed" },
      { field: "HP", value: 65535, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" },
      ...crossCheckedStats([["MP", 267], ["EXP", 0]], ["gamefaqs-monster-list-20490", "ffwiki-ladybug"]),
      ...crossCheckedStats([["AP", 20]], ["gamefaqs-monster-list-20490", "rpgclassics-friendly-monsters"]),
      ...crossCheckedStats([["Gil", 0]], ["gamefaqs-monster-list-20490", "ffwiki-ladybug"]),
    ],
    steals: [],
    drops: [],
    facts: [],
    blueMagic: [],
    strategies: [{ title: "Feed 2 Ore for the Friendly Creature reward", detail: "Offer 2 Ore to receive 20 AP and an Ether. This special non-hostile encounter is distinct from the ordinary Ladybird/Ladybug battle table.", sourceIds: outerContinentFriendlySources }],
    routeObjectiveIds: [outerContinentFriendlyLadybugObjectiveId],
    missableIds: [],
    cutoffIds: [],
    sourceIds: [...outerContinentFriendlySources, "rpgclassics-friendly-monsters", "ffwiki-ladybug", "drslice-friendly-ladybug", "opatil-friendly-creature-stats"],
    coverage: "partial",
    notes: [
      "The Out1 terrain roster labels this form Ladybird (F). The older Monster List prints no HP, 0 EXP/Gil, and 20 AP; its extra item/card result rows are not mapped to ordinary steal/drop slots because their exact trigger is not established here.",
      "HP is disputed: Final Fantasy Wiki and Drslice list 244 while OpaTil lists 65,535. The exact 20 AP/two-Ore reward is cross-checked by the older Monster List and RPGClassics' Friendly Monsters table; no ordinary loot is modeled.",
    ],
  },
];

const forgottenContinentEnemyRecords: EnemyRecord[] = [
  chapterBoss({
    id: "enemy.ark",
    name: "Ark",
    encounterIds: ["encounter.oeilvert.ark"],
    stats: crossCheckedStats([["level", 38], ["HP", 20002], ["MP", 1374], ["EXP", 0], ["AP", 11], ["Gil", 5964]], ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"]),
    steals: [
      sourcedLoot("common", "game-item.elixir", arkBossSources),
      sourcedLoot("uncommon", "game-item.power-vest", arkBossSources),
      sourcedLoot("semi-rare", "game-item.holy-lance", arkBossSources),
      sourcedLoot("rare", null, arkBossSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.pumice-piece", arkBossSources),
      sourcedLoot("common", "game-item.ether", arkBossSources),
      sourcedLoot("uncommon", "game-item.ether", arkBossSources),
      sourcedLoot("rare", "game-item.ether", arkBossSources),
    ],
    facts: [
      sourcedFact("type", "Aerial", ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"]),
      sourcedFact("elemental-weakness", "Wind", ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"]),
      sourcedFact("elemental-resistance", "Earth (nullifies)", ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"]),
      sourcedFact("status-vulnerability", "Darkness, Silence, Sleep, and Slow", ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"]),
      sourcedFact("attack", "Photon", ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"], "Reduces one character's HP to 1."),
      sourcedFact("attack", "Whirlwind", ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"], "Deals Wind damage and inflicts Float."),
      sourcedFact("attack", "Boomerang", ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"]),
      sourcedFact("attack", "Propeller Wind", ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"], "Inflicts Confuse on the party."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Equip Clear Headed and Wind protection", detail: "Clear Headed blocks Propeller Wind's Confuse. The walkthrough also recommends Wind-reducing equipment and Bird Killer. Heal immediately after Photon leaves a character at 1 HP, especially before a party-target attack.", sourceIds: ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"] },
      { title: "Finish the selected steals before winning", detail: "Ark's one-time Elixir, Power Vest, and Holy Lance steals occupy the Common, Uncommon, and Semi-Rare slots. Each chance-based attempt may fail; the Holy Lance is the rarest target and has later shop recovery.", sourceIds: ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert"] },
    ],
    preparationGuidance: arkPreparationGuidance,
    routeObjectiveIds: [arkStealsObjectiveId, arkPumiceObjectiveId],
    notes: ["The Always Pumice Piece is a guaranteed normal-KO drop. Ether occupies all three conditional drop slots; the Enemy List gives Common 96/256, Uncommon 32/256, and Rare 1/256 probabilities, which are source-reported rather than release-verified. Oeilvert's boss-table data is from PlayStation references; modern-release parity has not been audited."],
  }, forgottenContinentChapterId, arkBossSources, [arkStealsMissableId], [arkStealsCutoffId]),
  chapterEnemy({
    id: "enemy.adamantoise",
    name: "Adamantoise",
    encounterIds: [
      "encounter.forgotten-continent.blairsurpass-marsh-pool",
      "encounter.forgotten-continent.seaways-sunrise-dirt-pool",
      "encounter.return-to-gaia.mist-continent-world-map",
      "encounter.return-to-gaia.forgotten-continent-world-map",
    ],
    stats: crossCheckedStats([["level", 31], ["HP", 3587], ["MP", 1043], ["EXP", 5096], ["AP", 3], ["Gil", 4433]], [enemyListSourceId, "gamefaqs-monster-list-20490"]),
    steals: [
      sourcedLoot("common", "game-item.tent", [enemyListSourceId, "gamefaqs-monster-list-20490"]),
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "gamefaqs-monster-list-20490"]),
      sourcedLoot("semi-rare", "game-item.phoenix-down", [enemyListSourceId, "gamefaqs-monster-list-20490"]),
      sourcedLoot("rare", null, [enemyListSourceId, "gamefaqs-monster-list-20490"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.potion", [enemyListSourceId, "gamefaqs-monster-list-20490"]),
      sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "gamefaqs-monster-list-20490"]),
      sourcedLoot("uncommon", "game-item.echo-screen", [enemyListSourceId, "gamefaqs-monster-list-20490"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "gamefaqs-monster-list-20490"]),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-weakness", "Lightning", [enemyListSourceId, "gamefaqs-monster-list-20490"]),
      sourcedFact("elemental-resistance", "Water (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-a", "gamefaqs-monster-list-20490"]),
      sourcedFact("status-vulnerability", "Berserk, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Earth Shake", [enemyListSourceId], "Heavy Earth-elemental damage to the whole party; Float or Earth protection can help."),
      sourcedFact("attack", "Heave and Thundara", [enemyListSourceId], "Heave is physical; Thundara is described as less threatening at this stage."),
      sourcedFact("attack", "Limit Glove", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Only works when Adamantoise is at exactly 1 HP."),
    ],
    blueMagic: [{ name: "Earth Shake", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "jegged-desert-palace"], objectiveIds: ["disc-3.forgotten-continent.earth-shake"] }],
    strategies: [{ title: "Float or protect against Earth Shake", detail: "Earth Shake is the main threat. The Enemy List recommends Float or Earth protection; Quina can use Eat to learn it if the enemy is weak enough and Quina is in the party.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891", "jegged-desert-palace"] }],
    routeObjectiveIds: ["disc-3.forgotten-continent.earth-shake"],
    notes: ["The older map source lists Adamantoise in Blairsurpass Plains marsh and Seaways Canyon Sunrise dirt; Jegged also lists it in its Forgotten Continent area summary. The newer GameFAQs route's shorter enemy list omits it, so the field rosters are source-scoped rather than treated as one universal list."],
  }, forgottenContinentChapterId, forgottenContinentEnemySources),
  chapterEnemy({
    id: "enemy.armstrong",
    name: "Armstrong",
    encounterIds: [
      "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool", "encounter.forgotten-continent.yuanshao-peninsula-mountain-pool",
      "encounter.forgotten-continent.yuanshao-peninsula-grass-pool", "encounter.forgotten-continent.yuanshao-peninsula-forest-pool",
      "encounter.forgotten-continent.hadris-basin-dirt-pool", "encounter.forgotten-continent.hadris-basin-grass-pool",
      "encounter.forgotten-continent.blairsurpass-dirt-pool", "encounter.forgotten-continent.blairsurpass-mountain-pool",
      "encounter.forgotten-continent.pilkiras-island-dirt-pool", "encounter.forgotten-continent.pilkiras-island-mountain-pool",
      "encounter.forgotten-continent.pilkiras-island-forest-pool",
      "encounter.forgotten-continent.blairsurpass-grass-pool", "encounter.forgotten-continent.blairsurpass-forest-pool",
      "encounter.forgotten-continent.seaways-dirt-pool", "encounter.forgotten-continent.seaways-sunrise-dirt-pool",
      "encounter.forgotten-continent.seaways-mountain-pool", "encounter.forgotten-continent.seaways-grass-pool",
      "encounter.forgotten-continent.seaways-sunrise-grass-pool", "encounter.forgotten-continent.seaways-forest-pool",
      "encounter.forgotten-continent.gusty-valley-dirt-pool", "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool",
      "encounter.forgotten-continent.gusty-valley-mountain-pool", "encounter.forgotten-continent.gusty-valley-grass-pool",
      "encounter.forgotten-continent.gusty-valley-forest-pool",
      "encounter.return-to-gaia.forgotten-continent-world-map",
    ],
    stats: crossCheckedStats([["level", 33], ["HP", 4204], ["MP", 1165], ["EXP", 7150], ["AP", 2], ["Gil", 1456]], [enemyListSourceId, "gamefaqs-monster-list-20490", "ffwiki-armstrong"]),
    steals: [
      sourcedLoot("common", "game-item.ore", [enemyListSourceId, "ffwiki-armstrong"]),
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "ffwiki-armstrong"]),
      sourcedLoot("semi-rare", "game-item.ether", [enemyListSourceId, "ffwiki-armstrong"]),
      sourcedLoot("rare", null, [enemyListSourceId, "ffwiki-armstrong"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId, "ffwiki-armstrong"], "Nothing"),
      sourcedLoot("common", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-armstrong"]),
      sourcedLoot("uncommon", "game-item.soft", [enemyListSourceId, "ffwiki-armstrong"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "ffwiki-armstrong"]),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-a"]),
      sourcedFact("attack", "Cannon", [enemyListSourceId], "A physical counter that deals half the target's maximum HP."),
      sourcedFact("attack", "Matra Magic", [enemyListSourceId, "ffsky-monster-encyclopedia-a"], "Can reduce one character to 1 HP; Quina can learn it with Eat."),
    ],
    blueMagic: [{ name: "Matra Magic", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId] }],
    strategies: [{ title: "Silence its main attacks", detail: "Silence removes most of Armstrong's arsenal. Cannon can halve a character's maximum HP, and Quina can learn Matra Magic with Eat if the skill is still missing.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"] }],
    routeObjectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    notes: ["The older GameFAQs Monster List supplies Armstrong's broad terrain distribution. Final Fantasy Wiki corroborates all six stats and all six item-bearing loot slots. The shorter route summaries do not describe the full distribution; Disc IV's roster is continent-level only."],
  }, forgottenContinentChapterId, [...forgottenContinentEnemySources, "ffwiki-armstrong"]),
  chapterEnemy({
    id: "enemy.catoblepas",
    name: "Catoblepas",
    encounterIds: [
      "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool", "encounter.forgotten-continent.yuanshao-peninsula-mountain-pool",
      "encounter.forgotten-continent.hadris-basin-dirt-pool",
      "encounter.forgotten-continent.blairsurpass-dirt-pool", "encounter.forgotten-continent.blairsurpass-mountain-pool",
      "encounter.forgotten-continent.pilkiras-island-dirt-pool", "encounter.forgotten-continent.pilkiras-island-mountain-pool",
      "encounter.forgotten-continent.seaways-dirt-pool", "encounter.forgotten-continent.seaways-sunrise-dirt-pool",
      "encounter.forgotten-continent.seaways-mountain-pool",
      "encounter.forgotten-continent.gusty-valley-dirt-pool", "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool",
      "encounter.forgotten-continent.gusty-valley-mountain-pool",
    ],
    stats: crossCheckedStats([["level", 32], ["HP", 3727], ["MP", 1069], ["EXP", 6609], ["AP", 2], ["Gil", 1421]], [enemyListSourceId, "gamefaqs-monster-list-20490", "ffwiki-catoblepas"]),
    steals: [
      sourcedLoot("common", "game-item.soft", [enemyListSourceId, "ffwiki-catoblepas"]),
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "ffwiki-catoblepas"]),
      sourcedLoot("semi-rare", "game-item.phoenix-pinion", [enemyListSourceId, "ffwiki-catoblepas"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "ffwiki-catoblepas"]),
    ],
    drops: [
      sourcedLoot("always", null, [enemyListSourceId, "ffwiki-catoblepas"], "Nothing"),
      sourcedLoot("common", "game-item.soft", [enemyListSourceId, "ffwiki-catoblepas"]),
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "ffwiki-catoblepas"]),
      sourcedLoot("rare", "game-item.hi-potion", [enemyListSourceId, "ffwiki-catoblepas"]),
    ],
    facts: [
      sourcedFact("type", "Beast", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-c"]),
      sourcedFact("attack", "Devil's Bell", [enemyListSourceId, "ffsky-monster-encyclopedia-c"], "Can inflict Petrify on one character."),
      sourcedFact("attack", "Heave, Earthquake, Thundara, and Limit Glove", [enemyListSourceId, "ffsky-monster-encyclopedia-c"], "Limit Glove only works at exactly 1 HP; the other attacks can deal heavy damage."),
    ],
    blueMagic: [{ name: "Limit Glove", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId] }],
    strategies: [{ title: "Equip Jelly and Beast Killer", detail: "Jelly protects against Devil's Bell's Petrify effect, and Beast Killer improves damage. Quina can learn Limit Glove with Eat when Catoblepas is at 1 HP.", sourceIds: [enemyListSourceId, "gamefaqs-forgotten-continent-71891"] }],
    routeObjectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    notes: ["Final Fantasy Wiki corroborates all six ordinary field-form stats and all seven item-bearing loot slots. The terrain tables place Catoblepas in 13 dirt/mountain pools across six Disc III regions; keep it separate from Treno's Knight's House challenge."],
  }, forgottenContinentChapterId, [...forgottenContinentEnemySources, "ffwiki-catoblepas"]),
  chapterEnemy({
    id: "enemy.jabberwock",
    name: "Jabberwock",
    encounterIds: [
      "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool", "encounter.forgotten-continent.hadris-basin-dirt-pool",
      "encounter.forgotten-continent.blairsurpass-dirt-pool", "encounter.forgotten-continent.pilkiras-island-dirt-pool",
      "encounter.forgotten-continent.seaways-dirt-pool", "encounter.return-to-gaia.forgotten-continent-world-map",
    ],
    stats: [
      ...crossCheckedStats([["level", 30], ["HP", 3442], ["MP", 1019], ["AP", 2], ["Gil", 1156]], [enemyListSourceId, "gamefaqs-monster-list-20490"]),
      { field: "EXP", value: 4675, sourceIds: [enemyListSourceId, "cour89-jabberwock"], verification: "disputed" },
      { field: "EXP", value: 4685, sourceIds: ["gamefaqs-monster-list-20490"], verification: "disputed" },
    ],
    steals: [
      { ...sourcedLoot("common", "game-item.echo-screen", [enemyListSourceId]), note: "Final Fantasy Wiki instead lists Ore in this Common slot; both identities remain source-scoped." },
      sourcedLoot("uncommon", "game-item.hi-potion", [enemyListSourceId, "ffwiki-jabberwock"]),
      sourcedLoot("semi-rare", null, [enemyListSourceId, "ffwiki-jabberwock"], "Nothing"),
      sourcedLoot("rare", null, [enemyListSourceId, "ffwiki-jabberwock"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.potion", [enemyListSourceId, "ffwiki-jabberwock"]),
      sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "ffwiki-jabberwock"]),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "ffwiki-jabberwock"]),
      sourcedLoot("rare", "game-item.echo-screen", [enemyListSourceId, "ffwiki-jabberwock"]),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("elemental-weakness", "Lightning and Shadow", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("elemental-resistance", "Water and Holy (half damage)", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"]),
      sourcedFact("attack", "Float", [enemyListSourceId, "ffwiki-jabberwock"], "It can add or remove Float from the party."),
      sourcedFact("attack", "Earthquake and Aera", [enemyListSourceId, "ffsky-monster-encyclopedia-ij"], "Their danger depends partly on whether the party is Floating."),
    ],
    blueMagic: [{ name: "Limit Glove", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId] }],
    strategies: [{ title: "Watch its Float changes", detail: "Jabberwock can change the party's Float status; Earthquake and Aera become more or less dangerous depending on that state. Quina can learn Limit Glove with Eat when the enemy is at 1 HP.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"] }],
    routeObjectiveIds: [forgottenContinentBlueMagicRecoveryObjectiveId],
    notes: ["This is the hostile ordinary Jabberwock; the Friendly Emerald exchange is separate. Final Fantasy Wiki corroborates the Uncommon Hi-Potion steal and all four drops but lists Common Ore where GameFAQs lists Echo Screen; preserve the slot conflict. GameFAQs editions also disagree on 4,675/4,685 EXP."],
  }, forgottenContinentChapterId, [...forgottenContinentEnemySources, "ffwiki-jabberwock"]),
  {
    id: "enemy.friendly-jabberwock",
    name: "Friendly Jabberwock",
    kind: "friendly",
    chapterId: forgottenContinentChapterId,
    versionScope: "PlayStation Friendly Creature route data; release and region parity have not been audited.",
    encounterIds: ["encounter.forgotten-continent.blairsurpass-forest-pool", "encounter.forgotten-continent.pilkiras-island-forest-pool", "encounter.forgotten-continent.seaways-sunrise-grass-pool", "encounter.forgotten-continent.seaways-forest-pool"],
    stats: [
      ...crossCheckedStats([["level", 31], ["MP", 1042], ["EXP", 0], ["Gil", 0]], ["ffwiki-jabberwock", "drslice-friendly-jabberwock", "cour89-friendly-jabberwock", "jinsoku-friendly-jabberwock", "opatil-friendly-creature-stats"]),
      { field: "HP", value: 3582, sourceIds: ["ffwiki-jabberwock", "drslice-friendly-jabberwock"], verification: "disputed" },
      { field: "HP", value: 0, sourceIds: ["jinsoku-friendly-jabberwock"], verification: "disputed" },
      { field: "HP", value: 65535, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" },
      ...crossCheckedStats([["AP", 40]], ["gamefaqs-friendly-creatures-71891", "jegged-friendly-monsters"]),
    ],
    steals: [],
    drops: [],
    facts: [],
    blueMagic: [],
    strategies: [{ title: "Give it an Emerald", detail: "The friendly creature accepts an Emerald and rewards 40 AP and a Moonstone. This quest encounter is separate from the hostile Jabberwock battle table.", sourceIds: forgottenContinentFriendlyJabberwockSources }],
    routeObjectiveIds: ["disc-3.forgotten-continent.jabberwock"],
    missableIds: [],
    cutoffIds: [],
    sourceIds: [...forgottenContinentFriendlyJabberwockSources, "ffwiki-jabberwock", "drslice-friendly-jabberwock", "cour89-friendly-jabberwock", "jinsoku-friendly-jabberwock", "opatil-friendly-creature-stats"],
    coverage: "partial",
    notes: [
      "The Monster List marks the forest form as Jabberwock (F). Final Fantasy Wiki, Drslice, Cour89, Jinsoku, and OpaTil corroborate Level 31, 1,042 MP, 0 EXP, and 0 Gil for this non-hostile form.",
      "HP is disputed across form-specific tables: Final Fantasy Wiki and Drslice list 3,582, Jinsoku lists 0, OpaTil lists 65,535, and Cour89 leaves HP blank. GameFAQs' Friendly Creatures table and Jegged independently cross-check the Emerald-for-40-AP-and-Moonstone exchange, which stays separate from ordinary loot.",
    ],
  },
];

const mountainPathEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.gnoll",
    name: "Gnoll",
    encounterIds: ["encounter.conde-petie-mountain-path.random-pool"],
    stats: [
      ...crossCheckedStats([["level", 18], ["HP", 1375], ["MP", 586], ["EXP", 1368]], [enemyListSourceId, "ffwiki-gnoll"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      ...crossCheckedStats([["Gil", 691]], [enemyListSourceId, "ffwiki-gnoll"]),
    ],
    steals: [
      enemyLoot("common", "game-item.hi-potion"), enemyLoot("uncommon", null, "Nothing"),
      enemyLoot("semi-rare", "game-item.phoenix-pinion"), enemyLoot("rare", "game-item.ether"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), sourcedLoot("common", "game-item.sapphire", [enemyListSourceId, "elitegrindlab-conde-petie-mountain-path"]),
      enemyLoot("uncommon", null, "Nothing"), enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("attack", "Blizzara and Gnoll Attack", [enemyListSourceId, "ffsky-monster-encyclopedia-g"], "Both are direct attacks; Gnoll can also cast Vanish and Might on itself."),
      sourcedFact("attack", "Vanish and Might", [enemyListSourceId, "ffsky-monster-encyclopedia-g"], "Self-targeting support spells."),
    ],
    blueMagic: [{ name: "Vanish", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Defeat it before it buffs itself", detail: "GameFAQs warns that Gnoll can use Vanish and Might on itself; Blizzara and Gnoll Attack are its direct damage options. Quina leaves before the path's encounters begin, so this is not an Eat opportunity on the first pass.", sourceIds: mountainPathEnemySources }],
    routeObjectiveIds: [],
    notes: ["The Enemy List gives the four steal and four drop slots shown here, including a Common Sapphire drop independently confirmed by EliteGrindLab. Vanish is also taught earlier by Hornet in Gizamaluke's Grotto; the Mountain Path re-entry window with Quina has not been established."],
  }, mountainPathChapterId, [...mountainPathEnemySources, "elitegrindlab-conde-petie-mountain-path", "ffwiki-gnoll"]),
  chapterEnemy({
    id: "enemy.ochu",
    name: "Ochu",
    encounterIds: ["encounter.conde-petie-mountain-path.random-pool"],
    stats: crossCheckedStats([["level", 16], ["HP", 3568], ["MP", 622], ["EXP", 2093], ["AP", 2], ["Gil", 845]], [enemyListSourceId, "ffwiki-ochu-ix"]),
    steals: [
      enemyLoot("common", "game-item.hi-potion"), enemyLoot("uncommon", null, "Nothing"),
      enemyLoot("semi-rare", "game-item.phoenix-pinion"), enemyLoot("rare", "game-item.ether"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", null, "Nothing"),
      enemyLoot("uncommon", "game-item.phoenix-down"), enemyLoot("rare", "game-item.ether"),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-o"]),
      sourcedFact("elemental-weakness", "Fire", [enemyListSourceId, "ffsky-monster-encyclopedia-o"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-o"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-o"]),
      sourcedFact("attack", "Thorn Whip", [enemyListSourceId, "ffsky-monster-encyclopedia-o"], "Single-target physical damage."),
      sourcedFact("attack", "Blizzara", [enemyListSourceId, "ffsky-monster-encyclopedia-o"], "Single-target Ice-elemental damage."),
      sourcedFact("attack", "Slow", [enemyListSourceId, "ffsky-monster-encyclopedia-o"], "Inflicts Slow."),
    ],
    blueMagic: [{ name: "LV3 Def-less", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Use Fire and watch for Slow", detail: "Ochu is weak to Fire. Thorn Whip and Blizzara deal damage, while Slow can reduce a character's turns. Quina leaves before the path's encounters begin, so this is not an Eat opportunity on the first pass.", sourceIds: mountainPathEnemySources }],
    routeObjectiveIds: [],
    notes: ["The Enemy List lists LV3 Def-less as Ochu's Eat result. Lamia in Gizamaluke's Grotto is an earlier teacher for this skill; the Mountain Path re-entry window with Quina has not been established."],
  }, mountainPathChapterId, [...mountainPathEnemySources, "ffwiki-ochu-ix"]),
  chapterEnemy({
    id: "enemy.troll",
    name: "Troll",
    encounterIds: ["encounter.conde-petie-mountain-path.random-pool", "encounter.conde-petie-mountain-path.lucid-plains-pool", "encounter.journey-to-iifa-tree.pualei-plains-pool"],
    stats: [
      ...crossCheckedStats([["level", 20], ["HP", 1469], ["MP", 623], ["EXP", 2093]], [enemyListSourceId, "ffwiki-troll-ix"]),
      ...crossCheckedStats([["AP", 1]], [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      ...crossCheckedStats([["Gil", 854]], [enemyListSourceId, "ffwiki-troll-ix"]),
    ],
    steals: [
      enemyLoot("common", "game-item.ore"), enemyLoot("uncommon", "game-item.tent"),
      enemyLoot("semi-rare", null, "Nothing"), enemyLoot("rare", null, "Nothing"),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", null, "Nothing"),
      enemyLoot("uncommon", null, "Nothing"), enemyLoot("rare", null, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-t"]),
      sourcedFact("attack", "Spear", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Single-target physical damage."),
      sourcedFact("attack", "Solution", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Physical damage that can inflict Berserk."),
      sourcedFact("attack", "Blizzara", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Ice-elemental damage."),
      sourcedFact("attack", "Counter", [enemyListSourceId, "ffsky-monster-encyclopedia-t"], "Can counter damage with a physical attack."),
    ],
    blueMagic: [{ name: "Vanish", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Plan for its strong counterattacks", detail: "The source lists Spear, Blizzara, and Counter as damaging moves; Solution also inflicts Berserk. GameFAQs says Troll also appears around Madain Sari, including the Lucid Plains roster.", sourceIds: mountainPathEnemySources }],
    routeObjectiveIds: [],
    notes: ["Troll is listed in both the Mountain Path and Madain Sari/Lucid Plains encounter areas. It is also an alternate Vanish teacher, though Hornet is available earlier in Gizamaluke's Grotto."],
  }, mountainPathChapterId, [...mountainPathEnemySources, "ffwiki-troll-ix"]),
  chapterEnemy({
    id: "enemy.blazer-beetle",
    name: "Blazer Beetle",
    encounterIds: ["encounter.conde-petie-mountain-path.lucid-plains-pool", "encounter.journey-to-iifa-tree.pualei-plains-pool", "encounter.madain-sari.banyano-shores-pool"],
    stats: crossCheckedStats([["level", 19], ["HP", 1468], ["MP", 603], ["EXP", 1548], ["AP", 1], ["Gil", 740]], [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
    steals: [
      sourcedLoot("common", "game-item.hi-potion", [enemyListSourceId, "rpgclassics-bestiary-a-c"]), enemyLoot("uncommon", null, "Nothing"),
      sourcedLoot("semi-rare", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-a-c"]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"), enemyLoot("common", null, "Nothing"),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "rpgclassics-bestiary-a-c"]), sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-a-c"]),
    ],
    facts: [
      sourcedFact("type", "Bug", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-weakness", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-resistance", "None listed", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      sourcedFact("status-vulnerability", "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-b"]),
      enemyFact("attack", "Fira and Charge", "The Enemy List describes both as dealing heavy damage."),
      sourcedFact("attack", "Hit", [enemyListSourceId, "ffsky-monster-encyclopedia-b"], "A physical attack."),
    ],
    blueMagic: [{ name: "Limit Glove", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [] }],
    strategies: [{ title: "Use Bug Killer and check Limit Glove", detail: "The Enemy List recommends Bug Killer against Blazer Beetle. Quina can learn Limit Glove with Eat if the skill is still missing, though Mandragora is an earlier teacher on the Lindblum Plateau.", sourceIds: mountainPathEnemySources }],
    routeObjectiveIds: [],
    notes: ["The Enemy List and RPGClassics agree on Blazer Beetle's six numeric stats, steal/drop items, card, and Limit Glove lesson; GameFAQs supplies the slot tiers and attack details. RPGClassics places Blazer Beetle on Banyano Shores and Pualei Plains, while the Disc II route lists it on Lucid Plains. The shoreline roster is not claimed as complete."],
  }, mountainPathChapterId, [...lucidPlainsEnemySources, "rpgclassics-bestiary-a-c"]),
  chapterBoss({
    id: "enemy.hilgigars",
    name: "Hilgigars",
    encounterIds: ["encounter.conde-petie-mountain-path.hilgigars"],
    stats: [
      ...crossCheckedStats([["level", 28], ["HP", 8106]], ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path", "ffwiki-hilgigars"]),
      ...crossCheckedStats([["MP", 908], ["EXP", 0], ["AP", 9], ["Gil", 2136]], ["gamefaqs-conde-petie-mountain-path-71891", "ffwiki-hilgigars"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.phoenix-down", ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path"]),
      sourcedLoot("uncommon", "game-item.mythril-fork", ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path"]),
      sourcedLoot("semi-rare", null, ["gamefaqs-conde-petie-mountain-path-71891"], "Nothing"),
      sourcedLoot("rare", "game-item.fairy-flute", ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path"]),
    ],
    drops: [
      sourcedLoot("always", "game-item.tent", ["gamefaqs-conde-petie-mountain-path-71891", "ffwiki-hilgigars"]),
      sourcedLoot("common", "game-item.elixir", ["gamefaqs-conde-petie-mountain-path-71891", "ffwiki-hilgigars"]),
      sourcedLoot("uncommon", "game-item.elixir", ["gamefaqs-conde-petie-mountain-path-71891", "ffwiki-hilgigars"]),
      sourcedLoot("rare", "game-item.elixir", ["gamefaqs-conde-petie-mountain-path-71891", "ffwiki-hilgigars"]),
    ],
    facts: [
      sourcedFact("type", "Human", ["gamefaqs-conde-petie-mountain-path-71891", "ffsky-monster-encyclopedia-h"]),
      sourcedFact("elemental-weakness", "None listed", ["gamefaqs-conde-petie-mountain-path-71891", "ffsky-monster-encyclopedia-h"]),
      sourcedFact("elemental-resistance", "None listed", ["gamefaqs-conde-petie-mountain-path-71891", "ffsky-monster-encyclopedia-h"]),
      sourcedFact("status-vulnerability", "Mini, Silence, and Slow", ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path"]),
      sourcedFact("attack", "Hiphop and Knockdown", ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path"], "Heavy physical attacks."),
      sourcedFact("attack", "Earthquake", ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path"], "Earth-elemental attack; Float can protect the party."),
      sourcedFact("attack", "Curaga", ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path"], "Self-healing spell that Silence can prevent."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Silence and Slow before attempting steals", detail: "Silence prevents Curaga and Slow reduces the boss's turns. Use Float to protect against Earthquake, and stop stealing if the party's survival is at risk.", sourceIds: ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path"] },
      { title: "Fairy Flute is the rare steal", detail: "The steal table lists Phoenix Down, Mythril Fork, and Fairy Flute; Jegged describes Fairy Flute as a very rare target. The item-type recovery routes are linked from the existing steal objective.", sourceIds: ["gamefaqs-conde-petie-mountain-path-71891", "jegged-conde-petie-mountain-path"] },
    ],
    preparationGuidance: hilgigarsPreparationGuidance,
    routeObjectiveIds: [hilgigarsStealsObjectiveId],
    notes: ["Final Fantasy Wiki independently corroborates all six core stats as well as GameFAQs' Always Tent and three Elixir drop slots. Jegged's prose instead names Phoenix Down and Elixir without assigning slots, so the published drop-table disagreement is retained; this entry does not turn the conflict into a guaranteed extra item."],
  }, mountainPathChapterId, [...hilgigarsPreparationSources, "gamerguides-conde-petie-mountain-path", "ffwiki-hilgigars"], [hilgigarsStealsMissableId], [hilgigarsStealsCutoffId]),
  {
    ...chapterEnemy({
      id: "enemy.friendly-yeti",
      name: "Friendly Yeti",
      encounterIds: ["encounter.conde-petie-mountain-path.friendly-yeti"],
      stats: [
        ...crossCheckedStats([["level", 6]], ["gamefaqs-monster-list-20490", "ffwiki-yeti"]),
        { field: "HP", value: 246, sourceIds: ["ffwiki-yeti", "drslice-friendly-yeti"], verification: "disputed" },
        { field: "HP", value: 65535, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" },
        { field: "MP", value: 265, sourceIds: ["gamefaqs-monster-list-20490", "ffwiki-yeti", "opatil-friendly-creature-stats"], verification: "disputed" }, { field: "MP", value: 65, sourceIds: ["drslice-friendly-yeti"], verification: "disputed" }, ...crossCheckedStats([["EXP", 0]], ["gamefaqs-monster-list-20490", "ffwiki-yeti"]),
        ...crossCheckedStats([["AP", 20]], ["gamefaqs-monster-list-20490", "rpgclassics-friendly-monsters"]),
        ...crossCheckedStats([["Gil", 0]], ["gamefaqs-monster-list-20490", "ffwiki-yeti"]),
      ],
      steals: [],
      drops: [],
      facts: [],
      blueMagic: [],
      strategies: [{ title: "Feed 2 Ore for the Friendly Creature reward", detail: "Give the friendly Yeti two Ore to receive 20 AP and an Elixir. This quest reward is kept in the strategy note rather than represented as a normal steal or battle drop.", sourceIds: friendlyYetiSources }],
      routeObjectiveIds: [mountainPathFriendlyYetiObjectiveId],
      notes: [
        "The older PlayStation Monster List marks the friendly form as Lucid Plains, Level 6, 265 MP, 20 AP, and no HP value. Its reward is distinct from the normal Yeti's combat table.",
        "HP is disputed: Final Fantasy Wiki and Drslice list 246 while OpaTil lists 65,535. MP is also disputed: GameFAQs, Final Fantasy Wiki, and OpaTil list 265 while Drslice lists 65. The exact 20 AP/two-Ore reward is cross-checked by the older Monster List and RPGClassics' Friendly Monsters table.",
      ],
    }, mountainPathChapterId, [...friendlyYetiSources, "rpgclassics-friendly-monsters", "ffwiki-yeti", "drslice-friendly-yeti", "opatil-friendly-creature-stats"]),
    kind: "friendly" as const,
    versionScope: "Older PAL PlayStation Friendly Creature reference; release and region parity have not been audited.",
    missableIds: [],
    cutoffIds: [],
  },
];

const pualeiPlainsFriendlyEnemyRecords: EnemyRecord[] = [
  {
    ...chapterEnemy({
      id: "enemy.friendly-nymph",
      name: "Friendly Nymph",
      encounterIds: ["encounter.journey-to-iifa-tree.friendly-nymph"],
      stats: [
        ...crossCheckedStats([["level", 9], ["MP", 344], ["EXP", 0], ["Gil", 0]], ["ffwiki-nymph", "cour89-friendly-nymph"]),
        { field: "HP", value: 463, sourceIds: ["ffwiki-nymph", "drslice-friendly-nymph"], verification: "disputed" }, { field: "HP", value: 65535, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" },
        ...crossCheckedStats([["AP", 30]], pualeiFriendlyNymphSources),
      ],
      steals: [],
      drops: [],
      facts: [],
      blueMagic: [],
      strategies: [{ title: "Give 3 Ore for the Friendly Creature reward", detail: "Feed the Friendly Nymph three Ore to receive 30 AP and an Emerald. Keep the Emerald for the later Friendly Jabberwock exchange; the reward is a quest event, not a normal battle drop.", sourceIds: pualeiFriendlyNymphSources }],
      routeObjectiveIds: [pualeiFriendlyNymphObjectiveId],
      notes: [
        "This forest-only non-hostile form is separate from the ordinary Nymph battle record. The route says greeting the Friendly Yeti changes the Nymph's dialogue but does not make that greeting a prerequisite.",
        "HP is disputed: Final Fantasy Wiki and Drslice list 463 while OpaTil lists 65,535; Cour89 leaves HP blank. Its 30-AP reward remains cross-checked by the dedicated GameFAQs route/Friendly Creature references and Jegged's Friendly Monsters guide.",
      ],
    }, pualeiPlainsChapterId, [...pualeiFriendlyNymphSources, "cour89-friendly-nymph", "ffwiki-nymph", "drslice-friendly-nymph", "opatil-friendly-creature-stats"]),

    kind: "friendly",
    versionScope: "PlayStation Friendly Creature route data; release and region parity have not been audited.",
  },
];

const gimmeCatEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.gimme-cat",
    name: "Gimme Cat",
    encounterIds: ["encounter.on-the-high-seas.gimme-cat-island-grass", "encounter.return-to-gaia.sacrobless-gimme-cat"],
    stats: crossCheckedStats([["level", 36], ["HP", 4683], ["MP", 1240], ["EXP", 4], ["AP", 3], ["Gil", 5000]], [enemyListSourceId, "ffwiki-gimme-cat"]),
    steals: [
      sourcedLoot("common", "game-item.echo-screen", [enemyListSourceId, "rpgclassics-bestiary-c-g", "opatil-steal-list"]),
      sourcedLoot("uncommon", "game-item.tent", [enemyListSourceId, "rpgclassics-bestiary-c-g", "opatil-steal-list"]),
      enemyLoot("semi-rare", null, "Nothing"),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "rpgclassics-bestiary-c-g", "opatil-steal-list"]),
    ],
    drops: [
      enemyLoot("always", null, "Nothing"),
      enemyLoot("common", null, "Nothing"),
      sourcedLoot("uncommon", "game-item.phoenix-down", [enemyListSourceId, "opatil-drop-list"]),
      sourcedLoot("rare", "game-item.ether", [enemyListSourceId, "opatil-drop-list"]),
    ],
    facts: [
      sourcedFact("type", "None", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("elemental-resistance", "All elements absorbed", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      sourcedFact("status-vulnerability", "Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", [enemyListSourceId, "ffsky-monster-encyclopedia-g"]),
      enemyFact("attack", "Meow! I'm Mad!", "A physical attack whose damage can vary widely."),
    ],
    blueMagic: [{ name: "Auto-Life", command: "Eat", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"], objectiveIds: [lostContinentBlueMagicObjectiveId] }],
    strategies: [
      { title: "Do not give it a Diamond", detail: "Gimme Cat asks for a Diamond, but the enemy reference says giving one has no reward. This hostile battle is not a Friendly Creature exchange.", sourceIds: [enemyListSourceId, "gamefaqs-on-the-high-seas-71891"] },
      { title: "Use non-elemental damage", detail: "Gimme Cat absorbs all elements. The GameFAQs enemy reference recommends non-elemental attacks and notes that it yields 5,000 Gil when defeated.", sourceIds: [enemyListSourceId, "cour89-gimme-cat", "ffwiki-gimme-cat"] },
      { title: "Eat for Auto-Life", detail: "If Quina is in the active party and still needs Auto-Life, use Eat on a weakened Gimme Cat.", sourceIds: [enemyListSourceId, "gamefaqs-abilities-71891"] },
      { title: "Follow the attack-stance cue", detail: "The Disc III route warns that attacking too early may draw a Comet counter; wait for the reported stance change. Release-specific behavior remains unverified.", sourceIds: ["gamefaqs-on-the-high-seas-71891", "jegged-blue-narciss", "ffwiki-gimme-cat"] },
    ],
    routeObjectiveIds: [lostContinentBlueMagicObjectiveId],
    notes: [
      "GameFAQs lists the enemy under Daguerreo-area enemies; its Disc III route reports grass near Lanar Island/Salvage Archipelago, and RPGClassics lists Sacrobless Island. These broad location descriptions do not identify an exact encounter tile or complete local roster.",
      "GameFAQs and Opa-Til list Phoenix Down and Ether as drops. RPGClassics lists the three steal item identities but marks Gimme Cat's drops N/A; the drop-table conflict remains explicit.",
      "GameFAQs also lists the Gimme Cat card. The Diamond request does not make this a Friendly Creature; the normal Friendly Creature records remain separate.",
      "Final Fantasy Wiki independently corroborates all six core stats.",
    ],
  }, lanarMarshChapterId, [...gimmeCatSources, "ffwiki-gimme-cat"]),
];

const disc4WorldMapEncounterIdsByEnemy = new Map<string, string[]>();
for (const encounter of disc4WorldMapEncounters) {
  for (const { enemyId } of encounter.formation) {
    disc4WorldMapEncounterIdsByEnemy.set(enemyId, [...(disc4WorldMapEncounterIdsByEnemy.get(enemyId) ?? []), encounter.id]);
  }
}

const disc3MistContinentEncounterIdsByEnemy = new Map<string, string[]>();
for (const encounter of disc3MistContinentEncounters) {
  for (const { enemyId } of encounter.formation) {
    disc3MistContinentEncounterIdsByEnemy.set(enemyId, [...(disc3MistContinentEncounterIdsByEnemy.get(enemyId) ?? []), encounter.id]);
  }
}

const disc12MistContinentEncounterIdsByEnemy = new Map<string, string[]>();
for (const encounter of disc12MistContinentEncounters) {
  for (const { enemyId } of encounter.formation) {
    disc12MistContinentEncounterIdsByEnemy.set(enemyId, [...(disc12MistContinentEncounterIdsByEnemy.get(enemyId) ?? []), encounter.id]);
  }
}

const disc4MistContinentEncounterIdsByEnemy = new Map<string, string[]>();
for (const encounter of disc4MistContinentEncounters) {
  for (const { enemyId } of encounter.formation) {
    disc4MistContinentEncounterIdsByEnemy.set(enemyId, [...(disc4MistContinentEncounterIdsByEnemy.get(enemyId) ?? []), encounter.id]);
  }
}

const disc3MistContinentEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.garuda",
    name: "Garuda",
    encounterIds: [],
    stats: crossCheckedStats([["level", 35], ["HP", 3521], ["MP", 1216], ["EXP", 6933], ["Gil", 1279]], ["gamefaqs-monster-list-20490", "rpgclassics-bestiary-c-g"]),
    steals: [
      sourcedLoot("common", "game-item.ore", garudaLootSources),
      sourcedLoot("uncommon", "game-item.hi-potion", garudaLootSources),
      sourcedLoot("semi-rare", "game-item.ether", garudaLootSources),
      sourcedLoot("rare", "game-item.phoenix-pinion", garudaLootSources),
    ],
    drops: [
      sourcedLoot("always", null, garudaLootSources, "Nothing"),
      sourcedLoot("common", "game-item.ore", garudaLootSources),
      sourcedLoot("uncommon", "game-item.phoenix-down", garudaLootSources),
      sourcedLoot("rare", "game-item.ether", garudaLootSources),
    ],
    facts: [
      sourcedFact("type", "Aerial", garudaSources),
      sourcedFact("elemental-weakness", "Wind and Shadow", garudaSources),
      sourcedFact("elemental-resistance", "Earth nullified; Holy damage halved", garudaSources),
      sourcedFact("attack", "Firaga", garudaSources),
      sourcedFact("attack", "Aerial Slash", garudaSources),
      sourcedFact("attack", "Stop", garudaSources),
      sourcedFact("attack", "Maelstrom", garudaSources, "Reduces one target's HP to 1–10."),
    ],
    blueMagic: [{ name: "White Wind", command: "Eat", sourceIds: garudaSources, objectiveIds: [] }],
    strategies: [{ title: "Separate the hostile and Friendly Garuda entries", detail: "The ordinary Garuda is a battle and Quina's White Wind teacher. The nearby Friendly Creature is a separate non-hostile quest encounter that accepts a Lapis Lazuli for a Diamond and 40 AP.", sourceIds: garudaSources }],
    routeObjectiveIds: [],
    notes: [
      "GameFAQs and RPGClassics agree on Level 35, 3,521 HP, 1,216 MP, 6,933 EXP, and 1,279 Gil. GameFAQs gives AP as a 2–3 range, which this single-value stat field does not represent.",
      "The detailed GameFAQs [Mst2] and [Mst3] maps place hostile Garuda at Popos Heights. RPGClassics lists Esto Gaza and Oeilvert but omits Popos Heights; the location conflict remains source-specific.",
      "GameFAQs lists a Gimme Cat card; this profile records item loot separately and does not convert the card into a drop slot. Friendly Garuda has its own record.",
    ],
  }, aerialExplorationChapterId, garudaSources),
  {
    ...chapterEnemy({
      id: "enemy.friendly-mu",
      name: "Friendly Mu",
      encounterIds: ["encounter.nolrich-heights.friendly-mu"],
      stats: [
        ...crossCheckedStats([["level", 2]], ["gamefaqs-monster-list-20490", "ffwiki-mu"]),
        { field: "HP", value: 78, sourceIds: ["ffwiki-mu", "drslice-friendly-mu"], verification: "disputed" }, { field: "HP", value: 0, sourceIds: ["jinsoku-friendly-mu"], verification: "disputed" }, { field: "HP", value: 65535, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" },
        { field: "MP", value: 186, sourceIds: ["gamefaqs-monster-list-20490", "ffwiki-mu", "cour89-friendly-mu", "opatil-friendly-creature-stats", "drslice-friendly-mu"], verification: "disputed" }, { field: "MP", value: 265, sourceIds: ["jinsoku-friendly-mu"], verification: "disputed" }, ...crossCheckedStats([["EXP", 0]], ["gamefaqs-monster-list-20490", "ffwiki-mu"]),
        ...crossCheckedStats([["AP", 10]], ["gamefaqs-monster-list-20490", "rpgclassics-friendly-monsters"]),
        ...crossCheckedStats([["Gil", 0]], ["gamefaqs-monster-list-20490", "ffwiki-mu"]),
      ],
      steals: [],
      drops: [],
      facts: [],
      blueMagic: [],
      strategies: [{ title: "Give one Ore for its quest reward", detail: "The non-hostile Friendly Creature accepts one Ore and rewards a Potion and 10 AP. This interaction is separate from the ordinary Mu battle table.", sourceIds: friendlyMuSources }],
      routeObjectiveIds: [friendlyCreatureObjectiveIdsByEnemyId["enemy.friendly-mu"]],
      notes: [
        "The PAL Monster List gives Level 2, 186 MP, 10 AP, and no HP value. It lists the Friendly Mu at Nolrich Heights on Disc III; the original route places the first optional meeting between the Ice Cavern and Dali.",
        "HP is disputed: Final Fantasy Wiki and Drslice list 78, Jinsoku lists 0, and OpaTil lists 65,535; Cour89 leaves HP blank. MP is also disputed: GameFAQs Monster List, Final Fantasy Wiki, Cour89, OpaTil, and Drslice list 186 while Jinsoku lists 265. The exact 10 AP/Ore reward is cross-checked by the older Monster List and RPGClassics' Friendly Monsters table.",
      ],
    }, iceCavernChapterId, [...friendlyMuSources, "rpgclassics-friendly-monsters", "cour89-friendly-mu", "jinsoku-friendly-mu", "opatil-friendly-creature-stats", "drslice-friendly-mu", "ffwiki-mu"]),

    kind: "friendly",
    versionScope: "Original PlayStation Friendly Creature route data; release and region parity have not been audited.",
  },
  {
    ...chapterEnemy({
      id: "enemy.friendly-ghost",
      name: "Friendly Ghost",
      encounterIds: ["encounter.bentini-heights.friendly-ghost"],
      stats: [
        ...crossCheckedStats([["level", 8]], ["gamefaqs-monster-list-20490", "ffwiki-ghost"]),
        { field: "HP", value: 347, sourceIds: ["ffwiki-ghost", "drslice-friendly-ghost"], verification: "disputed" },
        { field: "HP", value: 65535, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" },
        ...crossCheckedStats([["MP", 293], ["EXP", 0]], ["gamefaqs-monster-list-20490", "ffwiki-ghost"]),
        ...crossCheckedStats([["AP", 10]], ["gamefaqs-monster-list-20490", "rpgclassics-friendly-monsters"]),
        ...crossCheckedStats([["Gil", 0]], ["gamefaqs-monster-list-20490", "ffwiki-ghost"]),
      ],
      steals: [],
      drops: [],
      facts: [],
      blueMagic: [],
      strategies: [{ title: "Give one Ore for its quest reward", detail: "The non-hostile Friendly Creature accepts one Ore and rewards a Hi-Potion and 10 AP. This interaction is separate from the ordinary Ghost battle table.", sourceIds: friendlyGhostSources }],
      routeObjectiveIds: [friendlyCreatureObjectiveIdsByEnemyId["enemy.friendly-ghost"]],
      notes: [
        "The PAL Monster List gives Level 8, 293 MP, 10 AP, and no HP value. It lists the Friendly Ghost in Bentini Heights; the Disc III map also places it in Bohden Heights.",
        "HP is disputed: Final Fantasy Wiki and Drslice list 347 while OpaTil lists 65,535. The exact 10 AP/Ore reward is cross-checked by the older Monster List and RPGClassics' Friendly Monsters table; no ordinary loot is modeled.",
      ],
    }, summitStationChapterId, [...friendlyGhostSources, "rpgclassics-friendly-monsters", "opatil-friendly-creature-stats", "ffwiki-ghost", "drslice-friendly-ghost"]),

    kind: "friendly",
    versionScope: "Original PlayStation Friendly Creature route data; release and region parity have not been audited.",
  },
  {
    ...chapterEnemy({
      id: "enemy.friendly-garuda",
      name: "Friendly Garuda",
      encounterIds: [],
      stats: [
        ...crossCheckedStats([["level", 42], ["MP", 1570], ["EXP", 0], ["Gil", 0]], ["gamefaqs-monster-list-20490", "ffwiki-garuda-ix"]),
        ...crossCheckedStats([["AP", 40]], ["gamefaqs-monster-list-20490", "rpgclassics-friendly-monsters"]),
        { field: "HP", value: 6583, sourceIds: ["rpgclassics-bestiary-c-g", "ffwiki-garuda-ix", "drslice-friendly-garuda"], verification: "disputed" }, { field: "HP", value: 65535, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" },
      ],
      steals: [],
      drops: [],
      facts: [],
      blueMagic: [],
      strategies: [{ title: "Give a Lapis Lazuli and keep the Diamond", detail: "Friendly Garuda rewards a Diamond and 40 AP for a Lapis Lazuli. Reserve the Diamond for Friendly Yan; do not confuse this exchange with the ordinary Garuda battle.", sourceIds: friendlyGarudaSources }],
      routeObjectiveIds: [friendlyCreatureObjectiveIdsByEnemyId["enemy.friendly-garuda"]],
      notes: ["The PAL Monster List gives Level 42, 1,570 MP, and 40 AP but prints HP as blank. RPGClassics' friendly reward table independently corroborates the exact 40 AP/Lapis Lazuli exchange; RPGClassics' bestiary, Final Fantasy Wiki, and Drslice corroborate 6,583 HP, while OpaTil lists 65,535. Both HP claims remain disputed and no ordinary loot or release behavior is inferred."],
    }, aerialExplorationChapterId, [...friendlyGarudaSources, "rpgclassics-friendly-monsters", "ffwiki-garuda-ix", "opatil-friendly-creature-stats", "drslice-friendly-garuda"]),
    kind: "friendly",
    versionScope: "Original PlayStation Friendly Creature route data; release and region parity have not been audited.",
  },
];

type MirrorEnemySpec = {
  id: string;
  name: string;
  sourceId: string;
  cour89SourceId: string;
  steals: readonly (readonly [EnemyTableSlot, string | null])[];
  drops: readonly (readonly [EnemyTableSlot, string | null])[];
  laterOnly?: boolean;
};

const mirrorEnemySpecs: readonly MirrorEnemySpec[] = [
  { id: "enemy.zidane-mirror", name: "Zidane (Mirror)", sourceId: "ffwiki-zidane-mirror", cour89SourceId: "cour89-zidane-mirror", steals: [["common", "game-item.soft"], ["uncommon", "game-item.amethyst"], ["semi-rare", null], ["rare", null]], drops: [["always", "game-item.phoenix-down"], ["common", "game-item.amethyst"], ["uncommon", "game-item.amethyst"], ["rare", "game-item.phoenix-down"]] },
  { id: "enemy.dagger-mirror", name: "Dagger (Mirror)", sourceId: "ffwiki-dagger-mirror", cour89SourceId: "cour89-dagger-mirror", laterOnly: true, steals: [["common", "game-item.soft"], ["uncommon", "game-item.lapis-lazuli"], ["semi-rare", null], ["rare", "game-item.ether"]], drops: [["always", null], ["common", "game-item.lapis-lazuli"], ["uncommon", "game-item.hi-potion"], ["rare", "game-item.phoenix-down"]] },
  { id: "enemy.vivi-mirror", name: "Vivi (Mirror)", sourceId: "ffwiki-vivi-mirror", cour89SourceId: "cour89-vivi-mirror", steals: [["common", "game-item.hi-potion"], ["uncommon", "game-item.peridot"], ["semi-rare", "game-item.phoenix-pinion"], ["rare", null]], drops: [["always", "game-item.hi-potion"], ["common", "game-item.peridot"], ["uncommon", "game-item.phoenix-down"], ["rare", "game-item.phoenix-down"]] },
  { id: "enemy.steiner-mirror", name: "Steiner (Mirror)", sourceId: "ffwiki-steiner-mirror", cour89SourceId: "cour89-steiner-mirror", steals: [["common", "game-item.soft"], ["uncommon", "game-item.lapis-lazuli"], ["semi-rare", null], ["rare", null]], drops: [["always", null], ["common", "game-item.lapis-lazuli"], ["uncommon", "game-item.hi-potion"], ["rare", "game-item.phoenix-down"]] },
  { id: "enemy.freya-mirror", name: "Freya (Mirror)", sourceId: "ffwiki-freya-mirror", cour89SourceId: "cour89-freya-mirror", steals: [["common", "game-item.soft"], ["uncommon", "game-item.opal"], ["semi-rare", "game-item.phoenix-pinion"], ["rare", null]], drops: [["always", "game-item.hi-potion"], ["common", "game-item.opal"], ["uncommon", "game-item.hi-potion"], ["rare", "game-item.phoenix-down"]] },
  { id: "enemy.quina-mirror", name: "Quina (Mirror)", sourceId: "ffwiki-quina-mirror", cour89SourceId: "cour89-quina-mirror", steals: [["common", "game-item.soft"], ["uncommon", "game-item.peridot"], ["semi-rare", null], ["rare", null]], drops: [["always", "game-item.phoenix-down"], ["common", "game-item.peridot"], ["uncommon", "game-item.phoenix-down"], ["rare", "game-item.phoenix-down"]] },
  { id: "enemy.eiko-mirror", name: "Eiko (Mirror)", sourceId: "ffwiki-eiko-mirror", cour89SourceId: "cour89-eiko-mirror", steals: [["common", "game-item.soft"], ["uncommon", "game-item.sapphire"], ["semi-rare", null], ["rare", "game-item.ether"]], drops: [["always", null], ["common", "game-item.sapphire"], ["uncommon", "game-item.hi-potion"], ["rare", "game-item.phoenix-down"]] },
  { id: "enemy.amarant-mirror", name: "Amarant (Mirror)", sourceId: "ffwiki-amarant-mirror", cour89SourceId: "cour89-amarant-mirror", steals: [["common", "game-item.soft"], ["uncommon", "game-item.topaz"], ["semi-rare", null], ["rare", "game-item.phoenix-pinion"]], drops: [["always", null], ["common", "game-item.topaz"], ["uncommon", "game-item.hi-potion"], ["rare", "game-item.phoenix-down"]] },
];
const peridotMirrorEnemyIds = new Set(["enemy.vivi-mirror", "enemy.quina-mirror"]);

const targetMirrorEnemyRecords: EnemyRecord[] = mirrorEnemySpecs.map((spec) => ({
  ...chapterEnemy({
    id: spec.id,
    name: spec.name,
    encounterIds: ["encounter.oeilvert.epitaph-pool"],
    stats: crossCheckedStats([["level", 32], ["HP", 1867], ["MP", 1066], ["EXP", 9913], ["Gil", 2218]], [spec.sourceId, spec.cour89SourceId]),
    steals: spec.steals.map(([slot, itemId]) => sourcedLoot(slot, itemId, itemId === "game-item.peridot" && peridotMirrorEnemyIds.has(spec.id) ? [spec.sourceId, spec.cour89SourceId, "gamefaqs-enemy-list-71891", "cavesofnarshe-peridot"] : [spec.sourceId, spec.cour89SourceId], itemId ? undefined : "Nothing")),
    drops: spec.drops.map(([slot, itemId]) => sourcedLoot(slot, itemId, itemId === "game-item.peridot" && peridotMirrorEnemyIds.has(spec.id) ? [spec.sourceId, spec.cour89SourceId, "gamefaqs-enemy-list-71891", "cavesofnarshe-peridot"] : [spec.sourceId, spec.cour89SourceId], itemId ? undefined : "Nothing")),
    facts: [
      sourcedFact("type", "Humanoid", [spec.sourceId, spec.cour89SourceId]),
      sourcedFact("elemental-weakness", "Holy", [spec.sourceId, spec.cour89SourceId]),
      sourcedFact("elemental-resistance", "Shadow (half damage)", [spec.sourceId, "ffsky-monster-encyclopedia-e"]),
      sourcedFact("status-vulnerability", "Petrify, Venom, Silence, Darkness, Trouble, Zombie, Death, Stop, Poison, Sleep, Slow, Float, Heat, Freeze, Vanish, Doom, Mini, and Gradual Petrify (immune to Virus, Confuse, Berserk, and Auto-Life)", [spec.sourceId, "cavesofnarshe-enemies"]),
      sourcedFact("attack", `Character declaration targeting ${spec.name.replace(" (Mirror)", "")}`, [spec.sourceId, spec.cour89SourceId], "Deals 9,999 damage to the matching real party character; against other characters it is an ordinary physical attack."),
    ],
    blueMagic: [],
    strategies: [{ title: "Destroy the mirror before it acts", detail: "Target the summoned mirror immediately. Iai Strike can defeat it in one blow, and Man Eater increases physical damage against its Humanoid type. The form's item slots are conditional on Epitaph summoning this character.", sourceIds: [spec.sourceId] }],
    routeObjectiveIds: ["disc-3.forgotten-continent.oeilvert-treasures"],
    notes: [
      `Final Fantasy Wiki and Cour89 corroborate all five modeled core stats and all eight ordered loot slots (Cour89 lists 0 AP while Final Fantasy Wiki leaves AP blank, so no scalar AP is modeled).${peridotMirrorEnemyIds.has(spec.id) ? " GameFAQs Enemy List and Caves of Narshe also corroborate Peridot item identity." : ""}${spec.laterOnly ? " Both Final Fantasy Wiki and Cour89 report that this Dagger form appears only on a later Hilda Garde III return (after Dagger cuts her hair), not during the first Oeilvert visit." : ""}`,
    ],
  }, forgottenContinentChapterId, ["ffwiki-epitaph", spec.sourceId, spec.cour89SourceId, ...(peridotMirrorEnemyIds.has(spec.id) ? ["gamefaqs-enemy-list-71891", "cavesofnarshe-peridot"] : [])]),
}));

const targetEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.type-c", name: "Type C", encounterIds: ["encounter.return-to-alexandria.type-c-escape"],
    stats: [...crossCheckedStats([["level", 13], ["HP", 623], ["MP", 447]], ["ffwiki-type-c", "gamefaqs-return-to-alexandria-71891", "cour89-type-c"]), ...crossCheckedStats([["EXP", 629], ["Gil", 336]], ["ffwiki-type-c", "game8-type-c", "cour89-type-c"])],
    steals: [sourcedLoot("common", "game-item.potion", ["ffwiki-type-c", "cour89-type-c"]), sourcedLoot("uncommon", "game-item.tent", ["ffwiki-type-c", "cour89-type-c"]), sourcedLoot("semi-rare", null, ["ffwiki-type-c", "cour89-type-c"], "Nothing"), sourcedLoot("rare", null, ["ffwiki-type-c", "cour89-type-c"], "Nothing")],
    drops: [sourcedLoot("always", null, ["ffwiki-type-c", "cour89-type-c"], "Nothing"), sourcedLoot("common", "game-item.hi-potion", ["ffwiki-type-c", "cour89-type-c"]), sourcedLoot("uncommon", "game-item.echo-screen", ["ffwiki-type-c", "cour89-type-c"]), sourcedLoot("rare", "game-item.ether", ["ffwiki-type-c", "cour89-type-c"])],
    facts: [
      sourcedFact("type", "Humanoid", ["ffwiki-type-c", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-weakness", "None listed", ["ffwiki-type-c", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-resistance", "None listed (Healing is absorbed)", ["ffwiki-type-c"]),
      sourcedFact("status-vulnerability", "Petrify, Venom, Silence, Darkness, Trouble, Zombie, Death, Confuse, Berserk, Stop, Poison, Sleep, Slow, Float, Heat, Freeze, Vanish, Doom, Mini, and Gradual Petrify (immune to Virus and Auto-Life)", ["ffwiki-type-c", "cavesofnarshe-enemies"]),
      sourcedFact("attack", "Strike, Fira, Blizzara, and Thundara", ["ffwiki-type-c", "ffsky-monster-encyclopedia-t"]),
    ],
    blueMagic: [],
    strategies: [{ title: "Silence the black mage doll", detail: "Type C's Fira, Blizzara, and Thundara are second-level spells. Silence is an effective answer; Mage Masher with Add Status can inflict it, while Man Eater improves physical damage against its Humanoid type.", sourceIds: ["ffwiki-type-c"] }],
    routeObjectiveIds: [],
    notes: ["GameFAQs, Game8, Final Fantasy Wiki, and Cour89 corroborate all five modeled core stats, and Final Fantasy Wiki and Cour89 corroborate all eight ordered steal/drop slots and the 1–3 AP range (not collapsed to a scalar). Alexandria Castle escape formation rates and exact counts are not inferred."],
  }, returnToAlexandriaChapterId, ["gamefaqs-return-to-alexandria-71891", "game8-type-c", "jegged-return-to-alexandria-castle", "ffwiki-type-c", "cour89-type-c"]),


  chapterEnemy({
    id: "enemy.epitaph", name: "Epitaph", encounterIds: ["encounter.oeilvert.epitaph-pool"],
    stats: crossCheckedStats([["level", 32], ["HP", 3732], ["MP", 300], ["EXP", 0], ["Gil", 0]], ["ffwiki-epitaph", "jegged-bestiary-epitaph", "cour89-epitaph"]),
    steals: [sourcedLoot("common", "game-item.phoenix-down", ["ffwiki-epitaph", "cour89-epitaph"]), sourcedLoot("uncommon", "game-item.soft", ["ffwiki-epitaph", "cour89-epitaph"]), sourcedLoot("semi-rare", null, ["ffwiki-epitaph", "cour89-epitaph"], "Nothing"), sourcedLoot("rare", null, ["ffwiki-epitaph", "cour89-epitaph"], "Nothing")],
    drops: [sourcedLoot("always", "game-item.hi-potion", ["ffwiki-epitaph", "cour89-epitaph"]), sourcedLoot("common", "game-item.opal", ["ffwiki-epitaph", "cour89-epitaph"]), sourcedLoot("uncommon", "game-item.phoenix-down", ["ffwiki-epitaph", "cour89-epitaph"]), sourcedLoot("rare", "game-item.phoenix-down", ["ffwiki-epitaph", "cour89-epitaph"])],
    facts: [
      sourcedFact("type", "Stone", ["ffwiki-epitaph", "ffsky-monster-encyclopedia-e"]),
      sourcedFact("elemental-weakness", "None listed", ["ffwiki-epitaph", "ffsky-monster-encyclopedia-e"]),
      sourcedFact("elemental-resistance", "None listed (Healing is absorbed)", ["ffwiki-epitaph"]),
      sourcedFact("status-vulnerability", "Silence, Darkness, Death, Sleep, and Slow (defeated instantly by Soft; immune to Petrify, Venom, Virus, Trouble, Zombie, Confuse, Berserk, Stop, Auto-Life, Poison, Regen, Float, Heat, Freeze, Vanish, Doom, Mini, and Gradual Petrify)", ["ffwiki-epitaph", "cavesofnarshe-enemies", "jegged-oeilvert"]),
      sourcedFact("attack", "Mirror and Petrify", ["ffwiki-epitaph", "gamefaqs-forgotten-continent-71891"], "Mirror creates character copies; a copy of a party character can deal 9,999 damage to that character."),
    ],
    blueMagic: [{ name: "Angel's Snack", command: "Eat", sourceIds: ["ffwiki-epitaph", "cour89-epitaph"], objectiveIds: ["disc-3.forgotten-continent.blue-magic-recovery"] }],
    strategies: [{ title: "Use Soft or destroy the mirrors quickly", detail: "A Soft defeats Epitaph immediately but yields AP rather than EXP. Otherwise use Stone Killer and Man Eater, and attack a Mirror as soon as it appears to prevent the 9,999-damage copy from acting.", sourceIds: ["ffwiki-epitaph", "gamefaqs-forgotten-continent-71891", "jegged-oeilvert"] }],
    routeObjectiveIds: ["disc-3.forgotten-continent.oeilvert-treasures"],
    notes: ["Jegged, Final Fantasy Wiki, and Cour89 corroborate Level 32, 3,732 HP, 300 MP, 0 EXP, and 0 Gil, and Final Fantasy Wiki and Cour89 corroborate Angel's Snack Eat and all eight ordered steal/drop slots. Jegged and Cour89 list 2 AP while Final Fantasy Wiki's inspected stat box is blank, so the discrepancy is retained without adding a scalar AP claim. Oeilvert's anti-magic seal, Soft shortcut, and 9,999-damage mirror warning are corroborated across route sources."],
  }, forgottenContinentChapterId, ["gamefaqs-forgotten-continent-71891", "jegged-oeilvert", "jegged-bestiary-epitaph", "ffwiki-epitaph", "cour89-epitaph"]),
  chapterEnemy({
    id: "enemy.yan", name: "Yan (normal)", encounterIds: ["encounter.aerial-exploration.vile-island-yan-pool"],
    stats: crossCheckedStats([["level", 72], ["HP", 19465], ["MP", 3378], ["EXP", 42673], ["Gil", 2218]], ["ffwiki-yan", "jegged-bestiary-yan", "cour89-yan"]),
    steals: [sourcedLoot("common", "game-item.ore", ["ffwiki-yan", "cour89-yan"]), sourcedLoot("uncommon", null, ["ffwiki-yan", "cour89-yan"], "Nothing"), sourcedLoot("semi-rare", null, ["ffwiki-yan", "cour89-yan"], "Nothing"), sourcedLoot("rare", "game-item.elixir", ["ffwiki-yan", "cour89-yan"])],
    drops: [sourcedLoot("always", "game-item.phoenix-down", ["ffwiki-yan", "cour89-yan"]), sourcedLoot("common", "game-item.hi-potion", ["ffwiki-yan", "cour89-yan"]), sourcedLoot("uncommon", "game-item.ether", ["ffwiki-yan", "cour89-yan"]), sourcedLoot("rare", null, ["ffwiki-yan", "cour89-yan"], "Nothing")],
    facts: [
      sourcedFact("type", "None listed", ["ffwiki-yan", "ffsky-monster-encyclopedia-y"]),
      sourcedFact("elemental-weakness", "Shadow", ["ffwiki-yan", "ffsky-monster-encyclopedia-y"]),
      sourcedFact("elemental-resistance", "Holy (half damage); Healing is absorbed", ["ffwiki-yan"]),
      sourcedFact("status-vulnerability", "Petrify, Venom, Darkness, Trouble, Zombie, Death, Stop, Poison, Sleep, Slow, Float, Heat, Freeze, Doom, Mini, and Gradual Petrify (immune to Virus, Silence, Confuse, Berserk, Auto-Life, and Vanish)", ["ffwiki-yan", "cavesofnarshe-enemies"]),
      sourcedFact("attack", "Snort, Comet, Aera, Float, and Virus Powder", ["ffwiki-yan", "gamefaqs-aerial-exploration-71891"], "Snort can eject a party member; Comet deals heavy single-target damage; Virus prevents EXP/AP gain."),
    ],
    blueMagic: [{ name: "Auto-Life", command: "Eat", sourceIds: ["ffwiki-yan", "cour89-yan"], objectiveIds: ["disc-3.aerial-exploration.friendly-yan"] }],
    strategies: [{ title: "Put Yans to sleep before attacking", detail: "Quina's Night can sleep Yans, but the party should equip Insomniac. Sleep prevents counterattacks while instant-death or concentrated damage is attempted; normal groups can contain up to three Yans.", sourceIds: ["ffwiki-yan", "gamefaqs-aerial-exploration-71891"] }],
    routeObjectiveIds: [],
    notes: ["Jegged, Final Fantasy Wiki, and Cour89 corroborate Level 72, 19,465 HP, 3,378 MP, 42,673 EXP, and 2,218 Gil for hostile Yan, and Final Fantasy Wiki and Cour89 corroborate Auto-Life Eat, all eight ordered steal/drop slots, and the 2–4 AP formation range (not collapsed to a scalar). This hostile form is distinct from Friendly Yan."],
  }, aerialExplorationChapterId, ["gamefaqs-aerial-exploration-71891", "ffwiki-yan", "jegged-bestiary-yan", "cour89-yan"]),
  {
    ...chapterEnemy({
      id: "enemy.friendly-yan", name: "Friendly Yan", encounterIds: ["encounter.aerial-exploration.vile-island-friendly-yan"],
      stats: [
        ...crossCheckedStats([["level", 61], ["MP", 2588], ["EXP", 0], ["Gil", 0]], ["ffwiki-yan", "cour89-friendly-yan", "jinsoku-friendly-yan"]),
        { field: "HP", value: 65535, sourceIds: ["ffwiki-yan", "opatil-friendly-creature-stats"], verification: "disputed" }, { field: "HP", value: 13486, sourceIds: ["drslice-friendly-yan", "cavesofnarshe-friendly-enemies"], verification: "disputed" }, { field: "HP", value: 0, sourceIds: ["jinsoku-friendly-yan"], verification: "disputed" },
        ...crossCheckedStats([["AP", 50]], ["gamefaqs-friendly-creatures-71891", "jegged-friendly-monsters", "ffwiki-yan"]),
      ],
      steals: [],
      drops: [],
      facts: [
        sourcedFact("type", "Heavy", ["ffwiki-yan"]),
        sourcedFact("elemental-weakness", "Shadow", ["ffwiki-yan", "ffsky-monster-encyclopedia-y"]),
        sourcedFact("elemental-resistance", "Holy (half damage); Healing is absorbed", ["ffwiki-yan"]),
        sourcedFact("attack", "Give me an item, Escape, and BAAAHHH!!!", ["ffwiki-yan", "ffsky-monster-encyclopedia-y"]),
      ],
      blueMagic: [],
      strategies: [{ title: "Give the Diamond for the Friendly Creatures reward", detail: "After the other eight Friendly Creatures, give Friendly Yan the Diamond on Vile Island for the documented Rosetta Ring and 50 AP reward. This quest exchange is separate from the optional hostile KO behavior described by the wiki.", sourceIds: ["gamefaqs-friendly-creatures-71891", "jegged-friendly-monsters", "ffwiki-yan"] }],
      routeObjectiveIds: ["disc-3.aerial-exploration.friendly-yan"],
      notes: ["Cour89 and Jinsoku independently corroborate Friendly Yan Level 61, 2,588 MP, 0 EXP, and 0 Gil. HP is disputed: Final Fantasy Wiki and OpaTil list 65,535, Drslice and Caves of Narshe list 13,486, Jinsoku lists 0, and Cour89 leaves the field blank. Friendly Yan remains a non-hostile quest form with no hostile loot slots. The Rosetta Ring gift path is not conflated with a KO drop."],
    }, aerialExplorationChapterId, ["gamefaqs-friendly-creatures-71891", "gamefaqs-aerial-exploration-71891", "jegged-friendly-monsters", "cour89-friendly-yan", "jinsoku-friendly-yan", "ffwiki-yan", "opatil-friendly-creature-stats", "drslice-friendly-yan"]),

    kind: "friendly",
    versionScope: "Original PlayStation Friendly Creature quest data; release and region parity have not been audited.",
  },
  chapterEnemy({
    id: "enemy.ring-leader", name: "Ring Leader", encounterIds: ["encounter.portal-to-another-world.ring-leader-pool"],
    stats: [...crossCheckedStats([["level", 51], ["HP", 9569]], ["ffwiki-ring-leader", "jegged-bestiary-ring-leader", "cour89-ring-leader"]), ...crossCheckedStats([["MP", 2030], ["EXP", 18816], ["Gil", 1868]], ["ffwiki-ring-leader", "ign-ring-leader", "cour89-ring-leader"])],
    steals: [sourcedLoot("common", "game-item.echo-screen", ["ffwiki-ring-leader", "cour89-ring-leader"]), sourcedLoot("uncommon", "game-item.vaccine", ["ffwiki-ring-leader", "cour89-ring-leader"]), sourcedLoot("semi-rare", null, ["ffwiki-ring-leader", "cour89-ring-leader"], "Nothing"), sourcedLoot("rare", null, ["ffwiki-ring-leader", "cour89-ring-leader"], "Nothing")],
    drops: [sourcedLoot("always", null, ["ffwiki-ring-leader", "cour89-ring-leader"], "Nothing"), sourcedLoot("common", "game-item.amethyst", ["ffwiki-ring-leader", "cour89-ring-leader"]), sourcedLoot("uncommon", "game-item.eye-drops", ["ffwiki-ring-leader", "cour89-ring-leader"]), sourcedLoot("rare", null, ["ffwiki-ring-leader", "cour89-ring-leader"], "Nothing")],
    facts: [
      sourcedFact("type", "Demon and Aerial", ["ffwiki-ring-leader", "ffsky-monster-encyclopedia-r"]),
      sourcedFact("elemental-weakness", "Wind", ["ffwiki-ring-leader", "ffsky-monster-encyclopedia-r"]),
      sourcedFact("elemental-resistance", "Earth (nullifies); Healing is absorbed", ["ffwiki-ring-leader"]),
      sourcedFact("status-vulnerability", "Petrify, Venom, Silence, Darkness, Trouble, Zombie, Death, Stop, Poison, Sleep, Slow, Heat, Freeze, Vanish, Doom, Mini, and Gradual Petrify (immune to Virus, Confuse, Berserk, Auto-Life, and Float)", ["ffwiki-ring-leader", "cavesofnarshe-enemies"]),
      sourcedFact("attack", "Bio, Blind, Silence, Virus Powder, Osmose, and Reflect", ["ffwiki-ring-leader", "ffsky-monster-encyclopedia-r"], "Its counter can cast Osmose against magical attackers; Reflect may be used at the start."),
    ],
    blueMagic: [{ name: "Magic Hammer", command: "Eat", sourceIds: ["ffwiki-ring-leader", "cour89-ring-leader"], objectiveIds: ["disc-3.portal-to-another-world.pandemonium-blue-magic"] }],
    strategies: [{ title: "Prepare for Virus Powder and exploit Wind", detail: "Wind exploits Ring Leader's weakness while Earth is nullified. If Virus Powder inflicts Virus, the Vaccine in its Uncommon steal slot is the direct remedy; Quina can learn Magic Hammer with Eat.", sourceIds: ["ffwiki-ring-leader", "ffsky-monster-encyclopedia-r"] }],
    routeObjectiveIds: ["disc-3.portal-to-another-world.pandemonium-blue-magic"],
    notes: ["Jegged, IGN, Final Fantasy Wiki, and Cour89 corroborate all five modeled core stats, and Final Fantasy Wiki and Cour89 corroborate Magic Hammer Eat, all eight ordered steal/drop slots, and the 2–3 AP range (not collapsed to a scalar). Terra screen formations and encounter rates remain unspecified."],
  }, pandemoniumChapterId, ["gamefaqs-portal-to-another-world-71891", "jegged-four-shrines-terra", "jegged-bestiary-ring-leader", "ign-ring-leader", "ffwiki-ring-leader", "cour89-ring-leader", "ffsky-monster-encyclopedia-r"]),

  chapterBoss({
    id: "enemy.armodullahan", name: "Armodullahan", encounterIds: ["encounter.fossil-roo.armodullahan-chase"],
    stats: [...crossCheckedStats([["level", 13], ["MP", 4598], ["Gil", 474]], ["ffwiki-armodullahan", "ign-armodullahan", "cour89-armodullahan"]), { field: "HP", value: 818, sourceIds: ["ffwiki-armodullahan", "ign-armodullahan", "opatil-enemies-list-3"], verification: "disputed" }, { field: "HP", value: 819, sourceIds: ["cour89-armodullahan"], verification: "disputed" }, { field: "EXP", value: 809, sourceIds: ["ffwiki-armodullahan", "opatil-enemies-list-3"], verification: "disputed" }, { field: "EXP", value: 0, sourceIds: ["ign-armodullahan", "cour89-armodullahan"], verification: "disputed" }],
    steals: [sourcedLoot("common", "game-item.ore", ["ffwiki-armodullahan", "cour89-armodullahan"]), sourcedLoot("uncommon", "game-item.hi-potion", ["ffwiki-armodullahan", "cour89-armodullahan"]), sourcedLoot("semi-rare", null, ["ffwiki-armodullahan", "cour89-armodullahan"], "Nothing"), sourcedLoot("rare", "game-item.ether", ["ffwiki-armodullahan", "cour89-armodullahan"])],
    drops: [sourcedLoot("always", null, ["ffwiki-armodullahan", "cour89-armodullahan"], "Nothing"), sourcedLoot("common", null, ["ffwiki-armodullahan", "cour89-armodullahan"], "Nothing"), sourcedLoot("uncommon", null, ["ffwiki-armodullahan", "cour89-armodullahan"], "Nothing"), sourcedLoot("rare", null, ["ffwiki-armodullahan", "cour89-armodullahan"], "Nothing")],
    facts: [
      sourcedFact("type", "Heavy", ["ffwiki-armodullahan"]),
      sourcedFact("elemental-weakness", "Thunder and Holy", ["ffwiki-armodullahan", "ffsky-monster-encyclopedia-a"]),
      sourcedFact("elemental-resistance", "Shadow (half damage); Healing is absorbed", ["ffwiki-armodullahan"]),
      sourcedFact("status-vulnerability", "Silence, Darkness, Death, Sleep, Slow, and Mini (immune to Petrify, Venom, Virus, Trouble, Zombie, Confuse, Berserk, Stop, Auto-Life, Poison, Regen, Float, Heat, Freeze, Vanish, Doom, and Gradual Petrify)", ["ffwiki-armodullahan"]),
      sourcedFact("attack", "Spear, Thundara, Death, and LV5 Death", ["ffwiki-armodullahan", "ffonline-bosses"], "LV5 Death targets party members at levels divisible by five."),
    ],
    blueMagic: [],
    strategies: [{ title: "Outrun the chase or silence it", detail: "The party can remain ahead of Armodullahan and avoid the battle. If caught, Silence nullifies its Death spells and Thundara can defeat its low HP; the bridge gap ultimately ends the chase.", sourceIds: ["ffwiki-armodullahan", "jegged-fossil-roo"] }],
    preparationGuidance: { levelRationale: "Armodullahan's Level 13 is an enemy stat, not a party-level recommendation. The chase can be avoided and reviewed route sources publish no normal party-level target.", optionalGrinding: "No grinding is needed for an avoidable chase. If the party chooses to fight, the source-backed Silence and Thundara options matter more than a level benchmark.", setupAdvice: "Keep moving around the swinging axes. If caught, protect against LV5 Death where possible, silence Armodullahan, and use Thundara; its temporary immobilization is not a normal victory reward.", confidence: "partial", sourceIds: ["gamefaqs-journey-to-outer-continent-71891", "jegged-fossil-roo", "ffwiki-armodullahan"] },
    routeObjectiveIds: [],
    notes: ["Final Fantasy Wiki, IGN, and Cour89 corroborate Level 13, 4,598 MP, and 474 Gil, and Final Fantasy Wiki and Cour89 corroborate all three ordered steals (Ore/Hi-Potion/Ether) and empty drops. HP is disputed (818 on Final Fantasy Wiki/IGN/OpaTil vs. 819 on Cour89) and EXP is disputed (809 on Final Fantasy Wiki/OpaTil vs. 0 on IGN/Cour89, while Final Fantasy Wiki prose separately states ‘No rewards given’); AP stays unmodeled because Final Fantasy Wiki omits AP. Route sources treat the avoidable chase as yielding no normal battle rewards; this chase is separate from the one-time Lani battle."],
  }, fossilRooChapterId, ["gamefaqs-journey-to-outer-continent-71891", "jegged-fossil-roo", "ffwiki-armodullahan", "ign-armodullahan", "cour89-armodullahan"]),
  ...targetMirrorEnemyRecords,
];

const ragtimeMouseEnemyRecords: EnemyRecord[] = [
  chapterEnemy({
    id: "enemy.ragtime-mouse", name: "Ragtime Mouse (Ragtimer)", encounterIds: [ragtimeMouseEncounterId],
    stats: [...crossCheckedStats([["level", 31], ["MP", 1045], ["EXP", 23852], ["Gil", 59630]], ["ffwiki-ragtime-mouse", "cour89-ragtime-mouse", "cavesofnarshe-ragtime-mouse", "opatil-friendly-creature-stats"]), { field: "HP", value: 3584, sourceIds: ["ffwiki-ragtime-mouse", "cavesofnarshe-ragtime-mouse"], verification: "disputed" }, { field: "HP", value: 60000, sourceIds: ["opatil-friendly-creature-stats", "ffonline-enemies-p-s"], verification: "disputed" }, { field: "HP", value: 0, sourceIds: ["jinsoku-ragtime-mouse"], verification: "disputed" }],
    steals: [], drops: [],
    facts: [
      sourcedFact("type", "Heavy special encounter", ["ffwiki-ragtime-mouse"]),
      sourcedFact("elemental-weakness", "None listed", ["ffwiki-ragtime-mouse", "ffsky-monster-encyclopedia-r"]),
      sourcedFact("elemental-resistance", "All listed status effects are immune; HP depletion is not the completion condition", ["ffwiki-ragtime-mouse", "ffsky-monster-encyclopedia-r"]),
      sourcedFact("attack", "Read Quiz, Escape, Wrong!!!, and Correct!!!", ["ffwiki-ragtime-mouse"], "The encounter ends after the response, timeout, invalid group-cast, or an attack on Ragtime Mouse."),
    ],
    blueMagic: [],
    strategies: [{ title: "Attack only the correct answer target", detail: "Use the source-linked answer key and hit red True or blue False. Save first; do not hit Ragtime Mouse or use a group-cast. Published guides disagree on the exact consequence of striking the Mouse, so the conservative route avoids testing it.", sourceIds: ragtimeMouseSources }],
    routeObjectiveIds: [ragtimeMouseObjectiveId],
    notes: ["Final Fantasy Wiki, Cour89, Caves of Narshe, and OpaTil corroborate Level 31, 1,045 MP, 23,852 EXP, and 59,630 Gil. HP is disputed: Final Fantasy Wiki/Caves of Narshe list 3,584, OpaTil lists 60,000, and Jinsoku lists 0; Cour89 displays '-'. AP stays unmodeled because the reviewed templates disagree on whether it is a quiz-entity scalar. The source stat templates list Protect Ring, but the prose and independently cross-checked item path identify it as a quiz reward; no ordinary KO loot slot is modeled. The EXP and Gil fields are final-completion values, not promised on every quiz encounter."],
  }, iceCavernChapterId, [...ragtimeMouseSources, "cour89-ragtime-mouse", "cavesofnarshe-ragtime-mouse", "jinsoku-ragtime-mouse", "opatil-friendly-creature-stats"]),
  {
    ...chapterEnemy({
      id: "enemy.ragtime-true", name: "True (Ragtime answer target)", encounterIds: [ragtimeMouseEncounterId],
      stats: [...crossCheckedStats([["level", 11], ["EXP", 0], ["Gil", 0]], ["ffwiki-ragtime-true", "cour89-ragtime-true", "cavesofnarshe-ragtime-mouse", "opatil-friendly-creature-stats"]), { field: "MP", value: 377, sourceIds: ["ffwiki-ragtime-true", "cour89-ragtime-true", "cavesofnarshe-ragtime-mouse"], verification: "disputed" }, { field: "MP", value: 0, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" }, { field: "HP", value: 589, sourceIds: ["ffwiki-ragtime-true", "cavesofnarshe-ragtime-mouse"], verification: "disputed" }, { field: "HP", value: 60000, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" }, { field: "HP", value: 0, sourceIds: ["jinsoku-ragtime-true"], verification: "disputed" }],
      steals: [], drops: [],
      facts: [
        sourcedFact("type", "Aerial and Heavy answer target", ["ffwiki-ragtime-true"]),
        sourcedFact("elemental-weakness", "Wind", ["ffwiki-ragtime-true", "ffsky-monster-encyclopedia-t"]),
        sourcedFact("elemental-resistance", "Earth (nullifies); all listed status effects are immune", ["ffwiki-ragtime-true", "ffsky-monster-encyclopedia-t"]),
        sourcedFact("attack", "Selects True when attacked", ["ffwiki-ragtime-true"], "The selection registers even if the attack misses; group-casting invalidates the response."),
      ],
      blueMagic: [],
      strategies: [{ title: "Attack only for a True answer", detail: "Strike this red-circle target only when the statement is True. It is a quiz control, not an enemy to defeat for HP, EXP, Gil, or loot.", sourceIds: ["ffwiki-ragtime-true", "cour89-ragtime-quiz", "steam-all-achievements-guide"] }],
      routeObjectiveIds: [ragtimeMouseObjectiveId],
      notes: ["Final Fantasy Wiki, Cour89, Caves of Narshe, and OpaTil corroborate Level 11, 0 EXP, and 0 Gil. MP is disputed: Final Fantasy Wiki/Cour89/Caves list 377 while OpaTil lists 0. HP is disputed: Final Fantasy Wiki/Caves list 589, OpaTil lists 60,000, and Jinsoku lists 0; Cour89 displays '-'. AP stays unmodeled. Caves of Narshe and the wiki template list Protect Ring, but the quest awards one shared reward through Ragtime Mouse; no separate True-target drop is modeled."],
    }, iceCavernChapterId, ["ffwiki-ragtime-mouse", "ffwiki-ragtime-true", "cour89-ragtime-true", "cour89-ragtime-quiz", "cavesofnarshe-ragtime-mouse", "jinsoku-ragtime-true", "opatil-friendly-creature-stats", "steam-all-achievements-guide"]),
  },
  {
    ...chapterEnemy({
      id: "enemy.ragtime-false", name: "False (Ragtime answer target)", encounterIds: [ragtimeMouseEncounterId],
      stats: [...crossCheckedStats([["level", 11], ["MP", 376], ["Gil", 0]], ["ffwiki-ragtime-false", "cour89-ragtime-false", "cavesofnarshe-ragtime-mouse", "opatil-friendly-creature-stats"]), { field: "HP", value: 594, sourceIds: ["ffwiki-ragtime-false", "cavesofnarshe-ragtime-mouse"], verification: "disputed" }, { field: "HP", value: 60000, sourceIds: ["opatil-friendly-creature-stats"], verification: "disputed" }, { field: "HP", value: 0, sourceIds: ["jinsoku-ragtime-false"], verification: "disputed" }, { field: "EXP", value: 23852, sourceIds: ["ffwiki-ragtime-false", "cavesofnarshe-ragtime-mouse"], verification: "disputed" }, { field: "EXP", value: 0, sourceIds: ["cour89-ragtime-false", "jinsoku-ragtime-false", "opatil-friendly-creature-stats"], verification: "disputed" }],
      steals: [], drops: [],
      facts: [
        sourcedFact("type", "Aerial and Heavy answer target", ["ffwiki-ragtime-false"]),
        sourcedFact("elemental-weakness", "Wind", ["ffwiki-ragtime-false", "ffsky-monster-encyclopedia-f"]),
        sourcedFact("elemental-resistance", "Earth (nullifies); all listed status effects are immune", ["ffwiki-ragtime-false", "ffsky-monster-encyclopedia-f"]),
        sourcedFact("attack", "Selects False when attacked", ["ffwiki-ragtime-false"], "The selection registers even if the attack misses; group-casting invalidates the response."),
      ],
      blueMagic: [],
      strategies: [{ title: "Attack only for a False answer", detail: "Strike this blue-cross target only when the statement is False. It is a quiz control, not an enemy to defeat for HP, EXP, Gil, or loot.", sourceIds: ["ffwiki-ragtime-false", "cour89-ragtime-quiz", "steam-all-achievements-guide"] }],
      routeObjectiveIds: [ragtimeMouseObjectiveId],
      notes: ["Final Fantasy Wiki, Cour89, Caves of Narshe, and OpaTil corroborate Level 11, 376 MP, and 0 Gil. HP is disputed: Final Fantasy Wiki/Caves list 594, OpaTil lists 60,000, and Jinsoku lists 0; Cour89 displays '-'. AP stays unmodeled. EXP is disputed between Final Fantasy Wiki/Caves of Narshe's 23,852 and Cour89/Jinsoku/OpaTil's 0, and is not promised for selecting False in an ordinary quiz encounter."],
    }, iceCavernChapterId, ["ffwiki-ragtime-mouse", "ffwiki-ragtime-false", "cour89-ragtime-false", "cour89-ragtime-quiz", "cavesofnarshe-ragtime-mouse", "jinsoku-ragtime-false", "opatil-friendly-creature-stats", "steam-all-achievements-guide"]),
  },
];

const allEnemyRecords: EnemyRecord[] = [
  ...targetEnemyRecords,
  ...ragtimeMouseEnemyRecords,
  ...alexandriaEnemyRecords,
  ...kingLeoEnemyRecords,
  ...steinerStageRematchEnemyRecords,
  ...remainingSteinerStageEnemyRecords,


  ...evilForestEnemyRecords,
  ...prisonCageCaptiveComponents,

  ...iceCavernEnemyRecords,
  ...grottoEnemyRecords,
  ...burmeciaEnemyRecords,
  ...cleyraEnemyRecords,
  ...garganRooEnemyRecords,
  chapterBoss({
    id: "enemy.zorn",
    name: "Zorn",
    encounterIds: ["encounter.return-to-alexandria.zorn-thorn"],
    stats: [
      { field: "HP", value: 4897, sourceIds: ["gamefaqs-return-to-alexandria-71891", "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 4896, sourceIds: ["jegged-return-to-alexandria-castle", "gamefaqs-boss-guide-31490", "ffwiki-zorn-boss"], verification: "disputed" },
      ...crossCheckedStats([["level", 16], ["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-return-to-alexandria-71891", "ffwiki-zorn-boss"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.partisan", alexandriaZornThornSources),
      sourcedLoot("uncommon", "game-item.stardust-rod", alexandriaZornThornSources),
      sourcedLoot("semi-rare", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", alexandriaZornThornSources),
      sourcedFact("elemental-weakness", "None listed", ["gamefaqs-return-to-alexandria-71891", "ffsky-monster-encyclopedia-z"]),
      sourcedFact("elemental-resistance", "None listed", ["gamefaqs-return-to-alexandria-71891", "ffsky-monster-encyclopedia-z"]),
      sourcedFact("status-vulnerability", "Darkness, Mini, and Slow", alexandriaZornThornSources),
      sourcedFact("attack", "Meteorite", ["gamefaqs-return-to-alexandria-71891", "gamefaqs-boss-guide-31490"], "Heavy damage to the whole party after Zorn receives Meteor power from Thorn."),
    ],
    blueMagic: [],
    strategies: [{ title: "Steal Zorn's two items", detail: "Use Zidane's turns to try for the Partisan and Stardust Rod before defeating either clown. When Zorn receives power, any damaging hit interrupts the charged spell; keep another character ready to act while Zidane steals.", sourceIds: alexandriaZornThornSources }],
    preparationGuidance: {
      levelRationale: "Zorn's Level 16 is his enemy stat, not a party-level recommendation. HP reports differ by one point: 4,897 from GameFAQs and 4,896 from Jegged plus the older GameFAQs Boss Guide. The reviewed normal-route sources give no standard party target; the active rescue timer and paired spell-interrupt mechanic matter more than matching his level.",
      difficultyAssessment: "One 2004 PlayStation boss FAQ calls the pair Easy. This is a subjective single-source rating for the battle; the 30-minute rescue deadline is separate route pressure.",
      optionalGrinding: "No normal route sets a party-level target. If desired, the pre-timer Alexandrian Soldier loop is documented as an optional way to level Steiner; it is an EXP detour, not a requirement for this scripted escape sequence.",
      setupAdvice: "Have recovery items accessible because Dagger is absent and the escape party has no healer. Zidane should try for the Partisan and Stardust Rod; Slow can hinder both clowns, and a ready attacker should hit whichever one just received power to cancel its spell. Do not defeat either twin before the desired steals, and keep the rescue countdown in view because it continues through the battle.",
      confidence: "partial",
      sourceIds: alexandriaZornThornPreparationSources,
    },
    routeObjectiveIds: [alexandriaZornThornStealsObjectiveId],
    notes: [
      "GameFAQs' return walkthrough lists 4,897 HP, while Jegged and the 2004 GameFAQs Boss Guide list 4,896; both values are retained as disputed claims.",
      "The GameFAQs boss table lists Zorn's Partisan and Stardust Rod as steals. The separate Mythril Armor/Mythril Armlet classification is noted on Thorn because the route table and other references disagree about whether those items are steals or battle drops.",
      "GameFAQs' PlayStation boss table explicitly lists Nothing in all four Zorn drop slots; newer-release drop behavior is not verified.",
      "The profile is based on PlayStation sources; release-specific parity has not been audited.",
    ],
  }, returnToAlexandriaChapterId, [...alexandriaZornThornPreparationSources, "ffwiki-zorn-boss"], [alexandriaZornThornStealsMissableId], [alexandriaZornThornStealsCutoffId]),
  chapterBoss({
    id: "enemy.thorn",
    name: "Thorn",
    encounterIds: ["encounter.return-to-alexandria.zorn-thorn"],
    stats: [
      { field: "HP", value: 2985, sourceIds: ["gamefaqs-return-to-alexandria-71891", "cour89-monster-index"], verification: "disputed" },
      { field: "HP", value: 2984, sourceIds: ["jegged-return-to-alexandria-castle", "gamefaqs-boss-guide-31490", "ffwiki-thorn-boss"], verification: "disputed" },
      ...crossCheckedStats([["level", 16], ["MP", 9999], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-return-to-alexandria-71891", "ffwiki-thorn-boss"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.mythril-armor", alexandriaZornThornSources),
      sourcedLoot("uncommon", "game-item.mythril-armlet", alexandriaZornThornSources),
      sourcedLoot("semi-rare", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
      sourcedLoot("common", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", alexandriaZornThornSources),
      sourcedFact("elemental-weakness", "None listed", ["gamefaqs-return-to-alexandria-71891", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("elemental-resistance", "None listed", ["gamefaqs-return-to-alexandria-71891", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("status-vulnerability", "Darkness, Mini, and Slow", alexandriaZornThornSources),
      sourcedFact("attack", "Light Flare", ["gamefaqs-return-to-alexandria-71891", "gamefaqs-boss-guide-31490"], "A strong single-target spell after Thorn receives Flare power from Zorn."),
    ],
    blueMagic: [],
    strategies: [{ title: "Steal Thorn's two items", detail: "Use Zidane's turns to try for the Mythril Armor and Mythril Armlet before defeating either clown. When Thorn receives power, any damaging hit interrupts the charged spell; keep another character ready to act while Zidane steals.", sourceIds: alexandriaZornThornSources }],
    preparationGuidance: {
      levelRationale: "Thorn's Level 16 is his enemy stat, not a party-level recommendation. HP reports differ by one point: 2,985 from GameFAQs and 2,984 from Jegged plus the older GameFAQs Boss Guide. The reviewed normal-route sources give no standard party target; the active rescue timer and paired spell-interrupt mechanic matter more than matching his level.",
      difficultyAssessment: "One 2004 PlayStation boss FAQ calls the pair Easy. This is a subjective single-source rating for the battle; the 30-minute rescue deadline is separate route pressure.",
      optionalGrinding: "No normal route sets a party-level target. If desired, the pre-timer Alexandrian Soldier loop is documented as an optional way to level Steiner; it is an EXP detour, not a requirement for this scripted escape sequence.",
      setupAdvice: "Have recovery items accessible because Dagger is absent and the escape party has no healer. Zidane should try for the Mythril Armor and Mythril Armlet; Slow can hinder both clowns, and a ready attacker should hit whichever one just received power to cancel its spell. Do not defeat either twin before the desired steals, and keep the rescue countdown in view because it continues through the battle.",
      confidence: "partial",
      sourceIds: alexandriaZornThornPreparationSources,
    },
    routeObjectiveIds: [alexandriaZornThornStealsObjectiveId],
    notes: [
      "GameFAQs' return walkthrough lists 2,985 HP, while Jegged and the 2004 GameFAQs Boss Guide list 2,984; both values are retained as disputed claims.",
      "GameFAQs' boss table presents Mythril Armor and Mythril Armlet as Thorn's steals; Jegged lists them in the battle's drop table instead. The one-time item objective follows the GameFAQs boss table, while the source disagreement remains explicit.",
      "GameFAQs' PlayStation boss table explicitly lists Nothing in all four Thorn drop slots; newer-release drop behavior is not verified.",
      "The profile is based on PlayStation sources; release-specific parity has not been audited.",
    ],
  }, returnToAlexandriaChapterId, [...alexandriaZornThornPreparationSources, "ffwiki-thorn-boss"], [alexandriaZornThornStealsMissableId], [alexandriaZornThornStealsCutoffId]),
  chapterBoss({
    id: "enemy.beatrix-alexandria",
    name: "Beatrix (Alexandria)",
    encounterIds: ["encounter.return-to-alexandria.beatrix"],
    stats: [
      ...crossCheckedStats([["MP", 4203], ["level", 19], ["EXP", 0], ["AP", 0], ["Gil", 0]], ["gamefaqs-return-to-alexandria-71891", "ffwiki-beatrix-boss"]),
      { field: "HP", value: 3352, sourceIds: ["gamefaqs-return-to-alexandria-71891"], verification: "disputed" },
      { field: "HP", value: 5709, sourceIds: ["ffwiki-beatrix-boss", "cour89-beatrix-alexandria"], verification: "disputed" },
    ],
    steals: [
      sourcedLoot("common", "game-item.phoenix-down", alexandriaBeatrixBossSources),
      sourcedLoot("uncommon", "game-item.ice-brand", alexandriaBeatrixBossSources),
      sourcedLoot("semi-rare", "game-item.survival-vest", alexandriaBeatrixBossSources),
      sourcedLoot("rare", null, alexandriaBeatrixBossSources, "Nothing"),
    ],
    drops: [
      sourcedLoot("always", null, alexandriaBeatrixBossSources, "Nothing"),
      sourcedLoot("common", null, alexandriaBeatrixBossSources, "Nothing"),
      sourcedLoot("uncommon", null, alexandriaBeatrixBossSources, "Nothing"),
      sourcedLoot("rare", null, alexandriaBeatrixBossSources, "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Human", ["gamefaqs-return-to-alexandria-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-weakness", "None listed", ["gamefaqs-return-to-alexandria-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("elemental-resistance", "None listed", ["gamefaqs-return-to-alexandria-71891", "ffsky-monster-encyclopedia-b"]),
      sourcedFact("status-vulnerability", "Slow", ["gamefaqs-return-to-alexandria-71891", "ffsky-monster-encyclopedia-b"]),
    ],
    blueMagic: [],
    strategies: [{ title: "Attempt the steals, then survive the scripted battle", detail: "Slow Beatrix if available and attempt Phoenix Down, Ice Brand, and Survival Vest while keeping the party alive. GameFAQs describes the battle ending when her HP reaches zero or after her tenth turn; do not rely on a particular steal rate.", sourceIds: alexandriaBeatrixBossSources }],
    preparationGuidance: {
      levelRationale: "Beatrix's Level 19 is her enemy stat, not a party-level recommendation. The reviewed normal-route sources give no standard party target; this is a scripted steal-and-survive window, not a conventional victory condition.",
      difficultyAssessment: "One 2004 PlayStation boss FAQ rates this encounter Medium. That is a subjective, single-source label; its steal table carries Cleyra's Thunder Gloves rather than Alexandria's Survival Vest, so the rating is not used to revise this battle's item data.",
      optionalGrinding: "No reviewed normal route gives a party-level target. A PS1 boss FAQ describes a Steiner-only Alexandrian Soldier leveling loop before the rescue timer starts, but Beatrix's fight still ends at 0 HP or her tenth turn; do not grind with the goal of defeating her.",
      setupAdvice: "Before the party split, strip Freya's Add-on as the route directs. If collecting the one-time copies, have Zidane try for Phoenix Down, Ice Brand, and Survival Vest; Slow can extend the window. Keep healing and revival available, and stop stealing if the party is at risk. Beatrix ends the fight at 0 HP or on her tenth turn with Climhazzard, reducing the party to 1 HP; the goal is survival and the steals, not victory.",
      confidence: "partial",
      sourceIds: alexandriaBeatrixPreparationSources,
    },
    routeObjectiveIds: [alexandriaBeatrixStealsObjectiveId],
    notes: ["Final Fantasy Wiki independently corroborates Alexandria Beatrix's Level 19, 4,203 MP, and 0 EXP/AP/Gil but reports 5,709 HP against GameFAQs' 3,352; both HP claims remain disputed. The older GameFAQs Boss Guide reuses Cleyra's Thunder Gloves instead of Alexandria's Survival Vest; its Medium rating is retained only as a subjective difficulty label. The other linked walkthroughs support the encounter and steal targets; release-specific battle behavior has not been audited."],
  }, returnToAlexandriaChapterId, [...alexandriaBeatrixPreparationSources, "ffwiki-beatrix-boss"], [alexandriaBeatrixStealsMissableId], [alexandriaBeatrixStealsCutoffId]),
  chapterBoss({
    id: "enemy.ralvuimago",
    name: "Ralvuimago",
    encounterIds: ["encounter.return-to-alexandria.ralvuimago"],
    stats: [
      { field: "level", value: 18, sourceIds: ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle", "elitegrindlab-gargan-roo", "cavesofnarshe-enemies", "ffwiki-ralvuimago"], verification: "cross-checked" },
      { field: "HP", value: 3352, sourceIds: ["jegged-return-to-alexandria-castle", "gamerguides-alexandria-castle-2", "elitegrindlab-gargan-roo", "cavesofnarshe-enemies", "ffwiki-ralvuimago"], verification: "disputed" },
      { field: "HP", value: 5709, sourceIds: ["gamefaqs-return-to-alexandria-71891"], verification: "disputed" },
      { field: "MP", value: 584, sourceIds: ["gamefaqs-return-to-alexandria-71891", "cavesofnarshe-enemies", "ffwiki-ralvuimago"], verification: "cross-checked" },
      { field: "EXP", value: 0, sourceIds: ["gamefaqs-return-to-alexandria-71891", "cavesofnarshe-enemies", "ffwiki-ralvuimago"], verification: "cross-checked" },
      { field: "AP", value: 7, sourceIds: ["gamefaqs-return-to-alexandria-71891", "cavesofnarshe-enemies", "ffwiki-ralvuimago"], verification: "cross-checked" },
      { field: "Gil", value: 1404, sourceIds: ["gamefaqs-return-to-alexandria-71891", "cavesofnarshe-enemies", "ffwiki-ralvuimago"], verification: "cross-checked" },
    ],
    steals: [
      sourcedLoot("common", "game-item.phoenix-down", ralvuimagoSources),
      sourcedLoot("uncommon", "game-item.adaman-vest", ralvuimagoSources),
      sourcedLoot("semi-rare", "game-item.oak-staff", ["gamefaqs-return-to-alexandria-71891", "ffwiki-ralvuimago"]),
      sourcedLoot("rare", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
    ],
    drops: [
      sourcedLoot("always", "game-item.ether", ["gamefaqs-return-to-alexandria-71891", "cavesofnarshe-enemies", "ffwiki-ralvuimago"]),
      sourcedLoot("common", "game-item.ether", ["gamefaqs-return-to-alexandria-71891", "elitegrindlab-gargan-roo", "ffwiki-ralvuimago"]),
      sourcedLoot("uncommon", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-return-to-alexandria-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "None", ["gamefaqs-return-to-alexandria-71891", "ffsky-monster-encyclopedia-r"]),
      sourcedFact("elemental-weakness", "Ice", ralvuimagoSources),
      sourcedFact("elemental-resistance", "Earth (absorbs)", ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle", "elitegrindlab-gargan-roo", "cavesofnarshe-enemies"]),
      sourcedFact("status-vulnerability", "Darkness, Mini, and Slow", ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle"]),
      sourcedFact("attack", "Stab and Thundara", ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle"], "Moderate physical and lightning-element attacks."),
      sourcedFact("attack", "Ultra Sound Wave", ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle"], "Can inflict Mini, reducing physical attack and defense."),
      sourcedFact("attack", "Earth Power counter", ["gamefaqs-return-to-alexandria-71891", "jegged-return-to-alexandria-castle", "elitegrindlab-gargan-roo"], "After a physical hit makes Ralvuimago curl into its compact form, further attacks trigger an Earth counter that damages the party and heals the boss. Avoid physical hits while it is curled up."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Steal while it is upright", detail: "Attempt Phoenix Down, Adaman Vest, and Oak Staff before finishing the fight. Oak Staff is the priority if Vivi still needs Bio; the item type is obtainable through other routes, but this is its only boss steal window.", sourceIds: ralvuimagoSources },
      { title: "Avoid its compact-form counter", detail: "Use Slow or Darkness if available and attack with Blizzara while Ralvuimago is upright. A physical hit makes it curl up; while compact, use steal or heal and avoid damaging actions. Remedy cures Mini from Ultra Sound Wave.", sourceIds: ralvuimagoCombatSources },
    ],
    preparationGuidance: ralvuimagoPreparationGuidance,
    routeObjectiveIds: [ralvuimagoStealsObjectiveId],
    notes: [
      "HP differs substantially across the inspected PlayStation references: GameFAQs 71891 lists 5,709, while Jegged, Gamer Guides, Caves of Narshe, EliteGrindLab, and Final Fantasy Wiki list 3,352. Both values are kept as disputed claims rather than silently selecting one.",
      "GameFAQs 71891 labels Oak Staff Semi-Rare and Final Fantasy Wiki places it in the matching third (6.25%) steal slot; Jegged calls it the Rare steal and prints a 6% rate. The catalog keeps the GameFAQs slot in its table and records the tier/rate disagreement here without normalizing odds.",
      "GameFAQs' table and Final Fantasy Wiki both list Ether in the Always and Common drop slots (100% and 37.5% on Final Fantasy Wiki), while some route prose names one Ether. Both source-listed slots are shown without promising the same realized quantity in every fight.",
      "Guides differ on whether all damage or only physical hits during the compact phase trigger Earth Power: GameFAQs, Jegged, and EliteGrindLab tie the counter to physical hits or the compact phase, while Kamigame recommends non-damaging actions. The route uses the conservative steal/heal approach while compact and reserves Ice damage for the open phase.",
      "RPGClassics' bestiary index spells the name Ralvuimahgo; this profile follows the common Ralvuimago spelling used by the walkthrough sources.",
      "The profile is based on PlayStation sources; modern-release parity has not been audited.",
    ],
  }, returnToAlexandriaChapterId, [...ralvuimagoPreparationSources, "ffwiki-ralvuimago"], [ralvuimagoStealsMissableId], [ralvuimagoStealsCutoffId]),
  chapterBoss({
    id: "enemy.tantarian",
    name: "Tantarian",
    encounterIds: ["encounter.tantarian.disc-2-library", "encounter.tantarian.disc-3-library"],
    stats: [
      ...crossCheckedStats([["level", 41], ["HP", 21997]], ["gamefaqs-trouble-on-home-front-71891", "cavesofnarshe-tantarian", "jegged-trouble-on-home-front"]),
      ...crossCheckedStats([["MP", 1456], ["EXP", 12585], ["AP", 30], ["Gil", 4472]], ["gamefaqs-trouble-on-home-front-71891", "cavesofnarshe-tantarian"]),
    ],
    steals: [
      { slot: "common", itemId: "game-item.ether", sourceIds: tantarianSources, note: "Jegged lists a 70% chance per connected steal attempt." },
      { slot: "uncommon", itemId: "game-item.elixir", sourceIds: tantarianSources, note: "Jegged lists a 23% chance per connected steal attempt." },
      { slot: "semi-rare", itemId: "game-item.silver-fork", sourceIds: tantarianSources, note: "Jegged lists a 6% chance per connected steal attempt." },
      { slot: "rare", itemId: "game-item.demons-mail", sourceIds: tantarianSources, note: "Jegged lists a 0.4% chance per connected attempt; Master Thief raises this slot to 12.5%." },
    ],
    drops: [
      sourcedLoot("always", "game-item.running-shoes", ["gamefaqs-trouble-on-home-front-71891", "rpgclassics-bestiary-t-z", "cavesofnarshe-tantarian"]),
      sourcedLoot("common", null, ["gamefaqs-trouble-on-home-front-71891"], "Nothing"),
      sourcedLoot("uncommon", null, ["gamefaqs-trouble-on-home-front-71891"], "Nothing"),
      sourcedLoot("rare", null, ["gamefaqs-trouble-on-home-front-71891"], "Nothing"),
    ],
    facts: [
      sourcedFact("type", "Demon", tantarianSources),
      sourcedFact("elemental-weakness", "Holy", tantarianSources),
      sourcedFact("elemental-weakness", "Fire (only while exposed)", ["gamefaqs-trouble-on-home-front-71891", "jegged-trouble-on-home-front"]),
      sourcedFact("elemental-resistance", "Shadow damage halved", ["gamefaqs-trouble-on-home-front-71891", "cavesofnarshe-tantarian"]),
      sourcedFact("status-vulnerability", "Darkness, Mini, and Slow", ["gamefaqs-trouble-on-home-front-71891", "ffsky-monster-encyclopedia-t"]),
      sourcedFact("attack", "Edge, Paper Storm, and Doom", ["gamefaqs-trouble-on-home-front-71891", "jegged-trouble-on-home-front"], "Used from the closed-book form; Edge targets one character, Paper Storm hits the party, and Doom inflicts a death timer."),
      sourcedFact("attack", "Poison and Doom", ["gamefaqs-trouble-on-home-front-71891", "jegged-trouble-on-home-front"], "Used from the exposed form."),
    ],
    blueMagic: [],
    strategies: [
      { title: "Damage the book, then use magic while it is open", detail: "The closed book has very high defenses. Damage advances its page count until the exposed form appears around pages 150–200; use magic during that window because a physical hit closes it. The exposed form gains a Fire weakness and lower defenses.", sourceIds: ["gamefaqs-trouble-on-home-front-71891", "jegged-trouble-on-home-front", "squareenix-tantarian"] },
      { title: "Use one of the two story windows", detail: "The first opportunity is during the timed Disc II rescue. If skipped, Tantarian can be fought in the Disc III library before following Dagger to the altar. Defeating it during the first window removes the later one; leaving the Disc III library closes the final chance.", sourceIds: ["gamefaqs-return-to-alexandria-71891", "gamefaqs-trouble-on-home-front-71891", "jegged-return-to-alexandria-castle", "jegged-trouble-on-home-front"] },
      { title: "Try the four steals while exposed", detail: "The source-listed slots are Ether, Elixir, Silver Fork, and Demon's Mail. Jegged gives 70%, 23%, 6%, and 0.4% per connected steal attempt respectively; Master Thief raises the rare Demon's Mail chance to 12.5%. Victory guarantees Running Shoes and lists a Ramuh Card.", sourceIds: ["gamefaqs-trouble-on-home-front-71891", "jegged-trouble-on-home-front", "rpgclassics-bestiary-t-z", "cavesofnarshe-tantarian"] },
    ],
    preparationGuidance: tantarianPreparationGuidance,
    routeObjectiveIds: [tantarianObjectiveId],
    notes: [
      "The two library appearances are alternate chances to defeat the same optional boss, not separate victories or Running Shoes rewards. The Disc III warning and cutoff apply only if Tantarian was not defeated during the Disc II rescue.",
      "GameFAQs lists Ramuh as Tantarian's card reward; the walkthrough also records the earlier steeple stash and Taharka as separate Ramuh Card routes. Modern-release behavior has not been independently checked.",
    ],
  }, returnToAlexandriaChapterId, [...tantarianSources, ...tantarianPreparationSources], [tantarianMissableId], [tantarianCutoffId]),
  ...earlyDaliEnemyRecords,
  ...cargoShipEnemyRecords,
  ...trenoGriffinEnemyRecords,
  ...trenoAmdusiasEnemyRecords,
  ...trenoCatoblepasEnemyRecords,
  ...trenoBehemothEnemyRecords,
  ...summitStationEnemyRecords,
  ...lindblumEnemyRecords,
  ...lindblumAreaEnemyRecords,
  ...lanarMarshEnemyRecords,
  ...outerContinentEnemyRecords,
  ...forgottenContinentEnemyRecords,
  ...mountainPathEnemyRecords,
  ...pualeiPlainsFriendlyEnemyRecords,
  ...gimmeCatEnemyRecords,
  ...pickingUpTrailEnemyRecords,
  ...desertPalaceEnemyRecords,
  ...ipsensCastleEnemyRecords,
  ...earthGuardianEnemyRecords,
  ...pinnacleRocksEnemyRecords,
  ...fossilRooEnemyRecords,
  ...firstIifaTreeEnemyRecords,
  ...returnMadainSariEnemyRecords,
  ...battleIifaTreeEnemyRecords,
  {
    id: "enemy.red-dragon",
    name: "Red Dragon",
    kind: "ordinary",
    chapterId: mountGulugChapterId,
    versionScope: "PlayStation walkthrough data; parity with remastered releases has not been audited.",
    encounterIds: [
      "encounter.mount-gulug.red-dragon-return-pair",
      "encounter.mount-gulug.red-dragon-mineshaft",
      "encounter.mount-gulug.red-dragon-lower-pair",
    ],
    stats: [
      ...crossCheckedStats([["level", 36], ["HP", 8000], ["MP", 1242]], [...gulugSources, "ffwiki-red-dragon-ix"]),
      { field: "EXP", value: 23377, sourceIds: ["gamefaqs-lost-continent-71891"], verification: "disputed" },
      { field: "EXP", value: 22377, sourceIds: ["elitegrindlab-mount-gulug", "ffwiki-red-dragon-ix"], verification: "disputed" },
      ...crossCheckedStats([["AP", 3], ["Gil", 5156]], ["gamefaqs-lost-continent-71891", "ffwiki-red-dragon-ix"]),
    ],
    steals: [
      sourcedLoot("common", "game-item.tent", ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891", "rpgclassics-bestiary-n-s"]),
      sourcedLoot("uncommon", "game-item.ether", ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891", "rpgclassics-bestiary-n-s"]),
      sourcedLoot("semi-rare", "game-item.elixir", ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891", "rpgclassics-bestiary-n-s"]),
      sourcedLoot("rare", "game-item.elixir", ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891", "rpgclassics-bestiary-n-s"]),
    ],
    drops: [
      { slot: "always", itemId: "game-item.ether", sourceIds: ["gamefaqs-lost-continent-71891", "rpgclassics-bestiary-n-s"] },
      sourcedLoot("common", "game-item.sapphire", ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891", "rpgclassics-bestiary-n-s"]),
      sourcedLoot("uncommon", "game-item.sapphire", ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891", "rpgclassics-bestiary-n-s"]),
      sourcedLoot("rare", "game-item.sapphire", ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891", "rpgclassics-bestiary-n-s"]),
    ],
    facts: [
      { category: "type", label: "Aerial", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-r"] },
      { category: "type", label: "Dragon", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-r"] },
      { category: "elemental-weakness", label: "Ice and Wind", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-r"] },
      { category: "elemental-resistance", label: "Earth nullified; Fire damage halved", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-r"] },
      { category: "status-vulnerability", label: "Berserk, Confuse, Darkness, KO, Doom, Freeze, Heat, Mini, Petrify, Poison, Silence, Sleep, Slow, Stop, Trouble, and Venom", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-r"] },
      { category: "attack", label: "Twister", detail: "Wind-elemental Blue Magic that can hit the whole party; Quina can learn it here with Eat.", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug"] },
      { category: "attack", label: "Aerial Slash", detail: "Wind-elemental damage to the party.", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-r"] },
      { category: "attack", label: "Dive", detail: "Heavy physical damage.", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-r"] },
    ],
    blueMagic: [
      { name: "Twister", command: "Eat", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "gamefaqs-abilities-71891"], objectiveIds: [twisterObjectiveId] },
    ],
    strategies: [
      { title: "Use a fixed fight or recover Twister in Memoria", detail: "Bring Quina if Twister is missing and use Eat on a weakened Red Dragon. This is the earlier, scripted opportunity; GameFAQs also documents the revived Tiamat in Crystal World as a later teacher before Deathguise.", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "gamerguides-mount-gulug", "elitegrindlab-mount-gulug", "gamefaqs-memoria-71891"] },
      { title: "Prepare for Wind attacks", detail: "Wind-resistant equipment can reduce the pressure from Twister and Aerial Slash. The enemy also takes extra damage from Ice and Wind.", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug"] },
    ],
    routeObjectiveIds: [twisterObjectiveId, sweepObjectiveId],
    missableIds: [twisterMissableId, sweepMissableId],
    cutoffIds: [twisterCutoffId, storyExitCutoffId],
    sourceIds: [...gulugSources, "gamefaqs-enemy-list-71891", "rpgclassics-bestiary-n-s", "gamefaqs-abilities-71891", "gamefaqs-memoria-71891", "ffwiki-red-dragon-ix"],
    coverage: "partial",
    notes: [
      "GameFAQs and Jegged describe a two-dragon ambush, the solo mineshaft fight, and a final pair. EliteGrindLab reports roughly five dragons across three ambushes while noting that its reviewed sources disagree on whether there are three or four encounter groups; the exact grouping remains unresolved.",
      "The EXP tables conflict: GameFAQs lists 23,377, while EliteGrindLab and Final Fantasy Wiki list 22,377. Both values are preserved rather than selected; Final Fantasy Wiki corroborates all remaining core stats.",
      "GameFAQs assigns Tent, Ether, and two separate Elixir slots across the Common, Uncommon, Semi-Rare, and Rare steals. RPGClassics confirms those item identities without tier labels; the item catalog links each slot separately and does not infer steal odds.",
    ],
  },
  {
    id: "enemy.meltigemini",
    name: "Meltigemini",
    kind: "boss",
    chapterId: mountGulugChapterId,
    versionScope: "PlayStation walkthrough data; parity with remastered releases has not been audited.",
    encounterIds: ["encounter.mount-gulug.meltigemini"],
    stats: [
      ...crossCheckedStats([["level", 42], ["HP", 24348]], ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "elitegrindlab-mount-gulug", "ffwiki-meltigemini"]),
      ...crossCheckedStats([["MP", 1570], ["EXP", 0], ["AP", 11], ["Gil", 6428]], ["gamefaqs-lost-continent-71891", "ffwiki-meltigemini"]),
    ],
    steals: [
      { slot: "common", itemId: "game-item.vaccine", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug"] },
      { slot: "uncommon", itemId: "game-item.golden-hairpin", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug"] },
      { slot: "semi-rare", itemId: "game-item.demons-vest", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "gamerguides-mount-gulug"] },
      { slot: "rare", itemId: null, itemName: "Nothing", sourceIds: ["gamefaqs-lost-continent-71891"], note: "The listed rare steal result is nothing." },
    ],
    drops: [
      { slot: "always", itemId: "game-item.vaccine", sourceIds: ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891"], note: "One Vaccine is guaranteed." },
      { slot: "common", itemId: "game-item.vaccine", sourceIds: ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891"], note: "Chance-based additional copy." },
      { slot: "uncommon", itemId: "game-item.vaccine", sourceIds: ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891"], note: "Chance-based additional copy." },
      { slot: "rare", itemId: "game-item.vaccine", sourceIds: ["gamefaqs-lost-continent-71891", "gamefaqs-enemy-list-71891"], note: "Chance-based additional copy." },
    ],
    facts: [
      { category: "type", label: "Demon", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-m"] },
      { category: "elemental-weakness", label: "Holy", detail: "Holy is the cross-checked elemental weakness. Fire is disputed across inspected PlayStation references; Holy or non-elemental damage avoids that uncertainty.", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "elitegrindlab-mount-gulug", "gamefaqs-walkthrough-gbness-26505", "kamigame-meltigemini", "ffsky-monster-encyclopedia-m"] },
      { category: "elemental-weakness", label: "Fire weakness reported", detail: "GameFAQs Lost Continent, Jegged, EliteGrindLab, and Kamigame report Fire weakness. GameFAQs' Gbness bestiary instead says Fire damage is absorbed; do not rely on Fire without checking the player's release.", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "elitegrindlab-mount-gulug", "kamigame-meltigemini", "ffsky-monster-encyclopedia-m"] },
      { category: "elemental-resistance", label: "Fire damage absorbed (disputed report)", detail: "The PlayStation bestiary in Gbness's GameFAQs walkthrough contradicts four route references that report Fire weakness. The discrepancy is unresolved.", sourceIds: ["gamefaqs-walkthrough-gbness-26505"] },
      { category: "elemental-resistance", label: "Shadow damage halved", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "elitegrindlab-mount-gulug", "ffsky-monster-encyclopedia-m"] },
      { category: "status-vulnerability", label: "Darkness, Mini, and Slow", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-m"] },
      { category: "attack", label: "Viral Smoke", detail: "Minor party damage and Virus status; Virus prevents AP from the fight according to the independent route audit.", sourceIds: ["gamefaqs-lost-continent-71891", "elitegrindlab-mount-gulug"] },
      { category: "attack", label: "Venom Breath", detail: "Physical attack that inflicts Venom.", sourceIds: ["gamefaqs-lost-continent-71891"] },
      { category: "attack", label: "Bio", detail: "Damage with a chance to inflict Poison.", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-m"] },
      { category: "attack", label: "Wings", detail: "Physical damage.", sourceIds: ["gamefaqs-lost-continent-71891", "ffsky-monster-encyclopedia-m"] },
    ],
    blueMagic: [],
    strategies: [
      { title: "Equip Antibody before the fight", detail: "GameFAQs reports that Antibody prevents Venom Breath's Venom and Bio's Poison. EliteGrindLab also flags Viral Smoke's Virus as an AP concern.", sourceIds: ["gamefaqs-lost-continent-71891", "elitegrindlab-mount-gulug"] },
      { title: "Use Mini and steal only while the party is stable", detail: "Gbness and Jegged describe Mini as a useful way to reduce the boss's damage, though Gbness says it may miss often. Consider the Golden Hairpin first; skip repeated armor-steal attempts if healing or survival needs attention. Exact steal percentages are omitted from this record.", sourceIds: ["gamefaqs-walkthrough-gbness-26505", "gamefaqs-boss-guide-31490", "jegged-mount-gulug"] },
      { title: "Choose Holy or non-elemental damage while Fire is disputed", detail: "The route sources and Kamigame report Fire weakness, but Gbness's PlayStation enemy table says Meltigemini absorbs Fire. Prefer Holy or non-elemental attacks unless the player's release confirms the Fire behavior.", sourceIds: ["gamefaqs-lost-continent-71891", "jegged-mount-gulug", "elitegrindlab-mount-gulug", "gamefaqs-walkthrough-gbness-26505", "kamigame-meltigemini"] },
    ],
    preparationGuidance: meltigeminiPreparationGuidance,
    routeObjectiveIds: [meltigeminiObjectiveId],
    missableIds: [meltigeminiMissableId],
    cutoffIds: [meltigeminiCutoffId],
    sourceIds: ["gamefaqs-enemy-list-71891", ...gulugSources, "gamefaqs-boss-guide-31490", "gamefaqs-walkthrough-gbness-26505", "kamigame-meltigemini", "ffwiki-meltigemini"],
    coverage: "partial",
    notes: [
      "The Vaccine table has four slots: one guaranteed copy plus up to three chance-based additional copies. Exact drop probabilities are left to the source enemy table and are not required for the route.",
      "The selected armor steal is Demon's Vest; one source reports Demon's Mail, likely confusing it with the earlier Mount Gulug chest. The warning and item record retain that disagreement.",
      "Steal percentages differ between references and are intentionally not normalized here.",
      "Fire affinity is unresolved: GameFAQs' Lost Continent route, Jegged, EliteGrindLab, and Kamigame report Fire weakness; Gbness's separate PlayStation enemy table says Fire is absorbed. The strategy avoids relying on Fire and recommends Holy or non-elemental damage.",
      "Party-level advice is inconsistent in scope: Level 42 is the boss stat, Kamigame alone suggests about party Level 35, and the other reviewed route sources do not give a numeric target. No universal party-level recommendation is encoded.",
    ],
  },
  ...localEnemyRecords,
  ...disc3MistContinentEnemyRecords,
  ...disc4WorldMapEnemyRecords,
  ...pandemoniumEnemyRecords,
  ...iifaTreeEnemyRecords,
  ...memoriaEnemyRecords,
  ...finalBattleEnemyRecords,
  ...ozmaEnemyRecords,
];

const ordinaryLootCrossCheckSourceIds: Record<string, string> = {
  // Disc I ordinary enemies
  "enemy.axe-beak": "ffwiki-axe-beak",
  "enemy.axolotl": "ffwiki-axolotl",
  "enemy.basilisk": "ffwiki-basilisk",
  "enemy.bomb": "ffwiki-bomb-ix",
  "enemy.carve-spider": "ffwiki-carve-spider",
  "enemy.cave-imp": "ffwiki-cave-imp",
  "enemy.clipper": "ffwiki-clipper",
  "enemy.dendrobium": "ffwiki-dendrobium",
  "enemy.fang-a": "ffwiki-fang-enemy",
  "enemy.flan-ice-cavern": "ffwiki-flan-ix",
  "enemy.ghost": "ffwiki-ghost",
  "enemy.gigan-toad-a": "ffwiki-gigan-toad",
  "enemy.goblin": "ffwiki-goblin",
  "enemy.hedgehog-pie": "ffwiki-hedgehog-pie",
  "enemy.hornet": "ffwiki-hornet",
  "enemy.ironite": "ffwiki-ironite",
  "enemy.ladybird": "ffwiki-ladybug",
  "enemy.lamia": "ffwiki-lamia",
  "enemy.lizard-man": "ffwiki-lizard-man",
  "enemy.magic-vice": "ffwiki-magic-vice",
  "enemy.mandragora": "ffwiki-mandragora",
  "enemy.mimic": "ffwiki-mimic",
  "enemy.mu": "ffwiki-mu",
  "enemy.nymph": "ffwiki-nymph",
  "enemy.plant-spider": "ffwiki-plant-spider",
  "enemy.python": "ffwiki-python",
  "enemy.sand-scorpion": "ffwiki-sand-scorpion",
  "enemy.serpion": "ffwiki-serpion",
  "enemy.skeleton": "ffwiki-skeleton",
  "enemy.type-a": "ffwiki-type-a",
  "enemy.vice": "ffwiki-vice",
  "enemy.wyerd": "ffwiki-wyerd",
  "enemy.yeti": "ffwiki-yeti",
  // Disc II ordinary enemies
  "enemy.abomination": "ffwiki-abomination",
  "enemy.carrion-worm": "ffwiki-carrion-worm",
  "enemy.crawler": "ffwiki-crawler-ix",
  "enemy.dracozombie": "ffwiki-dracozombie",
  "enemy.dragonfly": "ffwiki-dragonfly",
  "enemy.gnoll": "ffwiki-gnoll",
  "enemy.ochu": "ffwiki-ochu-ix",
  "enemy.sand-golem-core": "ffwiki-core-ix",
  "enemy.soldier-a": "ffwiki-soldier-ix",
  "enemy.stroper": "ffwiki-stroper-ix",
  "enemy.trick-sparrow": "ffwiki-trick-sparrow",
  "enemy.troll": "ffwiki-troll-ix",
  "enemy.type-b": "ffwiki-type-b",
  "enemy.zuu": "ffwiki-zuu",
};

function ordinaryLootConflict(enemyId: string, method: "steal" | "drop", slot: EnemyTableSlot): string | undefined {
  if (enemyId === "enemy.serpion" && method === "steal" && slot === "rare") {
    return "GameFAQs lists Ether; Final Fantasy Wiki lists Nothing in this Rare slot. Both published claims remain visible without merging them.";
  }
  if (enemyId === "enemy.soldier-a" && method === "steal" && slot === "common") {
    return "GameFAQs lists Hi-Potion; Final Fantasy Wiki lists Potion in this Common slot. Both source identities remain visible.";
  }
  if (enemyId === "enemy.stroper" && method === "steal" && slot === "rare") {
    return "GameFAQs lists Peridot; Final Fantasy Wiki lists Phoenix Pinion in this Rare slot. Both source identities remain visible.";
  }
  if (enemyId === "enemy.stroper" && method === "drop" && slot === "rare") {
    return "GameFAQs lists Peridot; Final Fantasy Wiki lists Ether in this Rare slot. Both source identities remain visible.";
  }
  return undefined;
}

export const enemyRecords: EnemyRecord[] = allEnemyRecords.map((enemy) => {
  const disc12MistEncounterIds = disc12MistContinentEncounterIdsByEnemy.get(enemy.id) ?? [];
  const disc4MistEncounterIds = disc4MistContinentEncounterIdsByEnemy.get(enemy.id) ?? [];
  const disc4EncounterIds = disc4WorldMapEncounterIdsByEnemy.get(enemy.id) ?? [];
  const disc3MistEncounterIds = disc3MistContinentEncounterIdsByEnemy.get(enemy.id) ?? [];
  const additionalEncounterIds = [...disc12MistEncounterIds, ...disc3MistEncounterIds, ...disc4MistEncounterIds, ...disc4EncounterIds];
  const ordinaryLootSourceId = ordinaryLootCrossCheckSourceIds[enemy.id];
  const crossCheckedLoot = (method: "steal" | "drop", slots: EnemyLootSlot[]) => slots.map((slot) => {
    const conflict = ordinaryLootConflict(enemy.id, method, slot.slot);
    const note = [slot.note, conflict].filter(Boolean).join(" ") || undefined;
    return {
      ...slot,
      sourceIds: [...new Set([...slot.sourceIds, ...(ordinaryLootSourceId && !conflict ? [ordinaryLootSourceId] : [])])],
      ...(note ? { note } : {}),
    };
  });
  return {
    ...enemy,
    sourceIds: [...new Set([
      ...enemy.sourceIds,
      ...enemy.facts.flatMap((fact) => fact.sourceIds),
      ...enemy.strategies.flatMap((strategy) => strategy.sourceIds),
    ])],
    encounterIds: [...new Set([...enemy.encounterIds, ...additionalEncounterIds])],
    stats: enemy.stats.map((claim) => ({ ...claim, sourceIds: [...new Set(claim.sourceIds)] })),
    steals: crossCheckedLoot("steal", enemy.steals),
    drops: crossCheckedLoot("drop", enemy.drops),
    facts: enemy.facts.map((fact) => ({ ...fact, sourceIds: [...new Set(fact.sourceIds)] })),
    blueMagic: enemy.blueMagic.map((skill) => ({ ...skill, sourceIds: [...new Set(skill.sourceIds)] })),
    strategies: enemy.strategies.map((strategy) => ({ ...strategy, sourceIds: [...new Set(strategy.sourceIds)] })),
    ...(enemy.preparationGuidance ? { preparationGuidance: enemy.preparationGuidance } : {}),
  };
});

export const enemyCatalogCoverage = {
  status: "partial" as const,
  chapterIds: [alexandriaChapterId, evilForestChapterId, iceCavernChapterId, journeyToBurmeciaChapterId, burmeciaChapterId, cleyraChapterId, returnToAlexandriaChapterId, homeFrontChapterId, aerialExplorationChapterId, "disc-3.card-tournament", daliChapterId, cargoShipChapterId, trenoChapterId, summitStationChapterId, garganRooChapterId, lindblumChapterId, exploringLindblumChapterId, outerContinentChapterId, magdaleneForestChapterId, lanarMarshChapterId, forgottenContinentChapterId, mountainPathChapterId, pualeiPlainsChapterId, madainSariChapterId, pickingUpTheTrailChapterId, desertPalaceChapterId, ipsensCastleChapterId, breakingSealChapterId, pinnacleRocksChapterId, fossilRooChapterId, firstIifaTreeChapterId, returnMadainSariChapterId, battleIifaTreeChapterId, returnToGaiaChapterId, mountGulugChapterId, pandemoniumChapterId, iifaTreeChapterId, memoriaChapterId, finalBattleChapterId, finalPreparationsChapterId],
  enemyIds: [
    ...alexandriaEnemyRecords.map((enemy) => enemy.id),
    ...kingLeoEnemyRecords.map((enemy) => enemy.id),
    ...steinerStageRematchEnemyRecords.map((enemy) => enemy.id),
    ...remainingSteinerStageEnemyRecords.map((enemy) => enemy.id),

    ...evilForestEnemyRecords.map((enemy) => enemy.id),
    ...prisonCageCaptiveComponents.map((enemy) => enemy.id),
    ...iceCavernEnemyRecords.map((enemy) => enemy.id),
    ...grottoEnemyRecords.map((enemy) => enemy.id),
    ...burmeciaEnemyRecords.map((enemy) => enemy.id),
    ...cleyraEnemyRecords.map((enemy) => enemy.id),
    ...garganRooEnemyRecords.map((enemy) => enemy.id),
    "enemy.zorn", "enemy.thorn", "enemy.beatrix-alexandria", "enemy.ralvuimago", "enemy.tantarian",
    ...earlyDaliEnemyRecords.map((enemy) => enemy.id),
    ...cargoShipEnemyRecords.map((enemy) => enemy.id),
    ...trenoGriffinEnemyRecords.map((enemy) => enemy.id),
    ...trenoAmdusiasEnemyRecords.map((enemy) => enemy.id),
    ...trenoCatoblepasEnemyRecords.map((enemy) => enemy.id),
    ...trenoBehemothEnemyRecords.map((enemy) => enemy.id),
    ...summitStationEnemyRecords.map((enemy) => enemy.id),
    ...lindblumEnemyRecords.map((enemy) => enemy.id),
    ...lindblumAreaEnemyRecords.map((enemy) => enemy.id),
    ...lanarMarshEnemyRecords.map((enemy) => enemy.id),
    ...outerContinentEnemyRecords.map((enemy) => enemy.id),
    ...forgottenContinentEnemyRecords.map((enemy) => enemy.id),
    ...mountainPathEnemyRecords.map((enemy) => enemy.id),
    ...pualeiPlainsFriendlyEnemyRecords.map((enemy) => enemy.id),
    ...gimmeCatEnemyRecords.map((enemy) => enemy.id),
    ...pickingUpTrailEnemyRecords.map((enemy) => enemy.id),
    ...desertPalaceEnemyRecords.map((enemy) => enemy.id),
    ...ipsensCastleEnemyRecords.map((enemy) => enemy.id),
    ...earthGuardianEnemyRecords.map((enemy) => enemy.id),
    ...pinnacleRocksEnemyRecords.map((enemy) => enemy.id),
    ...fossilRooEnemyRecords.map((enemy) => enemy.id),
    ...firstIifaTreeEnemyRecords.map((enemy) => enemy.id),
    ...returnMadainSariEnemyRecords.map((enemy) => enemy.id),
    ...battleIifaTreeEnemyRecords.map((enemy) => enemy.id),
    "enemy.red-dragon", "enemy.meltigemini",
    ...localEnemyRecords.map((enemy) => enemy.id),
    ...disc3MistContinentEnemyRecords.map((enemy) => enemy.id),
    ...disc4WorldMapEnemyRecords.map((enemy) => enemy.id),
    ...pandemoniumEnemyRecords.map((enemy) => enemy.id),
    ...iifaTreeEnemyRecords.map((enemy) => enemy.id),
    ...memoriaEnemyRecords.map((enemy) => enemy.id),
    ...finalBattleEnemyRecords.map((enemy) => enemy.id),
    ...ozmaEnemyRecords.map((enemy) => enemy.id),
    ...targetEnemyRecords.map((enemy) => enemy.id),
    ...ragtimeMouseEnemyRecords.map((enemy) => enemy.id),
  ],
  encounterIds: [...enemyEncounters.map((encounter) => encounter.id)],
  note: "Cross-checked enemy reference covering all 199 modeled enemy, boss, stage, arena, and friendly forms across Discs I–IV, including the opening Alexandria Masked Man and Crash Site Baku; Treno's Disc II Knight's House arena Griffin, Disc III Card Tournament Catoblepas and Weapon Shop Amdusias, and Disc IV Weapon Shop Behemoth; Evil Forest, Ice Cavern/Nolrich Heights, Gizamaluke's Grotto, Burmecia and its surrounding world-map region, Cleyra, the Alexandria rescue, both Tantarian library windows, Dali, Cargo Ship, Summit Station, Lindblum Plateau and lowlands, Qu's Marsh, Outer Continent and Magdalene Forest, Forgotten Continent field terrains, Conde Petie Mountain Path/Lucid Plains the Pualei Plains return route, Desert Palace, Ipsen's Castle, Pinnacle Rocks, Fossil Roo, both Disc II Iifa Tree visits, the return to Madain Sari, scoped Lost Continent Feather Circle and Lanar Island/Blairsurpass Plains Anemone opportunities, Return to Gaia (Quale, the four source-listed Disc IV continent rosters (Mist, Outer, Lost, and Forgotten) and the scoped Sacrobless Island Gimme Cat opportunity), Mount Gulug, Pandemonium, the Disc IV Iifa Tree battle, Memoria, Final Preparations, and the final battle. Evil Forest covers its source-listed trail pool, both Prison Cage rescue fights, the post-crash Baku battle, Plant Brain, and the three-Plant-Spider escape battle; the second Prison Cage HP disagreement remains explicit. Ice Cavern covers the three mist-jet enemy types and the combined Black Waltz 1/Sealion battle; the boss HP and levels are cross-checked, and the Sealion orb-phase spell disagreement is kept source-specific. Gizamaluke's Grotto covers Hornet, Lamia, Skeleton, Type A, two scripted Type A pairs, and Gizamaluke; the Dali Skeleton listing remains separately disputed, and the boss's three one-time steals link to the existing warning and later item recovery. Burmecia separates its Basilisk/Ironite/Magic Vice random pool, the three optional Mimic chest fights, the fixed Type A pair, Beatrix's one-time boss steals, and the wider Burmecia/Cleyra regional pool. Beatrix's level/HP/MP and scripted end condition remain disputed; Magic Vice's first steal slot and Type A's EXP/steal-table printings retain source conflicts. The regional pool includes the Daines-horse Basin Night opportunity and its separately listed Skeleton appearance without implying encounter rates. Cleyra adds five room-specific Trunk pools, a forced Sand Scorpion pit battle, three forced Soldier return fights, five fixed assault waves, Antlion, and Beatrix. Carrion Worm, Dragonfly, and Zuu link to Quina's existing Blue Magic objective; the Sand Golem table is explicitly for its Core, Soldier [A] is distinct from Alexandria's Soldier [B], and Beatrix's Cleyra MP disagreement remains source-marked. Both bosses connect their one-time steals to existing warnings, cutoffs, and item paths. The Alexandria rescue adds Beatrix's third boss battle with its source-listed Phoenix Down, Ice Brand, and Survival Vest steals and links the encounter to its existing cutoff. Tantarian now has separate Disc II timed and Disc III final-library encounters sharing one boss profile, steal table, guaranteed Running Shoes drop, Ramuh Card note, and defeat objective; the final library window links to its conditional missable warning and cutoff. Its Level 41/21,997 HP profile is cross-checked, open-book behavior and combat facts are recorded, and Jegged's steal probabilities are labeled per connected attempt. The return Gargan Roo ride adds Ralvuimago as a separate boss profile and encounter linked to its existing three-steal warning, cutoff, and item recovery paths; HP, Oak Staff tier, and Ether-drop count differences remain source-marked. Nolrich Heights is a separate world-map pool for Carve Spider, Mu, and Python; the adjacent Gunitas Basin pool additionally includes Goblin. The PAL PlayStation Mist Continent tables now have 18 named Disc I/II [Mst1] pools and 27 named area pools each for Disc III [Mst2] and Disc IV [Mst3]. The guide records each listed hostile formation and quantity by terrain; source encounter rates are unavailable, and Friendly Creature forms remain separate. The GameFAQs Disc IV Enemy List names 28 Mist identities; the merged broad roster adds Garuda from [Mst3] for 29, while complete [Mst3] named areas add Abomination at Zamo Basin, Nymph at Vube Desert/Eesistern Coast, and Zombie in five named areas (Gunitas Basin, Edgecry Coast, Togull Beach, Eleanor Coast, and Zamo Basin), for 32 area-pool hostile identities; RPGClassics also claims Daines-horse Basin, which the PAL [Mst3] table does not list, so preserve the source difference. Mu's Friendly Monster appearance remains separate from its combat data. Dali's optional underground pool distinguishes the door-triggered Ghost/Vice encounters from the disputed Skeleton listing and records the reported Skeleton + Vice/Ghost-only formations. Black Waltz 2 is a separate one-time boss encounter linked to its steal objective, cutoff, and recovery warning; its field location, Mini vulnerability, and four-Ether drop table preserve source-specific differences. Summit Station adds the Disc II Black Waltz 3 rematch as a distinct boss record and encounter, linked to its existing three-steal objective, warning, and cutoff. GameFAQs and Jegged cross-check Level 9 and 1,292 HP; StrategyWiki reports 1,300, while GameFAQs and Jegged differ on the Flame Staff steal-slot label. Freeze behavior and Dagger’s protected role are recorded. Cargo Ship now has its own first Black Waltz 3 profile and encounter, separate from the later rematch; its three steals link to the existing cutoff and recovery routes. GameFAQs lists no weakness while Caves of Narshe and EliteGrindLab list Wind, and the RPGClassics walkthrough says Silver Greaves where its bestiary and other guides say Silver Gloves. Release parity remains unverified. Bentini Heights now has a world-map encounter pool using the existing Carve Spider, Mu, Ladybird, and Mandragora records plus ordinary Trick Sparrow. GameFAQs lists Mu, Mandragora, and Trick Sparrow; Jegged's wider regional enemy list also names Carve Spider and Ladybird, and the friendly Ghost is kept separate from hostile encounters. Trick Sparrow's ordinary stats, loot, Wind weakness, Earth nullification, and Matra Magic teacher entry are modeled separately from the Festival variant; Quina is not in the immediate Summit Station party. Gargan Roo now separates its Crawler/Dragonfly random pool from the outbound Ralvurahva boss and connects the two steals to the existing warning, cutoff, and item recovery paths. The boss HP alternatives and steal-rate disagreement remain explicit, and the temporary party's Quina limitation is recorded. Lindblum separates Plateau mountain/forest pools, lowland enemies around Dragon's Gate and Chocobo Forest, and the first Qu's Marsh Axolotl/Gigan Toad [A] pool; the later Outer Continent marsh has its own Sahagin/Gigan Toad [B] pool, while Lanar Island and Blairsurpass Plains each have a scoped Anemone Bad Breath opportunity; full pond rosters and Gigan Toad variant placements remain unresolved. Outer Continent models dirt, grass, marsh, forest, and beach rosters across Donna Plains, Dyshnose Shores, Gegalrich Shores, Kognish Shores, and a separate Magdalene Forest world-map pool. Forgotten Continent keeps Blairsurpass Plains and Seaways Canyon terrain pools separate, including overworld Adamantoise and Friendly Jabberwock, with the shorter GameFAQs/Jegged roster differences and ordinary Jabberwock EXP disagreement retained. Friendly Ladybird is distinct from ordinary Ladybird; Cactuar level/AP, Goblin Mage AP, and Zaghnol MP/AP differences remain explicit. The Outer Continent world-map teachers and Dead Forest Myconid/Zemzelett teachers link to the shared Blue Magic objective; White Wind and Matra Magic remain available if missed in Cleyra. The Dead Forest field area is modeled separately, with Griffin, Myconid, and Zemzelett in its own pool; Myconid and Zemzelett link to the shared Mighty Guard and White Wind checklist. Conde Petie Mountain Path and Lucid Plains have separate random rosters, Hilgigars is linked to its existing one-fight steal warning and item routes, and the Lucid Plains Friendly Yeti remains distinct from the ordinary Yeti. The Pualei Plains return route has its own Blazer Beetle/Goblin Mage/Troll pool and a forest-only Friendly Nymph encounter for 3 Ore, 30 AP, and an Emerald; the friendly form remains separate from hostile Nymph. Quina leaves when the Mountain Path begins, so the local Eat entries are not available on that first traversal; alternate earlier teachers and uncertain re-entry are documented. Hilgigars' GameFAQs drop slots and Jegged's prose list remain in conflict. Pinnacle Rocks has a separate Sand Scorpion/Seeker Bat/Zaghnol [B] pool; the standard Zaghnol record is shared with the Outer Continent areas and distinct from the Festival opponent. Seeker Bat's Night Eat result is recorded, and the reported Caves of Narshe steal/drop transposition remains explicit. Fossil Roo adds Abomination, Feather Circle, and a shared Griffin/Seeker Bat area pool; Night and LV4 Holy/White Wind opportunities link to their existing checklists. The hostile Feather Circle's Water resistance conflict remains source-marked, and its ordinary form stays separate from Friendly Feather Circle. Lost Continent Feather Circle entries are scoped Blue Magic and friendly-creature opportunities, not a complete regional roster. The Disc II Iifa Tree first visit has separate Tree Roots and Inner Roots pools, fixed Zombie/Dracozombie descent fights, and Soulcage's one-time steals; Dracozombie and Zombie retain unresolved elemental-read conflicts, while Stroper and Dracozombie link to the existing LV5 Death objective. Return to Madain Sari adds Scarlet Hair's Zidane-only boss duel with HP/MP source conflicts and one-time Ether/Poison Knuckles steals. The next Iifa Tree return adds Mistodon [A] with a fixed upper-perch pair, Jegged's separately reported solo after Dagger leaves, and a downhill encounter pool whose random/story-wave status and repeat access remain disputed. Its sourced profile, steal/drop table, Sleep attack, and optional Angel's Snack Eat opportunity link to the return route and cutoff. Quale is a separate optional boss tied to the shared 99-frog objective, with its four Elixir drop slots, steals, and Gastro Fork quest reward recorded. The Festival uses Hunt-only Fang and Mu variants and a separate Zaghnol boss. Trick Sparrow reward/steal claims, Mu's elemental traits, and Zaghnol's event steals preserve their source conflicts. Mount Gulug covers its source-listed random enemy families, three fixed Red Dragon groups, and Meltigemini. Pandemonium distinguishes its random variants, Mover trio, three scripted party-split fights, and Silver Dragon/Garland/Kuja sequence. Nova Dragon's one-time fight includes the conditional Grand Armor steal. Memoria adds Hades, the four revived guardians, Deathguise, and Kraken's two tentacle components; their disputed HP, Hades shop trigger, right-tentacle steal, and move-side assignments remain explicit. Final Preparations adds Ozma with its Friendly Creatures-dependent reach and Shadow affinity. Trance Kuja's HP and Necron's steal tiers preserve source differences. Ipsen's Castle separates the initial, stairwell/lift, mural-room, and treasure-route pools from fixed Taharka. Cerberus, Gargoyle, and Veteran link Auto-Life, Mighty Guard, and Doom to Quina's checklist. Tonberry HP and Ice weakness, Veteran MP, and Taharka's stats/card/steal data retain source-level distinctions; the inspected GameFAQs and RPGClassics references agree on Taharka's 29,186 HP. The Earth Shrine's fixed Earth Guardian encounter now records its cross-checked stats, Earth Shake teacher entry, one-time Avenger/Rubber Suit steals, Atomos card, and guaranteed Phoenix Pinion. The PAL PlayStation [Mst2] table lists 27 named Disc III Mist Continent areas; hostile formations and quantities are recorded by terrain, while encounter rates are not provided. Hostile Garuda is modeled separately from Friendly Garuda, and the Disc IV Mist hostile roster includes Garuda while Friendly Creatures remain in their own quest pool. RPGClassics omits Popos Heights for the hostile form; Friendly Garuda's 6,583 HP is recorded as a single-source claim because GameFAQs leaves that field blank. Kiera Desert adds the Disc III Antlion [B]/Land Worm sand pool and a separate optional wrong-sinkhole Antlion encounter; the broad route list's Ogre remains in the Desert Palace dock/chamber pool. Source-specific stat, loot, and formation conflicts remain preserved in place; direct live-gameplay and release-by-release parity checks remain manual.",
};
