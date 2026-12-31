import assert from "node:assert/strict";
import test from "node:test";
import { achievementCatalogs } from "../src/data/achievements.ts";
import {
  activeTimeEvents as activeTimeEventsData,
  movieCriticEligibleEvents,
  movieCriticExclusiveGroupId,
  movieCriticTarget,
} from "../src/data/ates.ts";
import { achievementSourceCounts, missables as missablesData, objectives } from "../src/data/guide.ts";
import { sources } from "../src/data/sources.ts";
import { ateObjectiveDependencies, guideChapterSequence, objectiveAccessDependencies, objectiveDependencies } from "../src/data/progression.ts";
import { walkthroughChapters as walkthroughChaptersData } from "../src/data/walkthrough.ts";
import { withVerificationEvidence } from "../scripts/verification-evidence.mjs";

const activeTimeEvents = withVerificationEvidence("activeTimeEvents", activeTimeEventsData);
const missables = withVerificationEvidence("missables", missablesData);
const walkthroughChapters = withVerificationEvidence("walkthroughChapters", walkthroughChaptersData);

const eventByObjective = new Map(activeTimeEvents.map((event) => [event.objectiveId, event]));
const objectiveById = new Map(objectives.map((objective) => [objective.id, objective]));
const chapterOrder = new Map(guideChapterSequence.map((chapterId, index) => [chapterId, index]));
const branchEvents = movieCriticEligibleEvents.filter((event) => event.exclusiveGroupId === movieCriticExclusiveGroupId);

test("ATE source links are unique per event", () => {
  for (const event of activeTimeEvents) {
    assert.equal(new Set(event.sourceIds).size, event.sourceIds.length, `${event.id} has duplicate source links`);
  }
});

test("Switch is reported without a platform achievement catalog and stays excluded", () => {
  assert.equal(achievementSourceCounts.switch.count, 0);
  assert.equal(achievementSourceCounts.switch.state, "partial");
  assert.equal(Object.hasOwn(achievementCatalogs, "switch"), false);
  for (const sourceId of ["noisypixel-ffix-switch-review", "jegged-achievements"]) {
    assert.ok(sources.some((source) => source.id === sourceId), `missing Switch achievement source ${sourceId}`);
  }
  assert.match(sources.find((source) => source.id === "noisypixel-ffix-switch-review")?.notes ?? "", /no trophy or achievement system/);
});

