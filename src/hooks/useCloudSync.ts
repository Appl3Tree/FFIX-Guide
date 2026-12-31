import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import type { User } from "firebase/auth";
import {
  createDefaultLibrary,
  type ProgressLibrary,
} from "../domain/progress.ts";
import {
  progressConflictKey,
  reconcileLibraries,
  resolveProgressConflicts,
  type ProgressConflictChoice,
  type ProgressReconciliation,
} from "../domain/sync.ts";
import type { CloudProgressSnapshot } from "../domain/cloudProgress.ts";
import { CloudProgressError } from "../domain/cloudErrors.ts";
import { firebaseConfigIncomplete, firebaseEnabled } from "../lib/firebaseConfig.ts";
import {
  createLocalProgressStore,
  decideInitialSyncAction,
  rebaseAcknowledgedProgress,
  sameProgress,
  type Handoff,
  type LocalProgress,
} from "../lib/localProgressStore.ts";

export const SUITE_SSO_KEY = "ff-guides:sso";

export type SyncStatus =
  | "local"
  | "config-incomplete"
  | "signed-out"
  | "checking"
  | "synced"
  | "syncing"
  | "offline"
  | "choice-required"
  | "conflict"
  | "too-large"
  | "error";

export type InitialSyncChoice = "cloud" | "device" | "merge";

export type PendingInitialSync = {
  remote: CloudProgressSnapshot | null;
  local: ProgressLibrary;
};

export type PendingProgressConflict = {
  uid: string;
  revision: number | null;
  reconciliation: ProgressReconciliation;
  local: ProgressLibrary;
};

type ConflictOrigin = "sync" | "initial-merge";

