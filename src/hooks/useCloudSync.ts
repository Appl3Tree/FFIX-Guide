import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import type { User } from "firebase/auth";
import {
  normalizeLibrary,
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
import { validateProgressLibrary } from "../domain/cloudLibrary.ts";
import { firebaseConfigIncomplete, firebaseEnabled } from "../lib/firebaseConfig.ts";

const SYNC_STORAGE_PREFIX = "FFIX-Guide.sync.v1.";
const LOCAL_OWNER_KEY = "FFIX-Guide.localOwnerUid";

export type SyncStatus = "local" | "config-incomplete" | "signed-out" | "checking" | "synced" | "syncing" | "offline" | "choice-required" | "conflict" | "too-large" | "error";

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

type StoredSyncState = {
  uid: string;
  revision: number;
  base: ProgressLibrary;
};

export function useCloudSync(library: ProgressLibrary, setLibrary: Dispatch<SetStateAction<ProgressLibrary>>) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!firebaseEnabled);
  const [status, setStatus] = useState<SyncStatus>(firebaseEnabled ? "checking" : firebaseConfigIncomplete ? "config-incomplete" : "local");
  const [message, setMessage] = useState("");
  const [initialSync, setInitialSync] = useState<PendingInitialSync | null>(null);
  const [conflict, setConflict] = useState<PendingProgressConflict | null>(null);
  const libraryRef = useRef(library);
  const setLibraryRef = useRef(setLibrary);
  const userRef = useRef<User | null>(null);
  const generationRef = useRef(0);
  const busyRef = useRef(false);
  const autoSyncUidRef = useRef<string | null>(null);
  const retryCountRef = useRef(new Map<string, number>());

  libraryRef.current = library;
  setLibraryRef.current = setLibrary;
  userRef.current = user;

  const runSync = useCallback(async (targetUser: User) => {
    if (busyRef.current || !firebaseEnabled) return;
    const generation = generationRef.current;
    if (!navigator.onLine) {
      setStatus("offline");
      setMessage("Saved on this device. Cloud sync will retry when you reconnect.");
      return;
    }
    busyRef.current = true;
    let completed = false;
    setStatus("checking");
    setMessage("");
    try {
      const cloud = await import("../domain/cloudProgress.ts");
      const [remote, stored, localOwnerUid] = await Promise.all([
        cloud.readCloudProgress(targetUser.uid),
        readStoredSyncState(targetUser.uid),
        readLocalOwnerUid(),
      ]);
      if (generation !== generationRef.current || userRef.current?.uid !== targetUser.uid) return;
      const local = libraryRef.current;
      const accountChanged = Boolean(localOwnerUid && localOwnerUid !== targetUser.uid);

      if (!stored || accountChanged) {
        if (remote && (!hasProgress(local) || sameProgress(local, remote.library))) {
          setLibraryRef.current(remote.library);
          saveSyncState(targetUser.uid, remote.revision, remote.library);
          saveLocalOwnerUid(targetUser.uid);
          autoSyncUidRef.current = targetUser.uid;
          completed = true;
          setStatus("synced");
          setMessage("Cloud progress loaded.");
          return;
        }
        if (!remote && !hasProgress(local)) {
          const created = await cloud.writeCloudProgress(targetUser.uid, null, local);
          if (generation !== generationRef.current || userRef.current?.uid !== targetUser.uid) return;
          saveSyncState(targetUser.uid, created.revision, created.library);
          saveLocalOwnerUid(targetUser.uid);
          autoSyncUidRef.current = targetUser.uid;
          completed = true;
          setStatus("synced");
          setMessage("Cloud sync is ready.");
          return;
        }
        setInitialSync({ remote, local });
        autoSyncUidRef.current = null;
        completed = true;
        setStatus("choice-required");
        setMessage(remote ? "Choose how to combine this browser and cloud progress." : "Choose whether to copy this browser's progress to the cloud.");
        return;
      }

      if (!remote) {
        setInitialSync({ remote: null, local });
        autoSyncUidRef.current = null;
        completed = true;
        setStatus("choice-required");
        setMessage("The cloud copy is missing. Choose whether to recreate it from this browser.");
        return;
      }

      const reconciliation = reconcileLibraries(stored.base, local, remote.library);
      if (reconciliation.conflicts.length > 0) {
        setConflict({ uid: targetUser.uid, revision: remote.revision, reconciliation, local });
        autoSyncUidRef.current = null;
        completed = true;
        setStatus("conflict");
        setMessage(`${reconciliation.conflicts.length} progress change${reconciliation.conflicts.length === 1 ? "" : "s"} need your choice.`);
        return;
      }

      if (sameProgress(reconciliation.library, remote.library)) {
        if (!sameProgress(local, reconciliation.library)) setLibraryRef.current(reconciliation.library);
        saveSyncState(targetUser.uid, remote.revision, remote.library);
        saveLocalOwnerUid(targetUser.uid);
        autoSyncUidRef.current = targetUser.uid;
        completed = true;
        setStatus("synced");
        setMessage("Progress is up to date.");
        return;
      }

      setStatus("syncing");
      const startingLocal = stableSerialize(local);
      const written = await cloud.writeCloudProgress(targetUser.uid, remote.revision, reconciliation.library);
      if (generation !== generationRef.current || userRef.current?.uid !== targetUser.uid) return;
      saveSyncState(targetUser.uid, written.revision, written.library);
      saveLocalOwnerUid(targetUser.uid);
      if (stableSerialize(libraryRef.current) === startingLocal) setLibraryRef.current(reconciliation.library);
      autoSyncUidRef.current = targetUser.uid;
      completed = true;
      setStatus("synced");
      setMessage("Progress synced.");
    } catch (error) {
      if (generation !== generationRef.current) return;
      autoSyncUidRef.current = null;
      if (error instanceof CloudProgressError && error.code === "revision-conflict") {
        setStatus("checking");
        setMessage("Cloud progress changed during sync. Loading the latest copy.");
        window.setTimeout(() => { void runSync(targetUser); }, 0);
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
            if (userRef.current?.uid === targetUser.uid) void runSync(targetUser);
          }, delay);
        } else {
          setMessage(errorText(error));
        }
      } else setMessage(errorText(error));
    } finally {
      busyRef.current = false;
      if (completed) retryCountRef.current.delete(targetUser.uid);
      const latestUser = userRef.current;
      if (latestUser && (generation !== generationRef.current || latestUser.uid !== targetUser.uid)) {
        window.setTimeout(() => { void runSync(latestUser); }, 0);
      } else if (latestUser?.uid === targetUser.uid && autoSyncUidRef.current === targetUser.uid) {
        const saved = readStoredSyncState(targetUser.uid);
        if (saved && !sameProgress(libraryRef.current, saved.base)) {
          window.setTimeout(() => { void runSync(latestUser); }, 0);
        }
      }
    }
  }, []);

  useEffect(() => {
    if (!firebaseEnabled) {
      setAuthReady(true);
      setStatus(firebaseConfigIncomplete ? "config-incomplete" : "local");
      return;
    }
    let active = true;
    let unsubscribe: (() => void) | undefined;
    void import("../lib/firebase.ts").then(({ firebaseAuth }) => {
      if (!active) return;
      if (!firebaseAuth) {
        setAuthReady(true);
        setStatus("config-incomplete");
        setMessage("Firebase could not initialize. Progress remains saved on this device.");
        return;
      }
      const auth = firebaseAuth;
      void import("firebase/auth").then(({ getRedirectResult, onAuthStateChanged }) => {
        if (!active) return;
        unsubscribe = onAuthStateChanged(auth, (nextUser) => {
          generationRef.current += 1;
          userRef.current = nextUser;
          autoSyncUidRef.current = null;
          setUser(nextUser);
          setAuthReady(true);
          setInitialSync(null);
          setConflict(null);
          if (!nextUser) {
            setStatus("signed-out");
            setMessage("Progress remains saved on this device.");
            return;
          }
          setStatus("checking");
          void runSync(nextUser);
        });
        void getRedirectResult(auth).catch((error) => {
          if (active) setMessage(errorText(error));
        });
      }).catch((error) => {
        if (active) {
          setAuthReady(true);
          setStatus("error");
          setMessage(errorText(error));
        }
      });
    }).catch((error) => {
      if (active) {
        setAuthReady(true);
        setStatus("error");
        setMessage(errorText(error));
      }
    });
    return () => {
      active = false;
      generationRef.current += 1;
      unsubscribe?.();
    };
  }, [runSync]);

  useEffect(() => {
    if (!user || autoSyncUidRef.current !== user.uid || initialSync || conflict) return;
    const timer = window.setTimeout(() => { void runSync(user); }, 750);
    return () => window.clearTimeout(timer);
  }, [library, user, initialSync, conflict, runSync]);

  useEffect(() => {
    const retry = () => {
      const currentUser = userRef.current;
      if (currentUser) void runSync(currentUser);
    };
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, [runSync]);

  const signInWithGoogle = useCallback(async () => {
    setMessage("");
    try {
      const [{ firebaseAuth, googleProvider, persistFirebaseAuthSession }, { signInWithPopup, signInWithRedirect }] = await Promise.all([
        import("../lib/firebase.ts"),
        import("firebase/auth"),
      ]);
      if (!firebaseAuth || !googleProvider) return;
      await persistFirebaseAuthSession();
      const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (mobile) {
        await signInWithRedirect(firebaseAuth, googleProvider);
      } else {
        try {
          await signInWithPopup(firebaseAuth, googleProvider);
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
      const [{ firebaseAuth, persistFirebaseAuthSession }, { signInWithEmailAndPassword }] = await Promise.all([
        import("../lib/firebase.ts"),
        import("firebase/auth"),
      ]);
      if (!firebaseAuth) throw new Error("Firebase is not configured for this build.");
      await persistFirebaseAuthSession();
      await signInWithEmailAndPassword(firebaseAuth, email.trim(), password);
    } catch (error) {
      const friendly = errorText(error);
      setMessage(friendly);
      throw new Error(friendly);
    }
  }, []);

  const createAccountWithEmail = useCallback(async (email: string, password: string) => {
    setMessage("");
    try {
      const [{ firebaseAuth, persistFirebaseAuthSession }, { createUserWithEmailAndPassword }] = await Promise.all([
        import("../lib/firebase.ts"),
        import("firebase/auth"),
      ]);
      if (!firebaseAuth) throw new Error("Firebase is not configured for this build.");
      await persistFirebaseAuthSession();
      await createUserWithEmailAndPassword(firebaseAuth, email.trim(), password);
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
    try {
      const [{ firebaseAuth }, { signOut }] = await Promise.all([
        import("../lib/firebase.ts"),
        import("firebase/auth"),
      ]);
      if (!firebaseAuth) return;
      await signOut(firebaseAuth);
    } catch (error) {
      setMessage(errorText(error));
    }
  }, []);

  const saveMergedLibrary = useCallback(async (uid: string, revision: number | null, nextLibrary: ProgressLibrary) => {
    if (!user || user.uid !== uid || userRef.current?.uid !== uid || busyRef.current) return;
    busyRef.current = true;
    try {
      setStatus("syncing");
      const { writeCloudProgress } = await import("../domain/cloudProgress.ts");
      const written = await writeCloudProgress(uid, revision, nextLibrary);
      if (userRef.current?.uid !== uid) return;
      setLibrary(nextLibrary);
      saveSyncState(uid, written.revision, written.library);
      saveLocalOwnerUid(uid);
      autoSyncUidRef.current = uid;
      setStatus("synced");
      setMessage("Progress synced.");
    } catch (error) {
      if (userRef.current?.uid !== uid) return;
      autoSyncUidRef.current = null;
      if (error instanceof CloudProgressError && error.code === "revision-conflict") {
        setInitialSync(null);
        setConflict(null);
        setStatus("checking");
        setMessage("Cloud progress changed during the choice. Loading the latest copy.");
        window.setTimeout(() => {
          const currentUser = userRef.current;
          if (currentUser) void runSync(currentUser);
        }, 0);
      } else {
        setLibrary(nextLibrary);
        setStatus(error instanceof CloudProgressError && error.code === "too-large" ? "too-large" : "error");
        setMessage(errorText(error));
      }
      throw error;
    } finally {
      busyRef.current = false;
      const currentUser = userRef.current;
      const saved = readStoredSyncState(uid);
      if (currentUser && currentUser.uid !== uid) {
        window.setTimeout(() => { void runSync(currentUser); }, 0);
      } else if (currentUser?.uid === uid && autoSyncUidRef.current === uid && saved && !sameProgress(libraryRef.current, saved.base)) {
        window.setTimeout(() => { void runSync(currentUser); }, 0);
      }
    }
  }, [runSync, setLibrary, user]);

  const chooseInitialSync = useCallback(async (choice: InitialSyncChoice) => {
    if (!user || userRef.current?.uid !== user.uid || !initialSync) return;
    if (choice === "cloud") {
      if (!initialSync.remote) return;
      setLibrary(initialSync.remote.library);
      saveSyncState(user.uid, initialSync.remote.revision, initialSync.remote.library);
      saveLocalOwnerUid(user.uid);
      autoSyncUidRef.current = user.uid;
      setInitialSync(null);
      setStatus("synced");
      setMessage("Cloud progress loaded into this browser.");
      return;
    }
    if (choice === "merge" && initialSync.remote) {
      const base = { ...initialSync.local, profiles: [] };
      const reconciliation = reconcileLibraries(base, initialSync.local, initialSync.remote.library);
      if (reconciliation.conflicts.length > 0) {
        setConflict({ uid: user.uid, revision: initialSync.remote.revision, reconciliation, local: initialSync.local });
        setInitialSync(null);
        setStatus("conflict");
        setMessage(`${reconciliation.conflicts.length} progress change${reconciliation.conflicts.length === 1 ? "" : "s"} need your choice.`);
        return;
      }
      try {
        await saveMergedLibrary(user.uid, initialSync.remote.revision, reconciliation.library);
        setInitialSync(null);
      } catch {
        // saveMergedLibrary retains the local copy and presents its sync error.
      }
      return;
    }
    try {
      await saveMergedLibrary(user.uid, initialSync.remote?.revision ?? null, initialSync.local);
      setInitialSync(null);
    } catch (error) {
      setStatus(error instanceof CloudProgressError && error.code === "too-large" ? "too-large" : "error");
      setMessage(errorText(error));
    }
  }, [initialSync, saveMergedLibrary, setLibrary, user]);

  const resolveConflicts = useCallback(async (choices: Record<string, ProgressConflictChoice>) => {
    if (!user || userRef.current?.uid !== user.uid || !conflict || conflict.uid !== user.uid || busyRef.current) return;
    const resolved = resolveProgressConflicts(conflict.reconciliation.library, conflict.reconciliation.conflicts, choices);
    busyRef.current = true;
    setStatus("syncing");
    setConflict(null);
    try {
      const { readCloudProgress, writeCloudProgress } = await import("../domain/cloudProgress.ts");
      const latest = await readCloudProgress(user.uid);
      if (userRef.current?.uid !== user.uid) return;
      if (!latest || latest.revision !== conflict.revision) {
        autoSyncUidRef.current = null;
        setStatus("checking");
        setMessage("Cloud progress changed during review. Loading the latest copy.");
        window.setTimeout(() => { void runSync(user); }, 0);
        return;
      }
      const written = await writeCloudProgress(user.uid, latest.revision, resolved);
      if (userRef.current?.uid !== user.uid) return;
      setLibrary(resolved);
      saveSyncState(user.uid, written.revision, written.library);
      saveLocalOwnerUid(user.uid);
      autoSyncUidRef.current = user.uid;
      setStatus("synced");
      setMessage("Your conflict choices were synced.");
    } catch (error) {
      if (userRef.current?.uid !== user.uid) return;
      autoSyncUidRef.current = null;
      if (!(error instanceof CloudProgressError && error.code === "revision-conflict")) setLibrary(resolved);
      setStatus(error instanceof CloudProgressError && error.code === "too-large" ? "too-large" : "error");
      setMessage(errorText(error));
      if (error instanceof CloudProgressError && error.code === "revision-conflict") {
        setStatus("checking");
        window.setTimeout(() => { void runSync(user); }, 0);
      }
    } finally {
      busyRef.current = false;
      const currentUser = userRef.current;
      const saved = readStoredSyncState(user.uid);
      if (currentUser && currentUser.uid !== user.uid) {
        window.setTimeout(() => { void runSync(currentUser); }, 0);
      } else if (currentUser?.uid === user.uid && autoSyncUidRef.current === user.uid && saved && !sameProgress(libraryRef.current, saved.base)) {
        window.setTimeout(() => { void runSync(currentUser); }, 0);
      }
    }
  }, [conflict, runSync, setLibrary, user]);

  const dismissChoice = useCallback(() => {
    setInitialSync(null);
    setConflict(null);
    autoSyncUidRef.current = null;
    setStatus("choice-required");
    setMessage("Progress remains local until you choose how to sync it.");
  }, []);

  return {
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
    retry: () => user && runSync(user),
    conflictKey: progressConflictKey,
  };
}

function readStoredSyncState(uid: string): StoredSyncState | null {
  try {
    const raw = localStorage.getItem(`${SYNC_STORAGE_PREFIX}${uid}`);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value) || value.uid !== uid || typeof value.revision !== "number" || !Number.isInteger(value.revision)) return null;
    return { uid, revision: value.revision, base: validateProgressLibrary(value.base) };
  } catch {
    return null;
  }
}

function saveSyncState(uid: string, revision: number, base: ProgressLibrary) {
  localStorage.setItem(`${SYNC_STORAGE_PREFIX}${uid}`, JSON.stringify({ uid, revision, base }));
}

function readLocalOwnerUid() {
  try {
    return localStorage.getItem(LOCAL_OWNER_KEY);
  } catch {
    return null;
  }
}

function saveLocalOwnerUid(uid: string) {
  localStorage.setItem(LOCAL_OWNER_KEY, uid);
}

function hasProgress(library: ProgressLibrary) {
  if (library.profiles.length !== 1 || library.selectedProfileId !== library.profiles[0]?.id) return true;
  return library.profiles.some((profile) => profile.name !== "First playthrough"
    || profile.goal !== "comprehensive"
    || profile.route !== "standard"
    || profile.platform !== "unselected"
    || profile.currentAreaId !== null
    || profile.playtimeSeconds !== null
    || Object.keys(profile.routeCheckpointTimes).length > 0
    || Object.keys(profile.acknowledgedWarnings).length > 0
    || Object.keys(profile.marks).length > 0);
}

function sameProgress(a: ProgressLibrary, b: ProgressLibrary) {
  const left = normalizeLibrary({ ...a, deviceId: "device-compare" });
  const right = normalizeLibrary({ ...b, deviceId: "device-compare" });
  return stableSerialize(left) === stableSerialize(right);
}

function stableSerialize(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableSerialize).join(",")}]`;
  if (isRecord(value)) {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableSerialize(value[key])}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function errorText(error: unknown) {
  if (error instanceof CloudProgressError) {
    if (error.code === "permission-denied") return "Cloud access was denied. Check the Firebase Authentication setup and Firestore rules.";
    return error.message;
  }
  if (error instanceof Error && "code" in error && typeof error.code === "string") {
    if (error.code === "auth/popup-closed-by-user") return "Google sign-in was canceled.";
    if (error.code === "auth/unauthorized-domain") return "This site is not enabled as an authorized Firebase sign-in domain.";
    if (error.code === "auth/invalid-credential" || error.code === "auth/wrong-password" || error.code === "auth/user-not-found") {
      return "Email or password did not match an existing account.";
    }
    if (error.code === "auth/email-already-in-use") return "An account with that email already exists. Switch to Use existing to sign in.";
    if (error.code === "auth/weak-password") return "Password must be at least 6 characters.";
    if (error.code === "auth/invalid-email") return "Enter a valid email address.";
    if (error.code === "auth/too-many-requests") return "Too many attempts. Wait a moment and try again.";
    if (error.code === "permission-denied") return "Cloud access was denied. Check the deployed Firestore rules.";
  }
  return error instanceof Error
    ? error.message.replace(/^Firebase:\s*/i, "").replace(/\s*\(auth\/[^)]+\)\.?$/i, "").trim()
    : "Cloud sync could not complete.";
}