test("each supported Movie Critic catalog has an ordered 79-view single-save route", () => {
  assert.equal(movieCriticEligibleEvents.length, 80);
  assert.equal(branchEvents.length, 2);
  assert.equal(ateObjectiveDependencies.length, 32);
  assert.equal(objectiveAccessDependencies.length, 11);
  assert.equal(objectiveDependencies.length, 113);

  const iForgotEvent = eventByObjective.get("ate.alexandria-i-forgot");
  const clownsEvent = eventByObjective.get("ate.alexandria-clowns-on-a-dark-night");
  const steamAteGuideSource = sources.find((source) => source.id === "steam-community-ate-guide");
  assert.ok(iForgotEvent?.note?.includes("Madain Sari cooking choices may affect this later scene"));
  assert.ok(iForgotEvent?.note?.includes("gives no trigger condition"));
  assert.ok(iForgotEvent?.sourceIds.includes("steam-community-ate-guide"));
  assert.equal(clownsEvent?.note, undefined, "the Madain Sari cooking uncertainty belongs to I Forgot!");
  assert.ok(steamAteGuideSource?.notes.includes("labels that possibility unconfirmed and gives no trigger condition"));

  const madainDaggerEvent = eventByObjective.get("ate.madain-daggers-feelings");
  const madainEikoEvent = eventByObjective.get("ate.madain-eikos-feelings");
  const madainAteWarning = missables.find((entry) => entry.id === "missable.disc-2.madain-sari.ates");
  const madainAteStep = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.madain-sari")
    ?.sections.find((section) => section.id === "madain-sari-first-visit-ates")
    ?.steps.find((step) => step.id === "madain-sari-libra-and-dagger-ate");
  const arrPeeGeeZMadainSource = sources.find((source) => source.id === "arrpeegeez-madain-sari");
  assert.ok(madainDaggerEvent?.note?.includes("Jegged and ArrPeeGeeZ place Eiko's Feelings earlier"));
  assert.ok(madainEikoEvent?.note?.includes("Jegged and ArrPeeGeeZ place Eiko's Feelings earlier"));
  assert.ok(madainDaggerEvent?.sourceIds.includes("arrpeegeez-madain-sari"));
  assert.ok(madainAteWarning?.sourceIds.includes("arrpeegeez-madain-sari"));
  assert.ok(madainAteStep?.detail.includes("Jegged and ArrPeeGeeZ place Eiko's Feelings earlier"));
  assert.ok(arrPeeGeeZMadainSource?.notes.includes("before Dagger's Feelings during later exploration"));

  assert.deepEqual(
    movieCriticEligibleEvents
      .filter((event) => event.chapterId === "disc-2.treno")
      .map((event) => event.objectiveId),
    [
      "ate.treno-tradition",
      "ate.treno-pursuit",
      "ate.treno-confusion",
      "ate.treno-ambition",
      "ate.treno-meeting-place",
      "ate.treno-unexpected-visitor",
      "ate.treno-crime-and-punishment",
    ],
    "Treno's Movie Critic route follows the four-source safe screen order",
  );

  const trenoUnexpectedVisitor = eventByObjective.get("ate.treno-unexpected-visitor");
  const trenoCrimeAndPunishment = eventByObjective.get("ate.treno-crime-and-punishment");
  const trenoAteWarning = missables.find((entry) => entry.id === "missable.disc-2.treno.ates");
  const trenoChapter = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.treno");
  const trenoAteRoute = trenoChapter?.sections.find((section) => section.id === "treno-ate-route");
  const trenoFirstSixStep = trenoAteRoute?.steps.find((step) => step.id === "treno-six-screen-ates");
  const trenoCrimeStep = trenoChapter?.sections.flatMap((section) => section.steps)
    .find((step) => step.id === "treno-crime-and-punishment-ate");
  const ffExtremeTrenoSource = sources.find((source) => source.id === "ffextreme-treno");
  const gameFaqTreno79143Source = sources.find((source) => source.id === "gamefaqs-treno-79143");
  const eliteGrindTrenoSource = sources.find((source) => source.id === "elitegrindlab-treno");
  const gameGuidesMovieCriticSource = sources.find((source) => source.id === "gamerguides-movie-critic-guide");
  const ffWikiActiveTimeEventSource = sources.find((source) => source.id === "ffwiki-active-time-event");
  assert.equal(trenoUnexpectedVisitor?.triggerMode, "context-dependent");
  assert.ok(trenoUnexpectedVisitor?.sourceIds.includes("ffextreme-treno"));
  assert.ok(trenoUnexpectedVisitor?.sourceIds.includes("gamefaqs-treno-79143"));
  assert.ok(trenoUnexpectedVisitor?.note?.includes("Mark the mode context-dependent"));
  assert.ok(ffExtremeTrenoSource?.notes.includes("forced if still unseen before continuing north"));
  assert.ok(gameFaqTreno79143Source?.notes.includes("early optional viewing opportunity from a forced fallback"));
  assert.ok(trenoUnexpectedVisitor?.note?.includes("indirect fallback report"));
  assert.ok(eliteGrindTrenoSource?.notes.includes("does not identify that guide"));
  assert.ok(trenoAteWarning?.sourceIds.includes("ffextreme-treno"));
  assert.ok(trenoAteWarning?.recovery.includes("not verified rescue guarantees"));
  assert.ok(trenoAteWarning?.note?.includes("source-reported context-dependent mode"));
  assert.ok(!trenoAteWarning?.note?.includes("keep the earlier prompt mode unverified"));
  assert.ok(trenoFirstSixStep?.detail.includes("GameFAQs 79143 distinguishes an early selectable viewing opportunity from a forced fallback"));
  assert.ok(trenoCrimeAndPunishment?.sourceIds.includes("gamerguides-movie-critic-guide"));
  assert.ok(trenoCrimeAndPunishment?.sourceIds.includes("ffwiki-active-time-event"));
  assert.ok(ffWikiActiveTimeEventSource?.notes.includes("search-indexed Treno ATE list says Crime And Punishment is missable"));
  assert.ok(ffWikiActiveTimeEventSource?.notes.includes("does not identify this event's prompt or playback behavior"));
  assert.ok(ffWikiActiveTimeEventSource?.notes.includes("optional events are viewed with Select while mandatory events activate automatically"));
  assert.ok(ffWikiActiveTimeEventSource?.notes.includes("does not classify Crime And Punishment"));
  assert.equal(trenoCrimeAndPunishment?.triggerMode, "player-selected");
  assert.ok(trenoCrimeAndPunishment?.note?.includes("event-specific sources establish route windows, not the exact optional prompt or automatic playback behavior"));
  assert.ok(trenoCrimeAndPunishment?.note?.includes("indexed article says optional ATEs are viewed with Select and mandatory ones activate automatically"));
  assert.ok(trenoCrimeAndPunishment?.note?.includes("does not classify Crime and Punishment"));
  assert.ok(trenoCrimeAndPunishment?.note?.includes("Gamer Guides' Movie Critic chart explicitly labels automatic scenes"));
  assert.ok(trenoCrimeAndPunishment?.note?.includes("its Crime and Punishment row gives a return route without an automatic label"));
  assert.ok(trenoCrimeAndPunishment?.note?.includes("supports player-selected mode only by inference, not direct playback confirmation"));
  assert.ok(gameGuidesMovieCriticSource?.notes.includes("its chart distinguishes automatic scenes from events the player must trigger"));
  assert.ok(gameGuidesMovieCriticSource?.notes.includes("Crime and Punishment row gives a return route without an automatic label"));
  assert.ok(gameGuidesMovieCriticSource?.notes.includes("supports a player-selected classification by the chart's convention"));
  assert.ok(trenoCrimeStep?.text.includes("View the ATE if a prompt appears"));
  assert.ok(trenoCrimeStep?.detail.includes("supporting player-selected mode only by inference"));
  assert.ok(trenoCrimeStep?.detail.includes("general ATE mechanics say optional events use Select while mandatory events activate automatically"));
  assert.ok(trenoCrimeStep?.detail.includes("do not classify Crime and Punishment"));
  assert.ok(trenoCrimeStep?.detail.includes("Event-specific sources do not directly describe the prompt or establish release/build behavior"));
  assert.ok(trenoCrimeStep?.detail.includes("Gamer Guides' Movie Critic chart"));
  assert.ok(trenoCrimeStep?.detail.includes("Final Fantasy Wiki's indexed ATE list"));
  assert.ok(trenoCrimeStep?.detail.includes("does not describe descending and climbing back out"));
  assert.ok(trenoCrimeStep?.text.includes("If you have already entered, return up to the Corridor"));
  assert.ok(trenoCrimeStep?.text.includes("Confirm the ATE before boarding or proceeding"));

  const daliEvents = movieCriticEligibleEvents.filter((event) => event.chapterId === "disc-1.village-of-dali");
  assert.deepEqual(
    daliEvents.map((event) => event.objectiveId),
    [
      "ate.dali-vivi-confused",
      "ate.dali-dagger-tries",
      "ate.dali-cats-eye",
      "ate.dali-cats-eye-2",
      "ate.dali-dagger-tries-harder",
      "ate.dali-queen-brahnes-steiner",
    ],
    "Dali's Movie Critic route includes the opening choice, town prompts, and automatic final scene",
  );
  assert.deepEqual(eventByObjective.get("ate.dali-cats-eye-2")?.prerequisites, ["ate.dali-cats-eye"]);
  assert.deepEqual(eventByObjective.get("ate.dali-dagger-tries-harder")?.prerequisites, ["ate.dali-dagger-tries"]);
  assert.deepEqual(eventByObjective.get("ate.dali-queen-brahnes-steiner")?.prerequisites, [
    "ate.dali-dagger-tries-harder",
    "ate.dali-cats-eye",
  ]);
  for (const event of daliEvents) {
    for (const sourceId of ["gamefaqs-dali-71891", "jegged-dali", "gamerguides-dali"]) {
      assert.ok(event.sourceIds.includes(sourceId), `${event.title} is missing Dali source ${sourceId}`);
    }
  }
  const daliDaggerTriesHarder = eventByObjective.get("ate.dali-dagger-tries-harder");
  const daliCatsEye2 = eventByObjective.get("ate.dali-cats-eye-2");
  const daliAteWarning = missables.find((entry) => entry.id === "missable.disc-1.village-of-dali.ates");
  const trueAchievementsDaliAteSource = sources.find((entry) => entry.id === "trueachievements-dali-ate-walkthrough");
  const steamAteGuideDaliSource = sources.find((entry) => entry.id === "steam-community-ate-guide");
  const gamerGuidesDaliSource = sources.find((entry) => entry.id === "gamerguides-dali");
  const rpgClassicsDaliSource = sources.find((entry) => entry.id === "rpgclassics-dali-walkthrough");
  const arrPeeGeeZDaliSource = sources.find((entry) => entry.id === "arrpeegeez-dali-walkthrough");
  const daliAteRouteSection = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.village-of-dali")
    ?.sections.find((section) => section.id === "village-road-and-windmill");
  const daliAteRouteStep = daliAteRouteSection?.steps.find((step) => step.id === "dali-town-ate-followup");
  assert.ok(daliDaggerTriesHarder?.trigger.includes("returning from the eastern field"));
  assert.ok(daliDaggerTriesHarder?.trigger.includes("Exact trigger timing remains unverified"));
  assert.ok(daliDaggerTriesHarder?.sourceIds.includes("trueachievements-dali-ate-walkthrough"));
  assert.ok(daliDaggerTriesHarder?.sourceIds.includes("steam-community-ate-guide"));
  assert.ok(daliDaggerTriesHarder?.trigger.includes("Steam ATE checklist reports other patterns"));
  for (const sourceId of ["rpgclassics-dali-walkthrough", "arrpeegeez-dali-walkthrough"]) {
    assert.ok(daliDaggerTriesHarder?.sourceIds.includes(sourceId));
    assert.ok(daliCatsEye2?.sourceIds.includes(sourceId));
    assert.ok(daliAteWarning?.sourceIds.includes(sourceId));
    assert.ok(daliAteRouteSection?.sourceIds.includes(sourceId));
  }
  assert.ok(daliAteRouteSection?.sourceIds.includes("steam-community-ate-guide"));
  assert.ok(rpgClassicsDaliSource?.notes.includes("not treated as the game's exact unlock condition"));
  assert.ok(arrPeeGeeZDaliSource?.notes.includes("neither each scene's screen trigger nor a mandatory order"));
  assert.ok(daliAteRouteStep?.detail.includes("do not settle the exact unlock trigger"));
  assert.ok(daliAteRouteStep?.detail.includes("does not verify one game-state condition"));
  assert.ok(daliAteRouteStep?.text.includes("Steam ATE guide also reports area-transition and Inn-window trigger routes"));
  assert.ok(daliAteWarning?.action.includes("return to the inn to check for Dagger Tries Harder"));
  assert.ok(daliAteWarning?.action.includes("Steam ATE guide also reports area-transition and Inn-window routes"));
  assert.ok(daliAteWarning?.sourceIds.includes("steam-community-ate-guide"));
  assert.ok(daliAteWarning?.note.includes("returned HTTP 402"));
  assert.ok(trueAchievementsDaliAteSource?.notes.includes("Direct page access returned HTTP 402"));
  assert.ok(steamAteGuideDaliSource?.notes.includes("three possible trigger routes"));
  assert.ok(steamAteGuideDaliSource?.notes.includes("explore enough areas"));
  assert.ok(gamerGuidesDaliSource?.notes.includes("After speaking with Vivi, it says Dagger Tries Harder may already have appeared or may appear then"));
  assert.ok(gamerGuidesDaliSource.notes.includes("enter and leave a building to make the prompt appear"));
  assert.ok(daliDaggerTriesHarder?.trigger.includes("Gamer Guides says that after speaking with Vivi the ATE may already have appeared or may appear then"));

  const tournamentTrenoEvents = movieCriticEligibleEvents.filter((event) => event.chapterId === "disc-3.card-tournament");
  assert.deepEqual(
    tournamentTrenoEvents.map((event) => event.objectiveId),
    [
      "ate.treno-eiko-talks-life",
      "ate.treno-how-he-ended-up-here",
      "ate.treno-hippos-prize",
      "ate.treno-memories-by-the-water",
      "ate.treno-city-people",
      "ate.treno-good-old-days",
      "ate.treno-lessons-of-life",
      "ate.treno-home-sweet-home",
      "ate.treno-hallucination",
      "ate.treno-premonition",
    ],
    "Disc III Treno's ten named ATEs include a nine-event route with one branch choice",
  );
  assert.deepEqual(eventByObjective.get("ate.treno-home-sweet-home")?.prerequisites, [
    "ate.treno-good-old-days",
    "ate.treno-lessons-of-life",
  ]);
  for (const event of tournamentTrenoEvents) {
    for (const sourceId of ["gamefaqs-card-tournament-71891", "jegged-treno-tournament", "gamerguides-treno-tournament", "elitegrindlab-treno-tournament"]) {
      assert.ok(event.sourceIds.includes(sourceId), `${event.title} is missing Disc III Treno source ${sourceId}`);
    }
  }

  assert.deepEqual(
    movieCriticEligibleEvents
      .filter((event) => event.chapterId === "disc-2.outer-continent" && event.location.startsWith("Conde Petie"))
      .map((event) => event.objectiveId),
    [
      "ate.conde-petie-vivi-and-couple",
      "ate.conde-petie-quina-accused",
      "ate.conde-petie-quina-cant-communicate",
      "ate.conde-petie-dagger-and-william",
      "ate.conde-petie-hungry-bryan",
    ],
    "Conde Petie's first-visit ATE route follows the sourced five-scene order",
  );

  assert.deepEqual(eventByObjective.get("ate.conde-petie-hungry-bryan")?.prerequisites, [
    "ate.conde-petie-vivi-and-couple",
    "ate.conde-petie-quina-accused",
    "ate.conde-petie-quina-cant-communicate",
    "ate.conde-petie-dagger-and-william",
  ]);

  assert.deepEqual(
    movieCriticEligibleEvents
      .filter((event) => event.chapterId === "disc-2.magdalene-forest")
      .map((event) => event.objectiveId),
    [
      "ate.bmv-everyday-life",
      "ate.bmv-life-on-the-run",
      "ate.bmv-gourmands-nose",
      "ate.bmv-different-language",
      "ate.bmv-visitor-not-invader",
      "ate.bmv-life-cycle",
    ],
    "Black Mage Village's first-visit ATE route follows the three-source safe order",
  );

  assert.deepEqual(eventByObjective.get("ate.bmv-life-on-the-run")?.prerequisites, ["ate.bmv-everyday-life"]);
  assert.deepEqual(eventByObjective.get("ate.bmv-gourmands-nose")?.prerequisites, ["ate.bmv-life-on-the-run"]);
  assert.deepEqual(eventByObjective.get("ate.bmv-different-language")?.prerequisites, ["ate.bmv-gourmands-nose"]);
  assert.deepEqual(eventByObjective.get("ate.bmv-visitor-not-invader")?.prerequisites, ["ate.bmv-different-language"]);
  assert.deepEqual(eventByObjective.get("ate.bmv-life-cycle")?.prerequisites, ["ate.bmv-visitor-not-invader"]);

  const cleyraEvents = movieCriticEligibleEvents.filter((event) => event.chapterId === "disc-2.cleyra");
  assert.deepEqual(
    cleyraEvents.map((event) => event.objectiveId),
    [
      "ate.cleyra-no-yummie-yummies",
      "ate.cleyra-dont-hate-me",
      "ate.cleyra-i-havent-hurt-anyone",
      "ate.cleyra-there-a-mushroom",
    ],
    "Cleyra's tracker order follows the precise pond-entry/re-entry/observatory route",
  );
  for (const event of cleyraEvents) {
    for (const sourceId of ["gamefaqs-cleyra-71891", "jegged-cleyra", "gamerguides-cleyra", "elitegrindlab-cleyra"]) {
      assert.ok(event.sourceIds.includes(sourceId), `${event.title} is missing Cleyra source ${sourceId}`);
    }
  }

  for (const branchEvent of branchEvents) {
    const route = movieCriticEligibleEvents.filter((event) =>
      event.exclusiveGroupId !== movieCriticExclusiveGroupId || event.objectiveId === branchEvent.objectiveId,
    );
    const routeIndex = new Map(route.map((event, index) => [event.objectiveId, index]));

    assert.equal(route.length, movieCriticTarget);
    assert.equal(route.filter((event) => event.exclusiveGroupId === movieCriticExclusiveGroupId).length, 1);

    let previousChapter = -1;
    for (const event of route) {
      const eventChapter = chapterOrder.get(event.chapterId);
      assert.ok(eventChapter !== undefined, `${event.title} has an unordered chapter ${event.chapterId}`);
      assert.ok(eventChapter >= previousChapter, `${event.title} appears before an earlier chapter's ATEs`);
      previousChapter = eventChapter;

      for (const prerequisiteId of event.prerequisites ?? []) {
        const prerequisiteEvent = eventByObjective.get(prerequisiteId);
        if (prerequisiteEvent) {
          assert.ok(routeIndex.has(prerequisiteId), `${event.title} is missing ATE prerequisite ${prerequisiteId}`);
          assert.ok(routeIndex.get(prerequisiteId) < routeIndex.get(event.objectiveId), `${event.title} appears before ${prerequisiteEvent.title}`);
          continue;
        }

        const prerequisiteObjective = objectiveById.get(prerequisiteId);
        assert.ok(prerequisiteObjective, `${event.title} has an unmodeled prerequisite ${prerequisiteId}`);
        const prerequisiteChapters = prerequisiteObjective.chapterIds.map((chapterId) => chapterOrder.get(chapterId));
        assert.ok(prerequisiteChapters.some((index) => index !== undefined && index < eventChapter), `${event.title}'s external prerequisite is not placed earlier in the route`);
        assert.ok(prerequisiteObjective.profileIds.includes("achievements"), `${event.title}'s external prerequisite is hidden from the achievement profile`);
      }
    }

    for (const [platform, records] of Object.entries(achievementCatalogs)) {
      const record = records.find((achievement) =>
        ("parityId" in achievement ? achievement.parityId : achievement.id) === "movie-critic",
      );
      if (!record) {
        assert.equal(platform, "ios", `${platform} is missing Movie Critic without a documented platform exclusion`);
        continue;
      }
      assert.match(record.criteria, new RegExp(String(movieCriticTarget)));
      const pointers = new Set(record.guideObjectiveIds ?? []);
      for (const event of route) {
        assert.ok(pointers.has(event.objectiveId), `${platform} Movie Critic does not point to ${event.objectiveId}`);
      }
      for (const event of route) {
        for (const prerequisiteId of event.prerequisites ?? []) {
          if (eventByObjective.has(prerequisiteId)) continue;
          const prerequisiteObjective = objectiveById.get(prerequisiteId);
          assert.ok(prerequisiteObjective.achievementPlatforms.includes(platform), `${platform} does not show ${event.title}'s external prerequisite`);
        }
      }
    }
  }
});

