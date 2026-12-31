import assert from "node:assert/strict";
import test from "node:test";
import { enemyRecords as enemyRecordsData } from "../src/data/enemies.ts";
import { missables as missablesData, objectives } from "../src/data/guide.ts";
import { sources } from "../src/data/sources.ts";
import { sourceLinks } from "../src/data/sourceLinks.ts";
import { gameRouteCoverage as gameRouteCoverageData, gameRouteCutoffs as gameRouteCutoffsData, gameRouteEdges as gameRouteEdgesData, storyPartySequences as storyPartySequencesData } from "../src/data/progression.ts";
import { walkthroughChapters as walkthroughChaptersData } from "../src/data/walkthrough.ts";
import { withVerificationEvidence } from "../scripts/verification-evidence.mjs";

const enemyRecords = withVerificationEvidence("enemyRecords", enemyRecordsData);
const missables = withVerificationEvidence("missables", missablesData);
const gameRouteCoverage = withVerificationEvidence("gameRouteCoverage", gameRouteCoverageData);
const gameRouteCutoffs = withVerificationEvidence("gameRouteCutoffs", gameRouteCutoffsData);
const gameRouteEdges = withVerificationEvidence("gameRouteEdges", gameRouteEdgesData);
const storyPartySequences = withVerificationEvidence("storyPartySequences", storyPartySequencesData);
const walkthroughChapters = withVerificationEvidence("walkthroughChapters", walkthroughChaptersData);

test("the researched story route simulates through the ending and all optional paths rejoin", () => {
  const mainPath = [gameRouteCoverage.chapterIds[0]];
  const visited = new Set(mainPath);
  while (mainPath.at(-1) !== gameRouteCoverage.throughChapterId) {
    const currentChapterId = mainPath.at(-1);
    const nextEdges = gameRouteEdges.filter((edge) => edge.relationship === "required-story" && edge.fromChapterId === currentChapterId);
    assert.equal(nextEdges.length, 1, `${currentChapterId} should have exactly one next story gate`);
    const nextChapterId = nextEdges[0].toChapterId;
    assert.ok(!visited.has(nextChapterId), `the required story path loops back to ${nextChapterId}`);
    visited.add(nextChapterId);
    mainPath.push(nextChapterId);
  }

  assert.equal(mainPath[0], "disc-1.alexandria");
  assert.equal(mainPath.at(-1), "disc-4.the-final-battle");
  const mainPathIds = new Set(mainPath);
  const detours = gameRouteEdges.filter((edge) => edge.relationship === "optional-detour");
  const offPathChapterIds = gameRouteCoverage.chapterIds.filter((chapterId) => !mainPathIds.has(chapterId));
  assert.deepEqual(offPathChapterIds.sort(), detours.map((edge) => edge.toChapterId).sort());

  for (const detour of detours) {
    assert.ok(mainPathIds.has(detour.fromChapterId), `${detour.id} does not start on the story path`);
    const rejoin = gameRouteEdges.find((edge) => edge.relationship === "rejoin" && edge.fromChapterId === detour.toChapterId);
    assert.ok(rejoin, `${detour.id} has no explicit rejoin`);
    assert.ok(mainPathIds.has(rejoin.toChapterId), `${detour.id} rejoins outside the story path`);
  }

  const canReach = (startChapterId, targetChapterId) => {
    const pending = [startChapterId];
    const reached = new Set();
    while (pending.length > 0) {
      const currentChapterId = pending.shift();
      if (!currentChapterId || reached.has(currentChapterId)) continue;
      if (currentChapterId === targetChapterId) return true;
      reached.add(currentChapterId);
      for (const edge of gameRouteEdges) {
        if (edge.fromChapterId === currentChapterId && !reached.has(edge.toChapterId)) pending.push(edge.toChapterId);
      }
    }
    return false;
  };

  for (const optionalReturn of gameRouteEdges.filter((edge) => edge.relationship === "optional-return")) {
    assert.ok(mainPathIds.has(optionalReturn.fromChapterId), `${optionalReturn.id} starts outside the main story path`);
    assert.ok(canReach(optionalReturn.toChapterId, optionalReturn.fromChapterId), `${optionalReturn.id} has no route back to its departure point`);
  }
});

