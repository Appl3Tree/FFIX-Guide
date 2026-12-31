import assert from "node:assert/strict";
import test from "node:test";
import { createDefaultLibrary, deleteProfile, isProfileNameAvailable, mergeMarks, normalizeLibrary, objectiveAppliesToProfile, parseProgressBackup, renameProfile, setMark, setWarningAcknowledgement } from "../src/domain/progress.ts";
import { excalibur2Checkpoints, excalibur2CollectionCompatibility as excalibur2CollectionCompatibilityData, excalibur2StatPathBudgets as excalibur2StatPathBudgetsData, EXCALIBUR_II_CUTOFF_SECONDS, formatClock, parseClock } from "../src/data/excalibur2.ts";
import { guideAreas, objectiveCategories, objectives } from "../src/data/guide.ts";
import { walkthroughChapters as disc1WalkthroughChaptersData } from "../src/data/walkthroughDisc1.ts";
import { walkthroughChapters as walkthroughChaptersData } from "../src/data/walkthroughDisc3.ts";
import { walkthroughChapters as disc4WalkthroughChaptersData } from "../src/data/walkthroughDisc4.ts";
import { withVerificationEvidence } from "../scripts/verification-evidence.mjs";

const excalibur2CollectionCompatibility = withVerificationEvidence("excalibur2CollectionCompatibility", excalibur2CollectionCompatibilityData);
const excalibur2StatPathBudgets = withVerificationEvidence("excalibur2StatPathBudgets", excalibur2StatPathBudgetsData);
const disc1WalkthroughChapters = withVerificationEvidence("walkthroughChapters", disc1WalkthroughChaptersData);
const walkthroughChapters = withVerificationEvidence("walkthroughChapters", walkthroughChaptersData);
const disc4WalkthroughChapters = withVerificationEvidence("walkthroughChapters", disc4WalkthroughChaptersData);

test("every objective has at least one valid guide chapter pointer", () => {
  const chapterIds = new Set(guideAreas.map((area) => area.id));
  assert.equal(objectives.length, 1040);
  for (const objective of objectives) {
    assert.ok(objective.chapterIds?.length, objective.id);
    assert.ok(objective.chapterIds.every((chapterId) => chapterIds.has(chapterId)), objective.id);
  }
});
test("every objective owns a unique source list and lists each source once", () => {
  assert.equal(new Set(objectives.map((objective) => objective.sourceIds)).size, objectives.length);
  for (const objective of objectives) assert.equal(new Set(objective.sourceIds).size, objective.sourceIds.length, objective.id);
});


test("the initial profile has a stable ID independent of list position", () => {
  const profile = createDefaultLibrary(10).profiles[0];
  assert.equal(profile.id, "profile.default");
  assert.deepEqual(profile.customCategories, [...objectiveCategories]);
});

