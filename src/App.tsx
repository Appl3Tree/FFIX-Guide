import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowLeft,
  ArrowUp,
  ArrowUpFromLine,
  BookOpen,
  Check,
  ChevronDown,
  Clapperboard,
  Compass,
  Database,
  Menu,
  Map,
  Monitor,
  Moon,
  Search,
  ShieldAlert,
  Sparkles,
  Sun,
  Trophy,
  X,
} from "lucide-react";
import { ItemQuickPeekModal } from "./components/ItemQuickPeekModal";
import { applyThemePreference, nextThemePreference, readStoredTheme, type ThemePreference } from "./lib/theme";
import { getSearchShortcutDisplay } from "./lib/platformShortcut";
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
import { blueMagicMastery } from "./data/blueMagicMastery";
import { RAGTIME_STEP_WINDOW_BY_STEP_ID } from "./data/ragtimeMouse";
import { RagtimeInlineTracker } from "./components/RagtimeInlineTracker";
import {
  ateObjectiveDependencies,
  gameRouteCoverage,
  gameRouteCutoffs,
  gameRouteEdges,
  guideChapterSequence,
  objectiveAccessDependencies,
  questPrerequisiteDependencies,
  storyPartySequences,
} from "./data/progression";
import { formatPlayerText, isInternalProvenanceNote } from "./lib/playerCopy";
import { getSectionPreparationCopy } from "./data/playerPreparationCopy";
import {
  InlineAchievementsBlock,
  InlineAreaEnemiesBlock,
  InlineAtesBlock,
  InlineBossBlock,
  InlineChapterAchievementsBlock,
  InlineShopsAndSynthesisBlock,
  InlineTreasuresBlock,
  WalkthroughStepAttachments,
  type ActiveAchievementPlatform,
} from "./components/WalkthroughInlineBlocks";
import { loadChapterInlineArc } from "./lib/chapterInline";
import type { ChapterInlineBundle } from "./data/chapterInlineTypes";
import {
  arcs,
  guideAreas,
  missables,
  objectives,
  objectiveCategories,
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
import { CloudSyncControl } from "./components/CloudSyncControl.tsx";
import { GlobalSearchModal } from "./components/GlobalSearchModal";
import type { ReferenceDeepLink } from "./components/ReferenceView";
import type { GlobalSearchTarget } from "./data/globalSearchTypes";
import { PageHeading } from "./components/PageHeading";
import type { AppView } from "./domain/navigation";
import {
  MAX_BACKUP_BYTES,
  MAX_PROFILES,
  parseProgressBackup,
  newId,
  deleteProfile,
  isProfileNameAvailable,
  objectiveAppliesToProfile,
  renameProfile,
  setMark,
  setWarningAcknowledgement,
  type PlaythroughProfile,
} from "./domain/progress";
import {
  applyLinkedMarkToggle,
  isObjectiveCoveredOnWalkthroughStep,
  objectiveCanonicalChapter,
} from "./lib/walkthroughChecklistSync";
import { unmetObjectivePrerequisites } from "./domain/progression";
import { cutoffWarningsForAdvance } from "./domain/missableGate";
import { useCloudSync } from "./hooks/useCloudSync.ts";
import { useCompanion } from "./hooks/useCompanion.ts";
import { useWakeLock, type WakeLockResult } from "./hooks/useWakeLock.ts";
import {
  applyStepMarksToProfile,
  computeChapterCutoffGate,
  computePlaystyleProgress,
  findNextMissableCutoff,
  formatCompanionChapterLabel,
  hasUnresolvedExclusiveAte,
  isObjectiveOrExclusiveAteSatisfied,
  missableRecoveryStatus,
  type NextMissableCutoffInfo,
  type PlaystyleProgressSummary,
} from "./domain/companion.ts";
import type { PlaystyleMode } from "./lib/companionStore.ts";
import {
  PlaystyleModeBar,
  PreCutoffGateBanner,
  WalkthroughCompanionStrip,
} from "./components/WalkthroughCompanion.tsx";
import { platformLabels, platformOptions } from "./domain/platform";
import { loadWalkthroughArc } from "./data/walkthroughLoaders.ts";

type View = AppView;

const ReferenceView = lazy(() => import("./components/ReferenceView").then((module) => ({ default: module.ReferenceView })));
const AchievementsView = lazy(() => import("./components/AchievementsView").then((module) => ({ default: module.AchievementsView })));

const navItems: { id: View; label: string; icon: typeof Compass }[] = [
  { id: "overview", label: "Overview", icon: Compass },
  { id: "route", label: "Route Map", icon: Map },
  { id: "walkthrough", label: "Walkthrough", icon: BookOpen },
  { id: "ates", label: "Active Time Events", icon: Clapperboard },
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

const selectableObjectiveCategories = objectiveCategories.filter((id) => id !== "story");
const objectiveCategoryOptions = selectableObjectiveCategories.map((id) => ({ id, ...objectiveCategoryDetails[id] }));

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

type MissableProgressState = "actionable" | "available-later" | "area-unset" | "unplaced" | "recoverable" | "missed" | "complete" | "excluded";

function earliestWarningChapterIndex(record: MissableRecord) {
  const indices = (record.warningChapterIds ?? [])
    .map((id) => guideChapterSequence.indexOf(id))
    .filter((index) => index >= 0);
  return indices.length > 0 ? Math.min(...indices) : Number.MAX_SAFE_INTEGER;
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
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileCloseButtonRef = useRef<HTMLButtonElement>(null);
  const mainColumnRef = useRef<HTMLDivElement>(null);
  const mobileCloseFocusTargetRef = useRef<"menu" | "main" | null>(null);
  const sync = useCloudSync();
  const { library, setLibrary, canUseLocalSave, canPublishTelemetry, localSaveIssue } = sync;
  const {
    state: companionState,
    setPlaystyle,
    toggleFocusMode,
    publishTelemetry,
  } = useCompanion();
  const [wakeLockEnabled, setWakeLockEnabled] = useState(false);
  const wakeLock = useWakeLock(wakeLockEnabled);
  const [activeWalkthroughLocation, setActiveWalkthroughLocation] = useState<{ chapterId: string; sectionTitle?: string } | null>(null);
  const [view, setView] = useState<View>(() => readView());
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileMessage, setProfileMessage] = useState("");
  const [themePref, setThemePref] = useState<ThemePreference>(() => readStoredTheme());
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickPeekItem, setQuickPeekItem] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [requestedChapter, setRequestedChapter] = useState<{ id: string; sectionId?: string; stepId?: string; nonce: number } | null>(null);
  const [referenceDeepLink, setReferenceDeepLink] = useState<ReferenceDeepLink | null>(null);
  const [missablesFilterRequest, setMissablesFilterRequest] = useState<{ query: string; nonce: number } | null>(null);
  const [achievementsFilterRequest, setAchievementsFilterRequest] = useState<{ query: string; nonce: number } | null>(null);
  const [pendingGateReview, setPendingGateReview] = useState<{ sessionUid: string | null; profileId: string; targetAreaId: string; records: MissableRecord[]; openOnConfirm?: boolean } | null>(null);
  const [pendingAteChoice, setPendingAteChoice] = useState<{ sessionUid: string | null; groupObjectiveId: string; events: typeof activeTimeEvents } | null>(null);
  const currentSessionUid = sync.user?.uid ?? null;
  const importInput = useRef<HTMLInputElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const searchShortcut = useMemo(() => getSearchShortcutDisplay(), []);

  const activeProfile = library.profiles.find((profile) => profile.id === library.selectedProfileId) ?? library.profiles[0];
  const isNewProfileNameDuplicate = Boolean(profileName.trim()) && !isProfileNameAvailable(library, profileName);

  const playstyleProgress = useMemo(
    () => computePlaystyleProgress(activeProfile, companionState.playstyle, (id) => objectiveIsComplete(activeProfile, id)),
    [activeProfile, companionState.playstyle],
  );
  const telemetryChapterId = view === "walkthrough"
    ? (activeWalkthroughLocation?.chapterId ?? activeProfile.currentAreaId ?? guideAreas[0].id)
    : (activeProfile.currentAreaId ?? activeWalkthroughLocation?.chapterId ?? guideAreas[0].id);
  const nextCutoffInfo = useMemo(
    () => findNextMissableCutoff(activeProfile, telemetryChapterId, (id) => objectiveIsComplete(activeProfile, id)),
    [activeProfile, telemetryChapterId],
  );

  useEffect(() => {
    setPendingGateReview(null);
    setPendingAteChoice(null);
    setProfileMessage("");
  }, [currentSessionUid]);

  useEffect(() => {
    if (!canPublishTelemetry()) return;
    const currentLabel = formatCompanionChapterLabel(
      telemetryChapterId,
      view === "walkthrough" ? activeWalkthroughLocation?.sectionTitle : undefined,
    );
    publishTelemetry({
      currentLabel,
      nextCutoff: nextCutoffInfo?.telemetryLabel ?? null,
    });
  }, [
    canPublishTelemetry,
    canUseLocalSave,
    sync.user,
    publishTelemetry,
    telemetryChapterId,
    activeWalkthroughLocation?.sectionTitle,
    view,
    nextCutoffInfo?.telemetryLabel,
  ]);

  useEffect(() => {
    applyThemePreference(themePref);
    if (themePref !== "system" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyThemePreference("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [themePref]);

  const currentViewRef = useRef<View>(view);
  currentViewRef.current = view;

  useEffect(() => {
    const handleHash = () => {
      const next = readView();
      if (currentViewRef.current !== next) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      setView(next);
    };
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useLayoutEffect(() => {
    if (mainColumnRef.current) mainColumnRef.current.inert = mobileNavOpen;
    if (mobileNavOpen) {
      const closeButton = mobileCloseButtonRef.current;
      if (closeButton) {
        void closeButton.offsetWidth;
        closeButton.focus();
      }
      const handleDrawerEscape = (event: KeyboardEvent) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        mobileCloseFocusTargetRef.current = "menu";
        setMobileNavOpen(false);
      };
      window.addEventListener("keydown", handleDrawerEscape);
      return () => window.removeEventListener("keydown", handleDrawerEscape);
    }
    const target = mobileCloseFocusTargetRef.current;
    mobileCloseFocusTargetRef.current = null;
    if (target === "menu") mobileMenuButtonRef.current?.focus();
    else if (target === "main") document.getElementById("main-content")?.focus();
  }, [mobileNavOpen]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const hasOpenNativeDialog = Boolean(document.querySelector('dialog[open], .auth-dialog[role="dialog"]'));
      if (hasOpenNativeDialog || mobileNavOpen) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setQuickPeekItem(null);
        setSearchOpen((open) => !open);
        return;
      }
      const target = event.target as HTMLElement | null;
      const inField = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
      if (event.key === "/" && !inField && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        setQuickPeekItem(null);
        setSearchOpen(true);
      }
    };
    const handleScroll = () => setShowScrollTop(window.scrollY > 480);
    window.addEventListener("keydown", handleShortcut);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", handleShortcut);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mobileNavOpen]);

  const navigate = (nextView: View, query?: string) => {
    if (mobileNavOpen) mobileCloseFocusTargetRef.current = "main";
    if (nextView === "missables" && query) {
      setMissablesFilterRequest((current) => ({ query, nonce: (current?.nonce ?? 0) + 1 }));
    } else if (nextView === "achievements" && query) {
      setAchievementsFilterRequest((current) => ({ query, nonce: (current?.nonce ?? 0) + 1 }));
    }
    setView(nextView);
    setMobileNavOpen(false);
    setSearchOpen(false);
    if (window.location.hash !== `#${nextView}`) window.location.hash = nextView;
    const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const openChapter = (chapterId: string, options?: { sectionId?: string; stepId?: string }) => {
    const area = guideAreas.find((item) => item.id === chapterId);
    if (!area) return;
    setRequestedChapter((current) => ({
      id: area.id,
      sectionId: options?.sectionId,
      stepId: options?.stepId,
      nonce: (current?.nonce ?? 0) + 1,
    }));
    navigate("walkthrough");
  };

  const handleSelectSearchTarget = (target: GlobalSearchTarget) => {
    setSearchOpen(false);
    if (target.view === "walkthrough") {
      openChapter(target.chapterId, { sectionId: target.sectionId, stepId: target.stepId });
      return;
    }
    if (target.view === "reference") {
      setReferenceDeepLink((current) => ({
        section: target.refSection,
        query: target.query,
        nonce: (current?.nonce ?? 0) + 1,
      }));
      navigate("reference");
      return;
    }
    if (target.view === "missables") {
      if (target.query) {
        setMissablesFilterRequest((current) => ({ query: target.query ?? "", nonce: (current?.nonce ?? 0) + 1 }));
      }
      navigate("missables");
      return;
    }
    if (target.view === "achievements") {
      if (target.query) {
        setAchievementsFilterRequest((current) => ({ query: target.query ?? "", nonce: (current?.nonce ?? 0) + 1 }));
      }
      navigate("achievements");
      return;
    }
    navigate(target.view);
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

  const requestCurrentAreaChange = (
    targetAreaId: string | null,
    options?: { openOnAdvance?: boolean; preCompleteMarkIds?: readonly string[] },
  ) => {
    const preCompleteMarkIds = options?.preCompleteMarkIds ?? [];
    const now = Date.now();
    const postProfile = preCompleteMarkIds.length > 0
      ? applyStepMarksToProfile(activeProfile, preCompleteMarkIds, library.deviceId, now)
      : activeProfile;

    const commitProfileWithArea = (nextAreaId: string | null) => {
      setLibrary((current) => ({
        ...current,
        profiles: current.profiles.map((profile) => {
          if (profile.id !== activeProfile.id) return profile;
          const marked = preCompleteMarkIds.length > 0
            ? applyStepMarksToProfile(profile, preCompleteMarkIds, current.deviceId, now)
            : profile;
          return { ...marked, currentAreaId: nextAreaId, updatedAt: now };
        }),
      }));
    };

    if (!targetAreaId) {
      commitProfileWithArea(null);
      return;
    }
    const targetIndex = guideChapterSequence.indexOf(targetAreaId);
    const currentAreaId = postProfile.currentAreaId;
    // If the player has not set a current area yet and advances past Chapter 1
    // (e.g., clicking "Start Walkthrough: Alexandria" then "Continue to Evil Forest"),
    // treat Chapter 1 as the starting area so Alexandria's one-way cutoff warnings still fire.
    const effectiveCurrentAreaId = currentAreaId ?? (targetIndex > 0 ? guideChapterSequence[0] : null);
    if (!effectiveCurrentAreaId) {
      commitProfileWithArea(targetAreaId);
      if (options?.openOnAdvance) openChapter(targetAreaId);
      return;
    }
    const currentIndex = guideChapterSequence.indexOf(effectiveCurrentAreaId);
    if (targetIndex <= currentIndex || currentIndex < 0 || targetIndex < 0) {
      commitProfileWithArea(targetAreaId);
      if (options?.openOnAdvance) openChapter(targetAreaId);
      return;
    }
    const gateRecords = cutoffWarningsForAdvance(
      applicableMissables(postProfile),
      effectiveCurrentAreaId,
      targetAreaId,
      guideChapterSequence,
      (objectiveId) => objectiveIsComplete(postProfile, objectiveId),
      (warningId) => postProfile.acknowledgedWarnings[warningId]?.complete === true,
    );
    if (gateRecords.length > 0) {
      if (preCompleteMarkIds.length > 0) {
        setLibrary((current) => ({
          ...current,
          profiles: current.profiles.map((profile) => (
            profile.id === activeProfile.id
              ? applyStepMarksToProfile(profile, preCompleteMarkIds, current.deviceId, now)
              : profile
          )),
        }));
      }
      setPendingGateReview({ sessionUid: currentSessionUid, profileId: activeProfile.id, targetAreaId, records: gateRecords, openOnConfirm: options?.openOnAdvance });
    } else {
      commitProfileWithArea(targetAreaId);
      if (options?.openOnAdvance) openChapter(targetAreaId);
    }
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
    if (pendingGateReview.sessionUid !== currentSessionUid) {
      setPendingGateReview(null);
      return;
    }
    const { profileId, targetAreaId, records, openOnConfirm } = pendingGateReview;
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
    if (openOnConfirm) openChapter(targetAreaId);
  };

  const addProfile = () => {
    if (library.profiles.length >= MAX_PROFILES) {
      setProfileMessage(`You can keep up to ${MAX_PROFILES} playthrough profiles. Delete an older profile before adding a new one.`);
      return;
    }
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
        setPendingAteChoice({ sessionUid: currentSessionUid, groupObjectiveId: id, events: choiceEvents });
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
            if ((next.marks[groupedEvent.objectiveId]?.complete === true) === eventComplete) return next;
            return applyLinkedMarkToggle(next, groupedEvent.objectiveId, current.deviceId, now);
          }, profile);
          return setMark(nextProfile, id, complete, current.deviceId, now);
        }
        if (event) {
          const complete = !profile.marks[id]?.complete;
          let nextProfile = profile;
          if (complete && event.exclusiveGroupId) {
            nextProfile = activeTimeEvents
              .filter((candidate) => candidate.exclusiveGroupId === event.exclusiveGroupId && candidate.objectiveId !== id)
              .reduce((next, sibling) => (
                next.marks[sibling.objectiveId]?.complete === true
                  ? applyLinkedMarkToggle(next, sibling.objectiveId, current.deviceId, now)
                  : next
              ), nextProfile);
          }
          nextProfile = applyLinkedMarkToggle(nextProfile, id, current.deviceId, now);
          const allGroupEventsComplete = ateGroupIsComplete(nextProfile, event.groupObjectiveId);
          return setMark(nextProfile, event.groupObjectiveId, allGroupEventsComplete, current.deviceId, now);
        }
        return applyLinkedMarkToggle(profile, id, current.deviceId, now);
      }),
    }));
  };

  const completeStepMarks = (markIds: string[]) => {
    if (markIds.length === 0) return;
    if (hasUnresolvedExclusiveAte(activeProfile, markIds)) {
      const choiceEvents = activeTimeEvents.filter((event) => {
        if (!event.exclusiveGroupId) return false;
        return markIds.includes(event.objectiveId) || markIds.includes(event.groupObjectiveId);
      });
      if (choiceEvents.length > 0) {
        setPendingAteChoice({ sessionUid: currentSessionUid, groupObjectiveId: choiceEvents[0].groupObjectiveId, events: choiceEvents });
        return;
      }
    }
    const now = Date.now();
    setLibrary((current) => ({
      ...current,
      profiles: current.profiles.map((profile) => (
        profile.id === activeProfile.id
          ? applyStepMarksToProfile(profile, markIds, current.deviceId, now)
          : profile
      )),
    }));
  };

  const completeAteGroup = (groupObjectiveId: string, selectedBranchObjectiveId: string) => {
    if (!pendingAteChoice || pendingAteChoice.sessionUid !== currentSessionUid) {
      setPendingAteChoice(null);
      return;
    }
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
          if ((next.marks[event.objectiveId]?.complete === true) === complete) return next;
          return applyLinkedMarkToggle(next, event.objectiveId, current.deviceId, now);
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
    if (file.size > MAX_BACKUP_BYTES) {
      setProfileMessage("That backup file is too large (maximum 2 MB). Try another FFIX Guide backup file.");
      return;
    }
    try {
      const parsed = JSON.parse(await file.text());
      const restored = parseProgressBackup(parsed);
      if (!restored) {
        setProfileMessage("This file is not a valid FFIX Guide backup or uses a newer backup version.");
        return;
      }
      if (!sync.notifyBackupRestored(restored)) return;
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
        missableCount={new Set(pendingMissables(activeProfile).map((record) => record.objectiveId)).size}
        profiles={library.profiles}
        activeProfileId={activeProfile.id}
        onProfileChange={(id) => setLibrary((current) => ({ ...current, selectedProfileId: id }))}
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
          <div className="topbar-location">
            <a className="all-guides-link" href="https://appl3tree.github.io/FF-Guides/">
              <ArrowLeft size={14} aria-hidden="true" />
              All Guides
            </a>
            <div className="breadcrumb"><span>FFIX GUIDE</span><span className="slash">/</span><strong>{navItems.find((item) => item.id === view)?.label}</strong></div>
          </div>
          <div className="topbar-tools">
            <div className="search-wrap">
              <button
                ref={searchTriggerRef}
                type="button"
                className="searchbox searchbox-trigger"
                aria-label={`Search the entire FFIX guide (${searchShortcut.ariaHint})`}
                aria-haspopup="dialog"
                aria-expanded={searchOpen}
                onClick={() => setSearchOpen(true)}
              >
                <Search size={16} aria-hidden="true" />
                <span className="searchbox-placeholder">Search enemies, items, guide…</span>
                <kbd>{searchShortcut.badge}</kbd>
              </button>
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
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={() => setThemePref((curr) => nextThemePreference(curr))}
              aria-label={`Theme: ${themePref}. Switch to ${nextThemePreference(themePref)} theme`}
              title={`Theme: ${themePref} (click for ${nextThemePreference(themePref)})`}
            >
              {themePref === "dark" ? <Moon size={15} aria-hidden="true" /> : themePref === "light" ? <Sun size={15} aria-hidden="true" /> : <Monitor size={15} aria-hidden="true" />}
              <span className="theme-toggle-label">{themePref === "dark" ? "Dark" : themePref === "light" ? "Light" : "Auto"}</span>
            </button>
            <CloudSyncControl sync={sync} />
          </div>
        </header>

        <main id="main-content" tabIndex={-1} className="content-area">
          {localSaveIssue && (
            <div className="auth-alert auth-alert-error" role="status" aria-live="polite">
              <AlertTriangle size={15} aria-hidden="true" />
              <span>{localSaveIssue}</span>
            </div>
          )}
          {!canUseLocalSave ? (
            <section className="panel auth-session-loading" role="status" aria-live="polite">
              <p>Checking account session and loading your saved playthrough…</p>
            </section>
          ) : <>
          {view === "overview" && <Overview
            profile={activeProfile}
            profileCount={library.profiles.length}
            profiles={library.profiles}
            profileName={profileName}
            profileMessage={profileMessage}
            isNewProfileNameDuplicate={isNewProfileNameDuplicate}
            playstyle={companionState.playstyle}
            playstyleProgress={playstyleProgress}
            onSelectPlaystyle={setPlaystyle}
            onProfileChange={(id) => setLibrary((current) => ({ ...current, selectedProfileId: id }))}
            onNameChange={setProfileName}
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
            onOpenReference={(refSection) => handleSelectSearchTarget({ view: "reference", refSection })}
            onOpenChapter={openChapter}
            onToggle={toggleObjective}
            onExport={exportProgress}
            onImport={() => importInput.current?.click()}
          />}
          {view === "route" && <RouteMap profile={activeProfile} onOpenChapter={openChapter} onSetCurrentArea={requestCurrentAreaChange} />}
          {view === "walkthrough" && <Walkthrough
            profile={activeProfile}
            requestedChapter={requestedChapter}
            playstyle={companionState.playstyle}
            playstyleProgress={playstyleProgress}
            focusMode={companionState.focusMode}
            wakeLockEnabled={wakeLockEnabled}
            wakeLock={wakeLock}
            nextCutoff={nextCutoffInfo}
            onSelectPlaystyle={setPlaystyle}
            onToggleFocusMode={toggleFocusMode}
            onToggleWakeLock={() => setWakeLockEnabled((enabled) => !enabled)}
            onActiveLocationChange={setActiveWalkthroughLocation}
            onNavigate={navigate}
            onOpenReference={(refSection) => handleSelectSearchTarget({ view: "reference", refSection })}
            onToggleObjective={toggleObjective}
            onCompleteStepMarks={completeStepMarks}
            onSetCurrentArea={requestCurrentAreaChange}
            onAdvanceToNextChapter={(nextId) =>
              requestCurrentAreaChange(nextId, { openOnAdvance: true })
            }
            onPeekItem={setQuickPeekItem}
            onAcknowledgeWarning={acknowledgeWarning}
          />}
          {view === "ates" && <AteTracker profile={activeProfile} onPlatformChange={(platform) => updateProfile({ platform })} onToggle={toggleObjective} onOpenChapter={openChapter} />}
          {view === "missables" && <Missables profile={activeProfile} initialQuery={missablesFilterRequest?.query} queryNonce={missablesFilterRequest?.nonce} onToggle={toggleObjective} onAcknowledgeWarning={acknowledgeWarning} onOpenChapter={openChapter} />}
          {view === "achievements" && <Suspense fallback={<div role="status"><PageHeading eyebrow="PLATFORM GOALS" title="Achievements" lead="Loading platform achievement criteria…" /></div>}><AchievementsView profile={activeProfile} platform={activeProfile.platform} onPlatformChange={(platform) => updateProfile({ platform })} onToggle={toggleObjective} onOpenChapter={openChapter} onOpenAteTracker={() => navigate("ates")} initialQuery={achievementsFilterRequest?.query} queryNonce={achievementsFilterRequest?.nonce} /></Suspense>}
          {view === "reference" && <Suspense fallback={<div role="status"><PageHeading eyebrow="SYSTEMS & DATA" title="Reference" lead="Loading reference data…" /></div>}><ReferenceView
            profile={activeProfile}
            profileCount={library.profiles.length}
            profileMessage={profileMessage}
            deepLink={referenceDeepLink}
            onExport={exportProgress}
            onImport={() => importInput.current?.click()}
            onToggleObjective={toggleObjective}
            isMarked={(markId) => activeProfile.marks[markId]?.complete === true}
            onToggleMark={toggleObjective}
            onOpenChapter={openChapter}
            onNavigate={navigate}
            isObjectiveComplete={(objectiveId) => objectiveIsComplete(activeProfile, objectiveId)}
          /></Suspense>}
          <input ref={importInput} className="sr-only" type="file" accept="application/json,.json" aria-label="Load Backup File" tabIndex={-1} onChange={importProgress} />
          </>}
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
      <GlobalSearchModal
        open={searchOpen}
        initialQuery=""
        platform={activeProfile.platform}
        onClose={() => {
          setSearchOpen(false);
          requestAnimationFrame(() => searchTriggerRef.current?.focus());
        }}
        onSelectTarget={handleSelectSearchTarget}
      />
      <ItemQuickPeekModal
        itemName={quickPeekItem}
        onClose={() => setQuickPeekItem(null)}
        onOpenInGlossary={(name) => {
          setQuickPeekItem(null);
          handleSelectSearchTarget({ view: "reference", refSection: "items", query: name });
        }}
      />
      {showScrollTop && !mobileNavOpen && (
        <button
          type="button"
          className="scroll-top-fab"
          aria-label="Scroll back to top"
          onClick={() => {
            const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
          }}
        >
          <ArrowUp size={16} aria-hidden="true" />
          <span>Top</span>
        </button>
      )}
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
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) dialog.showModal();
    stayButtonRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
      if (previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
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
    <ul className="gate-warning-list" tabIndex={0} aria-label="Open cutoff warnings">{records.map((record) => <li key={record.id}><strong>{formatPlayerText(record.title)}</strong><span>{formatPlayerText(record.deadline)} {formatPlayerText(record.action)}</span></li>)}</ul>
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
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) dialog.showModal();
    confirmButtonRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
      if (previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, []);

  return <dialog ref={dialogRef} className="gate-review-dialog" aria-labelledby="ate-choice-title" aria-describedby="ate-choice-description" onCancel={(event) => { event.preventDefault(); onCancel(); }}>
    <div className="gate-review-heading"><span className="gate-review-icon"><Clapperboard size={18} aria-hidden="true" /></span><div><span className="eyebrow">ONE SAVE · ONE BRANCH</span><h2 id="ate-choice-title">Which Treno ATE did you view?</h2></div></div>
    <p id="ate-choice-description">Vivi's Treno decision produces one of two scenes. Choose the scene on this save so the chapter checklist can track the 79-event Movie Critic route without counting both alternatives.</p>
    <fieldset className="ate-choice-options"><legend>Recorded scene</legend>{events.map((event) => <label key={event.objectiveId}><input type="radio" name="ate-choice" value={event.objectiveId} checked={selectedId === event.objectiveId} onChange={() => setSelectedId(event.objectiveId)} /><span><strong>{event.title}</strong><small>{formatPlayerText(event.trigger)}</small></span></label>)}</fieldset>
    <div className="gate-review-actions"><button className="secondary-button" type="button" onClick={onCancel}>Cancel</button><button ref={confirmButtonRef} className="record-checkpoint-button" type="button" disabled={!selectedId} onClick={() => onConfirm(selectedId)}>Record branch and complete checklist</button></div>
  </dialog>;
}

