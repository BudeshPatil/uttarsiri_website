"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AUTH_EXPIRED_EVENT, getAccessToken } from "@/lib/api";
import * as authService from "@/services/auth.service";
import type { CustomerUser, ProfileUpdateInput, RegisterInput } from "@/types/customer";

type AuthContextValue = {
  user: CustomerUser | null;
  isAuthenticated: boolean;
  /** true until the initial session check has finished */
  authLoading: boolean;
  login: (identifier: string, password: string) => Promise<CustomerUser>;
  applySession: (user: CustomerUser) => void;
  register: (input: RegisterInput) => Promise<CustomerUser>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<CustomerUser | null>;
  updateProfile: (input: ProfileUpdateInput) => Promise<CustomerUser>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CustomerUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    let cancelled = false;
    async function restore() {
      if (!getAccessToken()) {
        setAuthLoading(false);
        return;
      }
      try {
        const me = await authService.getMe();
        if (!cancelled) setUser(me);
      } catch {
        // invalid/expired token is cleared by the api client on 401
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setAuthLoading(false);
      }
    }
    void restore();
    return () => {
      cancelled = true;
    };
  }, []);

  // api client dispatches this on 401 after clearing tokens
  useEffect(() => {
    const onExpired = () => setUser(null);
    window.addEventListener(AUTH_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, onExpired);
  }, []);

  const login = useCallback(async (identifier: string, password: string) => {
    const payload = await authService.login(identifier, password);
    setUser(payload.user);
    return payload.user;
  }, []);

  const applySession = useCallback((nextUser: CustomerUser) => {
    setUser(nextUser);
  }, []);

  const register = useCallback(async (input: RegisterInput) => {
    const payload = await authService.registerCustomer(input);
    setUser(payload.user);
    return payload.user;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!getAccessToken()) {
      setUser(null);
      return null;
    }
    try {
      const me = await authService.getMe();
      setUser(me);
      return me;
    } catch {
      return null;
    }
  }, []);

  const updateProfile = useCallback(async (input: ProfileUpdateInput) => {
    const me = await authService.updateMe(input);
    setUser(me);
    return me;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      authLoading,
      login,
      applySession,
      register,
      logout,
      refreshProfile,
      updateProfile,
    }),
    [user, authLoading, login, applySession, register, logout, refreshProfile, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