test("custom completion categories filter custom goals and leave other goal profiles unchanged", () => {
  const library = createDefaultLibrary(10);
  const custom = { ...library.profiles[0], goal: "custom", customCategories: ["collection"] };
  const collectionObjective = { category: "collection", profileIds: ["comprehensive", "custom"] };
  const sharedAteObjective = {
    category: "side-content",
    additionalCategories: ["achievement"],
    additionalCategoryPlatforms: { achievement: ["steam", "ps4", "xbox", "android"] },
    profileIds: ["comprehensive", "custom"],
  };
  const achievementObjective = { category: "achievement", achievementPlatforms: ["steam"], profileIds: ["custom"] };
  const storyObjective = { category: "story", profileIds: ["comprehensive", "custom"] };
  const excludedGoalObjective = { category: "collection", profileIds: ["comprehensive"] };

  assert.equal(objectiveAppliesToProfile(collectionObjective, custom), true);
  assert.equal(objectiveAppliesToProfile(sharedAteObjective, { ...custom, platform: "steam", customCategories: ["achievement"] }), true);
  assert.equal(objectiveAppliesToProfile(sharedAteObjective, { ...custom, platform: "ios", customCategories: ["achievement"] }), false);
  assert.equal(objectiveAppliesToProfile(sharedAteObjective, { ...custom, platform: "ios", customCategories: ["side-content"] }), true);
  assert.equal(objectiveAppliesToProfile(sharedAteObjective, { ...custom, customCategories: ["side-content"] }), true);
  assert.equal(objectiveAppliesToProfile(sharedAteObjective, { ...custom, customCategories: ["collection"] }), false);
  assert.equal(objectiveAppliesToProfile(achievementObjective, { ...custom, platform: "steam", customCategories: ["achievement"] }), true);
  assert.equal(objectiveAppliesToProfile(achievementObjective, { ...custom, platform: "ps4", customCategories: ["achievement"] }), false);
  assert.equal(objectiveAppliesToProfile(achievementObjective, { ...custom, customCategories: ["achievement"] }), false);
  assert.equal(objectiveAppliesToProfile(storyObjective, custom), false);
  assert.equal(objectiveAppliesToProfile(excludedGoalObjective, custom), false);
  assert.equal(objectiveAppliesToProfile(storyObjective, { ...custom, goal: "comprehensive" }), true);

  // Mandatory linear story objectives and automatic story rewards never render as checkboxes
  const mandatoryTicket = objectives.find((entry) => entry.id === "disc-1.alexandria.ticket-booth");
  assert.equal(mandatoryTicket?.mandatoryStory, true);
  for (const goal of ["comprehensive", "achievements", "excalibur-ii", "perfect", "custom"]) {
    assert.equal(objectiveAppliesToProfile(mandatoryTicket, { ...custom, goal }), false);
  }
  for (const objective of objectives.filter((entry) => entry.category === "story")) {
    assert.equal(objective.mandatoryStory, true, `${objective.id} should be marked mandatoryStory`);
    assert.equal(objectiveAppliesToProfile(objective, { ...custom, goal: "comprehensive" }), false);
  }
  // Optional/missable Alexandria objectives remain trackable
  const optionalTownSweep = objectives.find((entry) => entry.id === "disc-1.alexandria.town-collectibles");
  assert.equal(optionalTownSweep?.mandatoryStory, undefined);
  assert.equal(objectiveAppliesToProfile(optionalTownSweep, { ...custom, goal: "comprehensive" }), true);
});

test("category normalization migrates legacy profiles and preserves selected or empty subsets", () => {
  const library = createDefaultLibrary(10);
  const legacy = normalizeLibrary({
    ...library,
    schemaVersion: 3,
    profiles: [{ ...library.profiles[0], customCategories: undefined }],
  });
  assert.deepEqual(legacy.profiles[0].customCategories, [...objectiveCategories]);

  const selected = normalizeLibrary({
    ...library,
    profiles: [{ ...library.profiles[0], goal: "custom", customCategories: ["side-content", "story", "story", "unknown"] }],
  });
  assert.deepEqual(selected.profiles[0].customCategories, ["story", "side-content"]);

  const empty = normalizeLibrary({
    ...library,
    profiles: [{ ...library.profiles[0], goal: "custom", customCategories: [] }],
  });
  assert.deepEqual(empty.profiles[0].customCategories, []);
});

test("renaming a playthrough preserves its progress and trims the name", () => {
  const library = createDefaultLibrary(10);
  const markedProfile = setMark(library.profiles[0], "story.alexandria", true, library.deviceId, 11);
  const renamed = renameProfile({ ...library, profiles: [markedProfile] }, markedProfile.id, "  Reunion run  ", 12);
  assert.equal(renamed.profiles[0].name, "Reunion run");
  assert.equal(renamed.profiles[0].updatedAt, 12);
  assert.equal(renamed.profiles[0].marks["story.alexandria"].complete, true);
  assert.equal(renamed.profiles[0].id, markedProfile.id);
});

