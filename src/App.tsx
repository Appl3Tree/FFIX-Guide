import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpFromLine,
  BookOpen,
  Check,
  ChevronDown,
  Clapperboard,
  CircleHelp,
  Compass,
  Database,
  ExternalLink,
  Menu,
  Map,
  Search,
  ShieldAlert,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import {
  excalibur2Checkpoints,
  excalibur2CollectionCompatibility,
  excalibur2StatPathBudgets,
  excalibur2TimerEvidence,
  EXCALIBUR_II_CUTOFF_SECONDS,
  EXCALIBUR_II_SIGNIFICANT_DELAY_SECONDS,
  formatClock,
  parseClock,
} from "./data/excalibur2";
import { activeTimeEvents, movieCriticEligibleEvents, movieCriticTarget } from "./data/ates";
import {
  ateObjectiveDependencies,
  gameRouteCoverage,
  gameRouteCutoffs,
  gameRouteEdges,
  guideChapterSequence,
  guideSequenceEdges,
  objectiveAccessDependencies,
  questPrerequisiteDependencies,
  storyPartySequences,
} from "./data/progression";
import {
  arcs,
  guideAreas,
  missables,
  objectives,
  objectiveCategories,
  referenceInventory,
  sideContentInventory,
  type GuideArea,
  type GoalProfile,
  type MissableClassification,
  type MissableRecord,
  type ObjectiveCategory,
  type PlatformChoice,
  type RouteChoice,
  type WalkthroughChapter,
  type WalkthroughStepKind,
} from "./data/guide";
import type { SourceLink } from "./data/sourceLinks";
import { CloudSyncControl } from "./components/CloudSyncControl.tsx";
import { PageHeading } from "./components/PageHeading";
import type { AppView } from "./domain/navigation";
import {
  parseProgressBackup,
  readLibrary,
  STORAGE_KEY,
  newId,
  deleteProfile,
  isProfileNameAvailable,
  objectiveAppliesToProfile,
  renameProfile,
  setMark,
  setWarningAcknowledgement,
  toggleMark,
  type PlaythroughProfile,
  type ProgressLibrary,
} from "./domain/progress";
import { unmetObjectivePrerequisites } from "./domain/progression";
import { cutoffWarningsForAdvance } from "./domain/missableGate";
import { useCloudSync } from "./hooks/useCloudSync.ts";
import { platformLabels, platformOptions } from "./domain/platform";
import { loadAllWalkthroughChapters, loadWalkthroughArc } from "./data/walkthroughLoaders.ts";

type View = AppView;

const ReferenceView = lazy(() => import("./components/ReferenceView").then((module) => ({ default: module.ReferenceView })));
const AchievementsView = lazy(() => import("./components/AchievementsView").then((module) => ({ default: module.AchievementsView })));

const navItems: { id: View; label: string; icon: typeof Compass }[] = [
  { id: "overview", label: "Overview", icon: Compass },
  { id: "route", label: "Route Map", icon: Map },
  { id: "walkthrough", label: "Walkthrough", icon: BookOpen },
  { id: "ates", label: "ATE Tracker", icon: Clapperboard },
  { id: "missables", label: "Missables", icon: ShieldAlert },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "reference", label: "Reference", icon: Database },
];

const goalLabels: Record<GoalProfile, string> = {
  comprehensive: "Comprehensive Playthrough",
  achievements: "100% Achievements",
  "excalibur-ii": "Excalibur II Run",
  perfect: "Advanced Perfect Game",
  custom: "Custom Completion",
};

const objectiveCategoryDetails: Record<ObjectiveCategory, { label: string; description: string }> = {
  story: { label: "Story and required encounters", description: "Main progression, required bosses, and story milestones." },
  exploration: { label: "Exploration", description: "Area routes, pickup sweeps, and discoveries." },
  collection: { label: "Collections", description: "Items, equipment, and counted sets." },
  "side-content": { label: "Side content", description: "Optional quests, minigames, and events." },
  achievement: { label: "Achievements", description: "Platform achievement and trophy objectives." },
  advanced: { label: "Advanced challenges", description: "Excalibur II and perfect-save objectives." },
};

const objectiveCategoryOptions = objectiveCategories.map((id) => ({ id, ...objectiveCategoryDetails[id] }));

const routeLabels: Record<RouteChoice, string> = {
  standard: "Standard route",
  "excalibur-ii": "Excalibur II route",
  "advanced-perfect": "Advanced perfect-game route",
};

const missableClassificationLabels: Record<MissableClassification, string> = {
  "permanently-missable": "Permanent on this save",
  "missable-opportunity": "One-time opportunity",
  "recoverable-later": "Recoverable later",
  "limited-quantity": "Limited quantity",
  "recommended-now": "Recommended now",
  "mutually-exclusive": "Exclusive outcome",
  "time-sensitive": "Timed",
  conditional: "Conditional",
  "version-dependent": "Version-dependent",
};

const walkthroughStepLabels: Record<WalkthroughStepKind, string> = {
  required: "Story",
  pickup: "Collect",
  optional: "Optional",
  cutoff: "Limited window",
  combat: "Battle",
  save: "Save / Mognet",
};

function walkthroughChapterContent(areaId: string, chapters: WalkthroughChapter[]) {
  return chapters.find((chapter) => chapter.areaId === areaId);
}

function walkthroughSearchText(areaId: string, chapters: WalkthroughChapter[]) {
  const content = walkthroughChapterContent(areaId, chapters);
  if (!content) return "";
  return [content.overview, ...content.sections.flatMap((section) => [
    section.title,
    section.summary ?? "",
    ...(section.preparationGuidance ? [
      section.preparationGuidance.suggestedLevelSubject ?? "",
      section.preparationGuidance.levelRationale,
      section.preparationGuidance.difficultyAssessment ?? "",
      section.preparationGuidance.optionalGrinding,
      section.preparationGuidance.setupAdvice,
    ] : []),
    ...section.steps.flatMap((step) => [step.text, step.detail ?? ""]),
  ])].join(" ").toLowerCase();
}

const authoredChapterCount = guideAreas.length;

function objectiveIdAppliesToProfile(objectiveId: string, profile: PlaythroughProfile) {
  const objective = objectives.find((item) => item.id === objectiveId);
  return !objective || objectiveAppliesToProfile(objective, profile);
}

function missableAppliesToProfile(record: (typeof missables)[number], profile: PlaythroughProfile) {
  const objective = objectives.find((item) => item.id === record.objectiveId);
  const objectiveApplies = !objective || objectiveAppliesToProfile(objective, profile);
  const routeApplies = !record.routeChoices || record.routeChoices.includes(profile.route);
  return objectiveApplies && routeApplies;
}

function objectiveIsComplete(profile: PlaythroughProfile, objectiveId: string) {
  const groupedEvents = activeTimeEvents.filter((event) => {
    if (event.groupObjectiveId !== objectiveId) return false;
    const objective = objectives.find((item) => item.id === event.objectiveId);
    return !objective || objectiveAppliesToProfile(objective, profile);
  });
  if (groupedEvents.length > 0) return ateGroupIsComplete(profile, objectiveId);
  return profile.marks[objectiveId]?.complete === true;
}

function ateGroupIsComplete(profile: PlaythroughProfile, objectiveId: string) {
  const groupedEvents = activeTimeEvents.filter((event) => {
    if (event.groupObjectiveId !== objectiveId) return false;
    const objective = objectives.find((item) => item.id === event.objectiveId);
    return !objective || objectiveAppliesToProfile(objective, profile);
  });
  if (groupedEvents.length === 0) return false;
  const checkedExclusiveGroups = new Set<string>();
  return groupedEvents.every((event) => {
    if (!event.exclusiveGroupId) return profile.marks[event.objectiveId]?.complete === true;
    if (checkedExclusiveGroups.has(event.exclusiveGroupId)) return true;
    checkedExclusiveGroups.add(event.exclusiveGroupId);
    return groupedEvents.some((candidate) => candidate.exclusiveGroupId === event.exclusiveGroupId && profile.marks[candidate.objectiveId]?.complete === true);
  });
}

function missableProgressState(record: (typeof missables)[number], profile: PlaythroughProfile) {
  if (!missableAppliesToProfile(record, profile)) return "excluded" as const;
  if (objectiveIsComplete(profile, record.objectiveId)) return "complete" as const;
  const currentIndex = guideChapterSequence.indexOf(profile.currentAreaId ?? "");
  if (currentIndex < 0) return "area-unset" as const;
  if (!record.warningChapterIds?.length) return "unplaced" as const;
  const warningIndexes = record.warningChapterIds
    .map((chapterId) => guideChapterSequence.indexOf(chapterId))
    .filter((index) => index >= 0);
  if (warningIndexes.length === 0) return "unplaced" as const;
  const firstWarningIndex = Math.min(...warningIndexes);
  const lastWarningIndex = Math.max(...warningIndexes);
  if (currentIndex < firstWarningIndex) return "available-later" as const;
  if (currentIndex > lastWarningIndex) {
    return record.classification.includes("recoverable-later") ? "recoverable" as const : "missed" as const;
  }
  return "actionable" as const;
}

function applicableMissables(profile: PlaythroughProfile) {
  return missables.filter((record) => missableAppliesToProfile(record, profile));
}

function pendingMissables(profile: PlaythroughProfile) {
  return applicableMissables(profile).filter((record) => missableProgressState(record, profile) !== "complete");
}

function warningIsAcknowledged(record: MissableRecord, profile: PlaythroughProfile) {
  return profile.acknowledgedWarnings[record.id]?.complete === true;
}