export type CloudSyncController = {
  library: ProgressLibrary;
  setLibrary: Dispatch<SetStateAction<ProgressLibrary>>;
  canUseLocalSave: boolean;
  canPublishTelemetry: () => boolean;
  localSaveIssue: string;
  user: User | null;
  authReady: boolean;
  status: SyncStatus;
  message: string;
  initialSync: PendingInitialSync | null;
  conflict: PendingProgressConflict | null;
  signIn: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  createAccountWithEmail: (email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signOut: () => Promise<void>;
  chooseInitialSync: (choice: InitialSyncChoice) => Promise<void>;
  resolveConflicts: (choices: Record<string, ProgressConflictChoice>) => Promise<void>;
  dismissChoice: () => void;
  notifyBackupRestored: (restored: ProgressLibrary) => boolean;
  retry: () => Promise<void> | false | null;
  conflictKey: typeof progressConflictKey;
};

export function useCloudSync(): CloudSyncController;
export function useCloudSync(
  externalLibrary: ProgressLibrary,
  externalSetLibrary: Dispatch<SetStateAction<ProgressLibrary>>,
): CloudSyncController;
export function useCloudSync(
  externalLibrary?: ProgressLibrary,
  externalSetLibrary?: Dispatch<SetStateAction<ProgressLibrary>>,
): CloudSyncController {
  const managed = externalSetLibrary === undefined;
  const [store] = useState(() => createLocalProgressStore(() => window.localStorage));
  const [initial] = useState<{ save: LocalProgress; handoff: Handoff }>(() => (
    firebaseEnabled
      ? { save: { uid: null, library: createDefaultLibrary() }, handoff: "unchanged" }
      : store.open(null, false)
  ));
  const [ownedSave, setOwnedSave] = useState<LocalProgress>(initial.save);
  const [sessionId, setSessionId] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!firebaseEnabled);
  const [status, setStatus] = useState<SyncStatus>(
    firebaseEnabled ? "checking" : firebaseConfigIncomplete ? "config-incomplete" : "local",
  );
  const [message, setMessage] = useState("");
  const [localSaveIssue, setLocalSaveIssue] = useState(() => (firebaseEnabled ? "" : store.notice(initial.save)));
  const [initialSync, setInitialSync] = useState<PendingInitialSync | null>(null);
  const [conflict, setConflict] = useState<PendingProgressConflict | null>(null);

  const saveRef = useRef<LocalProgress>(
    managed ? initial.save : { uid: null, library: externalLibrary ?? initial.save.library },
  );
  const externalSetLibraryRef = useRef(externalSetLibrary);
  const userRef = useRef<User | null>(null);
  const authInitializedRef = useRef(!firebaseEnabled);
  const activeUidRef = useRef<string | null>(null);
  const canUseLocalSaveRef = useRef(!firebaseEnabled);
  const sessionIdRef = useRef(0);
  const generationRef = useRef(0);
  const busyRef = useRef(false);
  const rerunRequestedRef = useRef(false);
  const autoSyncUidRef = useRef<string | null>(null);
  const backupChoicePendingRef = useRef(false);
  const initialSyncRef = useRef<PendingInitialSync | null>(null);
  const conflictRef = useRef<PendingProgressConflict | null>(null);
  const conflictOriginRef = useRef<ConflictOrigin>("sync");
  const retryCountRef = useRef(new Map<string, number>());
  const runSyncRef = useRef<(targetUser: User) => Promise<void>>(async () => {});

  externalSetLibraryRef.current = externalSetLibrary;
  if (!managed && externalLibrary !== undefined) {
    saveRef.current = { uid: saveRef.current.uid, library: externalLibrary };
  }

  const library = managed ? ownedSave.library : (externalLibrary ?? ownedSave.library);
  const canUseLocalSave = authReady;

  const applySave = useCallback((nextSave: LocalProgress) => {
    saveRef.current = nextSave;
    if (managed) {
      setOwnedSave(nextSave);
    } else {
      externalSetLibraryRef.current?.(nextSave.library);
    }
  }, [managed]);

  const setLibrary: Dispatch<SetStateAction<ProgressLibrary>> = useCallback((action) => {
    if (!canUseLocalSaveRef.current || sessionId !== sessionIdRef.current) return;
    const current = saveRef.current;
    const nextLibrary = typeof action === "function" ? action(current.library) : action;
    if (nextLibrary === current.library) return;
    const nextSave: LocalProgress = { uid: current.uid, library: nextLibrary };
    saveRef.current = nextSave;
    if (managed) {
      setOwnedSave(nextSave);
      store.write(nextSave);
      setLocalSaveIssue(store.notice(nextSave));
    } else {
      externalSetLibraryRef.current?.(nextLibrary);
    }
  }, [managed, sessionId, store]);

  const canPublishTelemetry = useCallback(() => {
    if (!canUseLocalSaveRef.current) return false;
    return store.canPublishTelemetry(saveRef.current);
  }, [store]);

  const commitAcknowledged = useCallback((
    uid: string,
    written: CloudProgressSnapshot,
    startingLocal: ProgressLibrary,
    claimGuest: boolean,
  ) => {
    const latestLocal = saveRef.current.library;
    const rebased = rebaseAcknowledgedProgress(startingLocal, latestLocal, written.library);
    const nextSave: LocalProgress = { uid, library: rebased };
    const alreadyDurable = saveRef.current.uid === uid
      && sameProgress(latestLocal, rebased)
      && store.isActiveDurable(uid);
    const persisted = alreadyDurable ? true : store.write(nextSave, { claimGuest });
    if (!alreadyDurable || saveRef.current.library !== rebased || saveRef.current.uid !== uid) {
      applySave(nextSave);
    }
    store.saveBase(uid, { revision: written.revision, base: written.library }, persisted);
    setLocalSaveIssue(store.notice(nextSave));
  }, [applySave, store]);

  const scheduleFollowUpSync = useCallback((operationUid: string, generation: number) => {
    const currentUser = userRef.current;
    if (!currentUser) return;
    const shouldRerun = rerunRequestedRef.current;
    rerunRequestedRef.current = false;
    if (backupChoicePendingRef.current && !shouldRerun) return;
    if (shouldRerun || generation !== generationRef.current || currentUser.uid !== operationUid) {
      window.setTimeout(() => {
        if (userRef.current?.uid === currentUser.uid) void runSyncRef.current(currentUser);
      }, 0);
      return;
    }
    if (autoSyncUidRef.current === operationUid && !initialSyncRef.current && !conflictRef.current) {
      const saved = store.readBase(operationUid);
      if (saved && !sameProgress(saveRef.current.library, saved.base)) {
        window.setTimeout(() => {
          if (userRef.current?.uid === currentUser.uid) void runSyncRef.current(currentUser);
        }, 0);
      }
    }
  }, [store]);

  const runSync = useCallback(async (targetUser: User) => {
    if (!firebaseEnabled || userRef.current?.uid !== targetUser.uid) return;
    if (busyRef.current) {
      rerunRequestedRef.current = true;
      return;
    }
    const generation = generationRef.current;
    if (!navigator.onLine) {
      setStatus("offline");
      setMessage("Saved on this device. Cloud sync will retry when you reconnect.");
      return;
    }
    busyRef.current = true;
    rerunRequestedRef.current = false;
    let completed = false;
    setStatus("checking");
    setMessage("");
    try {
      const cloud = await import("../domain/cloudProgress.ts");
      const remote = await cloud.readCloudProgress(targetUser.uid);
      if (generation !== generationRef.current || userRef.current?.uid !== targetUser.uid) return;

      const stored = store.readBase(targetUser.uid);
      const currentSave = saveRef.current;
      const local = currentSave.library;
      const isOwnedByTarget = currentSave.uid === targetUser.uid;
      const claimGuest = !isOwnedByTarget;

      if (!stored || !isOwnedByTarget || backupChoicePendingRef.current) {
        const action = decideInitialSyncAction({
          local,
          remote: remote?.library ?? null,
          ownedByTarget: isOwnedByTarget,
          backupChoicePending: backupChoicePendingRef.current,
        });
        if (action === "adopt-remote" && remote) {
          commitAcknowledged(targetUser.uid, remote, local, claimGuest);
          autoSyncUidRef.current = targetUser.uid;
          completed = true;
          setStatus("synced");
          setMessage("Cloud progress loaded.");
          return;
        }
        if (action === "create-remote") {
          const created = await cloud.writeCloudProgress(targetUser.uid, null, local);
          if (generation !== generationRef.current || userRef.current?.uid !== targetUser.uid) return;
          commitAcknowledged(targetUser.uid, created, local, claimGuest);
          autoSyncUidRef.current = targetUser.uid;
          completed = true;
          setStatus("synced");
          setMessage("Cloud sync is ready.");
          return;
        }
        const pendingInitial: PendingInitialSync = { remote, local };
        initialSyncRef.current = pendingInitial;
        setInitialSync(pendingInitial);
        autoSyncUidRef.current = null;
        completed = true;
        setStatus("choice-required");
        setMessage(remote
          ? "Choose how to combine this browser and cloud progress."
          : "Choose whether to copy this browser's progress to the cloud.");
        return;
      }

      if (!remote) {
        const pendingInitial: PendingInitialSync = { remote: null, local };
        initialSyncRef.current = pendingInitial;
        setInitialSync(pendingInitial);
        autoSyncUidRef.current = null;
        completed = true;
        setStatus("choice-required");
        setMessage("The cloud copy is missing. Choose whether to recreate it from this browser.");
        return;
      }

      const reconciliation = reconcileLibraries(stored.base, local, remote.library);
      if (reconciliation.conflicts.length > 0) {
        const pendingConflict: PendingProgressConflict = {
          uid: targetUser.uid,
          revision: remote.revision,
          reconciliation,
          local,
        };
        conflictOriginRef.current = "sync";
        conflictRef.current = pendingConflict;
        setConflict(pendingConflict);
        autoSyncUidRef.current = null;
        completed = true;
        setStatus("conflict");
        setMessage(`${reconciliation.conflicts.length} progress change${reconciliation.conflicts.length === 1 ? "" : "s"} need your choice.`);
        return;
      }

      if (sameProgress(reconciliation.library, remote.library)) {
        commitAcknowledged(targetUser.uid, remote, local, false);
        autoSyncUidRef.current = targetUser.uid;
        completed = true;
        setStatus("synced");
        setMessage("Progress is up to date.");
        return;
      }

      setStatus("syncing");
      const written = await cloud.writeCloudProgress(targetUser.uid, remote.revision, reconciliation.library);
      if (generation !== generationRef.current || userRef.current?.uid !== targetUser.uid) return;
      commitAcknowledged(targetUser.uid, written, local, false);
      autoSyncUidRef.current = targetUser.uid;
      completed = true;
      setStatus("synced");
      setMessage("Progress synced.");
    } catch (error) {
      if (generation !== generationRef.current || userRef.current?.uid !== targetUser.uid) return;
      autoSyncUidRef.current = null;
      if (error instanceof CloudProgressError && error.code === "revision-conflict") {
        setStatus("checking");
        setMessage("Cloud progress changed during sync. Loading the latest copy.");
        rerunRequestedRef.current = true;
        return;
      }
      if (error instanceof CloudProgressError && error.code === "too-large") setStatus("too-large");
      else if (error instanceof CloudProgressError && error.code === "permission-denied") setStatus("error");
      else if (!navigator.onLine) setStatus("offline");
      else setStatus("error");
      if (error instanceof CloudProgressError && error.code === "unavailable") {
        const attempts = (retryCountRef.current.get(targetUser.uid) ?? 0) + 1;
        retryCountRef.current.set(targetUser.uid, attempts);
        if (attempts <= 3) {
          const delay = [1_000, 4_000, 12_000][attempts - 1];
          setMessage(`Temporary cloud issue. Retrying in ${Math.round(delay / 1000)} seconds (${attempts}/3).`);
          window.setTimeout(() => {
            if (
              generation === generationRef.current
              && userRef.current?.uid === targetUser.uid
              && !backupChoicePendingRef.current
            ) {
              void runSyncRef.current(targetUser);
            }
          }, delay);
        } else {
          setMessage(errorText(error));
        }
      } else {
        setMessage(errorText(error));
      }
    } finally {
      busyRef.current = false;
      if (completed) retryCountRef.current.delete(targetUser.uid);
      scheduleFollowUpSync(targetUser.uid, generation);
    }
  }, [commitAcknowledged, scheduleFollowUpSync, store]);

  runSyncRef.current = runSync;

  useEffect(() => {
    if (!firebaseEnabled) {
      canUseLocalSaveRef.current = true;
      setAuthReady(true);
      setStatus(firebaseConfigIncomplete ? "config-incomplete" : "local");
      return;
    }
    let active = true;
    let unsubscribe: (() => void) | undefined;

    const handleInitFailure = (nextStatus: SyncStatus, nextMessage: string) => {
      if (!active) return;
      authInitializedRef.current = true;
      activeUidRef.current = null;
      const opened = store.open(null, false);
      applySave(opened.save);
      canUseLocalSaveRef.current = true;
      setAuthReady(true);
      setLocalSaveIssue(store.notice(opened.save));
      setStatus(nextStatus);
      setMessage(nextMessage);
    };

    void import("../lib/firebase.ts").then(({ firebaseAuth }) => {
      if (!active) return;
      if (!firebaseAuth) {
        handleInitFailure("config-incomplete", "Cloud sign-in is unavailable. Your progress is still saved on this device.");
        return;
      }
      const auth = firebaseAuth;
      void import("firebase/auth").then(({ getRedirectResult, onAuthStateChanged }) => {
        if (!active) return;
        unsubscribe = onAuthStateChanged(auth, (nextUser) => {
          if (!active) return;
          const nextUid = nextUser?.uid ?? null;

          // Same-UID reauth / token refresh: preserve in-flight writes, backup restore choices, and open reviews.
          if (authInitializedRef.current && activeUidRef.current === nextUid) {
            userRef.current = nextUser;
            setUser(nextUser);
            if (
              nextUser
              && !busyRef.current
              && !backupChoicePendingRef.current
              && !initialSyncRef.current
              && !conflictRef.current
              && autoSyncUidRef.current !== nextUid
            ) {
              void runSyncRef.current(nextUser);
            }
            return;
          }

          const previousOwnedUid = saveRef.current.uid;
          authInitializedRef.current = true;
          activeUidRef.current = nextUid;
          generationRef.current += 1;
          rerunRequestedRef.current = false;
          sessionIdRef.current += 1;
          setSessionId(sessionIdRef.current);
          userRef.current = nextUser;
          autoSyncUidRef.current = null;
          backupChoicePendingRef.current = false;
          initialSyncRef.current = null;
          conflictRef.current = null;
          setUser(nextUser);
          setInitialSync(null);
          setConflict(null);

          const opened = store.open(nextUid, true, previousOwnedUid);
          applySave(opened.save);
          canUseLocalSaveRef.current = true;
          setAuthReady(true);
          setLocalSaveIssue(store.notice(opened.save));

          if (!nextUser) {
            setStatus("signed-out");
            setMessage(signedOutMessage(opened.handoff));
            return;
          }
          if (!navigator.onLine) {
            setStatus("offline");
            setMessage("Saved on this device. Cloud sync will retry when you reconnect.");
            return;
          }
          setStatus("checking");
          setMessage("");
          void runSyncRef.current(nextUser);
        });
        void getRedirectResult(auth).then((credential) => {
          if (active && credential?.user) broadcastSuiteSso(credential.user.uid);
        }).catch((error) => {
          if (active && navigator.onLine) setMessage(errorText(error));
        });
      }).catch((error) => {
        handleInitFailure("error", errorText(error));
      });
    }).catch((error) => {
      handleInitFailure("error", errorText(error));
    });
    return () => {
      active = false;
      generationRef.current += 1;
      unsubscribe?.();
    };
  }, [applySave, store]);

  useEffect(() => {
    if (!user || autoSyncUidRef.current !== user.uid || initialSync || conflict || backupChoicePendingRef.current) return;
    const timer = window.setTimeout(() => { void runSync(user); }, 750);
    return () => window.clearTimeout(timer);
  }, [library, user, initialSync, conflict, runSync]);

  useEffect(() => {
    const retryOnOnline = () => {
      const currentUser = userRef.current;
      if (currentUser && !backupChoicePendingRef.current && !initialSyncRef.current && !conflictRef.current) {
        void runSync(currentUser);
      }
    };
    window.addEventListener("online", retryOnOnline);
    return () => window.removeEventListener("online", retryOnOnline);
  }, [runSync]);

  useEffect(() => {
    if (!firebaseEnabled) return;
    let active = true;
    const handleSuiteSso = (payload: unknown) => {
      if (!active || typeof payload !== "object" || payload === null || Array.isArray(payload) || !("uid" in payload)) return;
      const incomingUid = payload.uid;
      if (incomingUid !== null && typeof incomingUid !== "string") return;
      // Treat ff-guides:sso strictly as a hint; Firebase's onAuthStateChanged observer is authoritative.
      void import("../lib/firebase.ts").then(async ({ firebaseAuth }) => {
        if (!active || !firebaseAuth) return;
        await firebaseAuth.authStateReady();
        if (!active) return;
        const current = firebaseAuth.currentUser;
        if (
          current
          && current.uid === incomingUid
          && current.uid === userRef.current?.uid
          && !backupChoicePendingRef.current
          && !initialSyncRef.current
          && !conflictRef.current
          && !busyRef.current
        ) {
          void runSync(current);
        }
      }).catch(() => {
        // Ignore transient auth check errors; Firebase's observer remains authoritative.
      });
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== SUITE_SSO_KEY || !event.newValue) return;
      try {
        handleSuiteSso(JSON.parse(event.newValue));
      } catch {
        // Ignore malformed suite notices.
      }
    };

    let channel: BroadcastChannel | undefined;
    try {
      channel = new BroadcastChannel(SUITE_SSO_KEY);
      channel.onmessage = (event) => handleSuiteSso(event.data);
    } catch {
      // BroadcastChannel is unavailable in some private/legacy contexts; storage events still run.
    }

    window.addEventListener("storage", handleStorage);
    return () => {
      active = false;
      channel?.close();
      window.removeEventListener("storage", handleStorage);
    };
  }, [runSync]);

  const signInWithGoogle = useCallback(async () => {
    setMessage("");
    try {
      const [{ firebaseAuth, googleProvider }, { signInWithPopup, signInWithRedirect }] = await Promise.all([
        import("../lib/firebase.ts"),
        import("firebase/auth"),
      ]);
      if (!firebaseAuth || !googleProvider) return;
      const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (mobile) {
        await signInWithRedirect(firebaseAuth, googleProvider);
      } else {
        try {
          const credential = await signInWithPopup(firebaseAuth, googleProvider);
          broadcastSuiteSso(credential.user.uid);
        } catch (error) {
          if (error instanceof Error && "code" in error && error.code === "auth/popup-blocked") {
            await signInWithRedirect(firebaseAuth, googleProvider);
            return;
          }
          throw error;
        }
      }
    } catch (error) {
      const friendly = errorText(error);
      setMessage(friendly);
      throw new Error(friendly);
    }
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    setMessage("");
    try {
      const [{ firebaseAuth }, { signInWithEmailAndPassword }] = await Promise.all([
        import("../lib/firebase.ts"),
        import("firebase/auth"),
      ]);
      if (!firebaseAuth) throw new Error("Firebase is not configured for this build.");
      const credential = await signInWithEmailAndPassword(firebaseAuth, email.trim(), password);
      broadcastSuiteSso(credential.user.uid);
    } catch (error) {
      const friendly = errorText(error);
      setMessage(friendly);
      throw new Error(friendly);
    }
  }, []);

  const createAccountWithEmail = useCallback(async (email: string, password: string) => {
    setMessage("");
    try {
      const [{ firebaseAuth }, { createUserWithEmailAndPassword }] = await Promise.all([
        import("../lib/firebase.ts"),
        import("firebase/auth"),
      ]);
      if (!firebaseAuth) throw new Error("Firebase is not configured for this build.");
      const credential = await createUserWithEmailAndPassword(firebaseAuth, email.trim(), password);
      broadcastSuiteSso(credential.user.uid);
    } catch (error) {
      const friendly = errorText(error);
      setMessage(friendly);
      throw new Error(friendly);
    }
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    setMessage("");
    try {
      const [{ firebaseAuth }, { sendPasswordResetEmail }] = await Promise.all([
        import("../lib/firebase.ts"),
        import("firebase/auth"),
      ]);
      if (!firebaseAuth) throw new Error("Firebase is not configured for this build.");
      await sendPasswordResetEmail(firebaseAuth, email.trim());
    } catch (error) {
      const friendly = errorText(error);
      setMessage(friendly);
      throw new Error(friendly);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    const signingOutUser = userRef.current;
    const signingOutUid = signingOutUser?.uid ?? null;
    if (!signingOutUser || !signingOutUid) return;
    try {
      const [{ firebaseAuth }, { signOut }] = await Promise.all([
        import("../lib/firebase.ts"),
        import("firebase/auth"),
      ]);
      if (!firebaseAuth || userRef.current?.uid !== signingOutUid) return;

      const ownedBySigningOutUser = saveRef.current.uid === signingOutUid;
      if (ownedBySigningOutUser) {
        const savedBefore = store.readBase(signingOutUid);
        const hasUnsyncedChanges = !savedBefore
          || !sameProgress(saveRef.current.library, savedBefore.base)
          || store.hasUnsavedMemory(signingOutUid);
        if (
          hasUnsyncedChanges
          && navigator.onLine
          && !busyRef.current
          && autoSyncUidRef.current === signingOutUid
          && !backupChoicePendingRef.current
        ) {
          await runSync(signingOutUser);
        }
        if (userRef.current?.uid !== signingOutUid) return;
        const savedAfter = store.readBase(signingOutUid);
        const cloudConfirmed = Boolean(savedAfter && sameProgress(saveRef.current.library, savedAfter.base));
        if (!cloudConfirmed) {
          if (!navigator.onLine) setStatus("offline");
          setMessage("Your latest changes haven't reached your cloud account. Reconnect and sync before signing out, or save a backup file first.");
          return;
        }
      }

      await signOut(firebaseAuth);
      broadcastSuiteSso(null);
    } catch (error) {
      setMessage(errorText(error));
    }
  }, [runSync, store]);

  const notifyBackupRestored = useCallback((restored: ProgressLibrary): boolean => {
    if (!canUseLocalSaveRef.current || sessionId !== sessionIdRef.current) return false;
    generationRef.current += 1;
    rerunRequestedRef.current = false;
    autoSyncUidRef.current = null;
    initialSyncRef.current = null;
    conflictRef.current = null;
    setConflict(null);
    setInitialSync(null);
    const currentUser = userRef.current;
    if (!currentUser) {
      backupChoicePendingRef.current = false;
      const nextSave: LocalProgress = { uid: null, library: restored };
      applySave(nextSave);
      if (managed) {
        store.write(nextSave);
        setLocalSaveIssue(store.notice(nextSave));
      }
      return true;
    }
    backupChoicePendingRef.current = true;
    const claimGuest = saveRef.current.uid !== currentUser.uid;
    const nextSave: LocalProgress = { uid: currentUser.uid, library: restored };
    applySave(nextSave);
    const persisted = managed ? store.write(nextSave, { claimGuest }) : true;
    store.saveBase(currentUser.uid, null, persisted);
    if (managed) setLocalSaveIssue(store.notice(nextSave));
    setStatus("choice-required");
    setMessage("Backup restored on this device. Choose Sync to replace or merge with your cloud copy.");
    return true;
  }, [applySave, managed, sessionId, store]);

  const saveMergedLibrary = useCallback(async (
    uid: string,
    revision: number | null,
    nextLibrary: ProgressLibrary,
    startingLocal: ProgressLibrary,
    claimGuest: boolean,
  ): Promise<boolean> => {
    if (userRef.current?.uid !== uid || busyRef.current) return false;
    const generation = generationRef.current;
    busyRef.current = true;
    rerunRequestedRef.current = false;
    try {
      setStatus("syncing");
      setMessage("");
      const { writeCloudProgress } = await import("../domain/cloudProgress.ts");
      if (generation !== generationRef.current || userRef.current?.uid !== uid) return false;
      const written = await writeCloudProgress(uid, revision, nextLibrary);
      if (generation !== generationRef.current || userRef.current?.uid !== uid) return false;
      commitAcknowledged(uid, written, startingLocal, claimGuest);
      autoSyncUidRef.current = uid;
      backupChoicePendingRef.current = false;
      setStatus("synced");
      setMessage("Progress synced.");
      return true;
    } catch (error) {
      if (generation !== generationRef.current || userRef.current?.uid !== uid) return false;
      autoSyncUidRef.current = null;
      if (error instanceof CloudProgressError && error.code === "revision-conflict") {
        initialSyncRef.current = null;
        conflictRef.current = null;
        setInitialSync(null);
        setConflict(null);
        setStatus("checking");
        setMessage("Cloud progress changed during the choice. Loading the latest copy.");
        rerunRequestedRef.current = true;
      } else {
        setStatus(
          error instanceof CloudProgressError && error.code === "too-large"
            ? "too-large"
            : !navigator.onLine ? "offline" : "error",
        );
        setMessage(errorText(error));
      }
      throw error;
    } finally {
      busyRef.current = false;
      scheduleFollowUpSync(uid, generation);
    }
  }, [commitAcknowledged, scheduleFollowUpSync]);

  const chooseInitialSync = useCallback(async (choice: InitialSyncChoice) => {
    const currentUser = userRef.current;
    const pending = initialSyncRef.current;
    if (!currentUser || !pending || busyRef.current) return;
    const generation = generationRef.current;
    const latestSave = saveRef.current;
    const latestLocal = latestSave.library;
    const claimGuest = latestSave.uid !== currentUser.uid;

    if (!sameProgress(latestLocal, pending.local)) {
      const refreshed: PendingInitialSync = { remote: pending.remote, local: latestLocal };
      initialSyncRef.current = refreshed;
      setInitialSync(refreshed);
      setStatus("choice-required");
      setMessage("Local progress changed while choosing. Review the updated browser progress and choose again.");
      return;
    }

    if (choice === "cloud") {
      if (!pending.remote) return;
      if (generation !== generationRef.current || userRef.current?.uid !== currentUser.uid) return;
      commitAcknowledged(currentUser.uid, pending.remote, latestLocal, claimGuest);
      autoSyncUidRef.current = currentUser.uid;
      backupChoicePendingRef.current = false;
      initialSyncRef.current = null;
      setInitialSync(null);
      setStatus("synced");
      setMessage("Cloud progress loaded into this browser.");
      return;
    }

    if (choice === "merge" && pending.remote) {
      const base = { ...latestLocal, profiles: [] };
      const reconciliation = reconcileLibraries(base, latestLocal, pending.remote.library);
      if (reconciliation.conflicts.length > 0) {
        const nextConflict: PendingProgressConflict = {
          uid: currentUser.uid,
          revision: pending.remote.revision,
          reconciliation,
          local: latestLocal,
        };
        conflictOriginRef.current = "initial-merge";
        conflictRef.current = nextConflict;
        initialSyncRef.current = null;
        setConflict(nextConflict);
        setInitialSync(null);
        setStatus("conflict");
        setMessage(`${reconciliation.conflicts.length} progress change${reconciliation.conflicts.length === 1 ? "" : "s"} need your choice.`);
        return;
      }
      try {
        const synced = await saveMergedLibrary(
          currentUser.uid,
          pending.remote.revision,
          reconciliation.library,
          latestLocal,
          claimGuest,
        );
        if (generation !== generationRef.current || userRef.current?.uid !== currentUser.uid) return;
        if (synced) {
          initialSyncRef.current = null;
          setInitialSync(null);
        }
      } catch {
        // saveMergedLibrary retains the latest local copy and presents its sync error.
      }
      return;
    }

    try {
      const synced = await saveMergedLibrary(
        currentUser.uid,
        pending.remote?.revision ?? null,
        latestLocal,
        latestLocal,
        claimGuest,
      );
      if (generation !== generationRef.current || userRef.current?.uid !== currentUser.uid) return;
      if (synced) {
        initialSyncRef.current = null;
        setInitialSync(null);
      }
    } catch {
      // saveMergedLibrary retains the latest local copy and presents its sync error.
    }
  }, [commitAcknowledged, saveMergedLibrary]);

  const rebuildInitialMergeComparison = useCallback((
    uid: string,
    latestRemote: CloudProgressSnapshot | null,
    reason: string,
  ) => {
    const freshLocal = saveRef.current.library;
    if (!latestRemote) {
      const pendingInitial: PendingInitialSync = { remote: null, local: freshLocal };
      conflictRef.current = null;
      initialSyncRef.current = pendingInitial;
      setConflict(null);
      setInitialSync(pendingInitial);
      setStatus("choice-required");
      setMessage("The cloud copy is missing. Choose whether to recreate it from this browser.");
      return;
    }
    const rebuilt = reconcileLibraries({ ...freshLocal, profiles: [] }, freshLocal, latestRemote.library);
    if (rebuilt.conflicts.length > 0) {
      const nextConflict: PendingProgressConflict = {
        uid,
        revision: latestRemote.revision,
        reconciliation: rebuilt,
        local: freshLocal,
      };
      conflictOriginRef.current = "initial-merge";
      conflictRef.current = nextConflict;
      initialSyncRef.current = null;
      setInitialSync(null);
      setConflict(nextConflict);
      setStatus("conflict");
      setMessage(`${reason} Review the updated conflicts.`);
      return;
    }
    const pendingInitial: PendingInitialSync = { remote: latestRemote, local: freshLocal };
    conflictRef.current = null;
    initialSyncRef.current = pendingInitial;
    setConflict(null);
    setInitialSync(pendingInitial);
    setStatus("choice-required");
    setMessage(`${reason} No overlapping conflicts remain; confirm how you want to sync.`);
  }, []);

  const resolveConflicts = useCallback(async (choices: Record<string, ProgressConflictChoice>) => {
    const currentUser = userRef.current;
    const pending = conflictRef.current;
    if (!currentUser || !pending || pending.uid !== currentUser.uid || busyRef.current) return;
    const generation = generationRef.current;
    const origin = conflictOriginRef.current;
    const latestSave = saveRef.current;
    const claimGuest = latestSave.uid !== currentUser.uid;
    const localChangedBeforeRead = !sameProgress(latestSave.library, pending.local);

    if (localChangedBeforeRead) {
      conflictRef.current = null;
      setConflict(null);
      autoSyncUidRef.current = null;
      if (!navigator.onLine) {
        setStatus("offline");
        setMessage("Local progress changed while offline. Reconnect to reload the latest comparison.");
        return;
      }
      if (origin === "sync") {
        setStatus("checking");
        setMessage("Local progress changed during review. Reloading the latest comparison.");
        void runSync(currentUser);
        return;
      }
      busyRef.current = true;
      rerunRequestedRef.current = false;
      setStatus("checking");
      setMessage("Local progress changed during review. Rebuilding the latest comparison.");
      try {
        const { readCloudProgress } = await import("../domain/cloudProgress.ts");
        if (generation !== generationRef.current || userRef.current?.uid !== currentUser.uid) return;
        const latest = await readCloudProgress(currentUser.uid);
        if (generation !== generationRef.current || userRef.current?.uid !== currentUser.uid) return;
        rebuildInitialMergeComparison(currentUser.uid, latest, "Local progress changed during review.");
      } catch (error) {
        if (generation !== generationRef.current || userRef.current?.uid !== currentUser.uid) return;
        setStatus(!navigator.onLine ? "offline" : "error");
        setMessage(errorText(error));
      } finally {
        busyRef.current = false;
        scheduleFollowUpSync(currentUser.uid, generation);
      }
      return;
    }

    const resolved = resolveProgressConflicts(pending.reconciliation.library, pending.reconciliation.conflicts, choices);
    busyRef.current = true;
    rerunRequestedRef.current = false;
    setStatus("syncing");
    setMessage("");
    conflictRef.current = null;
    setConflict(null);
    try {
      const { readCloudProgress, writeCloudProgress } = await import("../domain/cloudProgress.ts");
      if (generation !== generationRef.current || userRef.current?.uid !== currentUser.uid) return;
      const latest = await readCloudProgress(currentUser.uid);
      if (generation !== generationRef.current || userRef.current?.uid !== currentUser.uid) return;

      const remoteChanged = !latest || latest.revision !== pending.revision;
      const localChangedDuringRead = !sameProgress(saveRef.current.library, pending.local);
      if (remoteChanged || localChangedDuringRead) {
        autoSyncUidRef.current = null;
        const reason = remoteChanged
          ? "Cloud progress changed during review."
          : "Local progress changed during review.";
        if (origin === "initial-merge" && latest) {
          rebuildInitialMergeComparison(currentUser.uid, latest, reason);
        } else {
          setStatus("checking");
          setMessage(`${reason} Loading the latest comparison.`);
          rerunRequestedRef.current = true;
        }
        return;
      }

      const written = await writeCloudProgress(currentUser.uid, latest.revision, resolved);
      if (generation !== generationRef.current || userRef.current?.uid !== currentUser.uid) return;
      commitAcknowledged(currentUser.uid, written, pending.local, claimGuest);
      autoSyncUidRef.current = currentUser.uid;
      backupChoicePendingRef.current = false;
      setStatus("synced");
      setMessage("Your conflict choices were synced.");
    } catch (error) {
      if (generation !== generationRef.current || userRef.current?.uid !== currentUser.uid) return;
      autoSyncUidRef.current = null;
      if (error instanceof CloudProgressError && error.code === "revision-conflict") {
        setStatus("checking");
        setMessage("Cloud progress changed during review. Loading the latest copy.");
        rerunRequestedRef.current = true;
      } else {
        if (sameProgress(saveRef.current.library, pending.local)) {
          conflictRef.current = pending;
          setConflict(pending);
        }
        setStatus(
          error instanceof CloudProgressError && error.code === "too-large"
            ? "too-large"
            : !navigator.onLine ? "offline" : "error",
        );
        setMessage(errorText(error));
      }
    } finally {
      busyRef.current = false;
      scheduleFollowUpSync(currentUser.uid, generation);
    }
  }, [commitAcknowledged, rebuildInitialMergeComparison, runSync, scheduleFollowUpSync]);

  const dismissChoice = useCallback(() => {
    initialSyncRef.current = null;
    conflictRef.current = null;
    setInitialSync(null);
    setConflict(null);
    autoSyncUidRef.current = null;
    setStatus("choice-required");
    setMessage("Progress remains local until you choose how to sync it.");
  }, []);

  const retry = useCallback(() => {
    const currentUser = userRef.current;
    return currentUser ? runSync(currentUser) : null;
  }, [runSync]);

  return {
    library,
    setLibrary,
    canUseLocalSave,
    canPublishTelemetry,
    localSaveIssue,
    user,
    authReady,
    status,
    message,
    initialSync,
    conflict,
    signIn: signInWithGoogle,
    signInWithGoogle,
    signInWithEmail,
    createAccountWithEmail,
    resetPassword,
    signOut: signOutUser,
    chooseInitialSync,
    resolveConflicts,
    dismissChoice,
    notifyBackupRestored,
    retry,
    conflictKey: progressConflictKey,
  };
}