test("Cleyra's Quina ATEs are linked to the rubbish-pit chest objective", () => {
  const chestObjectiveId = "disc-2.cleyra.rubbish-pit-chests";
  const dependencies = objectiveAccessDependencies.filter((dependency) => dependency.dependentObjectiveId === chestObjectiveId);
  assert.deepEqual(
    dependencies.map((dependency) => dependency.prerequisiteObjectiveId),
    ["ate.cleyra-no-yummie-yummies", "ate.cleyra-there-a-mushroom"],
  );
  assert.ok(dependencies.every((dependency) => dependency.kind === "objective-access"));

  const chestObjective = objectiveById.get(chestObjectiveId);
  assert.ok(chestObjective);
  assert.equal(chestObjective.category, "exploration");
  assert.ok(chestObjective.chapterIds.includes("disc-2.cleyra"));
  for (const dependency of dependencies) {
    for (const sourceId of ["gamefaqs-cleyra-71891", "gamerguides-cleyra", "elitegrindlab-cleyra"]) {
      assert.ok(dependency.sourceIds.includes(sourceId), `${dependency.prerequisiteObjectiveId} is missing ${sourceId}`);
    }
    for (const sourceId of dependency.sourceIds) {
      assert.ok(sources.some((source) => source.id === sourceId), `unknown dependency source ${sourceId}`);
    }
  }

  const cleyraChapter = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.cleyra");
  const rubbishPitStep = cleyraChapter?.sections
    .flatMap((section) => section.steps)
    .find((step) => step.id === "cleyra-quina-rubbish-pit");
  assert.ok(rubbishPitStep);
  assert.ok(rubbishPitStep.objectiveIds.includes(chestObjectiveId));
  assert.match(rubbishPitStep.text, /No Yummy-Yummies! and There A Mushroom!/);
});

