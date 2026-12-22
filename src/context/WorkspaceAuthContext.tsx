import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { User } from 'firebase/auth';
import {
  clearAccessToken,
  googleOwnerSignIn,
  googleSignIn,
  initAuth,
  isOwnerUser,
  logout,
} from '../lib/workspaceAuth';

interface WorkspaceAuthContextValue {
  user: User | null;
  token: string | null;
  isOwner: boolean;
  isCheckingAuth: boolean;
  needsAuth: boolean;
  isSigningIn: boolean;
  authNotice: string | null;
  signIn: () => Promise<void>;
  signInOwner: () => Promise<void>;
  signOut: () => Promise<void>;
  invalidateToken: (reason?: string) => void;
}

const WorkspaceAuthContext = createContext<WorkspaceAuthContextValue | null>(
  null
);

function formatAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code || '';
  const message = err instanceof Error ? err.message : String(err);

  if (code === 'auth/popup-blocked') {
    return 'Browser blocked the Google sign-in popup. Please allow pop-ups for this site or open this page directly in a new browser tab.';
  }
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return 'Google sign-in was closed before completion. Click Sign in to try again.';
  }
  if (code === 'auth/unauthorized-domain') {
    return `Domain "${window.location.hostname}" is not authorized in Firebase Auth. Open from your primary published domain or authorized preview URL.`;
  }
  return `Sign-in failed${code ? ` (${code})` : ''}: ${message}`;
}

export function WorkspaceAuthProvider({ children }: { children: ReactNode }) {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth((signedInUser, accessToken) => {
      setUser(signedInUser);
      setToken(accessToken);
      setNeedsAuth(!signedInUser || !accessToken);
      setIsCheckingAuth(false);
    });
    return unsubscribe;
  }, []);

  const signInOwner = useCallback(async () => {
    setIsSigningIn(true);
    setAuthNotice(null);
    try {
      const signedInUser = await googleOwnerSignIn();
      setUser(signedInUser);
    } catch (err) {
      console.error('Owner sign-in failed:', err);
      setAuthNotice(formatAuthError(err));
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signIn = useCallback(async () => {
    setIsSigningIn(true);
    setAuthNotice(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        setNeedsAuth(false);
      }
    } catch (err) {
      console.error('Google sign-in failed:', err);
      setAuthNotice(formatAuthError(err));
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    await logout();
    setUser(null);
    setToken(null);
    setNeedsAuth(true);
    setAuthNotice(null);
  }, []);

  const invalidateToken = useCallback((reason?: string) => {
    clearAccessToken();
    setToken(null);
    setNeedsAuth(true);
    if (reason) {
      setAuthNotice(reason);
    }
  }, []);

  const isOwner = isOwnerUser(user);

  return (
    <WorkspaceAuthContext.Provider
      value={{
        user,
        token,
        isOwner,
        isCheckingAuth,
        needsAuth,
        isSigningIn,
        authNotice,
        signIn,
        signInOwner,
        signOut,
        invalidateToken,
      }}
    >
      {children}
    </WorkspaceAuthContext.Provider>
  );
}

export function useWorkspaceAuth() {
  const ctx = useContext(WorkspaceAuthContext);
  if (!ctx) {
    throw new Error(
      'useWorkspaceAuth must be used inside WorkspaceAuthProvider'
    );
  }
  return ctx;
}