test("the Alexandria name prompt preserves the later PlayStation rename route", () => {
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.alexandria")
    ?.sections.find((entry) => entry.id === "tantalus-opening");
  const step = section?.steps.find((entry) => entry.id === "name-zidane");
  const supplemental = sources.find((source) => source.id === "gamefaqs-supplemental-78369");
  const secrets = sources.find((source) => source.id === "rpgclassics-secrets");

  assert.ok(step);
  assert.match(step.text, /opening name prompt rather than the only chance to change it/);
  assert.match(step.text, /newer-release rename behavior is unverified/);
  assert.doesNotMatch(step.text, /name is changeable only here/i);
  assert.ok(section.sourceIds.includes("gamefaqs-supplemental-78369"));
  assert.ok(section.sourceIds.includes("rpgclassics-secrets"));
  assert.match(supplemental?.notes ?? "", /rename any character, including Zidane/);
  assert.match(secrets?.notes ?? "", /Daguerreo's researcher permits a character rename/);
  for (const sourceId of ["gamefaqs-supplemental-78369", "rpgclassics-secrets"]) {
    assert.ok(sourceLinks.some((source) => source.id === sourceId), `${sourceId} compact link`);
  }
});

test("the Disc II Kupo Nut rejoin separates Dragon's Gate evidence from the world-map return", () => {
  const rejoin = gameRouteEdges.find((edge) => edge.id === "detour.journey-to-outer-continent-kupo-nut-rejoin");
  const gamefaqs = sources.find((source) => source.id === "gamefaqs-journey-to-outer-continent-71891");
  const ffextreme = sources.find((source) => source.id === "ffextreme-fossil-roo");

  assert.deepEqual(rejoin.sourceIds, ["gamefaqs-journey-to-outer-continent-71891", "ffextreme-fossil-roo"]);
  assert.match(rejoin.summary, /GameFAQs specifically says Dragon's Gate remains open/);
  assert.match(gamefaqs.notes, /back to Dragon's Gate, which remains open/);
  assert.match(ffextreme.notes, /back to the world map.*approaching Qu's Marsh/);
  assert.match(ffextreme.notes, /does not establish that Dragon's Gate remains open/);
});

test("Shimmering Island departure preparation keeps challenge leveling separate from the standard route", () => {
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.preparing-to-leave")
    ?.sections.find((entry) => entry.id === "preparing-leave-departure");
  const guidance = section?.preparationGuidance;
  const challengeSource = sources.find((source) => source.id === "gamefaqs-no-equipment-29826");

  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /main PlayStation walkthrough gives no party-level target/);
  assert.match(guidance.levelRationale, /challenge-scoped advice/);
  assert.match(guidance.optionalGrinding, /No reviewed standard-route source requires grinding/);
  assert.match(guidance.setupAdvice, /restore Zidane and Quina's regular equipment/);
  assert.match(guidance.setupAdvice, /save before flying to Shimmering Island/);
  assert.ok(guidance.sourceIds.includes("gamefaqs-preparing-to-leave-71891"));
  assert.ok(guidance.sourceIds.includes("gamefaqs-no-equipment-29826"));
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId) && sources.some((source) => source.id === sourceId)));
  assert.match(challengeSource?.notes ?? "", /gives no number there/);
  assert.ok(section.steps.some((step) => step.id === "preparing-leave-save-and-go"));
});

test("Cleyra's Antlion checkpoint shows sourced preparation without inventing a party level", () => {
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-2.cleyra")
    ?.sections.find((entry) => entry.id === "cleyra-settlement-before-antlion");
  const guidance = section?.preparationGuidance;

  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 16 is an enemy stat/);
  assert.match(guidance.difficultyAssessment, /subjective single-source rating/);
  assert.match(guidance.optionalGrinding, /no numeric grind target/);
  assert.match(guidance.optionalGrinding, /Excalibur II route has a separate timed and low-EXP plan/);
  assert.match(guidance.setupAdvice, /Dagger is absent/);
  assert.match(guidance.setupAdvice, /Remove Counter/);
  assert.match(guidance.setupAdvice, /heal promptly after Sandstorm/);
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId)));
  assert.ok(section.steps.some((step) => step.id === "cleyra-prepare-antlion"));
});

test("Gizamaluke's checkpoint separates standard preparation from challenge and low-EXP routes", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.gizamaluke");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.journey-to-burmecia")
    ?.sections.find((entry) => entry.id === "journey-grotto-boss");
  const guidance = section?.preparationGuidance;

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.preparationGuidance, guidance);
  assert.ok(guidance.sourceIds.every((sourceId) => enemy.sourceIds.includes(sourceId)));
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.match(guidance.levelRationale, /Level 16 is the boss stat/);
  assert.match(guidance.levelRationale, /only for that challenge/);
  assert.match(guidance.optionalGrinding, /no numeric grind target/);
  assert.match(guidance.optionalGrinding, /separate PlayStation Excalibur II route/);
  assert.match(guidance.setupAdvice, /Dagger is absent/);
  assert.match(guidance.setupAdvice, /Echo Screens/);
  assert.match(guidance.setupAdvice, /fully heal the boss if it fails/);
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId)));
  assert.ok(section.steps.some((step) => step.id === "journey-gizamaluke-preparation"));
});

test("Ice Cavern preparation is shared with both solo-boss profiles and scopes the level range to Zidane", () => {
  const blackWaltz = enemyRecords.find((entry) => entry.id === "enemy.black-waltz-1");
  const sealion = enemyRecords.find((entry) => entry.id === "enemy.sealion");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.ice-cavern")
    ?.sections.find((entry) => entry.id === "mois-and-mognet");
  const guidance = section?.preparationGuidance;

  assert.ok(blackWaltz);
  assert.ok(sealion);
  assert.ok(guidance);
  assert.equal(blackWaltz.preparationGuidance, guidance);
  assert.equal(sealion.preparationGuidance, guidance);
  assert.deepEqual(guidance.suggestedLevelRange, { min: 4, max: 5 });
  assert.equal(guidance.suggestedLevelSubject, "Zidane only");
  assert.match(guidance.levelRationale, /not a minimum or a shared-party target/);
  assert.match(guidance.levelRationale, /lower levels can still win/);
  assert.match(guidance.optionalGrinding, /two or three quick Ice Cavern encounters.*not a grinding challenge/);
  assert.match(guidance.setupAdvice, /half a Trance gauge/);
  assert.match(guidance.setupAdvice, /Mythril Dagger.*prioritize the dagger/);
  assert.match(guidance.setupAdvice, /Defeat Black Waltz 1 first/);
  assert.match(guidance.setupAdvice, /Silk Shirt.*weak to Black Waltz 1's Fire/);
  assert.ok(guidance.sourceIds.every((sourceId) =>
    blackWaltz.sourceIds.includes(sourceId) && sealion.sourceIds.includes(sourceId) && section.sourceIds.includes(sourceId)));
});

test("Plant Brain's checkpoint keeps optional leveling and its forced party handoff explicit", () => {
  const enemy = enemyRecords.find((entry) => entry.id === "enemy.plant-brain");
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-1.evil-forest")
    ?.sections.find((entry) => entry.id === "plant-brain");
  const guidance = section?.preparationGuidance;

  assert.ok(enemy);
  assert.ok(guidance);
  assert.equal(enemy.preparationGuidance, guidance);
  assert.deepEqual(guidance.suggestedLevelRange, { min: 3, max: 5 });
  assert.match(guidance.levelRationale, /not a tested minimum or requirement/);
  assert.match(guidance.levelRationale, /specific to that challenge route/);
  assert.match(guidance.optionalGrinding, /not needed for story progress/);
  assert.match(guidance.optionalGrinding, /Excalibur II route targets zero random encounters/);
  assert.match(guidance.setupAdvice, /Blank joins during it/);
  assert.match(guidance.setupAdvice, /Eye Drops ready for Pollen's Darkness/);
  assert.match(guidance.setupAdvice, /no exact Blank join threshold/);
  assert.ok(guidance.sourceIds.every((sourceId) => enemy.sourceIds.includes(sourceId)));
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId)));
  assert.ok(section.steps.some((step) => step.id === "plant-brain-strategy"));
});