function readView(): View {
  const value = window.location.hash.replace(/^#\/?/, "");
  return navItems.some((item) => item.id === value) ? (value as View) : "overview";
}

function makeProfile(name: string, now = Date.now()): PlaythroughProfile {
  const normalizedName = name.trim();
  return {
    id: newId("profile"),
    name: normalizedName || "New playthrough",
    goal: "comprehensive",
    customCategories: [...objectiveCategories],
    route: "standard",
    platform: "unselected",
    currentAreaId: null,
    playtimeSeconds: null,
    routeCheckpointTimes: {},
    acknowledgedWarnings: {},
    marks: {},
    createdAt: now,
    updatedAt: now,
  };
}

function profileOptionLabel(profile: PlaythroughProfile, profiles: PlaythroughProfile[]) {
  const matchingProfiles = profiles.filter((candidate) => candidate.name.trim().toLowerCase() === profile.name.trim().toLowerCase());
  if (matchingProfiles.length < 2) return profile.name;
  return `${profile.name} (${matchingProfiles.findIndex((candidate) => candidate.id === profile.id) + 1})`;
}

function App() {
  const [library, setLibrary] = useState<ProgressLibrary>(() => readLibrary());
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileCloseButtonRef = useRef<HTMLButtonElement>(null);
  const mainColumnRef = useRef<HTMLDivElement>(null);
  const mobileCloseFocusTargetRef = useRef<"menu" | "main" | null>(null);
  const sync = useCloudSync(library, setLibrary);
  const [view, setView] = useState<View>(() => readView());
  const [guideSources, setGuideSources] = useState<readonly SourceLink[] | null>(null);
  const [sourceLoadError, setSourceLoadError] = useState(false);
  const [search, setSearch] = useState("");
  const [walkthroughChapters, setWalkthroughChapters] = useState<WalkthroughChapter[] | null>(null);
  const [walkthroughLoadError, setWalkthroughLoadError] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [requestedChapter, setRequestedChapter] = useState<{ id: string; nonce: number } | null>(null);
  const [pendingGateReview, setPendingGateReview] = useState<{ profileId: string; targetAreaId: string; records: MissableRecord[] } | null>(null);
  const [pendingAteChoice, setPendingAteChoice] = useState<{ groupObjectiveId: string; events: typeof activeTimeEvents } | null>(null);
  const importInput = useRef<HTMLInputElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const activeProfile = library.profiles.find((profile) => profile.id === library.selectedProfileId) ?? library.profiles[0];
  const isNewProfileNameDuplicate = Boolean(profileName.trim()) && !isProfileNameAvailable(library, profileName);
  const shouldLoadSources = view === "route" || view === "walkthrough" || view === "ates" || view === "missables";
  const shouldLoadWalkthrough = search.trim().length > 0;
  const searchResults = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];
    const matches: { label: string; context: string; view: View; chapterId?: string }[] = [
      ...guideAreas.map((item) => ({ label: item.title, context: "Walkthrough chapter", view: "walkthrough" as View, chapterId: item.id })),
      ...(walkthroughChapters?.flatMap((chapter) => chapter.sections.flatMap((section) => section.steps.map((step) => ({ label: step.text, context: section.title, view: "walkthrough" as View, chapterId: chapter.areaId })))) ?? []),
      ...missables.map((item) => ({ label: item.title, context: "Missables", view: "missables" as View })),
      ...activeTimeEvents.map((item) => ({ label: item.title, context: `ATE · ${item.location}`, view: "ates" as View })),
      ...sideContentInventory.map((label) => ({ label, context: "Side content", view: "reference" as View })),
      ...referenceInventory.map((label) => ({ label, context: "Reference database", view: "reference" as View })),
      ...navItems.map((item) => ({ label: item.label, context: "Guide section", view: item.id })),
    ];
    return matches.filter((item) => item.label.toLowerCase().includes(query)).slice(0, 8);
  }, [search, walkthroughChapters]);

  useEffect(() => {
    if (!shouldLoadWalkthrough || walkthroughChapters || walkthroughLoadError) return;
    let current = true;
    loadAllWalkthroughChapters().then((chapters) => {
      if (current) setWalkthroughChapters(chapters);
    }).catch(() => {
      if (current) setWalkthroughLoadError(true);
    });
    return () => { current = false; };
  }, [shouldLoadWalkthrough, walkthroughChapters, walkthroughLoadError]);

  useEffect(() => {
    if (!shouldLoadSources || guideSources || sourceLoadError) return;
    import("./data/sourceLinks").then(({ sourceLinks: records }) => {
      setGuideSources(records);
    }).catch(() => {
      setSourceLoadError(true);
    });
  }, [shouldLoadSources, guideSources, sourceLoadError]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
    } catch {
      // Keep the guide usable if browser storage is unavailable; export remains available.
    }
  }, [library]);

  useEffect(() => {
    const handleHash = () => setView(readView());
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    if (mainColumnRef.current) mainColumnRef.current.inert = mobileNavOpen;
    if (mobileNavOpen) {
      mobileCloseButtonRef.current?.focus();
      return;
    }
    const target = mobileCloseFocusTargetRef.current;
    mobileCloseFocusTargetRef.current = null;
    if (target === "menu") mobileMenuButtonRef.current?.focus();
    else if (target === "main") document.getElementById("main-content")?.focus();
  }, [mobileNavOpen]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInput.current?.focus();
        setSearchOpen(true);
      }
      if (event.key === "Escape") setSearchOpen(false);
    };
    const handleOutsideClick = (event: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    window.addEventListener("mousedown", handleOutsideClick);
    return () => {
      window.removeEventListener("keydown", handleShortcut);
      window.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const navigate = (nextView: View) => {
    if (mobileNavOpen) mobileCloseFocusTargetRef.current = "main";
    setView(nextView);
    setMobileNavOpen(false);
    setSearchOpen(false);
    if (window.location.hash !== `#${nextView}`) window.location.hash = nextView;
    const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const openChapter = (chapterId: string) => {
    const area = guideAreas.find((item) => item.id === chapterId);
    if (!area) return;
    setSearch("");
    setRequestedChapter((current) => ({ id: area.id, nonce: (current?.nonce ?? 0) + 1 }));
    navigate("walkthrough");
  };

  const updateProfile = (updates: Partial<PlaythroughProfile>) => {
    setLibrary((current) => ({
      ...current,
      profiles: current.profiles.map((profile) => profile.id === activeProfile.id
        ? { ...profile, ...updates, updatedAt: Date.now() }
        : profile),
    }));
  };

  const updateGoal = (goal: GoalProfile) => {
    const route: RouteChoice = goal === "excalibur-ii" ? "excalibur-ii" : goal === "perfect" ? "advanced-perfect" : "standard";
    updateProfile({ goal, route });
  };

  const toggleCustomCategory = (category: ObjectiveCategory) => {
    setLibrary((current) => ({
      ...current,
      profiles: current.profiles.map((profile) => {
        if (profile.id !== current.selectedProfileId) return profile;
        const selected = new Set(profile.customCategories);
        if (selected.has(category)) selected.delete(category);
        else selected.add(category);
        return {
          ...profile,
          customCategories: objectiveCategories.filter((candidate) => selected.has(candidate)),
          updatedAt: Date.now(),
        };
      }),
    }));
  };

  const requestCurrentAreaChange = (targetAreaId: string | null) => {
    const currentAreaId = activeProfile.currentAreaId;
    if (!targetAreaId || !currentAreaId) {
      updateProfile({ currentAreaId: targetAreaId });
      return;
    }
    const currentIndex = guideChapterSequence.indexOf(currentAreaId);
    const targetIndex = guideChapterSequence.indexOf(targetAreaId);
    if (targetIndex <= currentIndex || currentIndex < 0 || targetIndex < 0) {
      updateProfile({ currentAreaId: targetAreaId });
      return;
    }
    const gateRecords = cutoffWarningsForAdvance(
      applicableMissables(activeProfile),
      currentAreaId,
      targetAreaId,
      guideChapterSequence,
      (objectiveId) => objectiveIsComplete(activeProfile, objectiveId),
      (warningId) => activeProfile.acknowledgedWarnings[warningId]?.complete === true,
    );
    if (gateRecords.length > 0) setPendingGateReview({ profileId: activeProfile.id, targetAreaId, records: gateRecords });
    else updateProfile({ currentAreaId: targetAreaId });
  };

  const acknowledgeWarning = (warningId: string) => {
    setLibrary((current) => ({
      ...current,
      profiles: current.profiles.map((profile) => profile.id === activeProfile.id
        ? setWarningAcknowledgement(profile, warningId, !profile.acknowledgedWarnings[warningId]?.complete, current.deviceId)
        : profile),
    }));
  };

  const acknowledgeGateAndContinue = () => {
    if (!pendingGateReview) return;
    const { profileId, targetAreaId, records } = pendingGateReview;
    const now = Date.now();
    setLibrary((current) => ({
      ...current,
      profiles: current.profiles.map((profile) => {
        if (profile.id !== profileId) return profile;
        const nextProfile = records.reduce(
          (next, record) => setWarningAcknowledgement(next, record.id, true, current.deviceId, now),
          profile,
        );
        return { ...nextProfile, currentAreaId: targetAreaId, updatedAt: now };
      }),
    }));
    setPendingGateReview(null);
  };

  const addProfile = () => {
    const normalizedName = profileName.trim().slice(0, 40);
    if (!normalizedName) {
      setProfileMessage("Enter a profile name of 1–40 characters.");
      return;
    }
    if (!isProfileNameAvailable(library, normalizedName)) {
      setProfileMessage("A profile with that name already exists. Choose a different name.");
      return;
    }
    const nextProfile = makeProfile(normalizedName);
    setLibrary((current) => ({
      ...current,
      profiles: [...current.profiles, nextProfile],
      selectedProfileId: nextProfile.id,
    }));
    setProfileName("");
    setProfileMessage(`Created “${nextProfile.name}”.`);
  };

  const renameActiveProfile = (name: string) => {
    const normalizedName = name.trim().slice(0, 40);
    if (!normalizedName) {
      setProfileMessage("Enter a profile name of 1–40 characters.");
      return;
    }
    if (!isProfileNameAvailable(library, normalizedName, activeProfile.id)) {
      setProfileMessage("A profile with that name already exists. Choose a different name.");
      return;
    }
    const nextLibrary = renameProfile(library, activeProfile.id, name);
    if (nextLibrary === library) {
      setProfileMessage("That profile name could not be saved.");
      return;
    }
    setLibrary(nextLibrary);
    setProfileMessage(`Renamed profile to “${name.trim().slice(0, 40)}”.`);
  };

  const deleteActiveProfile = () => {
    if (library.profiles.length <= 1) {
      setProfileMessage("At least one playthrough profile must remain.");
      return;
    }
    const confirmed = window.confirm(`Delete “${activeProfile.name}” and all progress saved in that profile? This cannot be undone.`);
    if (!confirmed) {
      setProfileMessage(`Deletion canceled. “${activeProfile.name}” and its progress were kept.`);
      return;
    }
    const nextLibrary = deleteProfile(library, activeProfile.id);
    if (nextLibrary === library) return;
    setLibrary(nextLibrary);
    setProfileMessage(`Deleted “${activeProfile.name}”.`);
  };

  const toggleObjective = (id: string) => {
    const groupedEvents = activeTimeEvents.filter((event) => {
      if (event.groupObjectiveId !== id) return false;
      const objective = objectives.find((item) => item.id === event.objectiveId);
      return !objective || objectiveAppliesToProfile(objective, activeProfile);
    });
    const event = activeTimeEvents.find((item) => item.objectiveId === id);
    if (groupedEvents.length > 0 && !objectiveIsComplete(activeProfile, id)) {
      const choiceEvents = groupedEvents.filter((candidate) => candidate.exclusiveGroupId);
      const selectedChoice = choiceEvents.find((candidate) => activeProfile.marks[candidate.objectiveId]?.complete === true);
      if (choiceEvents.length > 0 && !selectedChoice) {
        setPendingAteChoice({ groupObjectiveId: id, events: choiceEvents });
        return;
      }
    }
    setLibrary((current) => ({
      ...current,
      profiles: current.profiles.map((profile) => {
        if (profile.id !== activeProfile.id) return profile;
        const now = Date.now();
        if (groupedEvents.length > 0) {
          const complete = !objectiveIsComplete(profile, id);
          const selectedChoice = groupedEvents.find((candidate) => candidate.exclusiveGroupId && profile.marks[candidate.objectiveId]?.complete === true);
          const nextProfile = groupedEvents.reduce((next, groupedEvent) => {
            const eventComplete = groupedEvent.exclusiveGroupId
              ? complete && groupedEvent.objectiveId === selectedChoice?.objectiveId
              : complete;
            return setMark(next, groupedEvent.objectiveId, eventComplete, current.deviceId, now);
          }, profile);
          return setMark(nextProfile, id, complete, current.deviceId, now);
        }
        if (event) {
          const complete = !profile.marks[id]?.complete;
          let nextProfile = profile;
          if (complete && event.exclusiveGroupId) {
            nextProfile = activeTimeEvents
              .filter((candidate) => candidate.exclusiveGroupId === event.exclusiveGroupId && candidate.objectiveId !== id)
              .reduce((next, sibling) => setMark(next, sibling.objectiveId, false, current.deviceId, now), nextProfile);
          }
          nextProfile = setMark(nextProfile, id, complete, current.deviceId, now);
          const allGroupEventsComplete = ateGroupIsComplete(nextProfile, event.groupObjectiveId);
          return setMark(nextProfile, event.groupObjectiveId, allGroupEventsComplete, current.deviceId, now);
        }
        return toggleMark(profile, id, current.deviceId, now);
      }),
    }));
  };

  const completeAteGroup = (groupObjectiveId: string, selectedBranchObjectiveId: string) => {
    const groupEvents = activeTimeEvents.filter((event) => event.groupObjectiveId === groupObjectiveId);
    const branchGroupId = groupEvents.find((event) => event.objectiveId === selectedBranchObjectiveId)?.exclusiveGroupId;
    if (!branchGroupId) return;
    setLibrary((current) => ({
      ...current,
      profiles: current.profiles.map((profile) => {
        if (profile.id !== activeProfile.id) return profile;
        const now = Date.now();
        const nextProfile = groupEvents.reduce((next, event) => {
          const complete = event.exclusiveGroupId === branchGroupId
            ? event.objectiveId === selectedBranchObjectiveId
            : true;
          return setMark(next, event.objectiveId, complete, current.deviceId, now);
        }, profile);
        return setMark(nextProfile, groupObjectiveId, true, current.deviceId, now);
      }),
    }));
    setPendingAteChoice(null);
  };

  const exportProgress = () => {
    const blob = new Blob([JSON.stringify(library, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "FFIX-Guide-progress.json";
    anchor.click();
    URL.revokeObjectURL(url);
    setProfileMessage("Progress backup downloaded.");
  };

  const importProgress = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const restored = parseProgressBackup(parsed);
      if (!restored) {
        setProfileMessage("This file is not a valid FFIX Guide backup or uses a newer backup version.");
        return;
      }
      setLibrary(restored);
      setProfileMessage(`Restored ${restored.profiles.length} playthrough profile${restored.profiles.length === 1 ? "" : "s"}.`);
    } catch {
      setProfileMessage("That file could not be read as an FFIX Guide backup.");
    }
  };

  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main-content");
          if (main) {
            main.focus();
            main.scrollIntoView({ block: "start" });
          }
        }}
      >
        Skip to main content
      </a>
      <Sidebar
        activeView={view}
        mobileOpen={mobileNavOpen}
        closeButtonRef={mobileCloseButtonRef}
        onNavigate={navigate}
        onClose={() => {
          mobileCloseFocusTargetRef.current = "menu";
          setMobileNavOpen(false);
        }}
      />
      {mobileNavOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => { mobileCloseFocusTargetRef.current = "menu"; setMobileNavOpen(false); }} />}
      <div ref={mainColumnRef} className="main-column">
        <header className="topbar">
          <button
            ref={mobileMenuButtonRef}
            className="icon-button mobile-menu"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNavOpen}
            onClick={() => {
              if (mobileNavOpen) {
                mobileCloseFocusTargetRef.current = "menu";
                setMobileNavOpen(false);
                return;
              }
              setMobileNavOpen(true);
            }}
          >
            {mobileNavOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <div className="breadcrumb"><span>FFIX GUIDE</span><span className="slash">/</span><strong>{navItems.find((item) => item.id === view)?.label}</strong></div>
          <div className="topbar-tools">
            <div className="search-wrap" ref={searchWrapRef}>
              <label className="searchbox">
                <Search size={16} aria-hidden="true" />
                <input ref={searchInput} value={search} onFocus={() => setSearchOpen(true)} onChange={(event) => { setSearch(event.target.value); setSearchOpen(true); }} placeholder="Search this guide" aria-label="Search this guide" aria-controls={searchOpen && search.trim() ? "guide-search-results" : undefined} />
                <kbd>⌘ K</kbd>
              </label>
              {searchOpen && search.trim() && <div className="search-results" id="guide-search-results" role="region" aria-label="Guide search results" aria-live="polite">
                {searchResults.length > 0 ? searchResults.map((result, index) => <button key={`${result.view}.${result.label}.${index}`} onMouseDown={(event) => event.preventDefault()} onClick={() => {
                  if (result.chapterId) {
                    openChapter(result.chapterId);
                  } else {
                    navigate(result.view);
                    setSearch("");
                  }
                }}><strong>{result.label}</strong><span>{result.context}</span></button>) : <p>No matching guide records yet.</p>}
                {!walkthroughChapters && !walkthroughLoadError && <p role="status">Loading detailed chapter search…</p>}
                {walkthroughLoadError && <p role="status">Detailed chapter search could not load. Other guide sections remain searchable.</p>}
              </div>}
            </div>
            <label className="profile-select-label">
              <span className="sr-only">Active playthrough profile</span>
              <select
                value={activeProfile.id}
                onChange={(event) => setLibrary((current) => ({ ...current, selectedProfileId: event.target.value }))}
              >
                {library.profiles.map((profile) => <option value={profile.id} key={profile.id}>{profileOptionLabel(profile, library.profiles)}</option>)}
              </select>
              <ChevronDown size={15} aria-hidden="true" />
            </label>
            <CloudSyncControl sync={sync} />
          </div>
        </header>

        <main id="main-content" tabIndex={-1} className="content-area">
          {view === "overview" && <Overview
            profile={activeProfile}
            profileCount={library.profiles.length}
            profiles={library.profiles}
            activeProfileId={activeProfile.id}
            profileName={profileName}
            profileMessage={profileMessage}
            isNewProfileNameDuplicate={isNewProfileNameDuplicate}
            onNameChange={setProfileName}
            onProfileChange={(selectedProfileId) => setLibrary((current) => ({ ...current, selectedProfileId }))}
            onAddProfile={addProfile}
            onRenameProfile={renameActiveProfile}
            onDeleteProfile={deleteActiveProfile}
            onGoalChange={updateGoal}
            onToggleCustomCategory={toggleCustomCategory}
            onRouteChange={(route) => updateProfile({ route })}
            onPlatformChange={(platform) => updateProfile({ platform })}
            onCurrentAreaChange={requestCurrentAreaChange}
            onAcknowledgeWarning={acknowledgeWarning}
            onPlaytimeChange={(playtimeSeconds) => updateProfile({ playtimeSeconds })}
            onRecordRouteCheckpoint={(checkpointId, seconds) => updateProfile({
              routeCheckpointTimes: { ...activeProfile.routeCheckpointTimes, [checkpointId]: seconds },
            })}
            onNavigate={navigate}
            onToggle={toggleObjective}
            onExport={exportProgress}
            onImport={() => importInput.current?.click()}
          />}
          {view === "route" && <RouteMap profile={activeProfile} sources={guideSources ?? []} onOpenChapter={openChapter} onSetCurrentArea={requestCurrentAreaChange} />}
          {view === "walkthrough" && <Walkthrough searchChapters={walkthroughChapters ?? []} profile={activeProfile} sources={guideSources ?? []} search={search} requestedChapter={requestedChapter} onClearSearch={() => setSearch("")} onNavigate={navigate} onToggleObjective={toggleObjective} onSetCurrentArea={requestCurrentAreaChange} onAcknowledgeWarning={acknowledgeWarning} />}
          {view === "ates" && <AteTracker profile={activeProfile} sources={guideSources ?? []} onToggle={toggleObjective} onOpenChapter={openChapter} />}
          {view === "missables" && <Missables profile={activeProfile} sources={guideSources ?? []} onToggle={toggleObjective} onAcknowledgeWarning={acknowledgeWarning} onOpenChapter={openChapter} />}
          {shouldLoadSources && sourceLoadError && <p className="source-load-error" role="status">Source details could not be loaded. Reload the page to restore the research links.</p>}
          {view === "achievements" && <Suspense fallback={<div role="status"><PageHeading eyebrow="PLATFORM GOALS" title="Achievements" lead="Loading platform achievement criteria…" /></div>}><AchievementsView profile={activeProfile} platform={activeProfile.platform} onPlatformChange={(platform) => updateProfile({ platform })} onToggle={toggleObjective} onOpenChapter={openChapter} onOpenAteTracker={() => navigate("ates")} /></Suspense>}
          {view === "reference" && <Suspense fallback={<div role="status"><PageHeading eyebrow="SYSTEMS & DATA" title="Reference" lead="Loading reference data…" /></div>}><ReferenceView
            profile={activeProfile}
            profileCount={library.profiles.length}
            profileMessage={profileMessage}
            onExport={exportProgress}
            onImport={() => importInput.current?.click()}
            onToggleObjective={toggleObjective}
            onOpenChapter={openChapter}
            onNavigate={navigate}
            isObjectiveComplete={(objectiveId) => objectiveIsComplete(activeProfile, objectiveId)}
          /></Suspense>}
          <input ref={importInput} className="sr-only" type="file" accept="application/json,.json" aria-label="Restore progress backup" tabIndex={-1} onChange={importProgress} />
        </main>
      </div>
      {pendingGateReview && <GateReviewDialog
        targetAreaId={pendingGateReview.targetAreaId}
        records={pendingGateReview.records}
        onCancel={() => setPendingGateReview(null)}
        onAcknowledgeAndContinue={acknowledgeGateAndContinue}
      />}
      {pendingAteChoice && <AteBranchChoiceDialog
        key={pendingAteChoice.groupObjectiveId}
        events={pendingAteChoice.events}
        onCancel={() => setPendingAteChoice(null)}
        onConfirm={(objectiveId) => completeAteGroup(pendingAteChoice.groupObjectiveId, objectiveId)}
      />}
    </div>
  );
}