function Sidebar({
  activeView,
  mobileOpen,
  missableCount,
  profiles,
  activeProfileId,
  onProfileChange,
  onNavigate,
  onClose,
  closeButtonRef,
}: {
  activeView: View;
  mobileOpen: boolean;
  missableCount: number;
  profiles: PlaythroughProfile[];
  activeProfileId: string;
  onProfileChange: (profileId: string) => void;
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
        return style.display !== "none" && element.getClientRects().length > 0;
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
      <div className="sidebar-profile-switch">
        <label htmlFor="sidebar-profile-select">
          <span>ACTIVE PLAYTHROUGH</span>
          <select
            id="sidebar-profile-select"
            value={activeProfileId}
            onChange={(event) => onProfileChange(event.target.value)}
          >
            {profiles.map((item) => (
              <option value={item.id} key={item.id}>{profileOptionLabel(item, profiles)}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="nav-kicker">YOUR JOURNEY</div>
      <nav className="primary-nav">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button key={id} className={`nav-link ${activeView === id ? "is-active" : ""}`} aria-current={activeView === id ? "page" : undefined} onClick={() => onNavigate(id)}>
            <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
            {id === "missables" && missableCount > 0 && <span className="nav-count" aria-label={`${missableCount} remaining missable objectives`}>{missableCount}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-note">
          <span className="sidebar-note-icon"><Sparkles size={15} /></span>
          <div><strong>Built for careful runs</strong><p>Keep track of what you've done and what you can still miss.</p></div>
        </div>
        <div className="sidebar-version"><span className="status-dot" /> FFIX Field Guide · Discs I–IV</div>
      </div>
    </aside>
  );
}

function Overview({
  profile,
  profileCount,
  profiles,
  profileName,
  profileMessage,
  isNewProfileNameDuplicate,
  playstyle,
  playstyleProgress,
  onSelectPlaystyle,
  onProfileChange,
  onNameChange,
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
  onOpenReference,
  onOpenChapter,
  onToggle,
  onExport,
  onImport,
}: {
  profile: PlaythroughProfile;
  profileCount: number;
  profiles: PlaythroughProfile[];
  profileName: string;
  profileMessage: string;
  isNewProfileNameDuplicate: boolean;
  playstyle: PlaystyleMode;
  playstyleProgress: PlaystyleProgressSummary;
  onSelectPlaystyle: (mode: PlaystyleMode) => void;
  onProfileChange: (profileId: string) => void;
  onNameChange: (value: string) => void;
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
  onOpenReference: (refSection: ReferenceDeepLink["section"]) => void;
  onOpenChapter: (chapterId: string) => void;
  onToggle: (id: string) => void;
  onExport: () => void;
  onImport: () => void;
}) {
  const pendingMissableRecords = pendingMissables(profile);
  const remainingMissableObjectiveCount = new Set(pendingMissableRecords.map((record) => record.objectiveId)).size;
  const unacknowledgedMissables = pendingMissableRecords.filter((record) => !warningIsAcknowledged(record, profile));
  const warningCandidates = unacknowledgedMissables.length > 0 ? unacknowledgedMissables : pendingMissableRecords;
  const warningOrder = ["actionable", "available-later", "area-unset", "unplaced", "recoverable", "missed"] as const;
  const nextMissable = warningOrder.flatMap((state) =>
    warningCandidates
      .filter((record) => missableProgressState(record, profile) === state)
      .sort((a, b) => earliestWarningChapterIndex(a) - earliestWarningChapterIndex(b)),
  )[0];
  const nextMissableAcknowledged = nextMissable ? warningIsAcknowledged(nextMissable, profile) : false;
  const nextMissableState = nextMissable ? missableProgressState(nextMissable, profile) : null;
  const selectedCustomCategoryCount = selectableObjectiveCategories.filter((id) => profile.customCategories.includes(id)).length;
  const noCustomCategories = profile.goal === "custom" && selectedCustomCategoryCount === 0;
  const applicableProfileObjectives = useMemo(
    () => objectives.filter((objective) => objectiveAppliesToProfile(objective, profile)),
    [profile],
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
    () => objectives.filter((objective) => objective.id.startsWith(`achievement.${profile.platform}.`)),
    [profile.platform],
  );
  const completedAchievementCount = useMemo(
    () => platformAchievementObjectives.filter((objective) => profile.marks[objective.id]?.complete === true).length,
    [platformAchievementObjectives, profile.marks],
  );
  const completedBlueMagicCount = useMemo(
    () => blueMagicMastery.filter((spell) => profile.marks[spell.id]?.complete === true).length,
    [profile.marks],
  );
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
          <div className="eyebrow"><span className="eyebrow-line" /> ACTIVE PLAYTHROUGH</div>
          <h1>Your journey</h1>
          <p className="page-lead">Jump right back into the walkthrough, watch your next cutoff warning, and adjust run rules below whenever needed.</p>
        </div>
        <div className="overview-profile-tools">
          <div className="local-state"><span className="local-state-dot" /> Saved on this device</div>
        </div>
      </div>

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
            <PlaystyleModeBar
              playstyle={playstyle}
              progress={playstyleProgress}
              onSelectPlaystyle={onSelectPlaystyle}
            />
            <div className="run-progress-topline">
              <span className="label-muted">YOUR PLAYTHROUGH PROGRESS</span>
              <strong>{playstyleProgress.completed} / {playstyleProgress.total} objectives ({playstyleProgress.percent}%)</strong>
            </div>
            <progress
              className="run-progress-bar"
              aria-label="Playthrough objective completion"
              max={Math.max(1, playstyleProgress.total)}
              value={playstyleProgress.completed}
            />
            <div className="run-progress-metrics">
              <button type="button" className="run-metric-chip" onClick={() => onNavigate("missables")}>
                <span>Missables</span>
                <strong>{completedMissableCount} / {applicableMissableObjectiveIds.length}</strong>
              </button>
              <button type="button" className="run-metric-chip" onClick={() => onNavigate("ates")}>
                <span>ATE scenes</span>
                <strong>{Math.min(completedAteCount, movieCriticTarget)} / {movieCriticTarget}</strong>
              </button>
              <button type="button" className="run-metric-chip" onClick={() => onOpenReference("abilities")}>
                <span>Blue Magic</span>
                <strong>{completedBlueMagicCount} / {blueMagicMastery.length}</strong>
              </button>
              <button type="button" className="run-metric-chip" onClick={() => onNavigate("achievements")}>
                <span>Achievements</span>
                <strong>{platformAchievementObjectives.length > 0 ? `${completedAchievementCount} / ${platformAchievementObjectives.length}` : platformLabels[profile.platform]}</strong>
              </button>
            </div>
            <div className="run-continue-row">
              <button
                type="button"
                className="overview-continue-btn"
                onClick={() => {
                  const targetChapter = profile.currentAreaId ?? guideAreas[0].id;
                  if (!profile.currentAreaId) onCurrentAreaChange(targetChapter);
                  onOpenChapter(targetChapter);
                }}
              >
                <BookOpen size={15} aria-hidden="true" />
                <span>
                  {profile.currentAreaId
                    ? `Continue Walkthrough: ${guideAreas.find((area) => area.id === profile.currentAreaId)?.title ?? "Current chapter"} →`
                    : `Start Walkthrough: ${guideAreas[0].title} →`}
                </span>
              </button>
            </div>
          </section>
          <div className="run-footer">
            <label className="current-area-field" htmlFor="current-area"><span className="label-muted">CURRENT AREA</span><select id="current-area" value={profile.currentAreaId ?? ""} onChange={(event) => onCurrentAreaChange(event.target.value || null)}><option value="">Not started</option>{arcs.map((arc) => <optgroup label={arc.label} key={arc.id}>{arc.areas.map((area) => <option value={`${arc.id}.${area.id}`} key={area.id}>{area.title}</option>)}</optgroup>)}</select></label>
          <div className="clock-field"><label className="label-muted" htmlFor="playtime-clock">GAME CLOCK {profile.route !== "standard" && <span>(MANUAL)</span>}</label>{profile.route !== "standard"
              ? <input id="playtime-clock" value={clockInput} onChange={(event) => setClockInput(event.target.value)} onBlur={() => {
                  const trimmed = clockInput.trim();
                  const normalizedClock = /^\d{5,6}$/.test(trimmed)
                    ? `${trimmed.slice(0, -4)}:${trimmed.slice(-4, -2)}:${trimmed.slice(-2)}`
                    : /^\d{3,4}$/.test(trimmed)
                      ? `${trimmed.slice(0, -2)}:${trimmed.slice(-2)}`
                      : trimmed;
                  const seconds = parseClock(normalizedClock);
                  if (seconds === undefined) setClockInput(profile.playtimeSeconds === null ? "" : formatClock(profile.playtimeSeconds));
                  else {
                    setClockInput(seconds === null ? "" : formatClock(seconds));
                    onPlaytimeChange(seconds);
                  }
                }} placeholder="HH:MM:SS" inputMode="text" aria-describedby="playtime-note" />
              : <strong>Not tracked</strong>}</div>
            <button className="text-action" onClick={() => onNavigate("route")}>View route map <span aria-hidden="true">↗</span></button>
          </div>
          {profile.route !== "standard" && <span id="playtime-note" className="manual-clock-note">Enter the save-file clock; this guide cannot read the game.</span>}
          {profile.route === "excalibur-ii" && <ExcaliburTimer profile={profile} onRecordCheckpoint={onRecordRouteCheckpoint} />}
        </section>

        <aside className={`risk-panel ${nextMissable?.severity === "critical" && nextMissableState === "actionable" ? "risk-active" : ""}`} aria-labelledby="risk-heading">
          <div className="risk-header"><span className="risk-icon"><AlertTriangle size={17} /></span><span className="eyebrow">{noCustomCategories ? "CUSTOM GOAL HAS NO CATEGORIES" : !nextMissable ? "PROFILE CHECK" : nextMissableAcknowledged ? "ACKNOWLEDGED · STILL UNMARKED" : nextMissableState === "missed" ? "UNMARKED PAST CUTOFF" : nextMissableState === "recoverable" ? "RECOVERABLE LATER" : nextMissableState === "area-unset" || profile.currentAreaId === null ? "SET CURRENT AREA" : nextMissableState === "unplaced" ? "REVIEW CUTOFF DETAILS" : nextMissableState === "actionable" ? "CURRENT WARNING WINDOW" : "UPCOMING WINDOW"}</span></div>
          <h2 id="risk-heading">{nextMissable ? formatPlayerText(nextMissable.title) : (noCustomCategories ? "Choose categories for this custom goal." : "No unmarked missable objective.")}</h2>
          <p>{noCustomCategories
            ? "Select one or more categories in the setup panel to see matching objectives and missable warnings."
            : nextMissable
            ? nextMissableAcknowledged
              ? "You acknowledged this warning, but the objective is still unmarked. Acknowledgement does not count as completion; review the recovery details or mark the objective complete."
              : profile.currentAreaId === null
                ? `Set your current story area to place this warning. ${formatPlayerText(nextMissable.deadline)} ${formatPlayerText(nextMissable.action)}`
                : nextMissableState === "unplaced"
                  ? "Review this warning's cutoff details and linked walkthrough chapter before continuing."
                  : `${formatPlayerText(nextMissable.deadline)} ${formatPlayerText(nextMissable.action)}`
              : "Every applicable missable objective for this profile is marked complete."}</p>
          {nextMissable && <div className="risk-actions">
            <button className="acknowledge-warning-button" type="button" aria-pressed={nextMissableAcknowledged} onClick={() => onAcknowledgeWarning(nextMissable.id)}>{nextMissableAcknowledged ? "Clear acknowledgement" : "Acknowledge warning"}</button>
            <label className="objective-check">
            <input type="checkbox" checked={objectiveIsComplete(profile, nextMissable.objectiveId)} onChange={() => onToggle(nextMissable.objectiveId)} />
            <span className="custom-check" aria-hidden="true"><Check size={13} /></span>
            <span>Mark this objective complete</span>
            </label>
          </div>}
          {!noCustomCategories && <button className="risk-link" onClick={() => onNavigate("missables")}>Review {remainingMissableObjectiveCount} remaining missable objective{remainingMissableObjectiveCount === 1 ? "" : "s"} <span aria-hidden="true">→</span></button>}
        </aside>
      </div>

      <section className="setup-band" aria-labelledby="setup-title">
        <div className="setup-copy">
          <div className="setup-index">RUN PROFILE SETTINGS</div>
          <h2 id="setup-title">Rules for this save.</h2>
          <p>Completion goals, route constraints, and game version stay saved with each playthrough profile.</p>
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
            <p id="custom-goal-help">Selected categories control this profile's checklist objectives and missable warnings. Walkthrough instructions remain available. Shared objectives stay included when any of their categories is selected. The count reflects all matching objectives across Discs I–IV.</p>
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
              {selectedCustomCategoryCount} of {selectableObjectiveCategories.length} categories selected · {customObjectiveCount} objective{customObjectiveCount === 1 ? "" : "s"} included.
            </p>
            {profile.customCategories.includes("achievement") && profile.platform === "unselected" && <p className="custom-goal-platform-note" role="status">Choose a game version above to include platform-specific achievement criteria. Until then, those criteria and Movie Critic-only scene tracking are excluded. {profile.customCategories.includes("side-content") ? "ATE scenes remain included through Side Content." : "Select Side Content to track ATE scenes independently."}</p>}
            {noCustomCategories && <p className="custom-goal-empty" role="status">No categories are selected, so this profile has no applicable checklist objectives or missable warnings.</p>}
          </fieldset>}
        </div>
      </section>

      <section className="profile-tools" aria-labelledby="profiles-title">
        <div className="profile-tools-copy"><div className="eyebrow">PLAYTHROUGH PROFILES</div><h2 id="profiles-title">Keep separate saves apart.</h2><p>{profileCount} profile{profileCount === 1 ? "" : "s"} on this device. Sign in from the header to sync your saves across devices.</p></div>
        <div className="profile-tools-actions">
          {profiles.length > 1 && (
            <label className="setup-profile-switch" htmlFor="setup-profile-select">
              <span>Active playthrough</span>
              <select
                id="setup-profile-select"
                value={profile.id}
                onChange={(event) => onProfileChange(event.target.value)}
              >
                {profiles.map((item) => (
                  <option value={item.id} key={item.id}>{profileOptionLabel(item, profiles)}</option>
                ))}
              </select>
            </label>
          )}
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
            <button className="secondary-button" onClick={onExport}><ArrowDownToLine size={15} /> Save Backup File</button>
            <button className="secondary-button" onClick={onImport}><ArrowUpFromLine size={15} /> Load Backup File</button>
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
        <small>{remainingSeconds === null ? "Enter your save-file clock above." : remainingSeconds <= 0 ? "Reach Memoria's Gate to Space with under 12:00:00 on the clock to collect Excalibur II." : "Save with less than 12 hours on the game clock to collect the weapon."}</small>
      </div>
      <p className="checkpoint-source-note">These target times are for Paths A, B, and Level 1 on the original North American PlayStation version. In modern Remastered releases, High Speed Mode speeds up gameplay without speeding up the in-game clock — always check the time on your save file rather than a stopwatch.</p>
      <details className="checkpoint-timer-evidence">
        <summary>Timer rules and version differences</summary>
        <ul>
          {excalibur2TimerEvidence.map((evidence) => <li key={evidence.id}><strong>{evidence.label}:</strong> {formatPlayerText(evidence.detail)}</li>)}
        </ul>
      </details>
      <section className="checkpoint-stat-paths" aria-labelledby="checkpoint-stat-paths-title">
        <h4 id="checkpoint-stat-paths-title">Cumulative budget by stat path</h4>
        <p>The 45 checkpoint targets below follow the baseline schedule for Paths A, B, and Level 1. Path C and Combined add optional detours shown alongside their total time budgets.</p>
        <div className="checkpoint-stat-path-list">
          {excalibur2StatPathBudgets.map((budget) => <article key={budget.id}>
            <h5>{budget.label}</h5>
            <dl>
              <div><dt>Extra detour</dt><dd>{budget.extraDetourSeconds === 0 ? "Baseline" : formatClock(budget.extraDetourSeconds)}</dd></div>
              <div><dt>Buffer</dt><dd>{formatClock(budget.bufferSeconds)}</dd></div>
            </dl>
          </article>)}
        </div>
      </section>
      <details className="checkpoint-timer-evidence">
        <summary>ATE and full-collection route compatibility</summary>
        {excalibur2CollectionCompatibility.map((note) => <div className="checkpoint-collection-note" key={note.id}>
          <strong>{note.label}</strong>
          <p>{formatPlayerText(note.detail)}</p>
        </div>)}
      </details>
      <div className="checkpoint-controls">
        <label className="field-label" htmlFor="excalibur-checkpoint">Compare or record a route checkpoint</label>
        <select id="excalibur-checkpoint" value={selectedCheckpoint.id} onChange={(event) => setSelectedCheckpointId(event.target.value)}>
          {excalibur2Checkpoints.map((checkpoint) => <option key={checkpoint.id} value={checkpoint.id}>{formatClock(checkpoint.targetSeconds)} · {checkpoint.label}</option>)}
        </select>
        <div className="checkpoint-target-line">
          <span>Target split <strong>{formatClock(selectedCheckpoint.targetSeconds)}</strong></span>
          {difference !== null && <span className={`checkpoint-comparison ${significantlyBehind ? "is-behind" : difference > 0 ? "is-late" : "is-ahead"}`}>
            {difference > 0 ? `${formatClock(difference)} behind` : difference < 0 ? `${formatClock(-difference)} ahead` : "on target"}
          </span>}
        </div>
        {significantlyBehind && <p className="checkpoint-delay-warning" role="status">You are more than five minutes behind this target split. Check your route budget before continuing.</p>}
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

function AteTracker({ profile, onPlatformChange, onToggle, onOpenChapter }: {
  profile: PlaythroughProfile;
  onPlatformChange: (platform: PlatformChoice) => void;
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

  return <>
    <PageHeading eyebrow="SIDE CONTENT · SCENE INDEX" title="Active Time Events" lead="Track every Active Time Event and its trigger in story order. Watch 79 scenes on one save (out of 80 total, with one mutually exclusive Treno branch) for Movie Critic." />
    {customAchievementExcluded
      ? <section className="ate-progress-panel" aria-label="Achievement category excluded">
          <div><span className="eyebrow">CUSTOM COMPLETION · CATEGORY EXCLUDED</span><strong>Achievement objectives are outside this profile's goal.</strong><small>{customSideContentExcluded ? "Side Content is not selected, so individual ATE scenes are hidden. Add Side Content on Overview to include that checklist." : "Side-content ATE scene objectives remain listed below."} The platform achievement catalog remains available separately.</small></div>
        </section>
      : hasMovieCriticAchievement
      ? <section className="ate-progress-panel" aria-label="Movie Critic event progress">
          <div><span className="eyebrow">MOVIE CRITIC · STEAM / PS4 / XBOX / ANDROID</span><strong>{markedCount} / {movieCriticTarget} target scenes marked</strong><small>{markedCount >= movieCriticTarget ? "The single-save target is reached." : `${Math.max(0, movieCriticTarget - markedCount)} more eligible scene${movieCriticTarget - markedCount === 1 ? "" : "s"} to reach the target.`}</small></div>
          <progress
            className="ate-progress-meter"
            aria-label="Movie Critic target scenes marked"
            max={movieCriticTarget}
            value={Math.min(markedCount, movieCriticTarget)}
          />
        </section>
      : <section className="ate-progress-panel" aria-label="Movie Critic platform availability">
          <div><span className="eyebrow">MOVIE CRITIC · PLATFORM NOTE</span><strong>{profile.platform === "ios" ? "Not included on iOS Game Center" : profile.platform === "unselected" ? "Choose your platform to check Movie Critic eligibility" : `${platformLabels[profile.platform]} has no platform trophy list`}</strong><small>{customSideContentExcluded ? "Side Content is not selected, so this profile hides individual ATE scene tracking. Add Side Content on Overview to include that checklist." : "All 83 ATE scenes remain available below for full story completion."}</small></div>
          {profile.platform === "unselected" && (
            <label className="ate-inline-platform">
              <span>Platform</span>
              <select value={profile.platform} onChange={(event) => onPlatformChange(event.target.value as PlatformChoice)}>
                {platformOptions(profile.platform).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
          )}
        </section>}
    {(applicableAteObjectiveDependencies.length > 0 || accessObjectiveGroups.length > 0) && (
      <details className="ate-access-disclosure">
        <summary className="ate-access-disclosure-summary">
          <div className="ate-access-disclosure-copy">
            <span className="eyebrow">BONUS UNLOCKS &amp; PREREQUISITES</span>
            <strong>{markedDependencyCount} / {applicableAteObjectiveDependencies.length} prerequisite scenes marked · {accessObjectiveGroups.length} bonus unlock chain{accessObjectiveGroups.length === 1 ? "" : "s"}</strong>
          </div>
          <span className="ate-access-disclosure-cue">
            <span className="ate-access-cue-closed">Show details</span>
            <span className="ate-access-cue-open">Hide details</span>
          </span>
        </summary>
        <div className="ate-access-disclosure-body">
          {applicableAteObjectiveDependencies.length > 0 && (
            <p className="ate-dependency-note">Watch prerequisite scenes before moving on so linked follow-up ATEs appear on time.</p>
          )}
          {accessObjectiveGroups.length > 0 && <section className="ate-access-dependencies" aria-label="Tracked access prerequisites for optional objectives">
            <div className="ate-access-heading"><div><span className="eyebrow">BONUS UNLOCKS</span><h2>Scenes and steps that open extra rewards</h2></div><p>Completing these prerequisites unlocks extra treasures, scenes, or late-game locations.</p></div>
            {accessObjectiveGroups.map(({ objective, dependencies }) => {
              const groupMarkedCount = dependencies.filter((dependency) => objectiveIsComplete(profile, dependency.prerequisiteObjectiveId)).length;
              const chapterId = objective.chapterIds?.[0];
              return <article className="ate-access-objective" key={objective.id}>
                <div className="ate-access-objective-heading"><strong>{objective.title}</strong><span>{groupMarkedCount} / {dependencies.length} linked requirements marked</span></div>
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
        </div>
      </details>
    )}
    <div className="ate-source-note"><p><strong>79 countable scenes fit on a single playthrough</strong> (out of 80 listed, since Vivi’s two Treno scenes are mutually exclusive). The three <em>Teach Me, Mogster!</em> tutorials are tracked separately and do not count toward Movie Critic.</p>
      {profile.platform === "ios" && <p>iOS Game Center does not include the Movie Critic achievement, though every scene is still playable for full story completion.</p>}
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
                          <span className="ate-event-copy"><strong>{choice.title}</strong><small>{choice.location} · {formatPlayerText(choice.trigger)}</small>{choice.triggerMode !== "unverified" && <small className="ate-trigger-mode">{choice.triggerMode === "automatic" ? "Plays automatically when triggered" : choice.triggerMode === "context-dependent" ? "Selectable early; plays automatically if skipped" : "Select the ATE prompt to view"}</small>}</span><span className="ate-event-status">{profile.marks[choice.objectiveId]?.complete ? "Viewed" : "Alternate"}</span>
                        </label>)}
                      </fieldset>;
                    }
                    const isForcedTutorial = event.triggerMode === "automatic" && !event.countsTowardMovieCritic;
                    const done = !isForcedTutorial && profile.marks[event.objectiveId]?.complete === true;
                    const prerequisites = unmetObjectivePrerequisites(event.objectiveId, applicableAteObjectiveDependencies, (id) => objectiveIsComplete(profile, id));
                    const allPrerequisites = applicableAteObjectiveDependencies.filter((dependency) => dependency.dependentObjectiveId === event.objectiveId);
                    const rowCopy = <>
                      <span className="ate-event-copy"><strong>{event.title}</strong><small>{event.location} · {formatPlayerText(event.trigger)}</small>{event.triggerMode !== "unverified" && <small className="ate-trigger-mode">{event.triggerMode === "automatic" ? "Plays automatically when triggered" : event.triggerMode === "context-dependent" ? "Selectable early; plays automatically if skipped" : "Select the ATE prompt to view"}</small>}{allPrerequisites.length > 0 && <small className="ate-prerequisite-note"><strong>Prerequisites {prerequisites.length > 0 ? "not all marked" : "marked"}:</strong> {allPrerequisites.map((dependency) => {
                        const title = activeTimeEvents.find((candidate) => candidate.objectiveId === dependency.prerequisiteObjectiveId)?.title
                          ?? objectives.find((objective) => objective.id === dependency.prerequisiteObjectiveId)?.title
                          ?? dependency.prerequisiteObjectiveId;
                        return `${title} (${objectiveIsComplete(profile, dependency.prerequisiteObjectiveId) ? "marked" : "not marked"})`;
                      }).join("; ")}</small>}{event.note && !isInternalProvenanceNote(event.note) && formatPlayerText(event.note) && <small className="ate-event-note">{formatPlayerText(event.note)}</small>}</span>
                      <span className={`ate-event-kind ${event.countsTowardMovieCritic ? "is-eligible" : "is-tutorial"}`}>{event.countsTowardMovieCritic ? "Counts" : "Tutorial"}</span>
                    </>;
                    if (isForcedTutorial) {
                      return <div className="ate-event-row is-tutorial-only" key={event.objectiveId}>{rowCopy}</div>;
                    }
                    return <label className={`ate-event-row ${done ? "is-complete" : ""}`} key={event.objectiveId}>
                      <input type="checkbox" checked={done} onChange={() => onToggle(event.objectiveId)} />
                      {rowCopy}
                    </label>;
                  })}
                  <div className="ate-group-state"><span>{objectiveIsComplete(profile, groupObjectiveId) ? "Chapter checklist complete" : "Chapter checklist open"}</span><button type="button" className="ate-group-toggle" onClick={() => onToggle(groupObjectiveId)}>{objectiveIsComplete(profile, groupObjectiveId) ? "Clear chapter checklist" : "Mark chapter checklist complete"}</button></div>
                </div>;
              })}
            </section>;
          })}
        </section>;
      })}
      {visibleEvents.length === 0 && <div className="empty-state">No ATE scenes match this profile's selected categories and search.</div>}
    </div>
  </>;
}