test("Alexandria's forced Mistodon sequence has partial chapter-level preparation without a guessed party level", () => {
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.trouble-on-the-home-front")
    ?.sections.find((entry) => entry.id === "trouble-mistodon-defense");
  const guidance = section?.preparationGuidance;

  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.equal(guidance.confidence, "partial");
  assert.match(guidance.levelRationale, /no recommended party level/i);
  assert.match(guidance.difficultyAssessment, /seven fixed Mistodon fights.*final four.*back-to-back/i);
  assert.match(guidance.optionalGrinding, /do not recommend extra grinding/i);
  assert.match(guidance.optionalGrinding, /Excalibur II or low-EXP/i);
  assert.match(guidance.setupAdvice, /Blood Sword/);
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId)));
  assert.ok(section.steps.some((step) => step.id === "trouble-first-three-mistodon-fights"));
  assert.ok(section.steps.some((step) => step.id === "trouble-beatrix-equipment-recovery"));
  assert.ok(section.steps.some((step) => step.id === "trouble-final-mistodon-fights"));
});

test("Ipsen's Castle preparation separates its weapon rule, party choice, and Excalibur II route", () => {
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.ipsens-castle")
    ?.sections.find((entry) => entry.id === "ipsens-preparation");
  const guidance = section?.preparationGuidance;

  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.equal(guidance.confidence, "partial");
  assert.match(guidance.levelRationale, /No reviewed route gives a numeric party-level target/i);
  assert.match(guidance.levelRationale, /Taharka's Level 46 is an enemy stat/i);
  assert.match(guidance.difficultyAssessment, /no shared difficulty rating.*GameFAQs/i);
  assert.match(guidance.optionalGrinding, /zero random encounters/i);
  assert.match(guidance.optionalGrinding, /Excalibur II/i);
  assert.match(guidance.setupAdvice, /Attack command.*abilities, magic, and armor are not inverted/i);
  assert.match(guidance.setupAdvice, /Amarant leaves/i);
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId)));
  assert.ok(section.steps.some((step) => step.id === "ipsens-location-and-party" && step.objectiveIds?.includes("disc-3.ipsens-castle.preparation")));
  assert.ok(!section.steps.some((step) => step.id === "ipsens-weak-weapons"));
});

test("Terra entry preparation keeps party advice separate from the Excalibur II encounter budget", () => {
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.portal-to-another-world")
    ?.sections.find((entry) => entry.id === "portal-to-terra-party");
  const guidance = section?.preparationGuidance;

  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.equal(guidance.confidence, "partial");
  assert.match(guidance.levelRationale, /no numeric party-level target/i);
  assert.match(guidance.difficultyAssessment, /no common difficulty rating/i);
  assert.match(guidance.optionalGrinding, /three random encounters.*zero-encounter Pandemonium segments/i);
  assert.match(guidance.optionalGrinding, /Excalibur II/i);
  assert.match(guidance.setupAdvice, /three characters alongside Zidane/i);
  assert.match(guidance.setupAdvice, /Dagger and Steiner temporarily step out after Bran Bal/i);
  assert.match(guidance.setupAdvice, /Magic Hammer/i);
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId)));
  assert.ok(section.steps.some((step) => step.id === "portal-to-terra-entry" && step.objectiveIds?.includes("disc-3.portal-to-another-world.party-and-gate")));
});

test("the Iifa Tree return checkpoint preserves party setup and disputed Mistodon repeat behavior", () => {
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-2.battle-of-iifa-tree")
    ?.sections.find((entry) => entry.id === "battle-iifa-return-route");
  const guidance = section?.preparationGuidance;

  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.equal(guidance.confidence, "partial");
  assert.match(guidance.levelRationale, /no numeric party-level target.*enemy stat/i);
  assert.match(guidance.difficultyAssessment, /no shared difficulty rating/i);
  assert.match(guidance.optionalGrinding, /GameFAQs suggests.*EliteGrindLab says.*Direct repeatability is unverified/i);
  assert.match(guidance.optionalGrinding, /PlayStation Excalibur II route.*timer plan/i);
  assert.match(guidance.setupAdvice, /Dagger leaves during the sequence.*Insomniac/i);
  assert.match(guidance.setupAdvice, /Quina is absent/i);
  assert.ok(guidance.sourceIds.includes("gamefaqs-wrapping-up-disc-2-79143"));
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId)));
});