function GateReviewDialog({ targetAreaId, records, onCancel, onAcknowledgeAndContinue }: {
  targetAreaId: string;
  records: MissableRecord[];
  onCancel: () => void;
  onAcknowledgeAndContinue: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stayButtonRef = useRef<HTMLButtonElement>(null);
  const targetArea = guideAreas.find((area) => area.id === targetAreaId);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    stayButtonRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return <dialog
    ref={dialogRef}
    className="gate-review-dialog"
    aria-labelledby="gate-review-title"
    aria-describedby="gate-review-description"
    onCancel={(event) => { event.preventDefault(); onCancel(); }}
  >
    <div className="gate-review-heading"><span className="gate-review-icon"><AlertTriangle size={18} aria-hidden="true" /></span><div><span className="eyebrow">ONE-WAY GATE REVIEW</span><h2 id="gate-review-title">Review cutoff warnings before moving on</h2></div></div>
    <p id="gate-review-description">Moving your current area to <strong>{targetArea?.title ?? "the selected chapter"}</strong> passes one or more open warning windows. Acknowledging them records that you reviewed the route; it does not mark their objectives complete.</p>
    <ul className="gate-warning-list">{records.map((record) => <li key={record.id}><strong>{record.title}</strong><span>{record.deadline} {record.action}</span></li>)}</ul>
    <div className="gate-review-actions"><button ref={stayButtonRef} className="secondary-button" type="button" onClick={onCancel}>Stay in current area</button><button className="record-checkpoint-button" type="button" onClick={onAcknowledgeAndContinue}>Acknowledge warnings and continue</button></div>
  </dialog>;
}

function AteBranchChoiceDialog({ events, onCancel, onConfirm }: {
  events: typeof activeTimeEvents;
  onCancel: () => void;
  onConfirm: (objectiveId: string) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);
  const [selectedId, setSelectedId] = useState(events[0]?.objectiveId ?? "");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    confirmButtonRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return <dialog ref={dialogRef} className="gate-review-dialog" aria-labelledby="ate-choice-title" aria-describedby="ate-choice-description" onCancel={(event) => { event.preventDefault(); onCancel(); }}>
    <div className="gate-review-heading"><span className="gate-review-icon"><Clapperboard size={18} aria-hidden="true" /></span><div><span className="eyebrow">ONE SAVE · ONE BRANCH</span><h2 id="ate-choice-title">Which Treno ATE did you view?</h2></div></div>
    <p id="ate-choice-description">Vivi's Treno decision produces one of two scenes. Choose the scene on this save so the chapter checklist can track the 79-event Movie Critic route without counting both alternatives.</p>
    <fieldset className="ate-choice-options"><legend>Recorded scene</legend>{events.map((event) => <label key={event.objectiveId}><input type="radio" name="ate-choice" value={event.objectiveId} checked={selectedId === event.objectiveId} onChange={() => setSelectedId(event.objectiveId)} /><span><strong>{event.title}</strong><small>{event.trigger}</small></span></label>)}</fieldset>
    <div className="gate-review-actions"><button className="secondary-button" type="button" onClick={onCancel}>Cancel</button><button ref={confirmButtonRef} className="record-checkpoint-button" type="button" disabled={!selectedId} onClick={() => onConfirm(selectedId)}>Record branch and complete checklist</button></div>
  </dialog>;
}

function Sidebar({
  activeView,
  mobileOpen,
  onNavigate,
  onClose,
  closeButtonRef,
}: {
  activeView: View;
  mobileOpen: boolean;
  onNavigate: (view: View) => void;
  onClose: () => void;
  closeButtonRef: { current: HTMLButtonElement | null };
}) {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!mobileOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...event.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])")]
      .filter((element) => {
        const style = getComputedStyle(element);
        return style.display !== "none" && style.visibility !== "hidden";
      });
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };


  return (
    <aside className={`sidebar ${mobileOpen ? "is-open" : ""}`} aria-label="Main navigation" onKeyDownCapture={handleKeyDown}>
      <button ref={closeButtonRef} className="mobile-close" aria-label="Close navigation" onClick={onClose}><X size={18} /></button>
      <div className="brand-lockup">
        <div className="brand-crest" aria-hidden="true"><span>IX</span><i /></div>
        <div><strong>FFIX</strong><span>FIELD GUIDE</span></div>
      </div>
      <div className="nav-kicker">YOUR JOURNEY</div>
      <nav className="primary-nav">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-link ${activeView === id ? "is-active" : ""}`} aria-current={activeView === id ? "page" : undefined} onClick={() => onNavigate(id)}>
            <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
            {id === "missables" && <span className="nav-count" aria-label={`${missables.length} researched records`}>{missables.length}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-note">
          <span className="sidebar-note-icon"><Sparkles size={15} /></span>
          <div><strong>Built for careful runs</strong><p>Source-linked content with research status shown.</p></div>
        </div>
      <div className="sidebar-version"><span className="status-dot" /> Complete source guide</div>
      </div>
    </aside>
  );
}

function Overview({
  profile,
  profileCount,
  profiles,
  activeProfileId,
  profileName,
  profileMessage,
  isNewProfileNameDuplicate,
  onNameChange,
  onProfileChange,
  onAddProfile,
  onRenameProfile,
  onDeleteProfile,
  onGoalChange,
  onToggleCustomCategory,
  onRouteChange,
  onPlatformChange,
  onCurrentAreaChange,
  onAcknowledgeWarning,
  onPlaytimeChange,
  onRecordRouteCheckpoint,
  onNavigate,
  onToggle,
  onExport,
  onImport,
}: {
  profile: PlaythroughProfile;
  profileCount: number;
  profiles: PlaythroughProfile[];
  activeProfileId: string;
  profileName: string;
  profileMessage: string;
  isNewProfileNameDuplicate: boolean;
  onNameChange: (value: string) => void;
  onProfileChange: (id: string) => void;
  onAddProfile: () => void;
  onRenameProfile: (name: string) => void;
  onDeleteProfile: () => void;
  onGoalChange: (goal: GoalProfile) => void;
  onToggleCustomCategory: (category: ObjectiveCategory) => void;
  onRouteChange: (route: RouteChoice) => void;
  onPlatformChange: (platform: PlatformChoice) => void;
  onCurrentAreaChange: (areaId: string | null) => void;
  onAcknowledgeWarning: (warningId: string) => void;
  onPlaytimeChange: (seconds: number | null) => void;
  onRecordRouteCheckpoint: (checkpointId: string, seconds: number) => void;
  onNavigate: (view: View) => void;
  onToggle: (id: string) => void;
  onExport: () => void;
  onImport: () => void;
}) {
  const pendingMissableRecords = pendingMissables(profile);
  const unacknowledgedMissables = pendingMissableRecords.filter((record) => !warningIsAcknowledged(record, profile));
  const warningCandidates = unacknowledgedMissables.length > 0 ? unacknowledgedMissables : pendingMissableRecords;
  const warningOrder = ["actionable", "available-later", "area-unset", "unplaced", "recoverable", "missed"] as const;
  const nextMissable = warningOrder.flatMap((state) => warningCandidates.filter((record) => missableProgressState(record, profile) === state))[0];
  const nextMissableAcknowledged = nextMissable ? warningIsAcknowledged(nextMissable, profile) : false;
  const nextMissableState = nextMissable ? missableProgressState(nextMissable, profile) : null;
  const noCustomCategories = profile.goal === "custom" && profile.customCategories.length === 0;
  const applicableProfileObjectives = useMemo(
    () => objectives.filter((objective) => objectiveAppliesToProfile(objective, profile)),
    [profile],
  );
  const completedProfileObjectiveCount = useMemo(
    () => applicableProfileObjectives.filter((objective) => objectiveIsComplete(profile, objective.id)).length,
    [applicableProfileObjectives, profile],
  );
  const applicableMissableObjectiveIds = useMemo(
    () => [...new Set(applicableMissables(profile).map((record) => record.objectiveId))],
    [profile],
  );
  const completedMissableCount = useMemo(
    () => applicableMissableObjectiveIds.filter((objectiveId) => objectiveIsComplete(profile, objectiveId)).length,
    [applicableMissableObjectiveIds, profile],
  );
  const completedAteCount = useMemo(
    () => movieCriticEligibleEvents.filter((event) => profile.marks[event.objectiveId]?.complete === true).length,
    [profile.marks],
  );
  const platformAchievementObjectives = useMemo(
    () => applicableProfileObjectives.filter((objective) => objective.id.startsWith(`achievement.${profile.platform}.`)),
    [applicableProfileObjectives, profile.platform],
  );
  const completedAchievementCount = useMemo(
    () => platformAchievementObjectives.filter((objective) => profile.marks[objective.id]?.complete === true).length,
    [platformAchievementObjectives, profile.marks],
  );
  const progressPercent = applicableProfileObjectives.length > 0
    ? Math.round((completedProfileObjectiveCount / applicableProfileObjectives.length) * 100)
    : 0;
  const customObjectiveCount = profile.goal === "custom" ? applicableProfileObjectives.length : 0;
  const [clockInput, setClockInput] = useState(profile.playtimeSeconds === null ? "" : formatClock(profile.playtimeSeconds));
  const [profileNameDraft, setProfileNameDraft] = useState(profile.name);
  const isRenameProfileNameDuplicate = Boolean(profileNameDraft.trim() && profileNameDraft.trim() !== profile.name)
    && !isProfileNameAvailable({ profiles }, profileNameDraft, profile.id);

  useEffect(() => {
    setClockInput(profile.playtimeSeconds === null ? "" : formatClock(profile.playtimeSeconds));
  }, [profile.playtimeSeconds]);

  useEffect(() => {
    setProfileNameDraft(profile.name);
  }, [profile.id, profile.name]);
  return (
    <>
      <div className="page-heading page-heading-spread">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> PLAYTHROUGH SETUP</div>
          <h1>Your journey</h1>
          <p className="page-lead">Choose a goal and version, then update your current area. The guide will show the cutoffs that still lie ahead.</p>
        </div>
        <div className="overview-profile-tools">
          <label className="overview-profile-select"><span className="label-muted">ACTIVE PROFILE</span><select value={activeProfileId} onChange={(event) => onProfileChange(event.target.value)}>{profiles.map((item) => <option value={item.id} key={item.id}>{profileOptionLabel(item, profiles)}</option>)}</select></label>
          <div className="local-state"><span className="local-state-dot" /> Saved on this device</div>
        </div>
      </div>

      <section className="setup-band" aria-labelledby="setup-title">
        <div className="setup-copy">
          <div className="setup-index">01 / RUN PROFILE</div>
          <h2 id="setup-title">Set the rules for this save.</h2>
          <p>Completion goals and route constraints stay with each playthrough profile.</p>
        </div>
        <div className="setup-controls">
          <label className="field-label" htmlFor="goal-profile">Completion goal</label>
          <select id="goal-profile" value={profile.goal} onChange={(event) => onGoalChange(event.target.value as GoalProfile)}>
            {Object.entries(goalLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <label className="field-label" htmlFor="route-choice">Route</label>
          <select id="route-choice" value={profile.route} onChange={(event) => onRouteChange(event.target.value as RouteChoice)}>
            {Object.entries(routeLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <label className="field-label" htmlFor="platform-choice">Game version</label>
          <select id="platform-choice" value={profile.platform} onChange={(event) => onPlatformChange(event.target.value as PlatformChoice)}>
            {platformOptions(profile.platform).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          {profile.goal === "custom" && <fieldset className="custom-goal-categories" aria-describedby="custom-goal-help custom-goal-count">
            <legend>Categories included in this profile</legend>
            <p id="custom-goal-help">Selected categories control this profile's checklist objectives and missable warnings. Walkthrough instructions remain available. Shared objectives stay included when any of their categories is selected. The count reflects all modeled objectives matching your selected categories across Discs I–IV.</p>
            <div className="custom-category-grid">
              {objectiveCategoryOptions.map((category) => <label className="custom-category-option" key={category.id}>
                <input
                  type="checkbox"
                  checked={profile.customCategories.includes(category.id)}
                  onChange={() => onToggleCustomCategory(category.id)}
                />
                <span><strong>{category.label}</strong><small>{category.description}</small></span>
              </label>)}
            </div>
            <p id="custom-goal-count" className="custom-goal-count" aria-live="polite" aria-atomic="true">
              {profile.customCategories.length} of {objectiveCategories.length} categories selected · {customObjectiveCount} objective{customObjectiveCount === 1 ? "" : "s"} included.
            </p>
            {profile.customCategories.includes("achievement") && profile.platform === "unselected" && <p className="custom-goal-platform-note" role="status">Choose a game version above to include platform-specific achievement criteria. Until then, those criteria and Movie Critic-only scene tracking are excluded. {profile.customCategories.includes("side-content") ? "ATE scenes remain included through Side Content." : "Select Side Content to track ATE scenes independently."}</p>}
            {noCustomCategories && <p className="custom-goal-empty" role="status">No categories are selected, so this profile has no applicable checklist objectives or missable warnings.</p>}
          </fieldset>}
        </div>
      </section>

      <div className="overview-grid">
        <section className="work-panel current-run" aria-labelledby="run-heading">
          <div className="section-topline">
            <div><div className="eyebrow">ACTIVE SAVE</div><h2 id="run-heading">{profile.name}</h2></div>
            <span className="tag tag-quiet">{goalLabels[profile.goal]}</span>
          </div>
          <div className="run-illustration" aria-hidden="true">
            <svg viewBox="0 0 600 170" role="presentation" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="sky" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#213444"/><stop offset="1" stopColor="#476b72"/></linearGradient>
                <linearGradient id="water" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#557b79"/><stop offset="1" stopColor="#142a37"/></linearGradient>
              </defs>
              <rect width="600" height="170" fill="url(#sky)" />
              <circle cx="456" cy="38" r="20" fill="#e1c891" opacity=".9" />
              <path d="M0 104 80 77l55 21 66-47 69 38 50-24 64 38 70-32 65 33 81-29v45H0Z" fill="#324e54" />
              <path d="M0 116 74 101l73 14 80-33 56 24 88-21 63 26 74-26 92 19v66H0Z" fill="#223c47" />
              <rect y="126" width="600" height="44" fill="url(#water)" />
              <path d="m0 139 88-6 74 7 72-9 70 8 89-8 82 9 125-7" fill="none" stroke="#a7b8a3" strokeOpacity=".38" strokeWidth="1" />
              <path d="m275 97 37-23 37 23-10 5h-55Z" fill="#d9ccaa" />
              <path d="M292 74h35l-15-19Z" fill="#e6dab9" />
              <path d="M306 53v43" stroke="#243640" strokeWidth="2" />
              <path d="m298 74-23 20h23Z" fill="#738b82" />
              <path d="M300 102h29l-8 13h-20Z" fill="#192c37" />
              <path d="M312 115v18" stroke="#ccb98d" strokeWidth="1" opacity=".7" />
              <g fill="#f0dfb1" opacity=".8"><circle cx="61" cy="40" r="1.2"/><circle cx="108" cy="28" r="1"/><circle cx="197" cy="44" r="1.2"/><circle cx="367" cy="31" r="1"/><circle cx="534" cy="68" r="1.2"/><circle cx="565" cy="25" r="1"/></g>
            </svg>
            <div className="art-caption"><span>FIELD NOTE 001</span><strong>Alexandria at dusk</strong></div>
          </div>
          <section className="run-progress-summary" aria-label="Active playthrough completion progress">
            <div className="run-progress-topline">
              <span className="label-muted">YOUR PLAYTHROUGH PROGRESS</span>
              <strong>{completedProfileObjectiveCount} / {applicableProfileObjectives.length} objectives ({progressPercent}%)</strong>
            </div>
            <div className="run-progress-bar" role="progressbar" aria-label="Playthrough objective completion" aria-valuemin={0} aria-valuemax={Math.max(1, applicableProfileObjectives.length)} aria-valuenow={completedProfileObjectiveCount}>
              <span style={{ width: `${progressPercent}%` }} />
            </div>
            <div className="run-progress-metrics">
              <button type="button" className="run-metric-chip" onClick={() => onNavigate("missables")}>
                <span>Missables</span>
                <strong>{completedMissableCount} / {applicableMissableObjectiveIds.length}</strong>
              </button>
              <button type="button" className="run-metric-chip" onClick={() => onNavigate("ates")}>
                <span>ATE scenes</span>
                <strong>{Math.min(completedAteCount, movieCriticTarget)} / {movieCriticTarget}</strong>
              </button>
              <button type="button" className="run-metric-chip" onClick={() => onNavigate("achievements")}>
                <span>Achievements</span>
                <strong>{platformAchievementObjectives.length > 0 ? `${completedAchievementCount} / ${platformAchievementObjectives.length}` : platformLabels[profile.platform]}</strong>
              </button>
            </div>
          </section>
          <div className="run-footer">
            <label className="current-area-field" htmlFor="current-area"><span className="label-muted">CURRENT AREA</span><select id="current-area" value={profile.currentAreaId ?? ""} onChange={(event) => onCurrentAreaChange(event.target.value || null)}><option value="">Not started</option>{arcs.map((arc) => <optgroup label={arc.label} key={arc.id}>{arc.areas.map((area) => <option value={`${arc.id}.${area.id}`} key={area.id}>{area.title}</option>)}</optgroup>)}</select></label>
          <div className="clock-field"><label className="label-muted" htmlFor="playtime-clock">GAME CLOCK {profile.route !== "standard" && <span>(MANUAL)</span>}</label>{profile.route !== "standard"
              ? <input id="playtime-clock" value={clockInput} onChange={(event) => setClockInput(event.target.value)} onBlur={() => {
                  const seconds = parseClock(clockInput);
                  if (seconds === undefined) setClockInput(profile.playtimeSeconds === null ? "" : formatClock(profile.playtimeSeconds));
                  else onPlaytimeChange(seconds);
                }} placeholder="HH:MM:SS" inputMode="numeric" aria-describedby="playtime-note" />
              : <strong>Not tracked</strong>}</div>
            <button className="text-action" onClick={() => onNavigate("walkthrough")}>Open walkthrough <span aria-hidden="true">↗</span></button>
          </div>
          {profile.route !== "standard" && <span id="playtime-note" className="manual-clock-note">Enter the save-file clock; this guide cannot read the game.</span>}
          {profile.route === "excalibur-ii" && <ExcaliburTimer profile={profile} onRecordCheckpoint={onRecordRouteCheckpoint} />}
        </section>

        <aside className={`risk-panel ${nextMissable?.severity === "critical" && nextMissableState === "actionable" ? "risk-active" : ""}`} aria-labelledby="risk-heading">
          <div className="risk-header"><span className="risk-icon"><AlertTriangle size={17} /></span><span className="eyebrow">{noCustomCategories ? "CUSTOM GOAL HAS NO CATEGORIES" : !nextMissable ? "PROFILE CHECK" : nextMissableAcknowledged ? "ACKNOWLEDGED · STILL UNMARKED" : nextMissableState === "missed" ? "UNMARKED PAST CUTOFF" : nextMissableState === "recoverable" ? "RECOVERABLE LATER" : nextMissableState === "area-unset" || profile.currentAreaId === null ? "SET CURRENT AREA" : nextMissableState === "unplaced" ? "REVIEW CUTOFF DETAILS" : nextMissableState === "actionable" ? "CURRENT WARNING WINDOW" : "UPCOMING WINDOW"}</span></div>
          <h2 id="risk-heading">{nextMissable?.title ?? (noCustomCategories ? "Choose categories for this custom goal." : "No unmarked missable objective.")}</h2>
          <p>{noCustomCategories
            ? "Select one or more categories in the setup panel to see matching objectives and missable warnings."
            : nextMissable
            ? nextMissableAcknowledged
              ? "You acknowledged this warning, but the objective is still unmarked. Acknowledgement does not count as completion; review the recovery details or mark the objective complete."
              : profile.currentAreaId === null
                ? `Set your current story area to place this warning. ${nextMissable.deadline} ${nextMissable.action}`
                : nextMissableState === "unplaced"
                  ? "Review this warning's cutoff details and linked walkthrough chapter before relying on route timing."
                  : `${nextMissable.deadline} ${nextMissable.action}`
              : "Every applicable missable objective for this profile is marked complete."}</p>
          {nextMissable && <div className="risk-actions">
            <button className="acknowledge-warning-button" type="button" aria-pressed={nextMissableAcknowledged} onClick={() => onAcknowledgeWarning(nextMissable.id)}>{nextMissableAcknowledged ? "Clear acknowledgement" : "Acknowledge warning"}</button>
            <label className="objective-check">
            <input type="checkbox" checked={objectiveIsComplete(profile, nextMissable.objectiveId)} onChange={() => onToggle(nextMissable.objectiveId)} />
            <span className="custom-check" aria-hidden="true"><Check size={13} /></span>
            <span>Mark this objective complete</span>
            </label>
          </div>}
          {!noCustomCategories && <button className="risk-link" onClick={() => onNavigate("missables")}>Review {pendingMissableRecords.length} applicable missable objective{pendingMissableRecords.length === 1 ? "" : "s"} <span aria-hidden="true">→</span></button>}
        </aside>
      </div>

      <section className="coverage-section" aria-labelledby="coverage-title">
        <div className="section-heading-row">
          <div><div className="eyebrow">CONTENT STATUS</div><h2 id="coverage-title">Guide coverage</h2></div>
          <span className="coverage-hint">Coverage describes the guide, not your in-game completion.</span>
        </div>
        <div className="coverage-list">
          {[
            { label: "Main story walkthrough", sub: `All ${authoredChapterCount} chapters are multi-source authored across Discs I–IV; direct live-gameplay and current-release parity checks remain owner-gated.`, status: `${authoredChapterCount} / ${guideAreas.length} authored`, view: "walkthrough" as View },
            { label: "Missable registry", sub: `${missables.length} multi-source cutoff and recovery records span all four discs; live-menu and current-release parity checks remain owner-gated.`, status: `${missables.length} records`, view: "missables" as View },
            { label: "Achievements", sub: "All 356 entries across Steam, PS4, Xbox, iOS Game Center, and Android Google Play include source-linked trigger, route, and missability guidance; live unlock checks remain manual.", status: "5 catalogs · 356 entries", view: "achievements" as View },
          ].map((item) => (
            <button className="coverage-row" key={item.label} onClick={() => onNavigate(item.view)}>
              <span className="coverage-mark"><span /></span>
              <span className="coverage-copy"><strong>{item.label}</strong><small>{item.sub}</small></span>
              <span className="coverage-status">{item.status}</span>
              <span className="coverage-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="profile-tools" aria-labelledby="profiles-title">
        <div className="profile-tools-copy"><div className="eyebrow">PLAYTHROUGH PROFILES</div><h2 id="profiles-title">Keep separate saves apart.</h2><p>{profileCount} profile{profileCount === 1 ? "" : "s"} on this device. Sign in from the header to sync across devices when Firebase is configured.</p></div>
        <div className="profile-tools-actions">
          <div className="profile-maintenance">
            <form className="rename-profile-form" onSubmit={(event) => { event.preventDefault(); onRenameProfile(profileNameDraft); }}>
              <label className="sr-only" htmlFor="active-profile-name">Active profile name</label>
              <input id="active-profile-name" aria-label="Active profile name" value={profileNameDraft} onChange={(event) => setProfileNameDraft(event.target.value)} maxLength={40} aria-invalid={isRenameProfileNameDuplicate} aria-describedby={isRenameProfileNameDuplicate ? "rename-profile-name-error" : undefined} />
              <button type="submit" aria-label="Rename active profile" disabled={!profileNameDraft.trim() || profileNameDraft.trim() === profile.name || isRenameProfileNameDuplicate}>Rename</button>
            </form>
            <button className="delete-profile-button" type="button" onClick={onDeleteProfile} disabled={profileCount <= 1}>Delete profile</button>
          </div>
          {isRenameProfileNameDuplicate && <small id="rename-profile-name-error" className="profile-validation-message" role="status">That name is already in use. Choose a different name.</small>}
          {profileCount <= 1 && <small className="profile-retention-note">At least one profile must remain.</small>}
          <form className="new-profile-form" onSubmit={(event) => { event.preventDefault(); onAddProfile(); }}>
            <label className="sr-only" htmlFor="new-profile-name">New playthrough name</label>
            <input id="new-profile-name" value={profileName} onChange={(event) => onNameChange(event.target.value)} placeholder="Name a new playthrough" maxLength={40} aria-invalid={isNewProfileNameDuplicate} aria-describedby={isNewProfileNameDuplicate ? "new-profile-name-error" : undefined} />
            <button type="submit" disabled={!profileName.trim() || isNewProfileNameDuplicate}>Add profile</button>
          </form>
          {isNewProfileNameDuplicate && <small id="new-profile-name-error" className="profile-validation-message" role="status">That name is already in use. Choose a different name.</small>}
          <div className="backup-actions">
            <button className="secondary-button" onClick={onExport}><ArrowDownToLine size={15} /> Export</button>
            <button className="secondary-button" onClick={onImport}><ArrowUpFromLine size={15} /> Restore</button>
          </div>
          <span className="sr-only" aria-live="polite">{profileMessage}</span>
        </div>
      </section>
    </>
  );
}

function suggestedExcaliburCheckpoint(currentAreaId: string | null, routeCheckpointTimes: Record<string, number>) {
  const unrecorded = (checkpointId: string) => routeCheckpointTimes[checkpointId] === undefined;
  const latestRecorded = [...excalibur2Checkpoints].reverse().find((checkpoint) => !unrecorded(checkpoint.id));
  const nextTargetSeconds = latestRecorded?.targetSeconds ?? -1;
  const inCurrentArea = excalibur2Checkpoints.find((checkpoint) =>
    checkpoint.chapterId === currentAreaId && checkpoint.targetSeconds > nextTargetSeconds && unrecorded(checkpoint.id),
  );
  if (inCurrentArea) return inCurrentArea.id;
  const currentIndex = guideChapterSequence.indexOf(currentAreaId ?? "");
  return excalibur2Checkpoints.find((checkpoint) => {
    const checkpointIndex = guideChapterSequence.indexOf(checkpoint.chapterId);
    return unrecorded(checkpoint.id) && checkpoint.targetSeconds > nextTargetSeconds && (currentIndex < 0 || checkpointIndex >= currentIndex);
  })?.id ?? latestRecorded?.id ?? excalibur2Checkpoints[excalibur2Checkpoints.length - 1].id;
}

function ExcaliburTimer({ profile, onRecordCheckpoint }: {
  profile: PlaythroughProfile;
  onRecordCheckpoint: (checkpointId: string, seconds: number) => void;
}) {
  const currentAreaId = profile.currentAreaId;
  const checkpointTimesRef = useRef(profile.routeCheckpointTimes);
  checkpointTimesRef.current = profile.routeCheckpointTimes;
  const [selectedCheckpointId, setSelectedCheckpointId] = useState(() => suggestedExcaliburCheckpoint(currentAreaId, profile.routeCheckpointTimes));
  const selectedCheckpoint = excalibur2Checkpoints.find((checkpoint) => checkpoint.id === selectedCheckpointId) ?? excalibur2Checkpoints[0];
  const currentSeconds = profile.playtimeSeconds;
  const difference = currentSeconds === null ? null : currentSeconds - selectedCheckpoint.targetSeconds;
  const significantlyBehind = difference !== null && difference > EXCALIBUR_II_SIGNIFICANT_DELAY_SECONDS;
  const remainingSeconds = currentSeconds === null ? null : EXCALIBUR_II_CUTOFF_SECONDS - currentSeconds;
  const recorded = excalibur2Checkpoints.filter((checkpoint) => profile.routeCheckpointTimes[checkpoint.id] !== undefined);

  useEffect(() => {
    setSelectedCheckpointId(suggestedExcaliburCheckpoint(currentAreaId, checkpointTimesRef.current));
  }, [currentAreaId]);

  const recordCheckpoint = () => {
    if (currentSeconds === null) return;
    onRecordCheckpoint(selectedCheckpoint.id, currentSeconds);
    const next = excalibur2Checkpoints.find((checkpoint) =>
      checkpoint.targetSeconds > selectedCheckpoint.targetSeconds && profile.routeCheckpointTimes[checkpoint.id] === undefined,
    );
    if (next) setSelectedCheckpointId(next.id);
  };

  return (
    <section className="excalibur-timer" aria-labelledby="excalibur-timer-title">
      <div className="excalibur-timer-heading">
        <div><div className="eyebrow">EXCALIBUR II ROUTE</div><h3 id="excalibur-timer-title">Checkpoint clock</h3></div>
        <span className="tag tag-quiet">Manual tracking</span>
      </div>
      <div className={`deadline-readout ${remainingSeconds !== null && remainingSeconds <= 0 ? "is-over" : ""}`}>
        <span>TIME REMAINING TO 12:00:00</span>
        <strong>{remainingSeconds === null ? "—" : remainingSeconds <= 0 ? "Cutoff reached" : formatClock(remainingSeconds)}</strong>
        <small>{remainingSeconds === null ? "Enter the save-file clock above." : remainingSeconds <= 0 ? "The source route requires a timer below 12:00:00 at the pickup." : "Save with less than 12 hours on the game clock to collect the weapon."}</small>
      </div>
      <p className="checkpoint-source-note">Checkpoint targets are source-reported for the original PlayStation NTSC baseline paths A, B, and Level 1. This guide has not independently timed the route.</p>
      {profile.platform !== "ps1" && <p className="checkpoint-version-note">Your selected version is not Original PlayStation. The timer is manual, and these target splits are not verified for this release.</p>}
      <details className="checkpoint-timer-evidence">
        <summary>Timer behavior and version evidence</summary>
        <ul>
          {excalibur2TimerEvidence.map((evidence) => <li key={evidence.id}><strong>{evidence.label}:</strong> {evidence.detail}</li>)}
        </ul>
      </details>
      <section className="checkpoint-stat-paths" aria-labelledby="checkpoint-stat-paths-title">
        <h4 id="checkpoint-stat-paths-title">Cumulative budget by stat path</h4>
        <p>The FAQ's 45 checkpoint targets are the baseline schedule for Paths A, B, and Level 1. Path C and Combined add detours; the FAQ gives total detour and buffer figures but no alternate per-checkpoint targets, so those splits remain baseline references only.</p>
        <div className="checkpoint-stat-path-list">
          {excalibur2StatPathBudgets.map((budget) => <article key={budget.id}>
            <h5>{budget.label}</h5>
            <dl>
              <div><dt>Extra detour</dt><dd>{budget.extraDetourSeconds === 0 ? "Baseline" : formatClock(budget.extraDetourSeconds)}</dd></div>
              <div><dt>Reported buffer</dt><dd>{formatClock(budget.bufferSeconds)}</dd></div>
            </dl>
          </article>)}
        </div>
        <p className="checkpoint-source-note">Source-reported for the original PlayStation NTSC route, not independently timed. PAL and modern-release timing remain unverified.</p>
      </section>
      <details className="checkpoint-timer-evidence">
        <summary>ATE and full-collection route compatibility</summary>
        {excalibur2CollectionCompatibility.map((note) => <div className="checkpoint-collection-note" key={note.id}>
          <strong>{note.label}</strong>
          <p>{note.detail}</p>
          <div className="checkpoint-collection-sources">{note.sourceLinks.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.sourceId}>{source.label} <ExternalLink size={11} aria-hidden="true" /></a>)}</div>
        </div>)}
      </details>
      <div className="checkpoint-controls">
        <label className="field-label" htmlFor="excalibur-checkpoint">Compare or record a route checkpoint</label>
        <select id="excalibur-checkpoint" value={selectedCheckpoint.id} onChange={(event) => setSelectedCheckpointId(event.target.value)}>
          {excalibur2Checkpoints.map((checkpoint) => <option key={checkpoint.id} value={checkpoint.id}>{formatClock(checkpoint.targetSeconds)} · {checkpoint.label}</option>)}
        </select>
        <div className="checkpoint-target-line">
          <span>Source target <strong>{formatClock(selectedCheckpoint.targetSeconds)}</strong></span>
          {difference !== null && <span className={`checkpoint-comparison ${significantlyBehind ? "is-behind" : difference > 0 ? "is-late" : "is-ahead"}`}>
            {difference > 0 ? `${formatClock(difference)} behind` : difference < 0 ? `${formatClock(-difference)} ahead` : "on target"}
          </span>}
        </div>
        {significantlyBehind && <p className="checkpoint-delay-warning" role="status">You are more than five minutes behind this source target. Re-check the selected route and remaining budget before continuing.</p>}
        <button className="record-checkpoint-button" type="button" disabled={currentSeconds === null} onClick={recordCheckpoint}>Record current clock at this checkpoint</button>
      </div>
      <div className="recorded-checkpoints">
        <div className="recorded-checkpoints-heading"><strong>Saved route splits</strong><span>{recorded.length} / {excalibur2Checkpoints.length}</span></div>
        {recorded.length > 0
          ? <ul>{recorded.map((checkpoint) => {
              const actual = profile.routeCheckpointTimes[checkpoint.id];
              const delta = actual - checkpoint.targetSeconds;
              return <li key={checkpoint.id}><span>{checkpoint.label}</span><span>{formatClock(actual)}</span><span className={delta > EXCALIBUR_II_SIGNIFICANT_DELAY_SECONDS ? "is-behind" : ""}>{delta > 0 ? `+${formatClock(delta)}` : delta < 0 ? `−${formatClock(-delta)}` : "on target"}</span></li>;
            })}</ul>
          : <p>No route checkpoints recorded yet.</p>}
      </div>
    </section>
  );
}

function AteTracker({ profile, sources, onToggle, onOpenChapter }: {
  profile: PlaythroughProfile;
  sources: readonly SourceLink[];
  onToggle: (id: string) => void;
  onOpenChapter: (chapterId: string) => void;
}) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const objectiveIdApplies = (objectiveId: string) => objectiveIdAppliesToProfile(objectiveId, profile);
  const applicableEvents = activeTimeEvents.filter((event) => objectiveIdApplies(event.objectiveId));
  const visibleEvents = applicableEvents.filter((event) => {
    const objective = objectives.find((item) => item.id === event.objectiveId);
    const applies = !objective || objectiveAppliesToProfile(objective, profile);
    const matches = !normalizedQuery || `${event.title} ${event.location} ${event.trigger} ${event.note ?? ""}`.toLowerCase().includes(normalizedQuery);
    return applies && matches;
  });
  const markedCount = movieCriticEligibleEvents.filter((event) => profile.marks[event.objectiveId]?.complete === true).length;
  const applicableAteObjectiveDependencies = ateObjectiveDependencies.filter((dependency) =>
    objectiveIdApplies(dependency.prerequisiteObjectiveId) && objectiveIdApplies(dependency.dependentObjectiveId),
  );
  const markedDependencyCount = applicableAteObjectiveDependencies.filter((dependency) => objectiveIsComplete(profile, dependency.prerequisiteObjectiveId)).length;
  const hasMovieCriticAchievement = ["steam", "ps4", "xbox", "android"].includes(profile.platform);
  const customAchievementExcluded = profile.goal === "custom" && !profile.customCategories.includes("achievement");
  const customSideContentExcluded = profile.goal === "custom" && !profile.customCategories.includes("side-content");
  const accessObjectiveGroups = [...new Set(objectiveAccessDependencies.map((dependency) => dependency.dependentObjectiveId))]
    .map((objectiveId) => ({
      objective: objectives.find((objective) => objective.id === objectiveId),
      dependencies: objectiveAccessDependencies.filter((dependency) => dependency.dependentObjectiveId === objectiveId
        && objectiveIdApplies(dependency.prerequisiteObjectiveId)
        && objectiveIdApplies(dependency.dependentObjectiveId)),
    }))
    .filter((group): group is { objective: (typeof objectives)[number]; dependencies: typeof objectiveAccessDependencies } =>
      group.objective !== undefined && objectiveIdApplies(group.objective.id) && group.dependencies.length > 0,
    );
  const legacyGroupIds = [...new Set(applicableEvents.map((event) => event.groupObjectiveId))]
    .filter((groupId) => profile.marks[groupId]?.complete === true && !ateGroupIsComplete(profile, groupId));
  const ateSourceRecords = [...new Set([...activeTimeEvents.flatMap((event) => event.sourceIds), "steam-pc-manual"])]
    .map((sourceId) => sources.find((source) => source.id === sourceId))
    .filter((source): source is (typeof sources)[number] => Boolean(source));

  return <>
    <PageHeading eyebrow="SIDE CONTENT · SCENE INDEX" title="Active Time Events" lead="Track each named ATE and its trigger in story order. For platforms with Movie Critic, 80 eligible scenes and one mutually exclusive Treno branch leave 79 scenes achievable on one save; the iOS Game Center catalog does not list Movie Critic." />
    {customAchievementExcluded
      ? <section className="ate-progress-panel" aria-label="Achievement category excluded">
          <div><span className="eyebrow">CUSTOM COMPLETION · CATEGORY EXCLUDED</span><strong>Achievement objectives are outside this profile's goal.</strong><small>{customSideContentExcluded ? "Side Content is not selected, so individual ATE scenes are hidden. Add Side Content on Overview to include that checklist." : "Side-content ATE scene objectives remain listed below."} The platform achievement catalog remains available separately.</small></div>
        </section>
      : hasMovieCriticAchievement
      ? <section className="ate-progress-panel" aria-label="Movie Critic event progress">
          <div><span className="eyebrow">MOVIE CRITIC · STEAM / PS4 / XBOX / ANDROID</span><strong>{markedCount} / {movieCriticTarget} target scenes marked</strong><small>{markedCount >= movieCriticTarget ? "The single-save target is reached." : `${Math.max(0, movieCriticTarget - markedCount)} more eligible scene${movieCriticTarget - markedCount === 1 ? "" : "s"} to reach the target.`}</small></div>
          <div className="ate-progress-meter" role="progressbar" aria-label="Movie Critic target scenes marked" aria-valuemin={0} aria-valuemax={movieCriticTarget} aria-valuenow={Math.min(markedCount, movieCriticTarget)}><span style={{ width: `${Math.min(100, markedCount / movieCriticTarget * 100)}%` }} /></div>
        </section>
      : <section className="ate-progress-panel" aria-label="Movie Critic platform availability">
          <div><span className="eyebrow">MOVIE CRITIC · PLATFORM STATUS</span><strong>{profile.platform === "ios" ? "Not listed for iOS Game Center" : `No confirmed Movie Critic catalog for ${platformLabels[profile.platform]}`}</strong><small>{customSideContentExcluded ? "Side Content is not selected, so this profile hides individual ATE scene tracking. Add Side Content on Overview to include that checklist." : "The ATE scene checklist remains available for general completion tracking."}</small></div>
        </section>}
    {applicableAteObjectiveDependencies.length > 0 && <section className="ate-dependency-summary" aria-label="Tracked ATE prerequisite links">
      <div><span className="eyebrow">DOCUMENTED ATE ORDER</span><strong>{markedDependencyCount} / {applicableAteObjectiveDependencies.length} linked prerequisite objectives marked</strong></div>
      <p>These links point to earlier tracked objectives; live ATE prompt appearance can still depend on exact scene order and release behavior.</p>
    </section>}
    {accessObjectiveGroups.length > 0 && <section className="ate-access-dependencies" aria-label="Tracked access prerequisites for optional objectives">
      <div className="ate-access-heading"><div><span className="eyebrow">OPTIONAL OBJECTIVE ACCESS</span><h2>Requirements that open extra routes</h2></div><p>These links describe access to optional content. They do not add an ATE order requirement or predict prompt timing.</p></div>
      {accessObjectiveGroups.map(({ objective, dependencies }) => {
        const markedCount = dependencies.filter((dependency) => objectiveIsComplete(profile, dependency.prerequisiteObjectiveId)).length;
        const chapterId = objective.chapterIds?.[0];
        return <article className="ate-access-objective" key={objective.id}>
          <div className="ate-access-objective-heading"><strong>{objective.title}</strong><span>{markedCount} / {dependencies.length} linked requirements marked</span></div>
          <ul>{dependencies.map((dependency) => {
            const event = activeTimeEvents.find((candidate) => candidate.objectiveId === dependency.prerequisiteObjectiveId);
            const prerequisite = objectives.find((candidate) => candidate.id === dependency.prerequisiteObjectiveId);
            const done = objectiveIsComplete(profile, dependency.prerequisiteObjectiveId);
            return <li className={done ? "is-complete" : ""} key={dependency.prerequisiteObjectiveId}><span className="ate-access-mark" aria-hidden="true">{done ? "✓" : "·"}</span><span>{event?.title ?? prerequisite?.title ?? dependency.prerequisiteObjectiveId}</span><span>{done ? "Marked" : "Not marked"}</span></li>;
          })}</ul>
          {chapterId && <button type="button" className="text-action" onClick={() => onOpenChapter(chapterId)}>Open {chapterId === "disc-2.cleyra" ? "Cleyra walkthrough" : "related walkthrough"} <span aria-hidden="true">↗</span></button>}
        </article>;
      })}
    </section>}
    <div className="ate-source-note"><p><strong>80 eligible scene choices are listed, but only 79 countable scenes fit on one save.</strong> Choose one of the two Vivi outcomes in Treno. Comprehensive and Custom profiles can track the three Teach Me, Mogster! tutorials as separate non-achievement checkboxes. ATE trigger ordering can vary by route; unresolved directions stay labeled.</p>
      {profile.platform === "ps1" && <p>Original PlayStation has no platform achievement list. This page still tracks scenes for story and completionist reference.</p>}
      {profile.platform === "switch" && <p>Switch release sources report no platform-level trophy or achievement system. ATEs remain available as game content, but no Switch-specific Movie Critic platform criterion is included; direct current-build verification remains open.</p>}
      {profile.platform === "ios" && <p>The iOS Game Center catalog does not include Movie Critic. The ATE list is still useful as route context, but its 79-scene target is not an iOS achievement requirement.</p>}
    </div>
    {legacyGroupIds.length > 0 && <p className="ate-legacy-note" role="status">This profile has {legacyGroupIds.length} earlier chapter-level ATE mark{legacyGroupIds.length === 1 ? "" : "s"} without scene-by-scene details. Those marks remain preserved; review the rows to get an exact Movie Critic count.</p>}
    <label className="ate-search"><Search size={16} aria-hidden="true" /><span className="sr-only">Search ATEs</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search scene, location, or trigger" /></label>
    <div className="ate-disc-list">
      {arcs.map((arc) => {
        const arcAreas = guideAreas.filter((area) => area.arcId === arc.id);
        const hasEvents = arcAreas.some((area) => visibleEvents.some((event) => event.chapterId === area.id));
        if (!hasEvents) return null;
        return <section className="ate-disc-section" key={arc.id} aria-labelledby={`ate-${arc.id}`}>
          <div className="ate-disc-heading"><span className="eyebrow">{arc.label.toUpperCase()}</span><h2 id={`ate-${arc.id}`}>{arc.label}</h2></div>
          {arcAreas.map((area) => {
            const chapterEvents = visibleEvents.filter((event) => event.chapterId === area.id);
            if (chapterEvents.length === 0) return null;
            const chapterGroupIds = [...new Set(chapterEvents.map((event) => event.groupObjectiveId))];
            return <section className="ate-chapter-group" key={area.id} aria-labelledby={`ate-area-${area.id}`}>
              <div className="ate-chapter-heading"><div><h3 id={`ate-area-${area.id}`}>{area.title}</h3><span>{chapterEvents.filter((event) => event.countsTowardMovieCritic).length} eligible · {chapterEvents.filter((event) => !event.countsTowardMovieCritic).length} tutorial</span></div><button type="button" className="text-action" onClick={() => onOpenChapter(area.id)}>Open walkthrough <span aria-hidden="true">↗</span></button></div>
              {chapterGroupIds.map((groupObjectiveId) => {
                const groupEvents = chapterEvents.filter((event) => event.groupObjectiveId === groupObjectiveId);
                const renderedChoice = new Set<string>();
                return <div className="ate-event-list" key={groupObjectiveId}>
                  {groupEvents.map((event) => {
                    if (event.exclusiveGroupId) {
                      if (renderedChoice.has(event.exclusiveGroupId)) return null;
                      renderedChoice.add(event.exclusiveGroupId);
                      const choices = groupEvents.filter((candidate) => candidate.exclusiveGroupId === event.exclusiveGroupId);
                      return <fieldset className="ate-choice-card" key={event.exclusiveGroupId}>
                        <legend>Vivi's mutually exclusive Treno outcome · choose one</legend>
                        {choices.map((choice) => <label className="ate-event-row" key={choice.objectiveId}>
                          <input type="radio" name={choice.exclusiveGroupId} checked={profile.marks[choice.objectiveId]?.complete === true} onChange={() => onToggle(choice.objectiveId)} />
                          <span className="ate-event-copy"><strong>{choice.title}</strong><small>{choice.location} · {choice.trigger}</small>{choice.triggerMode !== "unverified" && <small className="ate-trigger-mode">{choice.triggerMode === "automatic" ? "Plays automatically when triggered" : choice.triggerMode === "context-dependent" ? "Sources report an early selectable prompt and automatic fallback if skipped" : "Select the ATE prompt to view"}</small>}</span><span className="ate-event-status">{profile.marks[choice.objectiveId]?.complete ? "Viewed" : "Alternate"}</span>
                        </label>)}
                      </fieldset>;
                    }
                    const done = profile.marks[event.objectiveId]?.complete === true;
                    const prerequisites = unmetObjectivePrerequisites(event.objectiveId, applicableAteObjectiveDependencies, (id) => objectiveIsComplete(profile, id));
                    const allPrerequisites = applicableAteObjectiveDependencies.filter((dependency) => dependency.dependentObjectiveId === event.objectiveId);
                    return <label className={`ate-event-row ${done ? "is-complete" : ""}`} key={event.objectiveId}>
                      <input type="checkbox" checked={done} onChange={() => onToggle(event.objectiveId)} />
                      <span className="ate-event-copy"><strong>{event.title}</strong><small>{event.location} · {event.trigger}</small>{event.triggerMode !== "unverified" && <small className="ate-trigger-mode">{event.triggerMode === "automatic" ? "Plays automatically when triggered" : event.triggerMode === "context-dependent" ? "Sources report an early selectable prompt and automatic fallback if skipped" : "Select the ATE prompt to view"}</small>}{allPrerequisites.length > 0 && <small className="ate-prerequisite-note"><strong>Prerequisites {prerequisites.length > 0 ? "not all marked" : "marked"}:</strong> {allPrerequisites.map((dependency) => {
                        const title = activeTimeEvents.find((candidate) => candidate.objectiveId === dependency.prerequisiteObjectiveId)?.title
                          ?? objectives.find((objective) => objective.id === dependency.prerequisiteObjectiveId)?.title
                          ?? dependency.prerequisiteObjectiveId;
                        return `${title} (${objectiveIsComplete(profile, dependency.prerequisiteObjectiveId) ? "marked" : "not marked"})`;
                      }).join("; ")}</small>}{event.note && <small className="ate-event-note">{event.note}</small>}</span>
                      <span className={`ate-event-kind ${event.countsTowardMovieCritic ? "is-eligible" : "is-tutorial"}`}>{event.countsTowardMovieCritic ? "Counts" : "Tutorial"}</span>
                    </label>;
                  })}
                  <div className="ate-group-state"><span>{objectiveIsComplete(profile, groupObjectiveId) ? "Chapter checklist complete" : "Chapter checklist open"}</span><button type="button" className="ate-group-toggle" onClick={() => onToggle(groupObjectiveId)}>{objectiveIsComplete(profile, groupObjectiveId) ? "Clear chapter checklist" : "Mark chapter checklist complete"}</button></div>
                </div>;
              })}
            </section>;
          })}
        </section>;
      })}
      {visibleEvents.length === 0 && <div className="empty-state">No ATE records match this profile's selected categories and search.</div>}
    </div>
    <div className="source-footnote"><span>Source status</span><span>Scene names and route anchors use a chronological community checklist, cross-checked against Movie Critic achievement/trophy guides.</span><small>Square Enix's PC manual says the ATE icon appears at lower left, the SELECT control opens an event, and gray text denotes automatic playback. This is general PC guidance, not proof of an individual scene's trigger or current-release prompt/color behavior. Automatic playback and player-selected viewing are labeled only where route sources establish them; context-dependent labels remain source-reported, and unverified modes are left open.</small><div className="ate-source-links">{ateSourceRecords.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>{source.publisher}: {source.title} <ExternalLink size={11} aria-hidden="true" /></a>)}</div></div>
  </>;
}

function RouteMap({ profile, sources, onOpenChapter, onSetCurrentArea }: {
  profile: PlaythroughProfile;
  sources: readonly SourceLink[];
  onOpenChapter: (chapterId: string) => void;
  onSetCurrentArea: (chapterId: string) => void;
}) {
  const orderedAreas = guideChapterSequence.flatMap((chapterId) => {
    const area = guideAreas.find((candidate) => candidate.id === chapterId);
    return area ? [area] : [];
  });
  const currentIndex = guideChapterSequence.indexOf(profile.currentAreaId ?? "");
  const routeSourceIds = [...new Set(guideSequenceEdges.flatMap((edge) => edge.sourceIds))];
  const routeSources = routeSourceIds
    .map((sourceId) => sources.find((source) => source.id === sourceId))
    .filter((source): source is (typeof sources)[number] => Boolean(source));
  const gameRouteCounts = gameRouteEdges.reduce((counts, edge) => {
    counts[edge.relationship] += 1;
    return counts;
  }, { "required-story": 0, "optional-detour": 0, "optional-return": 0, rejoin: 0 });
  const gameRouteRelationshipLabels = {
    "required-story": "Story gate",
    "optional-detour": "Optional detour",
    "optional-return": "Optional return",
    rejoin: "Rejoins story",
  } as const;
  const chapterTitle = (chapterId: string) => guideAreas.find((area) => area.id === chapterId)?.title ?? chapterId;

  return <>
    <PageHeading eyebrow="CHAPTER NAVIGATION · STORY ORDER" title="Route Map" lead="Browse all 44 walkthrough chapters in story order, or follow the source-linked progression graph below with story gates, optional returns, party handoffs, and cutoff windows." />
    <section className="route-map-summary" aria-label="Guide route summary">
      <div><span className="eyebrow">SOURCE-ORDERED CHAPTERS</span><strong>{orderedAreas.length} chapters · {guideSequenceEdges.length} guide-order links</strong></div>
      <p>{profile.currentAreaId ? `Current-area marker: ${guideAreas.find((area) => area.id === profile.currentAreaId)?.title ?? "Unknown chapter"}.` : "Set a current-area marker to see its position in the guide sequence."} Changing the marker can open the existing missable cutoff review.</p>
    </section>
    <div className="route-map-discs">
      {arcs.map((arc) => {
        const discAreas = orderedAreas.filter((area) => area.arcId === arc.id);
        return <section className="route-map-disc" key={arc.id} aria-labelledby={`route-${arc.id}`}>
          <div className="route-map-disc-heading"><div><span className="eyebrow">{arc.label.toUpperCase()}</span><h2 id={`route-${arc.id}`}>{arc.label}</h2></div><span>{discAreas.length} chapters</span></div>
          <ol className="guide-route-list">
            {discAreas.map((area) => {
              const sequenceIndex = guideChapterSequence.indexOf(area.id);
              const isCurrent = profile.currentAreaId === area.id;
              const position = isCurrent ? "Current marker" : currentIndex < 0 ? "Marker not set" : sequenceIndex < currentIndex ? "Earlier in guide order" : "Later in guide order";
              const contentState = area.state === "verified" ? "Verified" : "Source-checked";
              return <li className={`guide-route-entry ${isCurrent ? "is-current" : ""}`} key={area.id}>
                <span className="guide-route-number">{String(sequenceIndex + 1).padStart(2, "0")}</span>
                <div className="guide-route-copy"><strong>{area.title}</strong><span>{position} · {contentState}</span></div>
                <div className="guide-route-actions">
                  <button type="button" className="route-open-button" onClick={() => onOpenChapter(area.id)}>Open walkthrough</button>
                  <button type="button" className="route-current-button" onClick={() => onSetCurrentArea(area.id)} disabled={isCurrent}>{isCurrent ? "Current area" : "Set current area"}</button>
                </div>
              </li>;
            })}
          </ol>
        </section>;
      })}
    </div>
    <section className="game-route-section" aria-labelledby="game-route-heading">
      <div className="game-route-heading">
        <div><span className="eyebrow">IN-GAME PROGRESSION · DISCS I–IV</span><h2 id="game-route-heading">Verified story route</h2></div>
        <span className="game-route-scope">Through {chapterTitle(gameRouteCoverage.throughChapterId)}</span>
      </div>
        <p className="game-route-intro">These source-checked links follow the main story through the final battle, including the forced Oeilvert/Desert Palace party split and the optional return to Gaia after Deathguise. They also record the Dagger-and-Steiner Treno branch and twenty-nine optional area returns, including Memoria's entrance-light exit for Gaia and Nero Family errands, the pre-Cargo-Ship Dali return to Ice Cavern, the pre-Cleyra Lindblum Basin return, the Disc III Hilda Garde docking at Lindblum Castle for the ship Elixir (without implying access to other city areas), the return to Black Mage Village to check which Disc II shop items remain available in Disc III (Flactem's earlier Blue Narciss visit does not verify this Hilda Garde timing; the forest route and first-visit ATEs remain closed), Quan's Dwelling with Vivi and Quina for the Running Shoes scene, Dali for the optional Cotton Robe money loop, and Treno for Amdusias and Stellazzio. The Disc IV Mognet route now shows its six letter stops through Burmecia, Black Mage Village, Ipsen's Castle, Fossil Roo, Daguerreo, and Alexandria before Mognet Central; Kupo Nut, Treno, and Madain Sari routes are also included. The Iifa Tree portal reopens Memoria; the later Crystal World warp only returns to the dungeon entrance. Party control handoffs are mapped separately below. Optional world-map roaming and release-specific edge cases remain outside the required story-gate graph.</p>
      <div className="game-route-counts" aria-label="Route relationship and cutoff counts">
        <span>{gameRouteCounts["required-story"]} story gates</span><span>{gameRouteCounts["optional-detour"]} optional detour{gameRouteCounts["optional-detour"] === 1 ? "" : "s"}</span><span>{gameRouteCounts["optional-return"]} optional return{gameRouteCounts["optional-return"] === 1 ? "" : "s"}</span><span>{gameRouteCounts.rejoin} rejoin{gameRouteCounts.rejoin === 1 ? "" : "s"}</span>
        <span>{gameRouteCutoffs.length} cutoff windows linked</span>
      </div>
      <div className="party-sequence-section">
        <h3>Party control handoffs</h3>
        <ol className="party-sequence-list">
          {storyPartySequences.map((sequence) => {
            const sequenceSources = sequence.sourceIds
              .map((sourceId) => sources.find((source) => source.id === sourceId))
              .filter((source): source is (typeof sources)[number] => Boolean(source));
            return <li className="party-sequence-entry" key={sequence.id}>
              <h4>{sequence.title}</h4>
              <ol className="party-sequence-phases">
                {sequence.phases.map((phase, index) => <li className="party-sequence-phase" key={`${sequence.id}-${index}`}>
                  <div className="party-sequence-phase-heading"><strong>{phase.party}</strong><span>{phase.location}</span></div>
                  <p>{phase.summary}</p>
                  <small>{[...new Set(phase.chapterIds)].map(chapterTitle).join(" · ")}</small>
                </li>)}
              </ol>
              <details className="game-route-sources"><summary>Sources ({sequenceSources.length})</summary><div>{sequenceSources.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>{source.publisher}: {source.title} <ExternalLink size={11} aria-hidden="true" /></a>)}</div></details>
            </li>;
          })}
        </ol>
      </div>
      <ol className="game-route-list">
        {gameRouteEdges.map((edge) => {
          const edgeSources = edge.sourceIds
            .map((sourceId) => sources.find((source) => source.id === sourceId))
            .filter((source): source is (typeof sources)[number] => Boolean(source));
          const edgeCutoffs = gameRouteCutoffs.filter((cutoff) => cutoff.edgeId === edge.id);
          return <li className={`game-route-entry is-${edge.relationship}`} key={edge.id}>
            <div className="game-route-edge-topline">
              <div className="game-route-edge-endpoints"><strong>{chapterTitle(edge.fromChapterId)}</strong><span aria-hidden="true">→</span><strong>{chapterTitle(edge.toChapterId)}</strong></div>
              <span className="game-route-kind">{gameRouteRelationshipLabels[edge.relationship]}</span>
            </div>
            <p>{edge.summary}</p>
            {edgeCutoffs.length > 0 && <details className="game-route-cutoffs">
              <summary>Cutoff review ({edgeCutoffs.length} window{edgeCutoffs.length === 1 ? "" : "s"})</summary>
              <div className="game-route-cutoff-list">
                {edgeCutoffs.map((cutoff) => {
                  const linkedMissables = cutoff.missableIds
                    .map((missableId) => missables.find((record) => record.id === missableId))
                    .filter((record): record is (typeof missables)[number] => Boolean(record));
                  const cutoffSources = cutoff.sourceIds
                    .map((sourceId) => sources.find((source) => source.id === sourceId))
                    .filter((source): source is (typeof sources)[number] => Boolean(source));
                  return <section className="game-route-cutoff" key={cutoff.id}>
                    <div className="game-route-cutoff-heading"><h4>{cutoff.title}</h4><span className={`game-route-certainty is-${cutoff.certainty}`}>{cutoff.certainty.replaceAll("-", " ")}</span></div>
                    <p>{cutoff.trigger}</p>
                    <ul className="game-route-cutoff-missables">
                      {linkedMissables.map((record) => {
                        const state = missableProgressState(record, profile);
                        const warningChapterId = record.warningChapterIds?.find((chapterId) => chapterId === edge.fromChapterId || chapterId === edge.toChapterId) ?? edge.fromChapterId;
                        return <li key={record.id}>
                          <div className="game-route-cutoff-record"><strong>{record.title}</strong><small>Deadline: {record.deadline}</small></div>
                          <span className={`game-route-cutoff-state is-${state}`}>{state.replaceAll("-", " ")}</span>
                          <button type="button" className="game-route-open-warning" onClick={() => onOpenChapter(warningChapterId)}>Open warning</button>
                        </li>;
                      })}
                    </ul>
                    <details className="game-route-sources"><summary>Cutoff sources ({cutoffSources.length})</summary><div>{cutoffSources.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>{source.publisher}: {source.title} <ExternalLink size={11} aria-hidden="true" /></a>)}</div></details>
                  </section>;
                })}
              </div>
            </details>}
            <details className="game-route-sources"><summary>Sources ({edgeSources.length})</summary><div>{edgeSources.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>{source.publisher}: {source.title} <ExternalLink size={11} aria-hidden="true" /></a>)}</div></details>
          </li>;
        })}
      </ol>
      <p className="game-route-caveat">Source coverage: original PlayStation walkthroughs, with independent chapter routes linked per relationship where available. “Story gate” means the documented main-story transition; it does not imply that every optional objective in the source chapter is required.</p>
    </section>
    <div className="source-footnote route-map-source"><span>Sequence source</span><span>The chapter list follows the registered GameFAQs walkthrough contents page.</span><small>TOC order is not evidence of hard prerequisites between every pair of chapters.</small>{routeSources.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>{source.publisher}: {source.title} <ExternalLink size={11} aria-hidden="true" /></a>)}</div>
  </>;
}

function Walkthrough({ searchChapters, profile, sources, search, requestedChapter, onClearSearch, onNavigate, onToggleObjective, onSetCurrentArea, onAcknowledgeWarning }: {
  searchChapters: WalkthroughChapter[];
  profile: PlaythroughProfile;
  sources: readonly SourceLink[];
  search: string;
  requestedChapter: { id: string; nonce: number } | null;
  onClearSearch: () => void;
  onNavigate: (view: View) => void;
  onToggleObjective: (id: string) => void;
  onSetCurrentArea: (areaId: string) => void;
  onAcknowledgeWarning: (warningId: string) => void;
}) {
  const initialArea = guideAreas.find((area) => area.id === (requestedChapter?.id ?? profile.currentAreaId));
  const [activeArc, setActiveArc] = useState(() => initialArea?.arcId ?? arcs[0].id);
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(() => initialArea?.id ?? "disc-1.alexandria");
  useEffect(() => {
    if (!requestedChapter) return;
    const area = guideAreas.find((item) => item.id === requestedChapter.id);
    if (!area) return;
    setActiveArc(area.arcId);
    setExpandedChapterId(area.id);
  }, [requestedChapter]);
  const [chaptersByArc, setChaptersByArc] = useState<Partial<Record<GuideArea["arcId"], WalkthroughChapter[]>>>({});
  const [loadingArc, setLoadingArc] = useState<GuideArea["arcId"] | null>(null);
  const [loadErrorArc, setLoadErrorArc] = useState<GuideArea["arcId"] | null>(null);
  const arcTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const query = search.trim().toLowerCase();
  const activeArcChapters = chaptersByArc[activeArc] ?? [];
  const chaptersForView = query && searchChapters.length > 0 ? searchChapters : activeArcChapters;
  useEffect(() => {
    if (chaptersByArc[activeArc]) return;
    let current = true;
    setLoadingArc(activeArc);
    setLoadErrorArc(null);
    loadWalkthroughArc(activeArc).then((chapters) => {
      if (!current) return;
      setChaptersByArc((loaded) => ({ ...loaded, [activeArc]: chapters }));
      setLoadingArc(null);
    }).catch(() => {
      if (!current) return;
      setLoadErrorArc(activeArc);
      setLoadingArc(null);
    });
    return () => { current = false; };
  }, [activeArc, chaptersByArc]);
  const visibleAreas = useMemo(() => guideAreas.filter((area) => {
    if (area.arcId !== activeArc) return false;
    if (!query || area.title.toLowerCase().includes(query)) return true;
    return walkthroughSearchText(area.id, chaptersForView).includes(query);
  }), [activeArc, query, chaptersForView]);
  useEffect(() => {
    if (!query) return;
    const matchingArea = guideAreas.find((area) => area.title.toLowerCase() === query)
      ?? guideAreas.find((area) => walkthroughSearchText(area.id, chaptersForView).includes(query));
    if (matchingArea) {
      setActiveArc(matchingArea.arcId);
      if (walkthroughChapterContent(matchingArea.id, chaptersForView)) setExpandedChapterId(matchingArea.id);
    }
  }, [query, chaptersForView]);
  const relevantPending = pendingMissables(profile).filter((record) => ["actionable", "available-later", "area-unset", "unplaced"].includes(missableProgressState(record, profile)));
  const chapterObjectiveProgress = useMemo(() => {
    const map = new globalThis.Map<string, { completed: number; total: number }>();
    for (const objective of objectives) {
      if (!objectiveAppliesToProfile(objective, profile) || !objective.chapterIds?.length) continue;
      const done = objectiveIsComplete(profile, objective.id);
      for (const chapterId of objective.chapterIds) {
        const entry = map.get(chapterId) ?? { completed: 0, total: 0 };
        entry.total += 1;
        if (done) entry.completed += 1;
        map.set(chapterId, entry);
      }
    }
    return map;
  }, [profile]);

  const jumpToChapter = (chapterId: string) => {
    const targetArea = guideAreas.find((candidate) => candidate.id === chapterId);
    if (!targetArea) return;
    setActiveArc(targetArea.arcId);
    setExpandedChapterId(targetArea.id);
    const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const contentStatus = (state: GuideArea["state"]) => state === "partial"
    ? "Source-checked"
    : state === "verified" ? "Verified" : state === "implemented-unverified" ? "Needs review" : "Chapter details pending";

  return (
    <>
      <PageHeading eyebrow="STORY ROUTE" title="Walkthrough" lead={`All ${authoredChapterCount} chapters across Discs I–IV have multi-source instructions with inline objectives, missable warnings, and preparation notes; direct gameplay and version parity checks remain owner-gated.`} />
      <div className="research-banner"><CircleHelp size={17} /><p><strong>Coverage is explicit.</strong> All {authoredChapterCount} chapters are multi-source authored; published source disagreements and gameplay-unverified release notes stay labeled in place.</p><span>{authoredChapterCount} / {guideAreas.length} authored</span></div>
      <div className="arc-tabs" role="tablist" aria-label="Story disc">
        {arcs.map((arc, index) => <button
          key={arc.id}
          id={`story-disc-tab-${arc.id}`}
          ref={(element) => { arcTabRefs.current[index] = element; }}
          type="button"
          role="tab"
          aria-selected={activeArc === arc.id}
          aria-controls="story-disc-panel"
          tabIndex={activeArc === arc.id ? 0 : -1}
          className={activeArc === arc.id ? "is-active" : ""}
          onClick={() => setActiveArc(arc.id)}
          onKeyDown={(event) => {
            const nextIndex = event.key === "ArrowRight" || event.key === "ArrowDown"
              ? (index + 1) % arcs.length
              : event.key === "ArrowLeft" || event.key === "ArrowUp"
                ? (index - 1 + arcs.length) % arcs.length
                : event.key === "Home" ? 0
                  : event.key === "End" ? arcs.length - 1
                    : null;
            if (nextIndex === null) return;
            event.preventDefault();
            setActiveArc(arcs[nextIndex].id);
            arcTabRefs.current[nextIndex]?.focus();
          }}
        >{arc.label}<span>{arc.areas.length.toString().padStart(2, "0")}</span></button>)}
      </div>
      <section
        id="story-disc-panel"
        className="chapter-list"
        role="tabpanel"
        aria-labelledby={`story-disc-tab-${activeArc}`}
        aria-label={`${arcs.find((arc) => arc.id === activeArc)?.label} chapter inventory`}
      >
        {loadingArc === activeArc && <p className="walkthrough-load-status" role="status">Loading {arcs.find((arc) => arc.id === activeArc)?.label} chapter instructions…</p>}
        {loadErrorArc === activeArc && <p className="walkthrough-load-status" role="status">Chapter instructions could not be loaded. Reload the page to try again.</p>}
        {visibleAreas.map((area, index) => {
          const chapter = walkthroughChapterContent(area.id, chaptersForView);
          const isExpanded = Boolean(chapter && expandedChapterId === area.id);
          const storyArc = arcs.find((arc) => arc.id === area.arcId);
          const arcChapterIndex = storyArc?.areas.findIndex((chapterArea) => `${area.arcId}.${chapterArea.id}` === area.id) ?? index;
          const areaWarnings = relevantPending.filter((record) => record.warningChapterIds?.includes(area.id));
          const progress = chapterObjectiveProgress.get(area.id);
          const sequenceIndex = guideChapterSequence.indexOf(area.id);
          const prevChapterId = sequenceIndex > 0 ? guideChapterSequence[sequenceIndex - 1] : null;
          const nextChapterId = sequenceIndex >= 0 && sequenceIndex < guideChapterSequence.length - 1 ? guideChapterSequence[sequenceIndex + 1] : null;
          const prevArea = prevChapterId ? guideAreas.find((candidate) => candidate.id === prevChapterId) : null;
          const nextArea = nextChapterId ? guideAreas.find((candidate) => candidate.id === nextChapterId) : null;
          return <div className="chapter-entry" key={area.id}>
            <div className="chapter-row">
              <span className="chapter-number">{String(index + 1).padStart(2, "0")}</span>
              <div className="chapter-row-copy">
                {chapter
                  ? <h2 className="chapter-title-heading"><button className="chapter-title-button" aria-expanded={isExpanded} aria-controls={`chapter-content-${area.id}`} onClick={() => setExpandedChapterId(isExpanded ? null : area.id)}><strong>{area.title}</strong><span>{isExpanded ? "Hide chapter instructions" : "Open chapter instructions"}</span></button></h2>
                  : <><h2 className="chapter-title-heading"><strong>{area.title}</strong></h2><span>Chapter instructions pending source review</span></>}
                <div className="chapter-row-meta">
                  {progress && progress.total > 0 && <span className={`chapter-progress-badge ${progress.completed === progress.total ? "is-complete" : ""}`}>{progress.completed} / {progress.total} marked</span>}
                  {areaWarnings.length > 0 && <button className="chapter-warning-link" onClick={() => onNavigate("missables")}>
                    <ShieldAlert size={13} aria-hidden="true" /> {areaWarnings.length} cutoff warning{areaWarnings.length === 1 ? "" : "s"}
                  </button>}
                </div>
              </div>
              <span className="status-label"><span className={`state-dot ${area.state === "planned" ? "planned" : area.state === "verified" ? "verified" : "partial"}`} /> {contentStatus(area.state)}</span>
            </div>
            {chapter && <article className="walkthrough-chapter" id={`chapter-content-${area.id}`} aria-label={`${area.title} instructions`} hidden={!isExpanded}>
              <div className="walkthrough-chapter-header">
                  <div><span className="eyebrow">{storyArc?.label.toUpperCase() ?? "STORY"} · CHAPTER {String(arcChapterIndex + 1).padStart(2, "0")}</span><p>{chapter.overview}</p></div>
                <div className="chapter-header-actions">
                  {areaWarnings.some((record) => !warningIsAcknowledged(record, profile)) && <button className="chapter-acknowledge-button" type="button" onClick={() => areaWarnings.filter((record) => !warningIsAcknowledged(record, profile)).forEach((record) => onAcknowledgeWarning(record.id))}>Acknowledge {areaWarnings.filter((record) => !warningIsAcknowledged(record, profile)).length} warnings</button>}
                  <button className={`chapter-current-button ${profile.currentAreaId === area.id ? "is-current" : ""}`} onClick={() => onSetCurrentArea(area.id)} disabled={profile.currentAreaId === area.id}>{profile.currentAreaId === area.id ? "Current area" : "Set current area"}</button>
                </div>
              </div>
              {profile.route !== "standard" && chapter.timedRouteNote && <div className="chapter-route-note"><AlertTriangle size={16} aria-hidden="true" /><p>{chapter.timedRouteNote}</p></div>}
              <div className="walkthrough-sections">
                {chapter.sections.map((section) => <section className="walkthrough-section" key={section.id} aria-labelledby={`section-${section.id}`}>
                  <div className="walkthrough-section-heading"><h3 id={`section-${section.id}`}>{section.title}</h3>{section.summary && <p>{section.summary}</p>}</div>
                  {section.preparationGuidance && <div className="chapter-preparation-guidance enemy-preparation-guidance">
                    <h4>Story checkpoint preparation</h4>
                    <p>{section.preparationGuidance.suggestedLevelRange && <><strong>Optional level range:</strong> Lv. {section.preparationGuidance.suggestedLevelRange.min}–{section.preparationGuidance.suggestedLevelRange.max}{section.preparationGuidance.suggestedLevelSubject ? ` for ${section.preparationGuidance.suggestedLevelSubject}` : ""}. </>}<strong>Party level:</strong> {section.preparationGuidance.levelRationale}</p>
                    {section.preparationGuidance.difficultyAssessment && <p><strong>Encounter profile:</strong> {section.preparationGuidance.difficultyAssessment}</p>}
                    <p><strong>Grinding:</strong> {section.preparationGuidance.optionalGrinding}</p>
                    <p><strong>Setup:</strong> {section.preparationGuidance.setupAdvice}</p>
                    <p className="enemy-preparation-confidence"><strong>Evidence status:</strong> {section.preparationGuidance.confidence === "partial" ? "Published guide consensus; live gameplay and cross-release parity are not directly tested." : "Published guides differ; compare the linked sources."}</p>
                  </div>}
                  <ol className="walkthrough-steps">
                    {section.steps.map((step) => {
                      const linkedObjectives = (step.objectiveIds ?? []).map((id) => objectives.find((objective) => objective.id === id)).filter((objective) => objective && objectiveAppliesToProfile(objective, profile));
                      return <li className={`walkthrough-step step-${step.kind}`} key={step.id}>
                        <div className="walkthrough-step-top"><span className="step-kind">{walkthroughStepLabels[step.kind]}</span><p>{step.text}</p></div>
                        {step.detail && (step.detailSummary
                          ? <details className="walkthrough-step-detail-disclosure"><summary>{step.detailSummary}</summary><p className="walkthrough-step-detail">{step.detail}</p></details>
                          : <p className="walkthrough-step-detail">{step.detail}</p>)}
                        {linkedObjectives.map((objective) => {
                          if (!objective) return null;
                          const prerequisites = questPrerequisiteDependencies.filter((dependency) => dependency.dependentObjectiveId === objective.id
                            && objectiveIdAppliesToProfile(dependency.prerequisiteObjectiveId, profile));
                          const objectiveControl = <label className="chapter-objective">
                            <input type="checkbox" checked={objectiveIsComplete(profile, objective.id)} onChange={() => onToggleObjective(objective.id)} />
                            <span className="custom-check" aria-hidden="true"><Check size={13} /></span>
                            <span>{objective.title}</span>
                          </label>;
                          if (prerequisites.length === 0) return <div key={objective.id}>{objectiveControl}</div>;
                          const unmetPrerequisites = unmetObjectivePrerequisites(objective.id, prerequisites, (id) => objectiveIsComplete(profile, id));
                          const markedCount = prerequisites.length - unmetPrerequisites.length;
                          const remainingTitles = unmetPrerequisites.map((dependency) => objectives.find((item) => item.id === dependency.prerequisiteObjectiveId)?.title ?? dependency.prerequisiteObjectiveId);
                          const isFriendlyYan = objective.id === "disc-3.aerial-exploration.friendly-yan";
                          const isStiltzkinRibbon = objective.id === "disc-4.return-to-gaia.stiltzkin-ribbon";
                          const prerequisiteLabel = isFriendlyYan ? "Yan prerequisites" : isStiltzkinRibbon ? "Stiltzkin purchases" : "Quest prerequisites";
                          const completedPrerequisiteNote = isFriendlyYan
                            ? "all eight other creatures marked; confirm you still have the Diamond"
                            : isStiltzkinRibbon
                              ? "all eight purchases marked; speak to Stiltzkin again and claim the Ribbon"
                              : "all prerequisites marked";
                          return <div className="chapter-objective-group" key={objective.id}>
                            {objectiveControl}
                            <small className="chapter-prerequisite-status" role="status">
                              {prerequisiteLabel}: {markedCount}/{prerequisites.length} marked{remainingTitles.length > 0 ? ` · Remaining: ${remainingTitles.join(", ")}` : ` · ${completedPrerequisiteNote}`}
                            </small>
                          </div>;
                        })}
                      </li>;
                    })}
                  </ol>
                  <div className="walkthrough-sources"><span>Section sources</span>{section.sourceIds.map((sourceId) => {
                    const source = sources.find((item) => item.id === sourceId);
                    return source ? <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>{source.publisher}: {source.title} <ExternalLink size={12} aria-hidden="true" /></a> : null;
                  })}</div>
                </section>)}
              </div>
              {(prevArea || nextArea) && <nav className="walkthrough-chapter-nav" aria-label="Adjacent walkthrough chapters">
                {prevArea ? <button type="button" className="secondary-button" onClick={() => jumpToChapter(prevArea.id)}>← {prevArea.title}</button> : <span />}
                {nextArea ? <button type="button" className="secondary-button" onClick={() => jumpToChapter(nextArea.id)}>{nextArea.title} →</button> : <span />}
              </nav>}
            </article>}
          </div>;
        })}
        {visibleAreas.length === 0 && <div className="empty-state">No chapter names or instructions match “{search}”. <button className="inline-link" onClick={onClearSearch}>Clear search</button></div>}
      </section>
      <div className="source-footnote"><span>Source provenance</span><span>Detailed multi-source citations are linked inside each expanded chapter.</span><small>All 44 chapters across Discs I–IV have multi-source walkthrough instructions; direct live-gameplay and release-parity checks remain manual.</small></div>
    </>
  );
}

function Missables({ profile, sources, onToggle, onAcknowledgeWarning, onOpenChapter }: {
  profile: PlaythroughProfile;
  sources: readonly SourceLink[];
  onToggle: (id: string) => void;
  onAcknowledgeWarning: (warningId: string) => void;
  onOpenChapter: (chapterId: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "open" | "upcoming" | "missed" | "recoverable" | "complete" | "unacknowledged">("all");
  const [severityFilter, setSeverityFilter] = useState<"all" | "permanent" | "critical" | "high" | "info">("all");
  const records = applicableMissables(profile);
  const excludedRecords = missables.filter((record) => !missableAppliesToProfile(record, profile));
  const trackedObjectiveIds = new Set(records.map((record) => record.objectiveId));
  const completedCount = [...trackedObjectiveIds].filter((objectiveId) => objectiveIsComplete(profile, objectiveId)).length;
  const acknowledgedCount = records.filter((record) => warningIsAcknowledged(record, profile) && !objectiveIsComplete(profile, record.objectiveId)).length;
  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return records.filter((record) => {
      const state = missableProgressState(record, profile);
      const acknowledged = warningIsAcknowledged(record, profile);
      if (statusFilter === "open" && state !== "actionable") return false;
      if (statusFilter === "upcoming" && state !== "available-later") return false;
      if (statusFilter === "missed" && state !== "missed") return false;
      if (statusFilter === "recoverable" && state !== "recoverable") return false;
      if (statusFilter === "complete" && state !== "complete") return false;
      if (statusFilter === "unacknowledged" && (state === "complete" || acknowledged)) return false;
      if (severityFilter === "permanent" && !record.classification.includes("permanently-missable")) return false;
      if ((severityFilter === "critical" || severityFilter === "high" || severityFilter === "info") && record.severity !== severityFilter) return false;
      if (!normalizedQuery) return true;
      const hay = `${record.title} ${record.deadline} ${record.consequence} ${record.action} ${record.recovery} ${record.nextAvailability ?? ""} ${record.note ?? ""}`.toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [profile, query, records, severityFilter, statusFilter]);
  const hasFilters = query.trim().length > 0 || statusFilter !== "all" || severityFilter !== "all";
  return (
    <>
      <PageHeading eyebrow="DEADLINES & ONE-WAY CUTS" title="Missables" lead="Warnings are classified by consequence. An unavailable pickup is not automatically a permanently lost item." />
      <div className="registry-summary"><div><span className="summary-icon"><ShieldAlert size={18} /></span><div><strong>{completedCount} of {trackedObjectiveIds.size} tracked objectives complete</strong><small>{acknowledgedCount} warning{acknowledgedCount === 1 ? "" : "s"} acknowledged but still incomplete · showing {goalLabels[profile.goal]}</small></div></div><span className="coverage-status">{records.length} applicable · {excludedRecords.length} excluded</span></div>
      <div className="missables-toolbar">
        <label className="missables-search-label">
          <Search size={15} aria-hidden="true" />
          <span className="sr-only">Search missable warnings by title, deadline, or recovery</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title, deadline, recovery, or item" />
        </label>
        <label className="missables-filter-select">
          <span className="sr-only">Filter missables by progress status</span>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as typeof statusFilter)}>
            <option value="all">All statuses</option>
            <option value="unacknowledged">Incomplete &amp; unacknowledged</option>
            <option value="open">Open window (act now)</option>
            <option value="upcoming">Available later</option>
            <option value="missed">Past cutoff (missed)</option>
            <option value="recoverable">Recoverable later</option>
            <option value="complete">Marked complete</option>
          </select>
        </label>
        <label className="missables-filter-select">
          <span className="sr-only">Filter missables by severity or permanence</span>
          <select value={severityFilter} onChange={(event) => setSeverityFilter(event.target.value as typeof severityFilter)}>
            <option value="all">All severities</option>
            <option value="permanent">Permanent on this save</option>
            <option value="critical">Critical cutoff</option>
            <option value="high">One-time window</option>
            <option value="info">Follow-up needed</option>
          </select>
        </label>
      </div>
      {hasFilters && <div className="filter-result-bar"><span>Showing {filteredRecords.length} of {records.length} applicable missable records.</span><button type="button" className="inline-link" onClick={() => { setQuery(""); setStatusFilter("all"); setSeverityFilter("all"); }}>Reset filters</button></div>}
      <section className="missable-list" aria-label="Missable records for this profile">
        {filteredRecords.map((record) => {
          const progressState = missableProgressState(record, profile);
          const done = progressState === "complete";
          const acknowledged = warningIsAcknowledged(record, profile);
          const severityLabel = record.severity === "critical" ? "Critical cutoff" : record.severity === "high" ? "One-time window" : "Follow-up needed";
          const verificationLabel = record.verification === "verified" ? "Verified" : "Source-checked";
          const progressLabel = done ? "MARKED COMPLETE" : acknowledged ? "ACKNOWLEDGED · STILL UNMARKED" : progressState === "actionable" ? "OPEN WINDOW · ACT NOW" : progressState === "available-later" ? "AVAILABLE LATER" : progressState === "missed" ? "MISSED · REVIEW RECOVERY" : progressState === "recoverable" ? "RECOVERABLE LATER" : progressState === "area-unset" ? "SET CURRENT AREA TO PLACE" : "REVIEW CUTOFF DETAILS";
          return <article className={`missable-record record-severity-${record.severity} ${done ? "missable-done" : progressState === "missed" ? "missable-past" : record.severity === "critical" && progressState === "actionable" ? "missable-active" : ""}`} key={record.id}>
            <div className="missable-main">
              <div className="missable-top"><div className="missable-title-line"><span className="severity-icon"><AlertTriangle size={18} /></span><div><span className="eyebrow">{progressLabel}</span><h2>{record.title}</h2><div className="missable-classifications">{record.classification.map((classification) => <span className="classification-tag" key={classification}>{missableClassificationLabels[classification]}</span>)}</div></div></div><span className={`tag ${record.severity === "critical" ? "tag-critical" : record.severity === "high" ? "tag-high" : "tag-info"}`}>{severityLabel}</span></div>
              <p className="missable-consequence">{record.consequence}</p>
              <div className="missable-facts">
                <div><span className="label-muted">WHEN TO ACT</span><p>{record.deadline}</p></div>
                <div><span className="label-muted">LATER AVAILABILITY</span><p>{record.nextAvailability ?? "No later availability is documented across reviewed guides."}</p></div>
                <div><span className="label-muted">WHAT TO DO / RECOVERY</span><p>{record.action} {record.recovery}</p></div>
              </div>
              {record.note && <p className="missable-note">{record.note}</p>}
              <div className="missable-footer">
                <span className="verification-chip"><span className={`state-dot ${record.verification === "verified" ? "verified" : "partial"}`} /> {verificationLabel}</span>
                {record.warningChapterIds?.[0] && (() => {
                  const warningArea = guideAreas.find((area) => area.id === record.warningChapterIds?.[0]);
                  return warningArea ? <button type="button" className="inline-link missable-chapter-jump" onClick={() => onOpenChapter(warningArea.id)}>Open {warningArea.title} walkthrough</button> : null;
                })()}
                <div className="missable-sources">{record.sourceIds.map((sourceId) => {
                  const source = sources.find((item) => item.id === sourceId);
                  return source ? <a href={source.url} target="_blank" rel="noreferrer" key={source.id}>{source.publisher} <ExternalLink size={12} /></a> : null;
                })}</div>
              </div>
            </div>
            <label className="objective-check missable-check"><input type="checkbox" checked={done} onChange={() => onToggle(record.objectiveId)} /><span className="custom-check" aria-hidden="true"><Check size={13} /></span><span>Mark this objective complete</span></label>
            {!done && <button className="missable-acknowledgement" type="button" aria-pressed={acknowledged} onClick={() => onAcknowledgeWarning(record.id)}>{acknowledged ? "Clear warning acknowledgement" : "I reviewed this warning"}</button>}
          </article>;
        })}
        {filteredRecords.length === 0 && <div className="empty-state">{records.length === 0 ? "No researched missable objectives match this profile's selected goal, route, platform, and categories." : "No missable records match the current search and filters."}</div>}
      </section>
      {excludedRecords.length > 0 && <details className="excluded-missables"><summary>{excludedRecords.length} warning records excluded by this profile</summary><p>These records are outside the selected goal, route, platform, or custom categories. They do not count as missing progress for this profile.</p><ul>{excludedRecords.map((record) => <li key={record.id}><strong>{record.title}</strong><span>{record.classification.map((classification) => missableClassificationLabels[classification]).join(" · ")}</span></li>)}</ul></details>}
      <section className="classification-guide">
        <div className="eyebrow">CLASSIFICATION RULE</div>
        <p><strong>Permanent loss</strong> means no normal acquisition path remains on this save. A missed opportunity with a later shop, synthesis, or encounter source will be labeled separately.</p>
        <button className="text-action" onClick={() => { window.location.hash = "#reference"; }}>View the data model <span aria-hidden="true">↗</span></button>
      </section>
    </>
  );
}

export { App };