function signedOutMessage(handoff: Handoff): string {
  if (handoff === "parked") {
    return "Signed out. Unsynced changes were stored privately for your account until you sign back in.";
  }
  if (handoff === "protected") {
    return "Signed out. Unsynced changes remain protected privately in browser storage until that account signs back in.";
  }
  if (handoff === "reset") {
    return "Signed out. This browser was reset to a clean guest session.";
  }
  return "Progress remains saved on this device.";
}

function broadcastSuiteSso(uid: string | null) {
  const payload = { uid, updatedAt: Date.now() };
  try {
    localStorage.setItem(SUITE_SSO_KEY, JSON.stringify(payload));
  } catch {
    // Storage may be unavailable even when BroadcastChannel works.
  }
  try {
    const channel = new BroadcastChannel(SUITE_SSO_KEY);
    try {
      channel.postMessage(payload);
    } finally {
      channel.close();
    }
  } catch {
    // BroadcastChannel is unavailable in some contexts.
  }
}

function errorText(error: unknown) {
  if (error instanceof CloudProgressError) {
    switch (error.code) {
      case "permission-denied": return "Your account couldn't access the cloud save. Check that you're signed in to the right account.";
      case "invalid-data": return "The cloud copy couldn't be read. Your progress on this device hasn't been replaced.";
      case "too-large": return "Your progress is too large to sync. You can still save a backup file from this device.";
      case "revision-conflict": return "Your progress changed on another device. Review the latest copy before syncing.";
      case "not-configured": return "Cloud sign-in is unavailable. You can still use this guide on this device.";
      case "unavailable": return "Cloud sync couldn't finish. Check your connection and try again.";
    }
  }
  if (error instanceof Error && "code" in error && typeof error.code === "string") {
    if (error.code === "auth/popup-closed-by-user") return "Google sign-in was canceled.";
    if (error.code === "auth/unauthorized-domain") return "Sign-in isn't available from this address. Open the guide from FF Guides and try again.";
    if (error.code === "auth/invalid-credential" || error.code === "auth/wrong-password" || error.code === "auth/user-not-found") {
      return "Email or password did not match an existing account.";
    }
    if (error.code === "auth/email-already-in-use") return "An account with that email already exists. Switch to Use existing to sign in.";
    if (error.code === "auth/weak-password") return "Password must be at least 6 characters.";
    if (error.code === "auth/invalid-email") return "Enter a valid email address.";
    if (error.code === "auth/too-many-requests") return "Too many attempts. Wait a moment and try again.";
    if (error.code === "permission-denied") return "Your account couldn't access the cloud save. Check that you're signed in to the right account.";
  }
  return "Cloud sync or sign-in couldn't finish. Check your connection and try again.";
}