test("renaming rejects blank or missing profiles and caps profile names", () => {
  const library = createDefaultLibrary(10);
  assert.equal(renameProfile(library, library.profiles[0].id, "  "), library);
  assert.equal(renameProfile(library, "missing", "Other"), library);
  const renamed = renameProfile(library, library.profiles[0].id, "x".repeat(45), 12);
  assert.equal(renamed.profiles[0].name, "x".repeat(40));
});

test("profile names are unique after trimming and case folding", () => {
  const library = createDefaultLibrary(10);
  const second = { ...library.profiles[0], id: "profile.second", name: "Reunion run" };
  const withProfiles = { ...library, profiles: [...library.profiles, second] };

  assert.equal(isProfileNameAvailable(withProfiles, "  FIRST PLAYTHROUGH  "), false);
  assert.equal(isProfileNameAvailable(withProfiles, "reunion RUN"), false);
  assert.equal(isProfileNameAvailable(withProfiles, "  Reunion run  ", second.id), true);
  assert.equal(isProfileNameAvailable(withProfiles, "Another run"), true);
  assert.equal(isProfileNameAvailable(withProfiles, "  "), false);
  assert.equal(renameProfile(withProfiles, second.id, " FIRST PLAYTHROUGH "), withProfiles);
});

test("deleting the active profile selects its next neighbor and preserves other profiles", () => {
  const library = createDefaultLibrary(10);
  const second = { ...library.profiles[0], id: "profile.second", name: "Second playthrough" };
  const third = { ...library.profiles[0], id: "profile.third", name: "Third playthrough" };
  const withProfiles = { ...library, profiles: [library.profiles[0], second, third], selectedProfileId: second.id };
  const deleted = deleteProfile(withProfiles, second.id);
  assert.deepEqual(deleted.profiles.map((profile) => profile.id), [library.profiles[0].id, third.id]);
  assert.equal(deleted.selectedProfileId, third.id);
});

test("deleting the last profile or an unknown profile is a no-op", () => {
  const library = createDefaultLibrary(10);
  assert.equal(deleteProfile(library, library.profiles[0].id), library);
  assert.equal(deleteProfile(library, "missing"), library);
});

test("normalization preserves valid marks and ignores malformed profiles", () => {
  const source = createDefaultLibrary(10);
  const profile = setMark(source.profiles[0], "story.alexandria.opening", true, source.deviceId, 11);
  const parsed = normalizeLibrary({ ...source, profiles: [profile, { id: "invalid" }] });
  assert.equal(parsed.profiles.length, 1);
  assert.equal(parsed.profiles[0].marks["story.alexandria.opening"].complete, true);
});

test("backup parsing accepts current and supported legacy exports", () => {
  const source = createDefaultLibrary(10);
  assert.deepEqual(parseProgressBackup(source), source);
  assert.deepEqual(parseProgressBackup({ ...source, schemaVersion: 1 }), { ...source, schemaVersion: 4 });

  const awningId = "kit.treasure:item-path.disc-1.alexandria.north-street-awning-potion";
  const startingId = "kit.treasure:item-path.disc-1.alexandria.main-street-start-potion";
  const oldProfile = setMark(source.profiles[0], awningId, true, source.deviceId, 11);
  const [restored] = parseProgressBackup({ ...source, profiles: [oldProfile] }).profiles;
  assert.equal(restored.marks[startingId]?.complete, true);
  assert.deepEqual(restored.marks[awningId], oldProfile.marks[awningId]);
  const unchecked = setMark(restored, startingId, false, source.deviceId, 12);
  assert.equal(parseProgressBackup({ ...source, profiles: [unchecked] }).profiles[0].marks[startingId].complete, false);
});

