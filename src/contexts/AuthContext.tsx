import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isFirebaseConfigured,
  OperationType,
} from '../lib/firebase';
import { FIELD_LIMITS, trimToLimit, type CurrencyCode } from '../lib/validation';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  company?: string;
  country?: string;
  whatsappNumber?: string;
  preferredCurrency: CurrencyCode;
  createdAt?: Timestamp | Date | string;
  updatedAt?: Timestamp | Date | string;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  isConfigured: boolean;
  signInWithGoogle: () => Promise<boolean>;
  signOut: () => Promise<void>;
  updateProfileFields: (updates: {
    displayName: string;
    company?: string;
    country?: string;
    whatsappNumber?: string;
    preferredCurrency: CurrencyCode;
  }) => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const loadOrCreateProfile = useCallback(async (firebaseUser: User) => {
    const profilePath = `users/${firebaseUser.uid}`;
    const profileRef = doc(db, 'users', firebaseUser.uid);
    try {
      const snap = await getDoc(profileRef);
      if (snap.exists()) {
        setProfile(snap.data() as UserProfile);
        return;
      }

      if (!firebaseUser.email || !firebaseUser.emailVerified) {
        setProfile({
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || 'Customer',
          email: firebaseUser.email || '',
          photoURL: firebaseUser.photoURL || undefined,
          preferredCurrency: 'USD',
        });
        return;
      }

      const initialProfile = {
        uid: firebaseUser.uid,
        displayName: trimToLimit(firebaseUser.displayName || 'MONTRILOGE Customer', FIELD_LIMITS.displayName),
        email: trimToLimit(firebaseUser.email, FIELD_LIMITS.email),
        ...(firebaseUser.photoURL
          ? { photoURL: trimToLimit(firebaseUser.photoURL, FIELD_LIMITS.photoURL) }
          : {}),
        preferredCurrency: 'USD' as CurrencyCode,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await setDoc(profileRef, initialProfile);
      const created = await getDoc(profileRef);
      if (created.exists()) {
        setProfile(created.data() as UserProfile);
      }
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.GET, profilePath);
      } catch {
        // Keep auth usable even if profile fetch hits a transient rule/network issue.
        setProfile({
          uid: firebaseUser.uid,
          displayName: firebaseUser.displayName || 'Customer',
          email: firebaseUser.email || '',
          photoURL: firebaseUser.photoURL || undefined,
          preferredCurrency: 'USD',
        });
      }
    }
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setAuthReady(true);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        await loadOrCreateProfile(firebaseUser);
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, [loadOrCreateProfile]);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    if (!isFirebaseConfigured) {
      setAuthError('Firebase authentication is not configured in this environment.');
      return false;
    }
    setAuthLoading(true);
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await loadOrCreateProfile(result.user);
      return true;
    } catch (error) {
      const code = (error as { code?: string })?.code;
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in popup was closed before completing.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Browser blocked the sign-in popup. Please allow popups and try again.');
      } else {
        setAuthError('Unable to sign in with Google right now. Please try again.');
      }
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, [loadOrCreateProfile]);

  const signOut = useCallback(async () => {
    setAuthError(null);
    await firebaseSignOut(auth);
    setProfile(null);
  }, []);

  const updateProfileFields = useCallback(
    async (updates: {
      displayName: string;
      company?: string;
      country?: string;
      whatsappNumber?: string;
      preferredCurrency: CurrencyCode;
    }) => {
      if (!user) throw new Error('You must be signed in to update your profile.');
      const ref = doc(db, 'users', user.uid);
      const path = `users/${user.uid}`;
      const payload: Record<string, unknown> = {
        displayName: trimToLimit(updates.displayName || user.displayName || 'Customer', FIELD_LIMITS.displayName),
        preferredCurrency: updates.preferredCurrency,
        updatedAt: serverTimestamp(),
      };
      if (updates.company !== undefined) {
        payload.company = trimToLimit(updates.company, FIELD_LIMITS.company);
      }
      if (updates.country !== undefined) {
        payload.country = trimToLimit(updates.country, FIELD_LIMITS.country);
      }
      if (updates.whatsappNumber !== undefined) {
        payload.whatsappNumber = trimToLimit(updates.whatsappNumber, FIELD_LIMITS.whatsappNumber);
      }
      try {
        await updateDoc(ref, payload);
        const refreshed = await getDoc(ref);
        if (refreshed.exists()) {
          setProfile(refreshed.data() as UserProfile);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        authLoading,
        authError,
        isConfigured: isFirebaseConfigured,
        signInWithGoogle,
        signOut,
        updateProfileFields,
        clearError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