test("Alexandria's rescue preparation separates optional pre-timer leveling from timed routes", () => {
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-2.return-to-alexandria")
    ?.sections.find((entry) => entry.id === "return-alexandria-cage-and-timer");
  const guidance = section?.preparationGuidance;

  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.equal(guidance.confidence, "partial");
  assert.match(guidance.levelRationale, /no normal-party numeric level target.*enemy stats/i);
  assert.match(guidance.difficultyAssessment, /subjective and battle-specific/i);
  assert.match(guidance.optionalGrinding, /optional Steiner leveling.*before the rescue clock starts/i);
  assert.match(guidance.optionalGrinding, /30:00 rescue clock runs through Zorn and Thorn/i);
  assert.match(guidance.optionalGrinding, /D2-07\/D2-08 time targets and zero-random-encounter budget/i);
  assert.match(guidance.setupAdvice, /30:00 rescue timer.*cast Slow.*whichever clown just received power/i);
  assert.match(guidance.setupAdvice, /Freya's Add-on.*tenth turn/i);
  assert.ok(guidance.sourceIds.includes("gamefaqs-perfect-game-41181"));
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId)));
});

test("Pandemonium preparation covers the consecutive fixed party splits without inventing a level target", () => {
  const section = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.portal-to-another-world")
    ?.sections.find((entry) => entry.id === "portal-pandemonium-mind-control");
  const guidance = section?.preparationGuidance;

  assert.ok(guidance);
  assert.equal(guidance.suggestedLevelRange, undefined);
  assert.equal(guidance.confidence, "partial");
  assert.match(guidance.levelRationale, /no numeric party-level target/i);
  assert.match(guidance.difficultyAssessment, /no common difficulty rating/i);
  assert.match(guidance.optionalGrinding, /zero random encounters.*three forced EXP fights/i);
  assert.match(guidance.setupAdvice, /Zidane starts alone against Amdusias.*Steiner and Quina start against Abadon.*Zidane starts alone against Shell Dragon/i);
  assert.match(guidance.setupAdvice, /without a chance to change gear/i);
  assert.match(guidance.setupAdvice, /leave Auto-Float off/i);
  assert.ok(guidance.sourceIds.every((sourceId) => section.sourceIds.includes(sourceId)));
  assert.ok(guidance.sourceIds.includes("gamefaqs-perfect-game-41181"));
});

test("Alexandria Inn's Disc IV fallback is limited to a first-entry report", () => {
  const sourceId = "steam-tetra-endgame-opponents-687154254";
  const objective = objectives.find((entry) => entry.id === "disc-3.on-the-high-seas.alexandria-first-visit-card-players");
  const warning = missables.find((entry) => entry.id === "missable.disc-3.on-the-high-seas.alexandria-first-visit-card-players");
  const disc3Step = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.on-the-high-seas")
    ?.sections.flatMap((section) => section.steps).find((step) => step.id === "high-seas-alexandria-first-visit-card-players");
  const disc4Step = walkthroughChapters.find((chapter) => chapter.areaId === "disc-4.return-to-gaia")
    ?.sections.flatMap((section) => section.steps).find((step) => step.id === "gaia-return-alexandria-first-visit-card-players");
  const cutoffRecords = gameRouteCutoffs.filter((cutoff) => cutoff.missableIds.includes(warning?.id ?? ""));
  const detour = gameRouteEdges.find((edge) => edge.id === "detour.high-seas-alexandria-ruins");
  const source = sources.find((entry) => entry.id === sourceId);

  assert.ok(objective?.sourceIds.includes(sourceId));
  assert.ok(warning?.sourceIds.includes(sourceId));
  assert.ok(source);
  assert.match(source.notes, /first Alexandria Inn entry on Disc IV triggers a scene/);
  assert.match(source.notes, /does not independently confirm the scene or Hippaul match/);
  assert.match(disc3Step.text, /first post-destruction Alexandria visit/);
  assert.match(disc4Step.text, /skipped the entire Disc III Alexandria visit/);
  assert.match(disc4Step.text, /first Disc IV Inn entry/);
  assert.match(disc4Step.text, /no source verifies a repeat/);
  assert.match(warning.note, /applicable only when Disc IV is the first Inn entry/);
  assert.equal(cutoffRecords.length, 2);
  assert.ok(cutoffRecords.every((cutoff) => cutoff.certainty === "disputed" && cutoff.sourceIds.includes(sourceId)));
  assert.ok(detour?.sourceIds.includes(sourceId));
});

test("Alexandria's ruined-town sweep has two direct Blue Narciss rejoin sources", () => {
  const rejoin = gameRouteEdges.find((edge) => edge.id === "detour.alexandria-ruins-rejoin-high-seas");
  const section = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.on-the-high-seas")
    ?.sections.find((entry) => entry.id === "high-seas-alexandria-ruins");
  const returnStep = section?.steps.find((step) => step.id === "high-seas-alexandria-return-blue-narciss");
  const gamerGuides = sources.find((entry) => entry.id === "gamerguides-side-questing-2");

  assert.ok(rejoin);
  assert.equal(rejoin.relationship, "rejoin");
  assert.ok(rejoin.sourceIds.includes("gamefaqs-on-the-high-seas-71891"));
  assert.ok(rejoin.sourceIds.includes("gamerguides-side-questing-2"));
  assert.ok(!rejoin.sourceIds.includes("jegged-blue-narciss"));
  assert.ok(!rejoin.sourceIds.includes("rpgclassics-alexandria-ruins"));
  assert.match(gamerGuides.notes, /directly tells the player to return to the Blue Narciss before the Lanar Island Blue Magic route/);
  assert.match(returnStep.text, /return to the Blue Narciss/);
  assert.ok(section.sourceIds.includes("gamerguides-side-questing-2"));
});