test("backup parsing rejects malformed or unsupported files before restoration", () => {
  const source = createDefaultLibrary(10);
  const profile = source.profiles[0];
  assert.equal(parseProgressBackup({}), null);
  assert.equal(parseProgressBackup({ ...source, profiles: [] }), null);
  assert.equal(parseProgressBackup({ ...source, deviceId: "d".repeat(121) }), null);
  assert.equal(parseProgressBackup({ ...source, profiles: [{ id: profile.id, name: profile.name }] }), null);
  assert.equal(parseProgressBackup({ ...source, profiles: [profile, profile] }), null);
  assert.equal(parseProgressBackup({
    ...source,
    profiles: Array.from({ length: 101 }, (_, index) => ({ ...profile, id: `profile-${index}`, name: `Run ${index}` })),
    selectedProfileId: "profile-0",
  }), null);
  assert.equal(parseProgressBackup({ ...source, selectedProfileId: "missing-profile" }), null);
  assert.equal(parseProgressBackup({ ...source, schemaVersion: source.schemaVersion + 1 }), null);
});

test("normalization strips non-finite marks, negative revisions, duplicate profiles, and oversized device IDs", () => {
  const source = createDefaultLibrary(10);
  const corrupted = {
    ...source,
    deviceId: "   ",
    profiles: [
      {
        ...source.profiles[0],
        playtimeSeconds: -50,
        createdAt: Number.NaN,
        marks: {
          valid: { complete: true, updatedAt: 50, deviceId: "dev", revision: 2 },
          negativeRev: { complete: false, updatedAt: 60, deviceId: "dev", revision: -3 },
          nanTimestamp: { complete: true, updatedAt: Number.NaN, deviceId: "dev", revision: 1 },
          oversizedDevice: { complete: true, updatedAt: 70, deviceId: "x".repeat(121), revision: 1 },
        },
      },
      { ...source.profiles[0], name: "Duplicate ID" },
      { ...source.profiles[0], id: "   ", name: "Blank ID" },
    ],
  };
  const normalized = normalizeLibrary(corrupted);
  assert.ok(normalized.deviceId.trim().length > 0 && normalized.deviceId.length <= 120);
  assert.equal(normalized.profiles.length, 1);
  assert.equal(normalized.profiles[0].playtimeSeconds, null);
  assert.ok(Number.isFinite(normalized.profiles[0].createdAt));
  assert.equal(normalized.profiles[0].marks.valid.revision, 2);
  assert.equal(normalized.profiles[0].marks.negativeRev.revision, 0);
  assert.equal("nanTimestamp" in normalized.profiles[0].marks, false);
  assert.equal("oversizedDevice" in normalized.profiles[0].marks, false);
});

test("normalization preserves precise and legacy platform choices", () => {
  const source = createDefaultLibrary(10);
  const precise = { ...source.profiles[0], id: "profile.ps4", platform: "ps4" };
  const legacy = { ...source.profiles[0], id: "profile.legacy", platform: "playstation" };
  const parsed = normalizeLibrary({ ...source, profiles: [precise, legacy], selectedProfileId: precise.id });
  assert.equal(parsed.profiles[0].platform, "ps4");
  assert.equal(parsed.profiles[1].platform, "playstation");
});

test("a newer uncheck stays as a tombstone instead of resurrecting an old check", () => {
  const merged = mergeMarks(
    { "sidequest.mognet.delivery": { complete: false, updatedAt: 200, deviceId: "phone", revision: 2 } },
    { "sidequest.mognet.delivery": { complete: true, updatedAt: 100, deviceId: "laptop", revision: 1 } },
  );
  assert.equal(merged["sidequest.mognet.delivery"].complete, false);
});

test("equal timestamp merges resolve deterministically", () => {
  const a = { objective: { complete: true, updatedAt: 100, deviceId: "phone", revision: 2 } };
  const b = { objective: { complete: false, updatedAt: 100, deviceId: "laptop", revision: 2 } };
  assert.deepEqual(mergeMarks(a, b), mergeMarks(b, a));
});

