import { FirebaseError, getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { browserLocalPersistence, browserPopupRedirectResolver, connectAuthEmulator, getAuth, GoogleAuthProvider, initializeAuth, setPersistence, type Auth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore, type Firestore } from "firebase/firestore";
import { firebaseConfig, firebaseEnabled, firebaseEmulatorsEnabled } from "./firebaseConfig.ts";

const EMULATORS_CONNECTED = Symbol.for("ffix-guide.firebaseEmulatorsConnected");

let app: FirebaseApp | null = null;
if (firebaseEnabled) {
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
}

function initializeSuiteAuth(firebaseApp: FirebaseApp): Auth {
  try {
    return initializeAuth(firebaseApp, {
      persistence: browserLocalPersistence,
      popupRedirectResolver: browserPopupRedirectResolver,
    });
  } catch (error) {
    if (error instanceof FirebaseError && error.code === "auth/already-initialized") {
      const auth = getAuth(firebaseApp);
      void setPersistence(auth, browserLocalPersistence).catch(() => {
        // Ignore persistence fallback errors when browser storage is restricted.
      });
      return auth;
    }
    throw error;
  }
}

export const firebaseAuth: Auth | null = app ? initializeSuiteAuth(app) : null;
export const firestore: Firestore | null = app ? getFirestore(app) : null;
export const googleProvider = app ? new GoogleAuthProvider() : null;
if (googleProvider) {
  googleProvider.setCustomParameters({ prompt: "select_account" });
}

if (firebaseEmulatorsEnabled && app && firebaseAuth && firestore) {
  const flaggedApp = app as unknown as Record<symbol, boolean>;
  if (!flaggedApp[EMULATORS_CONNECTED]) {
    flaggedApp[EMULATORS_CONNECTED] = true;
    connectAuthEmulator(firebaseAuth, "http://127.0.0.1:9099", { disableWarnings: true });
    connectFirestoreEmulator(firestore, "127.0.0.1", 8080);
  }
}