test("the Oeilvert and Desert Palace route preserves the sourced party split order", () => {
  const splitGate = gameRouteEdges.find((edge) => edge.id === "story.picking-up-the-trail-to-forgotten-continent");
  assert.ok(splitGate);
  assert.match(splitGate.summary, /locks the party into the Oeilvert\/Desert Palace split/);

  const toDesertPalace = gameRouteEdges.find((edge) => edge.id === "story.forgotten-continent-to-desert-palace");
  assert.ok(toDesertPalace);
  assert.match(toDesertPalace.summary, /completes Oeilvert and retrieves the Gulug Stone before control switches to Cid's team/);
  for (const sourceId of ["gamefaqs-forgotten-continent-71891", "gamefaqs-desert-palace-71891", "jegged-returning-desert-palace"]) {
    assert.ok(toDesertPalace.sourceIds.includes(sourceId), `party-split edge is missing ${sourceId}`);
    assert.ok(sources.some((source) => source.id === sourceId), `unknown route source ${sourceId}`);
  }

  const oeilvert = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.forgotten-continent");
  const gulugStone = oeilvert?.sections.flatMap((section) => section.steps).find((step) => step.id === "oeilvert-take-gulug-stone");
  const desertPalace = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.desert-palace");
  const cidEscape = desertPalace?.sections.flatMap((section) => section.steps).find((step) => step.id === "desert-palace-cid-hourglass-key");
  assert.ok(gulugStone);
  assert.ok(cidEscape);
  assert.match(gulugStone.text, /changes focus to the other party at the Desert Palace/);
  assert.match(cidEscape.text, /After the scenes.*Cid's Hourglass Key minigame/);

  const rejoin = gameRouteEdges.find((edge) => edge.id === "story.desert-palace-to-lost-continent");
  assert.ok(rejoin);
  assert.match(rejoin.summary, /reunites the parties/);
});

test("early party handoffs record Bohden Gate and the Dagger-Steiner Treno branch", () => {
  const bohden = storyPartySequences.find((sequence) => sequence.id === "party-sequence.bohden-gate");
  assert.ok(bohden);
  assert.deepEqual(bohden.phases.map(({ party, location }) => [party, location]), [
    ["Zidane's group", "Gizamaluke's Grotto"],
    ["Dagger and Steiner", "Bohden Gate and Station"],
    ["Zidane's group", "Daines-horse Basin"],
  ]);
  assert.ok(bohden.sourceIds.includes("gamefaqs-journey-to-burmecia-71891"));

  const treno = storyPartySequences.find((sequence) => sequence.id === "party-sequence.dagger-steiner-treno");
  assert.ok(treno);
  assert.deepEqual(treno.phases.map(({ party }) => party), ["Zidane's group", "Dagger and Steiner", "Zidane's group"]);
  assert.ok(treno.phases[1].chapterIds.includes("disc-2.treno"));
  assert.ok(treno.phases[2].chapterIds.includes("disc-2.journey-to-cleyra"));
  assert.match(treno.phases[2].summary, /returns to Zidane's group in Burmecia/);

  for (const sequence of [bohden, treno]) {
    for (const sourceId of sequence.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${sequence.id} references unknown source ${sourceId}`);
    }
  }
});

test("Disc III Treno retrieves Vivi from Quan only after the ATE route and before Dali", () => {
  const sequence = storyPartySequences.find((entry) => entry.id === "party-sequence.card-tournament-vivi-quan");
  assert.ok(sequence);
  assert.equal(sequence.phases.length, 3);
  assert.match(sequence.phases[0].summary, /only if.*ATE sent Vivi home/i);
  assert.match(sequence.phases[0].summary, /finish the Treno ATE route and the first two tournament matches/);
  assert.equal(sequence.phases[1].location, "Quan's Dwelling, then the western South Gate route to Dali");
  assert.match(sequence.phases[1].summary, /After the Treno ATEs.*Quan's Dwelling.*bring Vivi back.*before the final tournament match/);
  assert.match(sequence.phases[2].summary, /return to Treno before playing the final match/);
  for (const sourceId of ["gamefaqs-card-tournament-71891", "jegged-treno-tournament", "flactem-disc-3-treno"]) {
    assert.ok(sequence.sourceIds.includes(sourceId));
    assert.ok(sources.some((source) => source.id === sourceId));
  }

  const detour = gameRouteEdges.find((edge) => edge.id === "detour.card-tournament-dali-return");
  assert.ok(detour);
  assert.match(detour.summary, /retrieve him there first.*western South Gate route/);
  const step = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.card-tournament")
    ?.sections.find((section) => section.id === "card-tournament-dali-detour")
    ?.steps.find((entry) => entry.id === "card-tournament-return-to-quan");
  assert.ok(step);
  assert.match(step.text, /after the Treno ATEs are finished/);
  assert.match(step.detail, /If Vivi stayed in Treno, go directly to Dali/);
});

test("Journey to Cleyra includes the sourced Lindblum Basin frog detour", () => {
  const returnToMarsh = gameRouteEdges.find((edge) => edge.id === "detour.journey-to-cleyra-lindblum-basin-frogs");
  assert.ok(returnToMarsh, "the pre-Cleyra return to Qu's Marsh is represented");
  assert.equal(returnToMarsh.fromChapterId, "disc-2.journey-to-cleyra");
  assert.equal(returnToMarsh.toChapterId, "disc-1.exploring-lindblum-kingdom");
  assert.equal(returnToMarsh.relationship, "optional-return");
  assert.match(returnToMarsh.summary, /third Frog Catching visit/);
  assert.match(returnToMarsh.summary, /golden frog/);

  for (const sourceId of [
    "gamefaqs-journey-to-cleyra-71891",
    "gamefaqs-frog-catching-71891",
    "gamefaqs-exploring-lindblum-71891",
  ]) {
    assert.ok(returnToMarsh.sourceIds.includes(sourceId), `return edge is missing ${sourceId}`);
  }
  for (const sourceId of returnToMarsh.sourceIds) {
    assert.ok(sources.some((source) => source.id === sourceId), `unknown route source ${sourceId}`);
  }

  const rejoin = gameRouteEdges.find((edge) => edge.id === "detour.journey-to-cleyra-lindblum-basin-rejoin");
  assert.ok(rejoin);
  assert.equal(rejoin.fromChapterId, "disc-1.exploring-lindblum-kingdom");
  assert.equal(rejoin.toChapterId, "disc-2.journey-to-cleyra");
  assert.equal(rejoin.relationship, "rejoin");
  assert.match(rejoin.summary, /Burmecian territory/);

  const approach = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.journey-to-cleyra");
  const frogStop = approach?.sections.flatMap((section) => section.steps).find((step) => step.id === "journey-cleyra-frog-catching");
  assert.ok(frogStop);
  assert.match(frogStop.text, /through Gizamaluke's Grotto/);
  assert.match(frogStop.text, /Qu's Marsh in Lindblum Basin/);
});

test("Lindblum's city cutoff is attached to the Grotto entry route", () => {
  const lindblumExit = gameRouteEdges.find((edge) => edge.id === "story.lindblum-to-journey-to-burmecia");
  const cityAccessCutoff = gameRouteCutoffs.find((cutoff) => cutoff.id === "cutoff.lindblum-grotto-entry.city-access");
  const trolleyReturnCutoff = gameRouteCutoffs.find((cutoff) => cutoff.id === "cutoff.lindblum-grotto-entry.trolley-lockout");
  assert.ok(lindblumExit);
  assert.equal(lindblumExit.relationship, "required-story");
  assert.match(lindblumExit.summary, /Complete remaining city visits before entering/);
  assert.match(lindblumExit.summary, /city\/district closure at Grotto entry/);
  assert.match(lindblumExit.summary, /explicitly place the trolley closure there/);
  assert.match(lindblumExit.summary, /[Oo]nly the Dragon's Gate merchant remains accessible/);

  assert.ok(cityAccessCutoff);
  assert.equal(cityAccessCutoff.certainty, "source-supported");
  assert.ok(cityAccessCutoff.missableIds.includes("missable.disc-1.lindblum.trolley-cutoff"));
  assert.match(cityAccessCutoff.trigger, /before entering Gizamaluke's Grotto/);
  assert.ok(trolleyReturnCutoff);
  assert.equal(trolleyReturnCutoff.certainty, "source-supported");
  assert.ok(trolleyReturnCutoff.missableIds.includes("missable.disc-1.lindblum.trolley-cutoff"));
  assert.match(trolleyReturnCutoff.trigger, /explicitly say that entering Gizamaluke's Grotto closes the trolley/);
  assert.match(trolleyReturnCutoff.trigger, /does not state that trolley service continues before completion/);
  assert.deepEqual(trolleyReturnCutoff.sourceIds, ["gamerevolution-ffix-walkthrough", "elitegrindlab-gizamaluke"]);

  for (const sourceId of [
    "gamefaqs-optional-route-47344",
    "gamerguides-gizamaluke",
    "gamerevolution-ffix-walkthrough",
    "elitegrindlab-gizamaluke",
    "vgr-no-spoiler-walkthrough",
  ]) {
    assert.ok(lindblumExit.sourceIds.includes(sourceId), `route is missing ${sourceId}`);
  }
  for (const sourceId of lindblumExit.sourceIds) {
    assert.ok(sources.some((source) => source.id === sourceId), `unknown route source ${sourceId}`);
  }
});

test("Cleyra's story departure records its closure and disputed local cutoff", () => {
  const departure = gameRouteEdges.find((edge) => edge.id === "story.cleyra-to-return-to-alexandria");
  assert.ok(departure);
  assert.equal(departure.relationship, "required-story");
  assert.match(departure.summary, /story departure closes Cleyra and its Trunk/);
  assert.match(departure.summary, /Guides disagree on the broad last-safe-action label/);
  assert.match(departure.summary, /missed chests during it/);
  assert.match(departure.summary, /Freya's post-Antlion Emerald\/Stiltzkin window/);

  for (const sourceId of ["gamefaqs-cleyra-71891", "jegged-cleyra", "gamerguides-cleyra", "elitegrindlab-cleyra"]) {
    assert.ok(departure.sourceIds.includes(sourceId), `route is missing ${sourceId}`);
  }
  for (const sourceId of departure.sourceIds) {
    assert.ok(sources.some((source) => source.id === sourceId), `unknown route source ${sourceId}`);
  }

  const treasureWindow = missables.find((entry) => entry.id === "missable.disc-2.cleyra.treasures");
  assert.ok(treasureWindow);
  assert.match(treasureWindow.deadline, /exact final cutoff is described differently across guides/);
});

test("Cleyra's evacuation keeps the final-choice conflict and indexed-source limit explicit", () => {
  const warning = missables.find((entry) => entry.id === "missable.disc-2.cleyra.out-of-harms-way");
  const objective = objectives.find((entry) => entry.id === "disc-2.cleyra.out-of-harms-way");
  const cutoff = gameRouteCutoffs.find((entry) => entry.id === "cutoff.cleyra-evacuation.choice-window");
  const source = sources.find((entry) => entry.id === "finalfantasywiki-cleyra-evacuation");
  const evacuationStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.cleyra")?.sections
    .find((section) => section.id === "cleyra-antlion-evacuation")?.steps
    .find((step) => step.id === "cleyra-evacuation-choices");

  assert.ok(warning);
  assert.ok(objective);
  assert.ok(cutoff);
  assert.ok(source);
  assert.equal(warning.action.includes("choose Not Yet"), true);
  assert.match(warning.note, /Not Yet as the conservative route/);
  assert.match(warning.note, /indirect secondary evidence/);
  assert.ok(warning.sourceIds.includes("finalfantasywiki-cleyra-evacuation"));
  assert.ok(objective.sourceIds.includes("finalfantasywiki-cleyra-evacuation"));
  assert.ok(cutoff.sourceIds.includes("finalfantasywiki-cleyra-evacuation"));
  assert.match(cutoff.trigger, /HTTP 402/);
  assert.match(source.notes, /either final observatory response/);
  assert.match(source.notes, /HTTP 402/);
  assert.match(evacuationStep.detail, /indirect evidence only/);
  for (const sourceId of warning.sourceIds) {
    assert.ok(sources.some((entry) => entry.id === sourceId), `${warning.id} references unknown source ${sourceId}`);
  }
});

test("Disc III's Alexandria departure keeps the conservative Treno cutoff visible", () => {
  const departure = gameRouteEdges.find((edge) => edge.id === "story.home-front-to-card-tournament");
  assert.ok(departure);
  assert.equal(departure.fromChapterId, "disc-3.the-home-front");
  assert.equal(departure.toChapterId, "disc-3.card-tournament");
  assert.equal(departure.relationship, "required-story");
  assert.match(departure.summary, /story moves to Treno/);
  assert.match(departure.summary, /sources differ on whether remaining optional activities close/);
  assert.match(departure.summary, /Complete the later city sweep before the story moves to Treno/);

  for (const sourceId of ["gamefaqs-home-front-71891", "jegged-home-front", "gamerguides-home-front", "elitegrindlab-home-front"]) {
    assert.ok(departure.sourceIds.includes(sourceId), `Alexandria departure is missing ${sourceId}`);
    assert.ok(sources.some((source) => source.id === sourceId), `unknown route source ${sourceId}`);
  }

  const localCutoff = walkthroughChapters
    .find((chapter) => chapter.areaId === "disc-3.the-home-front")
    ?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "home-front-check-ates-and-transition");
  assert.ok(localCutoff);
  assert.match(localCutoff.text, /Before continuing from the castle to Treno/);
  assert.match(localCutoff.detail, /Sources differ on whether remaining optional city content closes/);

  for (const missableId of [
    "missable.disc-3.the-home-front.hippaul-racing",
    "missable.disc-3.the-home-front.ates",
    "missable.disc-3.the-home-front.stiltzkin-5",
    "missable.disc-3.the-home-front.found-in-the-shuffle",
  ]) {
    const warning = missables.find((entry) => entry.id === missableId);
    assert.ok(warning, `missing Alexandria warning ${missableId}`);
    assert.ok(warning.warningChapterIds.includes("disc-3.the-home-front"), `${missableId} is not warned in Alexandria`);
  }
});

test("Disc IV's Burmecia Mognet return is scoped to Atla's Vault", () => {
  const atlaVisit = gameRouteEdges.find((edge) => edge.id === "detour.alexandria-to-burmecia-mognet");
  assert.ok(atlaVisit);
  assert.equal(atlaVisit.relationship, "optional-return");
  assert.equal(atlaVisit.fromChapterId, "disc-1.alexandria");
  assert.equal(atlaVisit.toChapterId, "disc-1.burmecia");
  assert.match(atlaVisit.summary, /Atla in the Vault/);
  assert.match(atlaVisit.summary, /deliver the letter for Mogryo/);
  assert.match(atlaVisit.summary, /long, monster-occupied route through the former city/);
  assert.match(atlaVisit.summary, /A first-hand Disc IV recovery run documents/);
  assert.match(atlaVisit.summary, /does not establish the availability of every old chest/);

  for (const sourceId of ["gamefaqs-return-to-gaia-71891", "jegged-mognet-central", "elitegrindlab-burmecia", "gamerguides-side-questing-4"]) {
    assert.ok(atlaVisit.sourceIds.includes(sourceId), `Burmecia return is missing ${sourceId}`);
    assert.ok(sources.some((source) => source.id === sourceId), `unknown route source ${sourceId}`);
  }

  const rejoin = gameRouteEdges.find((edge) => edge.id === "detour.mognet-central-repair-rejoin-gaia");
  assert.ok(rejoin);
  assert.equal(rejoin.fromChapterId, "disc-1.alexandria");
  assert.equal(rejoin.toChapterId, "disc-4.return-to-gaia");
  assert.equal(rejoin.relationship, "rejoin");
  assert.match(rejoin.summary, /Superslick from Ruby/);
  assert.match(rejoin.summary, /Ocean-capable Chocobo and a Dead Pepper/);
  assert.ok(rejoin.sourceIds.includes("gamefaqs-return-to-gaia-71891"));
});

test("Disc IV Mognet route graph follows letters 22–27 through each recipient", () => {
  const expectedStops = [
    ["detour.return-to-gaia-alexandria-mognet", "disc-4.return-to-gaia", "disc-1.alexandria", /Kupo in Alexandria's Steeple.*letter for Atla/],
    ["detour.alexandria-to-burmecia-mognet", "disc-1.alexandria", "disc-1.burmecia", /letter for Mogryo/],
    ["detour.burmecia-to-black-mage-village-mognet", "disc-1.burmecia", "disc-2.magdalene-forest", /letter #22.*#23.*Mogryo.*#24/],
    ["detour.black-mage-village-to-ipsen-mognet", "disc-2.magdalene-forest", "disc-3.ipsens-castle", /letter #24.*#25/],
    ["detour.ipsen-to-fossil-roo-mognet", "disc-3.ipsens-castle", "disc-2.journey-to-outer-continent", /letter #25.*#26.*Quina/],
    ["detour.fossil-roo-to-daguerreo-mognet", "disc-2.journey-to-outer-continent", "disc-3.aerial-exploration", /letter #26.*#27/],
    ["detour.daguerreo-to-alexandria-mognet", "disc-3.aerial-exploration", "disc-1.alexandria", /letter #27.*Superslick/],
    ["detour.mognet-central-repair-rejoin-gaia", "disc-1.alexandria", "disc-4.return-to-gaia", /Mognet Central.*Protect Ring/],
  ];

  for (const [index, [id, from, to, detail]] of expectedStops.entries()) {
    const edge = gameRouteEdges.find((candidate) => candidate.id === id);
    assert.ok(edge, `${id} is represented`);
    assert.equal(edge.fromChapterId, from);
    assert.equal(edge.toChapterId, to);
    assert.equal(edge.relationship, index === expectedStops.length - 1 ? "rejoin" : "optional-return");
    assert.match(edge.summary, detail);
    if (id !== "detour.mognet-central-repair-rejoin-gaia") {
      assert.ok(edge.sourceIds.includes("jegged-mognet-central"));
      assert.ok(edge.sourceIds.includes("cour89-mognet-letters"));
      assert.ok(edge.sourceIds.includes("flactem-disc-4-invincible"));
    } else {
      assert.ok(!edge.sourceIds.includes("flactem-disc-4-invincible"));
    }
    for (const sourceId of edge.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `${id} references unknown source ${sourceId}`);
    }
  }
  const flactem = sources.find((source) => source.id === "flactem-disc-4-invincible");
  assert.ok(flactem);
  assert.match(flactem.notes, /eight-stage Mognet chain/);
  assert.match(flactem.notes, /not for modeled Invincible rejoin edges/);
});

test("Dali keeps the Ice Cavern return open until the Cargo Ship departure", () => {
  const returnToCavern = gameRouteEdges.find((edge) => edge.id === "return.dali-to-ice-cavern");
  assert.ok(returnToCavern, "Dali's optional Ice Cavern return is represented");
  assert.equal(returnToCavern.fromChapterId, "disc-1.village-of-dali");
  assert.equal(returnToCavern.toChapterId, "disc-1.ice-cavern");
  assert.equal(returnToCavern.relationship, "optional-return");
  assert.match(returnToCavern.summary, /sweep missed Ice Cavern chests/);
  assert.match(returnToCavern.summary, /boarding the Cargo Ship/);
  assert.match(returnToCavern.summary, /Game8\/Jinsoku list a broader Disc I\/Beatrix window/);

  for (const sourceId of [
    "gamefaqs-ice-cavern-71891",
    "steam-missable-content-guide-2988011418",
    "gamefaqs-missables-71891",
    "gamefaqs-dali-71891",
    "jegged-ice-cavern",
    "elitegrindlab-ice-cavern",
  ]) {
    assert.ok(returnToCavern.sourceIds.includes(sourceId), `return edge is missing ${sourceId}`);
  }
  for (const sourceId of returnToCavern.sourceIds) {
    assert.ok(sources.some((source) => source.id === sourceId), `unknown route source ${sourceId}`);
  }

  const storyArrival = gameRouteEdges.find((edge) => edge.fromChapterId === "disc-1.ice-cavern" && edge.toChapterId === "disc-1.village-of-dali");
  assert.equal(storyArrival?.relationship, "required-story");
  assert.match(storyArrival.summary, /optional Ice Cavern sweep/);

  const moisLetter = missables.find((record) => record.id === "missable.disc-1.ice-cavern.mois-letter");
  assert.ok(moisLetter);
  assert.ok(!moisLetter.classification.includes("recoverable-later"), "disputed letter recovery is not presented as guaranteed");
  assert.deepEqual(moisLetter.warningChapterIds, ["disc-1.ice-cavern", "disc-1.village-of-dali"]);
  assert.match(moisLetter.note, /Sources agree it is Disc I mail but differ on the exact end point/);
  assert.match(moisLetter.recovery, /had already accepted the letter/);
  assert.ok(moisLetter.sourceIds.includes("steam-missable-content-guide-2988011418"));
  assert.ok(moisLetter.sourceIds.includes("elitegrindlab-ice-cavern"));

  const chestSweep = missables.find((record) => record.id === "missable.disc-1.ice-cavern.treasures");
  assert.ok(chestSweep);
  assert.ok(chestSweep.warningChapterIds.includes("disc-1.village-of-dali"), "the chest warning remains active during the return window");

  const counts = gameRouteEdges.reduce((result, edge) => {
    result[edge.relationship] += 1;
    return result;
  }, { "required-story": 0, "optional-detour": 0, "optional-return": 0, rejoin: 0 });
  assert.equal(gameRouteEdges.length, 96);
  assert.deepEqual(counts, { "required-story": 41, "optional-detour": 2, "optional-return": 30, rejoin: 23 });
  assert.equal(storyPartySequences.length, 10);
});