function RouteMap({ profile, onOpenChapter, onSetCurrentArea }: {
  profile: PlaythroughProfile;
  onOpenChapter: (chapterId: string) => void;
  onSetCurrentArea: (chapterId: string) => void;
}) {
  const orderedAreas = guideChapterSequence.flatMap((chapterId) => {
    const area = guideAreas.find((candidate) => candidate.id === chapterId);
    return area ? [area] : [];
  });
  const currentIndex = guideChapterSequence.indexOf(profile.currentAreaId ?? "");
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
    <PageHeading eyebrow="CHAPTER NAVIGATION · STORY ORDER" title="Route Map" lead="Browse all 44 walkthrough chapters in story order, or inspect story gates, optional returns, party handoffs, and cutoff windows below." />
    <section className="route-map-summary" aria-label="Guide route summary">
      <div><span className="eyebrow">STORY CHAPTERS</span><strong>{orderedAreas.length} chapters across Discs I–IV</strong></div>
      <p>{profile.currentAreaId ? `Current area: ${guideAreas.find((area) => area.id === profile.currentAreaId)?.title ?? "Unknown chapter"}.` : "Set your current area below to highlight upcoming missable windows."} Advancing past an open warning prompts a quick cutoff review.</p>
    </section>
    <div className="route-map-discs">
      {arcs.map((arc) => {
        const discAreas = orderedAreas.filter((area) => area.arcId === arc.id);
        const firstIdx = discAreas[0] ? guideChapterSequence.indexOf(discAreas[0].id) + 1 : 1;
        const lastIdx = discAreas.at(-1) ? guideChapterSequence.indexOf(discAreas.at(-1)!.id) + 1 : discAreas.length;
        return <section className="route-map-disc" key={arc.id} aria-labelledby={`route-${arc.id}`}>
          <div className="route-map-disc-heading"><div><span className="eyebrow">CHAPTERS {String(firstIdx).padStart(2, "0")}–{String(lastIdx).padStart(2, "0")}</span><h2 id={`route-${arc.id}`}>{arc.label}</h2></div><span>{discAreas.length} chapters</span></div>
          <ol className="guide-route-list">
            {discAreas.map((area) => {
              const sequenceIndex = guideChapterSequence.indexOf(area.id);
              const isCurrent = profile.currentAreaId === area.id;
              const position = isCurrent ? "Current area" : currentIndex < 0 ? "Not set" : sequenceIndex < currentIndex ? "Earlier in story" : "Upcoming";
              return <li className={`guide-route-entry ${isCurrent ? "is-current" : ""}`} key={area.id}>
                <span className="guide-route-number">{String(sequenceIndex + 1).padStart(2, "0")}</span>
                <div className="guide-route-copy"><strong>{area.title}</strong><span>{position}</span></div>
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
        <div><span className="eyebrow">IN-GAME PROGRESSION · DISCS I–IV</span><h2 id="game-route-heading">Story gates &amp; optional returns</h2></div>
        <span className="game-route-scope">Through {chapterTitle(gameRouteCoverage.throughChapterId)}</span>
      </div>
      <p className="game-route-intro">Tracks every main-story transition through the final battle, including party splits (Oeilvert / Desert Palace, Treno, Ipsen’s Castle &amp; the Four Shrines), optional backtrack returns across Gaia, and the Memoria entrance exit for Disc IV errands.</p>
      <div className="game-route-counts" aria-label="Route relationship and cutoff counts">
        <span>{gameRouteCounts["required-story"]} story gates</span><span>{gameRouteCounts["optional-detour"]} optional detour{gameRouteCounts["optional-detour"] === 1 ? "" : "s"}</span><span>{gameRouteCounts["optional-return"]} optional return{gameRouteCounts["optional-return"] === 1 ? "" : "s"}</span><span>{gameRouteCounts.rejoin} rejoin{gameRouteCounts.rejoin === 1 ? "" : "s"}</span>
        <span>{gameRouteCutoffs.length} cutoff windows linked</span>
      </div>
      <div className="party-sequence-section">
        <h3>Party control handoffs</h3>
        <ol className="party-sequence-list">
          {storyPartySequences.map((sequence) => (
            <li className="party-sequence-entry" key={sequence.id}>
              <h4>{sequence.title}</h4>
              <ol className="party-sequence-phases">
                {sequence.phases.map((phase, index) => <li className="party-sequence-phase" key={`${sequence.id}-${index}`}>
                  <div className="party-sequence-phase-heading"><strong>{phase.party}</strong><span>{phase.location}</span></div>
                  <p>{formatPlayerText(phase.summary)}</p>
                  <small>{[...new Set(phase.chapterIds)].map(chapterTitle).join(" · ")}</small>
                </li>)}
              </ol>
            </li>
          ))}
        </ol>
      </div>
      <ol className="game-route-list">
        {gameRouteEdges.map((edge) => {
          const edgeCutoffs = gameRouteCutoffs.filter((cutoff) => cutoff.edgeId === edge.id);
          return <li className={`game-route-entry is-${edge.relationship}`} key={edge.id}>
            <div className="game-route-edge-topline">
              <div className="game-route-edge-endpoints"><strong>{chapterTitle(edge.fromChapterId)}</strong><span aria-hidden="true">→</span><strong>{chapterTitle(edge.toChapterId)}</strong></div>
              <span className="game-route-kind">{gameRouteRelationshipLabels[edge.relationship]}</span>
            </div>
            <p>{formatPlayerText(edge.summary)}</p>
            {edgeCutoffs.length > 0 && <details className="game-route-cutoffs">
              <summary>Cutoff review ({edgeCutoffs.length} window{edgeCutoffs.length === 1 ? "" : "s"})</summary>
              <div className="game-route-cutoff-list">
                {edgeCutoffs.map((cutoff) => {
                  const linkedMissables = cutoff.missableIds
                    .map((missableId) => missables.find((record) => record.id === missableId))
                    .filter((record): record is (typeof missables)[number] => Boolean(record));
                  return <section className="game-route-cutoff" key={cutoff.id}>
                    <div className="game-route-cutoff-heading"><h4>{cutoff.title}</h4></div>
                    <p>{formatPlayerText(cutoff.trigger)}</p>
                    <ul className="game-route-cutoff-missables">
                      {linkedMissables.map((record) => {
                        const state = missableProgressState(record, profile);
                        const warningChapterId = record.warningChapterIds?.find((chapterId) => chapterId === edge.fromChapterId || chapterId === edge.toChapterId) ?? edge.fromChapterId;
                        return <li key={record.id}>
                          <div className="game-route-cutoff-record"><strong>{record.title}</strong><small>Deadline: {formatPlayerText(record.deadline)}</small></div>
                          <span className={`game-route-cutoff-state is-${state}`}>{state === "area-unset" ? "area not set" : state.replaceAll("-", " ")}</span>
                          <button type="button" className="game-route-open-warning" onClick={() => onOpenChapter(warningChapterId)}>Open chapter</button>
                        </li>;
                      })}
                    </ul>
                  </section>;
                })}
              </div>
            </details>}
          </li>;
        })}
      </ol>
    </section>
  </>;
}

function Walkthrough({
  profile,
  requestedChapter,
  playstyle,
  playstyleProgress,
  focusMode,
  wakeLockEnabled,
  wakeLock,
  nextCutoff,
  onSelectPlaystyle,
  onToggleFocusMode,
  onToggleWakeLock,
  onActiveLocationChange,
  onNavigate,
  onOpenReference,
  onToggleObjective,
  onCompleteStepMarks,
  onSetCurrentArea,
  onAdvanceToNextChapter,
  onPeekItem,
  onAcknowledgeWarning,
}: {
  profile: PlaythroughProfile;
  requestedChapter: { id: string; sectionId?: string; stepId?: string; nonce: number } | null;
  playstyle: PlaystyleMode;
  playstyleProgress: PlaystyleProgressSummary;
  focusMode: boolean;
  wakeLockEnabled: boolean;
  wakeLock: WakeLockResult;
  nextCutoff: NextMissableCutoffInfo | null;
  onSelectPlaystyle: (mode: PlaystyleMode) => void;
  onToggleFocusMode: () => void;
  onToggleWakeLock: () => void;
  onActiveLocationChange: (loc: { chapterId: string; sectionTitle?: string } | null) => void;
  onNavigate: (view: View) => void;
  onOpenReference: (refSection: ReferenceDeepLink["section"]) => void;
  onToggleObjective: (id: string) => void;
  onCompleteStepMarks: (markIds: string[]) => void;
  onSetCurrentArea: (areaId: string) => void;
  onAdvanceToNextChapter: (nextChapterId: string) => void;
  onPeekItem: (itemName: string) => void;
  onAcknowledgeWarning: (warningId: string) => void;
}) {
  const initialArea = guideAreas.find((area) => area.id === (requestedChapter?.id ?? profile.currentAreaId)) ?? guideAreas[0];
  const [activeArc, setActiveArc] = useState<GuideArea["arcId"]>(() => initialArea.arcId);
  const [activeChapterId, setActiveChapterId] = useState<string>(() => initialArea.id);
  const [hideCompletedSteps, setHideCompletedSteps] = useState(false);
  const [highlightedTargetId, setHighlightedTargetId] = useState<string | null>(null);
  const [focusedStepId, setFocusedStepId] = useState<string | null>(null);
  useEffect(() => {
    if (!requestedChapter) return;
    const area = guideAreas.find((item) => item.id === requestedChapter.id);
    if (!area) return;
    setActiveArc(area.arcId);
    setActiveChapterId(area.id);
    setHideCompletedSteps(false);
    setFocusedStepId(requestedChapter.stepId ?? null);
  }, [requestedChapter]);
  const [chaptersByArc, setChaptersByArc] = useState<Partial<Record<GuideArea["arcId"], WalkthroughChapter[]>>>({});
  const [inlineByArc, setInlineByArc] = useState<Partial<Record<GuideArea["arcId"], Record<string, ChapterInlineBundle>>>>({});
  const [loadingArc, setLoadingArc] = useState<GuideArea["arcId"] | null>(null);
  const [loadErrorArc, setLoadErrorArc] = useState<GuideArea["arcId"] | null>(null);
  const arcTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const chaptersForView = chaptersByArc[activeArc] ?? [];

  const selectArc = (nextArc: GuideArea["arcId"]) => {
    setActiveArc(nextArc);
    const arcAreas = guideAreas.filter((area) => area.arcId === nextArc);
    const currentOnDisc = arcAreas.find((area) => area.id === profile.currentAreaId);
    const alreadyOnDisc = arcAreas.find((area) => area.id === activeChapterId);
    const nextChapter = (alreadyOnDisc ?? currentOnDisc ?? arcAreas[0])?.id ?? activeChapterId;
    if (nextChapter !== activeChapterId) setFocusedStepId(null);
    setActiveChapterId(nextChapter);
  };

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

  useEffect(() => {
    if (inlineByArc[activeArc]) return;
    let current = true;
    loadChapterInlineArc(activeArc).then((bundles) => {
      if (!current) return;
      setInlineByArc((loaded) => ({ ...loaded, [activeArc]: bundles }));
    }).catch(() => {
      // Inline checklists are progressive enhancement; walkthrough instructions remain usable.
    });
    return () => { current = false; };
  }, [activeArc, inlineByArc]);

  const isInlineMarked = (markId: string) => profile.marks[markId]?.complete === true;
  const visibleAreas = useMemo(() => guideAreas.filter((area) => area.arcId === activeArc), [activeArc]);

  const relevantPending = pendingMissables(profile).filter((record) => ["actionable", "available-later", "area-unset", "unplaced"].includes(missableProgressState(record, profile)));
  const chapterObjectiveProgress = useMemo(() => {
    const map = new globalThis.Map<string, { completed: number; total: number }>();
    for (const objective of objectives) {
      if (!objectiveAppliesToProfile(objective, profile) || !objective.chapterIds?.length) continue;
      const canonicalChapterId = objectiveCanonicalChapter[objective.id] ?? objective.chapterIds[0];
      if (!canonicalChapterId) continue;
      const done = objectiveIsComplete(profile, objective.id);
      const entry = map.get(canonicalChapterId) ?? { completed: 0, total: 0 };
      entry.total += 1;
      if (done) entry.completed += 1;
      map.set(canonicalChapterId, entry);
    }
    return map;
  }, [profile]);

  const activeArea = visibleAreas.find((candidate) => candidate.id === activeChapterId) ?? visibleAreas[0] ?? null;
  const activeChapter = activeArea ? walkthroughChapterContent(activeArea.id, chaptersForView) : undefined;
  const activeInline = activeArea ? inlineByArc[activeArea.arcId]?.[activeArea.id] : undefined;
  const activeStoryArc = activeArea ? arcs.find((arc) => arc.id === activeArea.arcId) : arcs.find((arc) => arc.id === activeArc);
  const activeArcChapterIndex = activeArea
    ? (activeStoryArc?.areas.findIndex((chapterArea) => `${activeArea.arcId}.${chapterArea.id}` === activeArea.id) ?? 0)
    : 0;
  const activeAreaWarnings = activeArea ? relevantPending.filter((record) => record.warningChapterIds?.includes(activeArea.id)) : [];
  const activeProgress = activeArea ? chapterObjectiveProgress.get(activeArea.id) : undefined;
  const activeSequenceIndex = activeArea ? guideChapterSequence.indexOf(activeArea.id) : -1;
  const prevChapterId = activeSequenceIndex > 0 ? guideChapterSequence[activeSequenceIndex - 1] : null;
  const nextChapterId = activeSequenceIndex >= 0 && activeSequenceIndex < guideChapterSequence.length - 1 ? guideChapterSequence[activeSequenceIndex + 1] : null;
  const prevArea = prevChapterId ? guideAreas.find((candidate) => candidate.id === prevChapterId) : null;
  const nextArea = nextChapterId ? guideAreas.find((candidate) => candidate.id === nextChapterId) : null;

  const chapterTreasureCounts = useMemo(() => {
    if (!activeInline) return null;
    let done = 0;
    let total = 0;
    for (const sectionData of Object.values(activeInline.sections)) {
      total += sectionData.treasures.length;
      done += sectionData.treasures.filter((entry) => profile.marks[entry.markId]?.complete === true).length;
    }
    return total > 0 ? { done, total } : null;
  }, [activeInline, profile.marks]);

  const chapterBlueMagicCounts = useMemo(() => {
    if (!activeInline) return null;
    const spellMarkIds = new Set<string>();
    for (const sectionData of Object.values(activeInline.sections)) {
      for (const pool of sectionData.areaPools) {
        for (const enemy of pool.enemies) {
          for (const bm of enemy.blueMagic) {
            spellMarkIds.add(bm.markId);
          }
        }
      }
      for (const enc of sectionData.bossEncounters) {
        for (const enemy of enc.enemies) {
          for (const bm of enemy.blueMagic) {
            spellMarkIds.add(bm.markId);
          }
        }
      }
    }
    if (spellMarkIds.size === 0) return null;
    const done = [...spellMarkIds].filter((id) => profile.marks[id]?.complete === true).length;
    return { done, total: spellMarkIds.size };
  }, [activeInline, profile.marks]);

  const chapterAteCounts = useMemo(() => {
    if (!activeInline) return null;
    let done = 0;
    let total = 0;
    const seenExclusiveGroups = new Set<string>();
    for (const sectionData of Object.values(activeInline.sections)) {
      const trackable = sectionData.ates.filter((entry) => !(entry.triggerMode === "automatic" && !entry.countsTowardMovieCritic));
      for (const entry of trackable) {
        const ateRecord = activeTimeEvents.find((item) => item.objectiveId === entry.markId);
        if (ateRecord?.exclusiveGroupId) {
          if (seenExclusiveGroups.has(ateRecord.exclusiveGroupId)) continue;
          seenExclusiveGroups.add(ateRecord.exclusiveGroupId);
          total += 1;
          if (isObjectiveOrExclusiveAteSatisfied(entry.markId, (id) => profile.marks[id]?.complete === true)) {
            done += 1;
          }
          continue;
        }
        total += 1;
        if (profile.marks[entry.markId]?.complete === true) done += 1;
      }
    }
    return total > 0 ? { done, total } : null;
  }, [activeInline, profile.marks]);

  const chapterInlineCoverage = useMemo(() => {
    const chapterBossMarkIds = new Set<string>();
    const chapterTreasureMarkIds = new Set<string>();
    const chapterAteMarkIds = new Set<string>();
    if (activeInline) {
      for (const sectionData of Object.values(activeInline.sections)) {
        for (const enc of sectionData.bossEncounters) {
          for (const enemy of enc.enemies) {
            if (enc.optional) chapterBossMarkIds.add(enemy.markId);
            for (const steal of enemy.steals) chapterBossMarkIds.add(steal.markId);
          }
        }
        for (const entry of sectionData.treasures) chapterTreasureMarkIds.add(entry.markId);
        for (const entry of sectionData.ates) chapterAteMarkIds.add(entry.markId);
      }
    }
    return { chapterBossMarkIds, chapterTreasureMarkIds, chapterAteMarkIds };
  }, [activeInline]);


  const activeAchievementPlatform: ActiveAchievementPlatform | null =
    (profile.platform === "steam" || profile.platform === "ps4" || profile.platform === "xbox" || profile.platform === "ios" || profile.platform === "android")
    && (profile.goal !== "custom" || profile.customCategories.includes("achievement"))
      ? profile.platform
      : null;

  const chapterAchievementCounts = useMemo(() => {
    if (!activeInline || !activeAchievementPlatform) return null;
    const seen = new Set<string>();
    let done = 0;
    let total = 0;
    const countEntry = (entry: { byPlatform: Partial<Record<ActiveAchievementPlatform, { objectiveId: string }>> }) => {
      const info = entry.byPlatform[activeAchievementPlatform];
      if (!info || seen.has(info.objectiveId)) return;
      seen.add(info.objectiveId);
      total += 1;
      if (profile.marks[info.objectiveId]?.complete === true) done += 1;
    };
    for (const entry of activeInline.chapterAchievements ?? []) countEntry(entry);
    for (const sectionData of Object.values(activeInline.sections)) {
      for (const entry of sectionData.achievements ?? []) countEntry(entry);
    }
    return total > 0 ? { done, total } : null;
  }, [activeInline, activeAchievementPlatform, profile.marks]);

  const targetStepIdByObjective = useMemo(() => {
    const map = new globalThis.Map<string, string>();
    if (!activeChapter) return map;
    // Chapter-wide sweep / multi-step rollup objectives belong on the final step where
    // the full sweep concludes; single-action objectives (Stiltzkin bundles, individual
    // Mognet letters, boss steals, key-item handoffs) belong on the earliest step where
    // the player actually performs them rather than a late cutoff reminder.
    const ROLLUP_OBJECTIVE_RE = /\.(?:treasure-sweep|pickups|first-visit-pickups|town-collectibles|ates|movie-critic-ates|blue-magic|quina-blue-magic|four-shrines|shop-stock|updated-shops|chocographs|level-ap-gil|party-and-gate|pandemonium-climax|north-gate-detour|south-gate-pickups|alexandria-ruins|daguerreo-stock|daguerreo-sweep|potions|moogle-letters|mognet-letters|mognet-mail|dragon-gate-shop-stock|moorock-shop-review|auction-house|mount-gulug-sweep|pandemonium-treasures|bran-bal-treasures|terra-treasures|airship-pickups|grotto-hidden-equipment|gizamaluke-bell-route|bloodstones|dali-detour|stellazzio-rewards)$/;
    for (const section of activeChapter.sections) {
      for (const step of section.steps) {
        for (const id of step.objectiveIds ?? []) {
          if (ROLLUP_OBJECTIVE_RE.test(id)) {
            map.set(id, step.id);
          } else if (!map.has(id)) {
            map.set(id, step.id);
          }
        }
      }
    }
    return map;
  }, [activeChapter]);

  const jumpToChapter = (chapterId: string) => {
    const targetArea = guideAreas.find((candidate) => candidate.id === chapterId);
    if (!targetArea) return;
    setActiveArc(targetArea.arcId);
    setActiveChapterId(targetArea.id);
    setFocusedStepId(null);
    const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  useEffect(() => {
    if (!requestedChapter || !activeChapter || activeChapter.areaId !== requestedChapter.id) return;
    const domId = requestedChapter.stepId
      ? `step-${requestedChapter.stepId}`
      : requestedChapter.sectionId
        ? `section-${requestedChapter.sectionId}`
        : null;
    if (!domId) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    let clearTimer: number | undefined;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(domId);
      if (!target) return;
      const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
      setHighlightedTargetId(domId);
      clearTimer = window.setTimeout(() => setHighlightedTargetId((curr) => (curr === domId ? null : curr)), 2200);
    });
    return () => {
      cancelAnimationFrame(frame);
      if (clearTimer !== undefined) window.clearTimeout(clearTimer);
    };
  }, [requestedChapter, activeChapter]);

  const chapterCutoffGate = useMemo(() => {
    if (!activeArea) return null;
    return computeChapterCutoffGate({
      chapterId: activeArea.id,
      profile,
      playstyle,
      inlineBundle: activeInline,
      targetStepIdByObjective,
      isObjectiveComplete: (id) => objectiveIsComplete(profile, id),
      isInlineMarked: (markId) => profile.marks[markId]?.complete === true,
    });
  }, [activeArea, profile, playstyle, activeInline, targetStepIdByObjective]);

  const flattenedChapterSteps = useMemo(() => {
    if (!activeChapter) return [];
    const list: { section: WalkthroughChapter["sections"][number]; sectionIdx: number; step: WalkthroughChapter["sections"][number]["steps"][number] }[] = [];
    activeChapter.sections.forEach((section, sectionIdx) => {
      section.steps.forEach((step) => {
        list.push({ section, sectionIdx, step });
      });
    });
    return list;
  }, [activeChapter]);

  const getStepRenderMeta = (
    section: WalkthroughChapter["sections"][number],
    step: WalkthroughChapter["sections"][number]["steps"][number],
  ) => {
    const sectionInline = activeInline?.sections[section.id];
    const sectionBossMarkIds = new Set<string>(
      (sectionInline?.bossEncounters ?? []).flatMap((enc) =>
        enc.enemies.flatMap((enemy) => [
          ...(enc.optional ? [enemy.markId] : []),
          ...enemy.steals.map((steal) => steal.markId),
        ]),
      ),
    );
    const detailText = formatPlayerText(step.detail);
    const stepTextClean = formatPlayerText(step.text);
    const stepTreasures = sectionInline?.treasures.filter((entry) => entry.stepId === step.id) ?? [];
    const stepAtes = sectionInline?.ates.filter((entry) => entry.stepId === step.id) ?? [];
    const stepBosses = sectionInline?.bossEncounters.filter((entry) => entry.stepId === step.id) ?? [];
    const stepShops = sectionInline?.shops.filter((entry) => entry.stepId === step.id) ?? [];
    const stepSynth = sectionInline?.synthesis.filter((entry) => entry.stepId === step.id) ?? [];
    const stepAchievements = sectionInline?.achievements?.filter((entry) => entry.stepId === step.id) ?? [];
    const stepAchievementIds = activeAchievementPlatform
      ? stepAchievements
          .map((entry) => entry.byPlatform[activeAchievementPlatform]?.objectiveId)
          .filter((id): id is string => Boolean(id))
      : [];
    const stepCoverage = {
      stepId: step.id,
      sectionBossMarkIds,
      stepTreasureMarkIds: new Set(stepTreasures.map((entry) => entry.markId)),
      stepAteMarkIds: new Set(stepAtes.map((entry) => entry.markId)),
      chapterBossMarkIds: chapterInlineCoverage.chapterBossMarkIds,
      chapterTreasureMarkIds: chapterInlineCoverage.chapterTreasureMarkIds,
      chapterAteMarkIds: chapterInlineCoverage.chapterAteMarkIds,
      stepActiveAchievementParityIds: new Set(
        activeAchievementPlatform
          ? stepAchievements
              .filter((entry) => Boolean(entry.byPlatform[activeAchievementPlatform]))
              .map((entry) => entry.parityId)
          : [],
      ),
    };
    const linkedObjectives = (step.objectiveIds ?? [])
      .filter((id) => !objectiveCanonicalChapter[id] || objectiveCanonicalChapter[id] === activeChapter?.areaId)
      .filter((id) => targetStepIdByObjective.get(id) === step.id)
      .filter((id) => !isObjectiveCoveredOnWalkthroughStep(id, stepCoverage))
      .map((id) => objectives.find((objective) => objective.id === id))
      .filter((objective) => objective && objectiveAppliesToProfile(objective, profile));
    const sectionStepsProse = section.steps.map((s) => ({
      id: s.id,
      prose: `${formatPlayerText(s.text)} ${formatPlayerText(s.detail)}`.trim(),
    }));
    const bossProseContext = stepBosses.length > 0
      ? [
          `${stepTextClean} ${detailText}`.trim(),
          ...sectionStepsProse
            .filter((entry) => {
              if (entry.id === step.id) return false;
              const lower = entry.prose.toLowerCase();
              return stepBosses.some((enc) =>
                enc.enemies.some((enemy) => {
                  const baseName = enemy.name.split(" (")[0].split(" [")[0].trim().toLowerCase();
                  return baseName.length >= 4 && lower.includes(baseName);
                }),
              );
            })
            .map((entry) => entry.prose),
        ].join(" ")
      : "";
    const stepCheckableIds = [
      ...linkedObjectives.map((objective) => objective!.id),
      ...stepTreasures.map((entry) => entry.markId),
      ...stepAtes
        .filter((entry) => !(entry.triggerMode === "automatic" && !entry.countsTowardMovieCritic))
        .map((entry) => entry.markId),
      ...stepBosses.flatMap((enc) => [
        ...(enc.optional ? enc.enemies.map((enemy) => enemy.markId) : []),
        ...enc.enemies.flatMap((enemy) => enemy.steals.map((steal) => steal.markId)),
      ]),
      ...stepAchievementIds,
    ];
    const isMarkSatisfied = (id: string) =>
      isObjectiveOrExclusiveAteSatisfied(
        id,
        (candidateId) => objectiveIsComplete(profile, candidateId) || isInlineMarked(candidateId),
      );
    const isStepComplete = stepCheckableIds.length > 0 && stepCheckableIds.every(isMarkSatisfied);
    return {
      detailText,
      stepTreasures,
      stepAtes,
      stepBosses,
      stepShops,
      stepSynth,
      stepAchievements,
      linkedObjectives,
      bossProseContext,
      stepCheckableIds,
      isStepComplete,
    };
  };

  const resolvedFocusIndex = useMemo(() => {
    if (flattenedChapterSteps.length === 0) return 0;
    if (focusedStepId) {
      const exact = flattenedChapterSteps.findIndex((entry) => entry.step.id === focusedStepId);
      if (exact >= 0) return exact;
    }
    const firstOpen = flattenedChapterSteps.findIndex(({ section, step }) => {
      const sectionInline = activeInline?.sections[section.id];
      const stepTreasures = sectionInline?.treasures.filter((entry) => entry.stepId === step.id) ?? [];
      const stepAtes = (sectionInline?.ates.filter((entry) => entry.stepId === step.id) ?? [])
        .filter((entry) => !(entry.triggerMode === "automatic" && !entry.countsTowardMovieCritic));
      const ids = [
        ...(step.objectiveIds ?? []).filter((id) => targetStepIdByObjective.get(id) === step.id),
        ...stepTreasures.map((entry) => entry.markId),
        ...stepAtes.map((entry) => entry.markId),
      ];
      return ids.length > 0 && ids.some(
        (id) => !isObjectiveOrExclusiveAteSatisfied(
          id,
          (candidateId) => objectiveIsComplete(profile, candidateId) || profile.marks[candidateId]?.complete === true,
        ),
      );
    });
    return firstOpen >= 0 ? firstOpen : 0;
  }, [flattenedChapterSteps, focusedStepId, activeInline, targetStepIdByObjective, profile]);

  const focusedEntry = flattenedChapterSteps[resolvedFocusIndex] ?? null;

  useEffect(() => {
    if (!activeArea) return;
    onActiveLocationChange({
      chapterId: activeArea.id,
      sectionTitle: focusMode ? focusedEntry?.section.title : activeChapter?.sections[0]?.title,
    });
  }, [activeArea, focusMode, focusedEntry?.section.title, activeChapter, onActiveLocationChange]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(`section-${sectionId}`);
    if (!target) return;
    const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
  };

  const jumpToStep = (stepId: string) => {
    if (focusMode) {
      setFocusedStepId(stepId);
      const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("wt-focus-card")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
      return;
    }
    setHideCompletedSteps(false);
    requestAnimationFrame(() => {
      const domId = `step-${stepId}`;
      const target = document.getElementById(domId);
      if (!target) return;
      const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
      setHighlightedTargetId(domId);
      window.setTimeout(() => setHighlightedTargetId((curr) => (curr === domId ? null : curr)), 2200);
    });
  };

  const handleJumpToCutoff = (chapterId: string) => {
    if (activeArea?.id === chapterId) {
      const gateEl = document.getElementById(`chapter-cutoff-gate-${chapterId}`);
      if (gateEl) {
        const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        gateEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
        return;
      }
    }
    setFocusedStepId(null);
    jumpToChapter(chapterId);
  };

  return (
    <div className="walkthrough-view">
      <PageHeading eyebrow="STORY ROUTE" title="Walkthrough" lead="Follow the story from start to finish. Each chapter shows what to pick up, how to win its battles, and what to finish before leaving." />
      <WalkthroughCompanionStrip
        playstyle={playstyle}
        progress={playstyleProgress}
        focusMode={focusMode}
        wakeLockEnabled={wakeLockEnabled}
        wakeLock={wakeLock}
        nextCutoff={nextCutoff}
        onSelectPlaystyle={onSelectPlaystyle}
        onToggleFocusMode={onToggleFocusMode}
        onToggleWakeLock={onToggleWakeLock}
        onJumpToCutoff={handleJumpToCutoff}
      />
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
          onClick={() => selectArc(arc.id)}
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
            selectArc(arcs[nextIndex].id);
            arcTabRefs.current[nextIndex]?.focus();
          }}
        >{arc.label}<span>{arc.areas.length.toString().padStart(2, "0")}</span></button>)}
      </div>
      <section
        id="story-disc-panel"
        className="wt-disc-panel"
        role="tabpanel"
        aria-labelledby={`story-disc-tab-${activeArc}`}
        aria-label={`${arcs.find((arc) => arc.id === activeArc)?.label} walkthrough`}
      >
        {visibleAreas.length > 0 && (
          <nav className="wt-chapter-picker" aria-label={`${activeStoryArc?.label ?? "Disc"} chapters`}>
            {visibleAreas.map((area, index) => {
              const isSelected = activeArea?.id === area.id;
              const isCurrentSave = profile.currentAreaId === area.id;
              const progress = chapterObjectiveProgress.get(area.id);
              const isComplete = Boolean(progress && progress.total > 0 && progress.completed === progress.total);
              return (
                <button
                  key={area.id}
                  type="button"
                  className={`wt-chapter-pill ${isSelected ? "is-active" : ""} ${isCurrentSave ? "is-current" : ""} ${isComplete ? "is-complete" : ""}`}
                  aria-current={isSelected ? "true" : undefined}
                  onClick={() => {
                    if (area.id !== activeChapterId) setFocusedStepId(null);
                    setActiveChapterId(area.id);
                  }}
                >
                  <span className="wt-chapter-pill-num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="wt-chapter-pill-title">{area.title}</span>
                  {isCurrentSave ? <span className="wt-chapter-pill-dot" aria-label="Current area" /> : null}
                </button>
              );
            })}
          </nav>
        )}

        {loadingArc === activeArc && <p className="walkthrough-load-status" role="status">Loading {arcs.find((arc) => arc.id === activeArc)?.label} chapter instructions…</p>}
        {loadErrorArc === activeArc && <p className="walkthrough-load-status" role="status">Chapter instructions could not be loaded. Reload the page to try again.</p>}

        {activeArea && activeChapter && (
          <article className="walkthrough-chapter wt-single-chapter" id={`chapter-content-${activeArea.id}`} aria-label={`${activeArea.title} instructions`}>
            <header className="wt-chapter-hero">
              <div className="wt-chapter-hero-top">
                <div>
                  <span className="eyebrow">{activeStoryArc?.label.toUpperCase() ?? "STORY"} · CHAPTER {String(activeArcChapterIndex + 1).padStart(2, "0")}</span>
                  <h2 className="wt-chapter-title">{activeArea.title}</h2>
                </div>
                <div className="chapter-header-actions">
                  <button
                    className={`chapter-current-button ${profile.currentAreaId === activeArea.id ? "is-current" : ""}`}
                    onClick={() => onSetCurrentArea(activeArea.id)}
                    disabled={profile.currentAreaId === activeArea.id}
                  >
                    {profile.currentAreaId === activeArea.id ? "Current area" : "Set current area"}
                  </button>
                </div>
              </div>
              <p className="wt-chapter-overview">{formatPlayerText(activeChapter.overview)}</p>
              <div className="wt-chapter-glance" aria-label="Chapter at a glance">
                {activeProgress && activeProgress.total > 0 && (
                  <span className={`chapter-progress-badge ${activeProgress.completed === activeProgress.total ? "is-complete" : ""}`}>
                    Objectives {activeProgress.completed}/{activeProgress.total}
                  </span>
                )}{" "}
                {chapterTreasureCounts && (
                  <span className={`chapter-progress-badge ${chapterTreasureCounts.done === chapterTreasureCounts.total ? "is-complete" : ""}`}>
                    Treasures {chapterTreasureCounts.done}/{chapterTreasureCounts.total}
                  </span>
                )}{" "}
                {chapterAteCounts && (
                  <span className={`chapter-progress-badge ${chapterAteCounts.done === chapterAteCounts.total ? "is-complete" : ""}`}>
                    ATEs {chapterAteCounts.done}/{chapterAteCounts.total}
                  </span>
                )}{" "}
                {chapterBlueMagicCounts && (
                  <span className={`chapter-progress-badge ${chapterBlueMagicCounts.done === chapterBlueMagicCounts.total ? "is-complete" : ""}`}>
                    Blue Magic {chapterBlueMagicCounts.done}/{chapterBlueMagicCounts.total}
                  </span>
                )}{" "}
                {chapterAchievementCounts && activeAchievementPlatform && (
                  <span className={`chapter-progress-badge ${chapterAchievementCounts.done === chapterAchievementCounts.total ? "is-complete" : ""}`}>
                    {activeAchievementPlatform === "ps4" ? "Trophies" : "Achievements"} {chapterAchievementCounts.done}/{chapterAchievementCounts.total}
                  </span>
                )}{" "}
                {activeInline && activeInline.totals.bosses > 0 && (
                  <span className="chapter-progress-badge">{activeInline.totals.bosses} boss / fixed battle{activeInline.totals.bosses === 1 ? "" : "s"}</span>
                )}{" "}
                {activeInline && activeInline.totals.shops + activeInline.totals.synthesis > 0 && (
                  <span className="chapter-progress-badge">{activeInline.totals.shops + activeInline.totals.synthesis} shop{activeInline.totals.shops + activeInline.totals.synthesis === 1 ? "" : "s"}</span>
                )}{" "}
                {activeAreaWarnings.length > 0 && (
                  <button className="chapter-warning-link" type="button" onClick={() => onNavigate("missables")}>
                    <ShieldAlert size={13} aria-hidden="true" /> {activeAreaWarnings.length} cutoff warning{activeAreaWarnings.length === 1 ? "" : "s"}
                  </button>
                )}{" "}
                {activeAreaWarnings.some((record) => !warningIsAcknowledged(record, profile)) && (
                  <button
                    className="chapter-acknowledge-button"
                    type="button"
                    onClick={() => activeAreaWarnings.filter((record) => !warningIsAcknowledged(record, profile)).forEach((record) => onAcknowledgeWarning(record.id))}
                  >
                    Mark {activeAreaWarnings.filter((record) => !warningIsAcknowledged(record, profile)).length} reviewed
                  </button>
                )}
              </div>
            </header>

            {!focusMode && (
              <div className="wt-toc-toolbar">
                {activeChapter.sections.length > 1 && (
                  <nav className="wt-section-toc" aria-label="Jump to section in this chapter">
                    <span className="wt-section-toc-label">Jump to:</span>
                    <ol>
                      {activeChapter.sections.map((section, idx) => (
                        <li key={section.id}>
                          <button type="button" className="wt-section-toc-link" onClick={() => scrollToSection(section.id)}>
                            <span>{String(idx + 1).padStart(2, "0")}</span> {section.title.split(" — ")[0]}
                          </button>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <label className="wt-hide-done-toggle">
                  <input type="checkbox" checked={hideCompletedSteps} onChange={(event) => setHideCompletedSteps(event.target.checked)} />
                  <span>Hide completed steps</span>
                </label>
              </div>
            )}

            {profile.route !== "standard" && activeChapter.timedRouteNote && formatPlayerText(activeChapter.timedRouteNote) && (
              <div className="chapter-route-note"><AlertTriangle size={16} aria-hidden="true" /><p>{formatPlayerText(activeChapter.timedRouteNote)}</p></div>
            )}

            {activeInline && activeAchievementPlatform && (activeInline.chapterAchievements?.length ?? 0) > 0 && (
              <InlineChapterAchievementsBlock
                achievements={activeInline.chapterAchievements}
                platform={activeAchievementPlatform}
                isMarked={isInlineMarked}
                onToggleMark={onToggleObjective}
              />
            )}

            {chapterCutoffGate && (
              <PreCutoffGateBanner
                gate={chapterCutoffGate}
                playstyle={playstyle}
                onToggleItem={onToggleObjective}
                onJumpToStep={jumpToStep}
                onOpenReference={onOpenReference}
              />
            )}

            {focusMode && focusedEntry ? (() => {
              const { section, sectionIdx, step } = focusedEntry;
              const meta = getStepRenderMeta(section, step);
              const totalSteps = flattenedChapterSteps.length;
              const hasPrevStep = resolvedFocusIndex > 0;
              const hasNextStep = resolvedFocusIndex < totalSteps - 1;
              const sectionInline = activeInline?.sections[section.id];
              const handlePrev = () => {
                if (hasPrevStep) {
                  setFocusedStepId(flattenedChapterSteps[resolvedFocusIndex - 1].step.id);
                } else if (prevArea) {
                  setFocusedStepId(null);
                  jumpToChapter(prevArea.id);
                }
              };
              const handleCompleteAndAdvance = () => {
                // Never auto-check boss steals or unresolved exclusive ATE branches, and
                // never pre-complete unchecked items across a chapter boundary (so cutoff
                // GateReviewDialog always evaluates actual saved progress).
                const safeUnchecked = meta.stepCheckableIds.filter(
                  (id) =>
                    !id.startsWith("kit.steal:") &&
                    !isObjectiveOrExclusiveAteSatisfied(
                      id,
                      (candidateId) => objectiveIsComplete(profile, candidateId) || isInlineMarked(candidateId),
                    ),
                );
                if (hasUnresolvedExclusiveAte(profile, safeUnchecked)) {
                  onCompleteStepMarks(safeUnchecked);
                  return;
                }
                if (hasNextStep) {
                  if (safeUnchecked.length > 0) onCompleteStepMarks(safeUnchecked);
                  setFocusedStepId(flattenedChapterSteps[resolvedFocusIndex + 1].step.id);
                } else if (nextArea) {
                  setFocusedStepId(null);
                  onAdvanceToNextChapter(nextArea.id);
                } else if (safeUnchecked.length > 0) {
                  onCompleteStepMarks(safeUnchecked);
                }
              };
              return (
                <section id="wt-focus-card" className="wt-focus-card" aria-label="Focused current walkthrough step">
                  <div className="wt-focus-card-head">
                    <div className="wt-focus-card-meta">
                      <span className="wt-section-num">PART {String(sectionIdx + 1).padStart(2, "0")} · STEP {resolvedFocusIndex + 1} OF {totalSteps}</span>
                      <h3>{section.title}</h3>
                    </div>
                    <div className="wt-focus-card-tools">
                      <label className="wt-focus-jump-label">
                        <span className="sr-only">Jump to step in {activeArea.title}</span>
                        <select
                          value={step.id}
                          onChange={(event) => setFocusedStepId(event.target.value)}
                        >
                          {flattenedChapterSteps.map((candidate, idx) => (
                            <option key={candidate.step.id} value={candidate.step.id}>
                              {String(idx + 1).padStart(2, "0")}. {formatPlayerText(candidate.step.text).slice(0, 62)}
                            </option>
                          ))}
                        </select>
                      </label>
                      <button type="button" className="secondary-button" onClick={onToggleFocusMode}>
                        Show full chapter
                      </button>
                    </div>
                  </div>
                  <progress
                    className="wt-focus-progress"
                    aria-label="Chapter step progress"
                    max={Math.max(1, totalSteps)}
                    value={resolvedFocusIndex + 1}
                  />
                  {sectionInline && sectionInline.areaPools.length > 0 && (
                    <InlineAreaEnemiesBlock
                      pools={sectionInline.areaPools}
                      chapterId={activeArea.id}
                      isMarked={isInlineMarked}
                      onToggleMark={onToggleObjective}
                      onPeekItem={onPeekItem}
                    />
                  )}
                  <div className={`walkthrough-step wt-focus-step-body step-${step.kind}`}>
                    <div className="walkthrough-step-top">
                      <span className="step-kind">{walkthroughStepLabels[step.kind]}</span>
                      <p>{formatPlayerText(step.text)}</p>
                    </div>
                    {meta.detailText && (step.detailSummary
                      ? <details className="walkthrough-step-detail-disclosure" open><summary>{step.detailSummary}</summary><p className="walkthrough-step-detail">{meta.detailText}</p></details>
                      : <p className="walkthrough-step-detail">{meta.detailText}</p>)}
                    {meta.linkedObjectives.map((objective) => {
                      if (!objective) return null;
                      return (
                        <div key={objective.id}>
                          <label className="chapter-objective">
                            <input type="checkbox" checked={objectiveIsComplete(profile, objective.id)} onChange={() => onToggleObjective(objective.id)} />
                            <span className="custom-check" aria-hidden="true"><Check size={13} /></span>
                            <span>{formatPlayerText(objective.title)}</span>
                          </label>
                        </div>
                      );
                    })}
                    {RAGTIME_STEP_WINDOW_BY_STEP_ID[step.id] && (
                      <RagtimeInlineTracker
                        mode="inline"
                        chapterId={activeArea.id}
                        windowHint={RAGTIME_STEP_WINDOW_BY_STEP_ID[step.id]!.window}
                        isObjectiveComplete={(id) => objectiveIsComplete(profile, id)}
                        onToggleObjective={onToggleObjective}
                      />
                    )}
                    <WalkthroughStepAttachments
                      treasures={meta.stepTreasures}
                      ates={meta.stepAtes}
                      bossEncounters={meta.stepBosses}
                      shops={meta.stepShops}
                      synthesis={meta.stepSynth}
                      achievements={meta.stepAchievements}
                      achievementPlatform={activeAchievementPlatform}
                      chapterId={activeArea.id}
                      stepProse={meta.bossProseContext}
                      isMarked={isInlineMarked}
                      onToggleMark={onToggleObjective}
                      onPeekItem={onPeekItem}
                    />
                  </div>
                  <div className="wt-focus-controls" role="group" aria-label="Companion step navigation">
                    <button
                      type="button"
                      className="wt-focus-prev-btn"
                      disabled={!hasPrevStep && !prevArea}
                      onClick={handlePrev}
                    >
                      {hasPrevStep ? "← Prev" : prevArea ? `← ${prevArea.title}` : "← Prev"}
                    </button>
                    <button
                      type="button"
                      className="wt-focus-advance-btn"
                      disabled={!hasNextStep && !nextArea && meta.isStepComplete}
                      onClick={handleCompleteAndAdvance}
                    >
                      {hasNextStep
                        ? "Complete Step & Advance →"
                        : nextArea
                          ? `Complete & Continue to ${nextArea.title} →`
                          : "Complete Final Step ✓"}
                    </button>
                  </div>
                </section>
              );
            })() : null}

            {!focusMode && <div className="walkthrough-sections">
              {activeChapter.sections.map((section, sectionIdx) => {
                const sectionInline = activeInline?.sections[section.id];
                return (
                  <section className="walkthrough-section" key={section.id} aria-labelledby={`section-${section.id}`}>
                    <div className="walkthrough-section-heading">
                      <span className="wt-section-num">PART {String(sectionIdx + 1).padStart(2, "0")}</span>
                      <h3 id={`section-${section.id}`} className={highlightedTargetId === `section-${section.id}` ? "wt-jump-highlight" : undefined}>{section.title}</h3>
                      {section.summary && formatPlayerText(section.summary) && <p>{formatPlayerText(section.summary)}</p>}
                    </div>

                    {sectionInline && (
                      <InlineAreaEnemiesBlock
                        pools={sectionInline.areaPools}
                        chapterId={activeArea.id}
                        isMarked={isInlineMarked}
                        onToggleMark={onToggleObjective}
                        onPeekItem={onPeekItem}
                      />
                    )}

                    {section.preparationGuidance && (() => {
                      const prepCopy = getSectionPreparationCopy(section.id);
                      const suggestedLevel = prepCopy?.suggestedLevel;
                      const profileText = prepCopy ? prepCopy.profile : formatPlayerText(section.preparationGuidance.difficultyAssessment);
                      const grindingText = prepCopy ? prepCopy.grinding : formatPlayerText(section.preparationGuidance.optionalGrinding);
                      const setupText = prepCopy ? prepCopy.setup : formatPlayerText(section.preparationGuidance.setupAdvice);
                      if (!suggestedLevel && !profileText && !grindingText && !setupText) return null;
                      return (
                        <details className="wt-inline-collapsible wt-prep-disclosure">
                          <summary className="wt-inline-collapsible-summary">
                            <span className="wt-inline-kicker">Prep &amp; Level Tips</span>
                            <span className="wt-inline-preview">
                              {suggestedLevel ? `Suggested ${suggestedLevel}` : "Party setup and battle prep"}
                            </span>
                          </summary>
                          <div className="wt-prep-body">
                            {suggestedLevel && <p><strong>Suggested level:</strong> {suggestedLevel}</p>}
                            {profileText && <p><strong>What to expect:</strong> {profileText}</p>}
                            {grindingText && <p><strong>Leveling:</strong> {grindingText}</p>}
                            {setupText && <p><strong>Setup:</strong> {setupText}</p>}
                          </div>
                        </details>
                      );
                    })()}


                    {(() => {
                      const sectionBossMarkIds = new Set<string>(
                        (sectionInline?.bossEncounters ?? []).flatMap((enc) =>
                          enc.enemies.flatMap((enemy) => [
                            ...(enc.optional ? [enemy.markId] : []),
                            ...enemy.steals.map((steal) => steal.markId),
                          ]),
                        ),
                      );
                      const sectionStepsProse = section.steps.map((s) => ({
                        id: s.id,
                        prose: `${formatPlayerText(s.text)} ${formatPlayerText(s.detail)}`.trim(),
                      }));
                      return (
                    <ol className="walkthrough-steps">
                      {section.steps.map((step) => {
                        const detailText = formatPlayerText(step.detail);
                        const stepTextClean = formatPlayerText(step.text);
                        const stepTreasures = sectionInline?.treasures.filter((entry) => entry.stepId === step.id) ?? [];
                        const stepAtes = sectionInline?.ates.filter((entry) => entry.stepId === step.id) ?? [];
                        const stepBosses = sectionInline?.bossEncounters.filter((entry) => entry.stepId === step.id) ?? [];
                        const stepShops = sectionInline?.shops.filter((entry) => entry.stepId === step.id) ?? [];
                        const stepSynth = sectionInline?.synthesis.filter((entry) => entry.stepId === step.id) ?? [];
                        const stepAchievements = sectionInline?.achievements?.filter((entry) => entry.stepId === step.id) ?? [];
                        const stepAchievementIds = activeAchievementPlatform
                          ? stepAchievements
                              .map((entry) => entry.byPlatform[activeAchievementPlatform]?.objectiveId)
                              .filter((id): id is string => Boolean(id))
                          : [];
                        const stepCoverage = {
                          stepId: step.id,
                          sectionBossMarkIds,
                          stepTreasureMarkIds: new Set(stepTreasures.map((entry) => entry.markId)),
                          stepAteMarkIds: new Set(stepAtes.map((entry) => entry.markId)),
                          chapterBossMarkIds: chapterInlineCoverage.chapterBossMarkIds,
                          chapterTreasureMarkIds: chapterInlineCoverage.chapterTreasureMarkIds,
                          chapterAteMarkIds: chapterInlineCoverage.chapterAteMarkIds,
                          stepActiveAchievementParityIds: new Set(
                            activeAchievementPlatform
                              ? stepAchievements
                                  .filter((entry) => Boolean(entry.byPlatform[activeAchievementPlatform]))
                                  .map((entry) => entry.parityId)
                              : [],
                          ),
                        };
                        const linkedObjectives = (step.objectiveIds ?? [])
                          .filter((id) => !objectiveCanonicalChapter[id] || objectiveCanonicalChapter[id] === activeChapter.areaId)
                          .filter((id) => targetStepIdByObjective.get(id) === step.id)
                          .filter((id) => !isObjectiveCoveredOnWalkthroughStep(id, stepCoverage))
                          .map((id) => objectives.find((objective) => objective.id === id))
                          .filter((objective) => objective && objectiveAppliesToProfile(objective, profile));
                        // Combine this step's prose with any sibling step in the same section that names the same boss
                        const bossProseContext = stepBosses.length > 0
                          ? [
                              `${stepTextClean} ${detailText}`.trim(),
                              ...sectionStepsProse
                                .filter((entry) => {
                                  if (entry.id === step.id) return false;
                                  const lower = entry.prose.toLowerCase();
                                  return stepBosses.some((enc) =>
                                    enc.enemies.some((enemy) => {
                                      const baseName = enemy.name.split(" (")[0].split(" [")[0].trim().toLowerCase();
                                      return baseName.length >= 4 && lower.includes(baseName);
                                    }),
                                  );
                                })
                                .map((entry) => entry.prose),
                            ].join(" ")
                          : "";
                        const stepCheckableIds = [
                          ...linkedObjectives.map((objective) => objective!.id),
                          ...stepTreasures.map((entry) => entry.markId),
                          ...stepAtes
                            .filter((entry) => !(entry.triggerMode === "automatic" && !entry.countsTowardMovieCritic))
                            .map((entry) => entry.markId),
                          ...stepBosses.flatMap((enc) => [
                            ...(enc.optional ? enc.enemies.map((enemy) => enemy.markId) : []),
                            ...enc.enemies.flatMap((enemy) => enemy.steals.map((steal) => steal.markId)),
                          ]),
                          ...stepAchievementIds,
                        ];
                        const isStepComplete = stepCheckableIds.length > 0 && stepCheckableIds.every(
                          (id) => isObjectiveOrExclusiveAteSatisfied(
                            id,
                            (candidateId) => objectiveIsComplete(profile, candidateId) || isInlineMarked(candidateId),
                          ),
                        );
                        if (hideCompletedSteps && isStepComplete) return null;
                        const isHighlighted = highlightedTargetId === `step-${step.id}`;
                        return <li className={`walkthrough-step step-${step.kind}${isHighlighted ? " wt-jump-highlight" : ""}`} key={step.id} id={`step-${step.id}`}>
                          <div className="walkthrough-step-top"><span className="step-kind">{walkthroughStepLabels[step.kind]}</span><p>{formatPlayerText(step.text)}</p></div>
                          {detailText && (step.detailSummary
                            ? <details className="walkthrough-step-detail-disclosure"><summary>{step.detailSummary}</summary><p className="walkthrough-step-detail">{detailText}</p></details>
                            : <p className="walkthrough-step-detail">{detailText}</p>)}
                          {linkedObjectives.map((objective) => {
                            if (!objective) return null;
                            const prerequisites = questPrerequisiteDependencies.filter((dependency) => dependency.dependentObjectiveId === objective.id
                              && objectiveIdAppliesToProfile(dependency.prerequisiteObjectiveId, profile));
                            const objectiveControl = <label className="chapter-objective">
                              <input type="checkbox" checked={objectiveIsComplete(profile, objective.id)} onChange={() => onToggleObjective(objective.id)} />
                              <span className="custom-check" aria-hidden="true"><Check size={13} /></span>
                              <span>{formatPlayerText(objective.title)}</span>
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
                          {RAGTIME_STEP_WINDOW_BY_STEP_ID[step.id] && (
                            <RagtimeInlineTracker
                              mode="inline"
                              chapterId={activeArea.id}
                              windowHint={RAGTIME_STEP_WINDOW_BY_STEP_ID[step.id]!.window}
                              isObjectiveComplete={(id) => objectiveIsComplete(profile, id)}
                              onToggleObjective={onToggleObjective}
                            />
                          )}
                          <WalkthroughStepAttachments
                            treasures={stepTreasures}
                            ates={stepAtes}
                            bossEncounters={stepBosses}
                            shops={stepShops}
                            synthesis={stepSynth}
                            achievements={stepAchievements}
                            achievementPlatform={activeAchievementPlatform}
                            chapterId={activeArea.id}
                            stepProse={bossProseContext}
                            isMarked={isInlineMarked}
                            onToggleMark={onToggleObjective}
                            onPeekItem={onPeekItem}
                          />
                        </li>;
                      })}
                    </ol>
                      );
                    })()}

                    {sectionInline && (
                      <>
                        <InlineAtesBlock
                          ates={sectionInline.ates.filter((entry) => !entry.stepId)}
                          isMarked={isInlineMarked}
                          onToggleMark={onToggleObjective}
                        />
                        <InlineTreasuresBlock
                          treasures={sectionInline.treasures.filter((entry) => !entry.stepId)}
                          isMarked={isInlineMarked}
                          onToggleMark={onToggleObjective}
                          onPeekItem={onPeekItem}
                        />
                        <InlineBossBlock
                          encounters={sectionInline.bossEncounters.filter((entry) => !entry.stepId)}
                          chapterId={activeArea.id}
                          isMarked={isInlineMarked}
                          onToggleMark={onToggleObjective}
                          onPeekItem={onPeekItem}
                        />
                        <InlineShopsAndSynthesisBlock
                          shops={sectionInline.shops.filter((entry) => !entry.stepId)}
                          synthesis={sectionInline.synthesis.filter((entry) => !entry.stepId)}
                          isMarked={isInlineMarked}
                          onToggleMark={onToggleObjective}
                          onPeekItem={onPeekItem}
                        />
                        <InlineAchievementsBlock
                          achievements={(sectionInline.achievements ?? []).filter((entry) => !entry.stepId)}
                          platform={activeAchievementPlatform}
                          isMarked={isInlineMarked}
                          onToggleMark={onToggleObjective}
                        />
                      </>
                    )}
                  </section>
                );
              })}
            </div>}

            {(prevArea || nextArea) && (
              <nav className="walkthrough-chapter-nav" aria-label="Adjacent walkthrough chapters">
                {prevArea ? <button type="button" className="secondary-button" onClick={() => jumpToChapter(prevArea.id)}>← {prevArea.title}</button> : <span />}
                {nextArea ? (
                  <div className="wt-next-actions">
                    <button type="button" className="secondary-button" onClick={() => jumpToChapter(nextArea.id)}>Preview {nextArea.title} →</button>
                    <button
                      type="button"
                      className="overview-continue-btn"
                      title="Move your active save to this chapter and open it"
                      onClick={() => onAdvanceToNextChapter(nextArea.id)}
                    >
                      <span>Continue to {nextArea.title} →</span>
                    </button>
                  </div>
                ) : <span />}
              </nav>
            )}
          </article>
        )}

      </section>
    </div>
  );
}

function Missables({ profile, initialQuery, queryNonce, onToggle, onAcknowledgeWarning, onOpenChapter }: {
  profile: PlaythroughProfile;
  initialQuery?: string;
  queryNonce?: number;
  onToggle: (id: string) => void;
  onAcknowledgeWarning: (warningId: string) => void;
  onOpenChapter: (chapterId: string) => void;
}) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  if (queryNonce && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    setQuery(initialQuery ?? "");
  }
  const [statusFilter, setStatusFilter] = useState<"all" | "open" | "upcoming" | "missed" | "recoverable" | "complete" | "unacknowledged">("all");
  const [severityFilter, setSeverityFilter] = useState<"all" | "permanent" | "critical" | "high" | "info">("all");
  const records = applicableMissables(profile);
  const excludedRecords = missables.filter((record) => !missableAppliesToProfile(record, profile));
  const trackedObjectiveIds = new Set(records.map((record) => record.objectiveId));
  const completedCount = [...trackedObjectiveIds].filter((objectiveId) => objectiveIsComplete(profile, objectiveId)).length;
  const acknowledgedCount = records.filter((record) => warningIsAcknowledged(record, profile) && !objectiveIsComplete(profile, record.objectiveId)).length;
  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const statePriority: Record<MissableProgressState, number> = {
      actionable: 0,
      missed: 1,
      recoverable: 2,
      "available-later": 3,
      "area-unset": 4,
      unplaced: 5,
      complete: 6,
      excluded: 7,
    };
    return records
      .filter((record) => {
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
      })
      .sort((a, b) => {
        const pa = statePriority[missableProgressState(a, profile)];
        const pb = statePriority[missableProgressState(b, profile)];
        if (pa !== pb) return pa - pb;
        return earliestWarningChapterIndex(a) - earliestWarningChapterIndex(b);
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
          const progressLabel = done ? "MARKED COMPLETE" : acknowledged ? "ACKNOWLEDGED · STILL UNMARKED" : progressState === "actionable" ? "OPEN WINDOW · ACT NOW" : progressState === "available-later" ? "AVAILABLE LATER" : progressState === "missed" ? "MISSED · REVIEW RECOVERY" : progressState === "recoverable" ? "RECOVERABLE LATER" : progressState === "area-unset" ? "SET CURRENT AREA TO PLACE" : "REVIEW CUTOFF DETAILS";
          const playerNote = record.note && !isInternalProvenanceNote(record.note) ? formatPlayerText(record.note) : "";
          const nextAvailabilityText = formatPlayerText(record.nextAvailability) || "No later availability on this save.";
          const warningArea = record.warningChapterIds?.[0]
            ? guideAreas.find((area) => area.id === record.warningChapterIds?.[0])
            : undefined;
          return <article className={`missable-record record-severity-${record.severity} ${done ? "missable-done" : progressState === "missed" ? "missable-past" : record.severity === "critical" && progressState === "actionable" ? "missable-active" : ""}`} key={record.id}>
            <div className="missable-main">
              <div className="missable-top"><div className="missable-title-line"><span className="severity-icon"><AlertTriangle size={18} /></span><div><span className="eyebrow">{progressLabel}</span><h2>{formatPlayerText(record.title)}</h2><div className="missable-classifications"><span className={`wt-badge ${missableRecoveryStatus(record) === "permanent" ? "wt-badge-permanent" : "wt-badge-recoverable"}`}>{missableRecoveryStatus(record) === "permanent" ? "Permanent — Gone Forever" : "Disc 4 / Recoverable Later"}</span>{record.classification.map((classification) => <span className="classification-tag" key={classification}>{missableClassificationLabels[classification]}</span>)}</div></div></div><span className={`tag ${record.severity === "critical" ? "tag-critical" : record.severity === "high" ? "tag-high" : "tag-info"}`}>{severityLabel}</span></div>
              <p className="missable-consequence">{formatPlayerText(record.consequence)}</p>
              <div className="missable-facts">
                <div><span className="label-muted">WHEN TO ACT</span><p>{formatPlayerText(record.deadline)}</p></div>
                <div><span className="label-muted">LATER AVAILABILITY</span><p>{nextAvailabilityText}</p></div>
                <div><span className="label-muted">WHAT TO DO / RECOVERY</span><p>{formatPlayerText(record.action)} {formatPlayerText(record.recovery)}</p></div>
              </div>
              {playerNote && <p className="missable-note">{playerNote}</p>}
            </div>
            <div className="missable-action-bar">
              <label className="objective-check missable-check"><input type="checkbox" checked={done} onChange={() => onToggle(record.objectiveId)} /><span className="custom-check" aria-hidden="true"><Check size={13} /></span><span>Mark this objective complete</span></label>
              <div className="missable-action-buttons">
                {!done && <button className="missable-acknowledgement" type="button" aria-pressed={acknowledged} onClick={() => onAcknowledgeWarning(record.id)}>{acknowledged ? "Clear warning acknowledgement" : "I reviewed this warning"}</button>}
                {warningArea && <button type="button" className="missable-chapter-jump" onClick={() => onOpenChapter(warningArea.id)}>Open {warningArea.title} walkthrough <span aria-hidden="true">↗</span></button>}
              </div>
            </div>
          </article>;
        })}
        {filteredRecords.length === 0 && <div className="empty-state">{records.length === 0 ? "No missable warnings apply to your current goal, route, platform, and selected categories." : "No missable warnings match the current search and filters."}</div>}
      </section>
      {excludedRecords.length > 0 && <details className="excluded-missables"><summary>{excludedRecords.length} warning records excluded by this profile</summary><p>These records are outside the selected goal, route, platform, or custom categories. They do not count as missing progress for this profile.</p><ul>{excludedRecords.map((record) => <li key={record.id}><strong>{formatPlayerText(record.title)}</strong><span>{record.classification.map((classification) => missableClassificationLabels[classification]).join(" · ")}</span></li>)}</ul></details>}
      <section className="classification-guide">
        <div className="eyebrow">CLASSIFICATION RULE</div>
        <p><strong>Permanent loss</strong> means no normal acquisition path remains on this save. Missed items with a later shop, synthesis, or enemy drop are labeled separately.</p>
        <button className="text-action" onClick={() => { window.location.hash = "#reference"; }}>Open Reference databases <span aria-hidden="true">↗</span></button>
      </section>
    </>
  );
}

export { App };