test("Quina can be recruited on the documented pre-Cleyra return before the ATE cutoff", () => {
  const recruitObjective = objectiveById.get("disc-1.exploring-lindblum-kingdom.quina-recruit");
  assert.ok(recruitObjective);
  assert.deepEqual(recruitObjective.chapterIds, ["disc-1.exploring-lindblum-kingdom", "disc-2.journey-to-cleyra"]);

  const quinaAteIds = ["ate.cleyra-no-yummie-yummies", "ate.cleyra-there-a-mushroom"];
  const dependencies = objectiveAccessDependencies.filter((dependency) =>
    dependency.prerequisiteObjectiveId === recruitObjective.id && quinaAteIds.includes(dependency.dependentObjectiveId),
  );
  assert.deepEqual(dependencies.map((dependency) => dependency.dependentObjectiveId), quinaAteIds);
  for (const dependency of dependencies) {
    for (const sourceId of ["gamefaqs-exploring-lindblum-71891", "gamefaqs-journey-to-cleyra-71891", "gamefaqs-journey-to-outer-continent-71891", "gamefaqs-cleyra-71891", "jegged-gargan-roo", "jegged-cleyra"]) {
      assert.ok(dependency.sourceIds.includes(sourceId), `${dependency.dependentObjectiveId} is missing ${sourceId}`);
    }
  }

  const missable = missables.find((record) => record.id === "missable.disc-2.cleyra.movie-critic-ates");
  assert.ok(missable);
  assert.deepEqual(missable.warningChapterIds, ["disc-2.cleyra"]);
  assert.match(missable.action, /recruit.*Qu's Marsh.*pre-Cleyra return/i);
  assert.match(missable.consequence, /forced misses.*achievement route/i);
  assert.match(missable.consequence, /rubbish-pit route.*Silk Robe.*Magician Shoes/i);
  assert.match(missable.recovery, /Disc II Qu's Marsh detour before entering Cleyra/i);

  const initialStop = walkthroughChapters.find((chapter) => chapter.areaId === "disc-1.exploring-lindblum-kingdom")
    ?.sections.flatMap((section) => section.steps).find((step) => step.id === "explore-quina-recruit");
  const preCleyraStop = walkthroughChapters.find((chapter) => chapter.areaId === "disc-2.journey-to-cleyra")
    ?.sections.flatMap((section) => section.steps).find((step) => step.id === "journey-cleyra-recruit-quina");
  assert.ok(initialStop);
  assert.match(initialStop.detail, /Disc II Journey to Cleyra detour/);
  assert.ok(preCleyraStop);
  assert.ok(preCleyraStop.objectiveIds.includes(recruitObjective.id));
  assert.match(preCleyraStop.text, /before entering Cleyra/);
});

test("Madain Sari's dinner route follows the supported choices and records source conflicts", () => {
  const chapter = walkthroughChapters.find((entry) => entry.areaId === "disc-2.madain-sari");
  assert.ok(chapter);

  const ateSection = chapter.sections.find((section) => section.id === "madain-sari-first-visit-ates");
  assert.ok(ateSection);
  for (const sourceId of [
    "gamefaqs-madain-sari-71891",
    "gamefaqs-story-minigames-71891",
    "jegged-madain-sari",
    "gamerguides-madain-sari",
    "gamerguides-movie-critic-guide",
    "rpgclassics-madain-sari",
  ]) {
    assert.ok(ateSection.sourceIds.includes(sourceId), `Madain Sari ATE section is missing ${sourceId}`);
  }

  const taskStep = ateSection.steps.find((step) => step.id === "madain-sari-eiko-feelings-tasks");
  assert.ok(taskStep);
  assert.match(taskStep.text, /Momatose to fishing, Mocha to digging up potatoes, and Chimomo to helping in the kitchen/);
  assert.match(taskStep.detail, /Gamer Guides assigns Chimomo to fish and Momatose to the kitchen/);
  assert.match(taskStep.detail, /RPGClassics assigns Mocha to fish and Momatose to potatoes/);
  assert.match(taskStep.detail, /not item rewards/);
  assert.ok(taskStep.objectiveIds.includes("disc-2.madain-sari.best-dinner"));

  const kitchenStep = ateSection.steps.find((step) => step.id === "madain-sari-eiko-kitchen-ate");
  assert.ok(kitchenStep);
  for (const choice of ["11 servings", "leave out Oglop", "Chimomo to cook and lend a hand", "keep Momatose's caught fish", "ask Quina for help"]) {
    assert.ok(kitchenStep.text.includes(choice), `Madain Sari kitchen step is missing ${choice}`);
  }
  assert.match(kitchenStep.detail, /Jegged and RPGClassics recommend Chimomo as cook/);
  assert.match(kitchenStep.detail, /Gamer Guides instead recommends Momatose/);
  assert.match(kitchenStep.detail, /no items/);

  const sourceNotes = new Map(sources.map((source) => [source.id, source.notes]));
  assert.match(sourceNotes.get("gamefaqs-story-minigames-71891"), /Momatose to fishing, Mocha to potatoes, and Chimomo to kitchen help/);
  assert.match(sourceNotes.get("jegged-madain-sari"), /Chimomo cooking and lending a hand/);
  assert.match(sourceNotes.get("gamerguides-madain-sari"), /Chimomo to fish, Mocha to potatoes, and Momatose to kitchen help/);
  assert.match(sourceNotes.get("gamerguides-movie-critic-guide"), /assigns Chimomo to fishing, Mocha to potatoes, and Momatose to kitchen help/);
  assert.match(sourceNotes.get("gamerguides-movie-critic-guide"), /recommends Momatose as cook/);
  assert.match(sourceNotes.get("rpgclassics-madain-sari"), /Mocha to fish, Momatose to potatoes, and Chimomo to kitchen help/);
});