test("legacy profiles migrate to checkpoint storage and valid split times survive backup restore", () => {
  const source = createDefaultLibrary(10);
  const legacyProfile = { ...source.profiles[0], routeCheckpointTimes: undefined, acknowledgedWarnings: undefined };
  const restored = normalizeLibrary({ ...source, schemaVersion: 1, profiles: [legacyProfile] });
  assert.deepEqual(restored.profiles[0].routeCheckpointTimes, {});
  assert.deepEqual(restored.profiles[0].acknowledgedWarnings, {});

  const withSplits = normalizeLibrary({
    ...source,
    profiles: [{
      ...source.profiles[0],
      routeCheckpointTimes: { "alexandria-steeple": 505, malformed: "later", negative: -2 },
    }],
  });
  assert.deepEqual(withSplits.profiles[0].routeCheckpointTimes, { "alexandria-steeple": 505 });
});

test("manual save clocks preserve seconds and reject malformed values", () => {
  assert.equal(formatClock(40_387), "11:13:07");
  assert.equal(parseClock("11:13:07"), 40_387);
  assert.equal(parseClock("12:00"), 43_200);
  assert.equal(parseClock("12:60:00"), undefined);
  assert.equal(parseClock(""), null);
});

test("Excalibur II stat-path budgets reconcile without inventing alternate splits", () => {
  const pickupTarget = excalibur2Checkpoints.find((checkpoint) => checkpoint.id === "excalibur-ii-pickup")?.targetSeconds;
  assert.equal(pickupTarget, 11 * 60 * 60 + 13 * 60 + 7);
  assert.deepEqual(excalibur2StatPathBudgets.map(({ id, extraDetourSeconds, bufferSeconds, checkpointSchedule }) => ({
    id,
    extraDetourSeconds,
    bufferSeconds,
    checkpointSchedule,
  })), [
    { id: "paths-a-b-level-1", extraDetourSeconds: 0, bufferSeconds: 46 * 60 + 53, checkpointSchedule: "published-baseline" },
    { id: "path-c", extraDetourSeconds: 14 * 60 + 45, bufferSeconds: 32 * 60 + 8, checkpointSchedule: "baseline-reference-only" },
    { id: "combined", extraDetourSeconds: 39 * 60 + 45, bufferSeconds: 7 * 60 + 8, checkpointSchedule: "baseline-reference-only" },
  ]);
  for (const budget of excalibur2StatPathBudgets) {
    assert.ok(budget.sourceIds.includes("gamefaqs-perfect-game-41181"));
    assert.equal(pickupTarget + budget.extraDetourSeconds + budget.bufferSeconds, EXCALIBUR_II_CUTOFF_SECONDS);
    if (budget.checkpointSchedule === "baseline-reference-only") assert.match(budget.note, /no per-checkpoint offsets/i);
  }
});

test("Etoh-21's Excalibur II route scopes optional ATE skipping to its own 12-hour plan", () => {
  const note = excalibur2CollectionCompatibility.find((entry) => entry.id === "etoh-ate-skip-policy");
  assert.ok(note);
  assert.match(note.detail, /sole objective is to obtain Excalibur II within 12 hours/);
  assert.match(note.detail, /skip optional ATEs/);
  assert.match(note.detail, /does not prove every Excalibur II route must skip optional ATEs/);
  assert.deepEqual(note.sourceIds, ["ffsky-etoh-excalibur-ii"]);
  assert.deepEqual(note.sourceLinks, [{
    sourceId: "ffsky-etoh-excalibur-ii",
    url: "https://web.archive.org/web/20220811195951/http://www.ffsky.com/article/bc5739_a592.aspx",
    label: "FFSKY archive — Etoh-21 Excalibur II route",
  }]);
});

test("Excalibur II walkthrough gives sourced EXP recipients for stat-path branches", () => {
  const homeFront = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.trouble-on-the-home-front");
  const tantarian = homeFront?.sections.find((section) => section.id === "trouble-library-tantarian");
  const tantarianStep = tantarian?.steps.find((step) => step.id === "trouble-tantarian-pages-and-rewards");
  assert.ok(tantarian?.sourceIds.includes("gamefaqs-perfect-game-41181"));
  assert.match(tantarianStep?.detail ?? "", /Zidane absorb this EXP on Path A or the Level 1 path; have Freya absorb it on Paths B, C, or Combined/);

  const portal = walkthroughChapters.find((chapter) => chapter.areaId === "disc-3.portal-to-another-world");
  const pandemonium = portal?.sections.find((section) => section.id === "portal-pandemonium-mind-control");
  const setup = pandemonium?.preparationGuidance?.setupAdvice ?? "";
  assert.match(setup, /Amdusias goes to Freya on Paths A\/B\/C\/Combined and Zidane on Level 1/);
  assert.match(setup, /Abadon goes to Zidane on Paths A\/B\/Level 1 and Quina on C\/Combined/);
  assert.match(setup, /Shell Dragon goes to Garnet \(Dagger\) on Paths A\/B\/C\/Combined and Zidane on Level 1/);

  for (const [stepId, expected] of [
    ["portal-pandemonium-amdusias", /Freya absorbs this battle's EXP on Paths A\/B\/C\/Combined; Zidane absorbs it on Level 1/],
    ["portal-pandemonium-abadon", /Zidane absorbs this battle's EXP on Paths A\/B\/Level 1; Quina absorbs it on Paths C\/Combined/],
    ["portal-pandemonium-shell-dragon", /Garnet \(Dagger\) absorbs this battle's EXP on Paths A\/B\/C\/Combined; Zidane absorbs it on Level 1/],
  ]) {
    const step = pandemonium?.steps.find((candidate) => candidate.id === stepId);
    assert.match(step?.detail ?? "", expected);
  }
});

test("Excalibur II Burmecia timing distinguishes the full sweep from documented Disc IV recovery", () => {
  const burmecia = disc1WalkthroughChapters.find((chapter) => chapter.areaId === "disc-1.burmecia");
  assert.match(burmecia?.timedRouteNote ?? "", /D1-14 checklist names Ether, Lightning Staff, Mythril Spear, and Germinas Boots/);
  assert.match(burmecia?.timedRouteNote ?? "", /route prose explains how to collect the listed hidden Ether and also takes the required Protection Bell/);
  assert.match(burmecia?.timedRouteNote ?? "", /first-hand Disc IV recovery route documents Cancer, two Softs, Ether, Phoenix Down, and Tent/);
  assert.match(burmecia?.timedRouteNote ?? "", /it does not establish every chest or release\/build/);
  assert.ok(burmecia?.sections.find((section) => section.id === "burmecia-fountain-square-vault")?.sourceIds.includes("gamefaqs-perfect-game-41181"));

  const returnToGaia = disc4WalkthroughChapters.find((chapter) => chapter.areaId === "disc-4.return-to-gaia");
  const recovery = returnToGaia?.sections.find((section) => section.id === "gaia-return-mognet-central")?.steps.find((step) => step.id === "gaia-return-burmecia-old-pickups");
  assert.ok(recovery?.objectiveIds?.includes("disc-4.return-to-gaia.burmecia-pickup-sweep"));
  assert.match(recovery?.detail ?? "", /three optional Mimic chests/);
  assert.match(recovery?.detail ?? "", /does not establish repeat access after opening or behavior on other releases/);
});

test("warning acknowledgement is stored separately from objective completion", () => {
  const source = createDefaultLibrary(10);
  const profile = source.profiles[0];
  const acknowledged = setWarningAcknowledgement(profile, "missable.one-way-gate", true, source.deviceId, 12);
  assert.equal(acknowledged.acknowledgedWarnings["missable.one-way-gate"].complete, true);
  assert.equal(acknowledged.marks["missable.one-way-gate"], undefined);

  const restored = normalizeLibrary({ ...source, profiles: [acknowledged] });
  assert.equal(restored.profiles[0].acknowledgedWarnings["missable.one-way-gate"].complete, true);
  assert.deepEqual(restored.profiles[0].marks, {});
});
