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

import type { AuthFormValues } from "@/lib/validation/auth";

export type AuthUser = {
  id: string;
  identifier: string;
  type: "email" | "phone";
  createdAt: string;
  updatedAt: string;
};

type AuthResult = { ok: true } | { ok: false; error: string };

type AuthContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  register: (values: AuthFormValues) => Promise<AuthResult>;
  login: (values: AuthFormValues) => Promise<AuthResult>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

async function submitAuth(
  endpoint: "login" | "register",
  values: AuthFormValues
): Promise<{ result: AuthResult; user: AuthUser | null }> {
  try {
    const response = await fetch(`/api/auth/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = (await response.json().catch(() => null)) as {
      user?: AuthUser;
      error?: string;
    } | null;

    if (!response.ok) {
      return {
        result: {
          ok: false,
          error:
            data?.error ?? "Не удалось выполнить запрос. Попробуйте позже.",
        },
        user: null,
      };
    }

    return { result: { ok: true }, user: data?.user ?? null };
  } catch {
    return {
      result: {
        ok: false,
        error: "Нет соединения с сервером. Попробуйте позже.",
      },
      user: null,
    };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    fetch("/api/auth/me")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { user?: AuthUser | null } | null) => {
        if (isActive) {
          setUser(data?.user ?? null);
        }
      })
      .catch(() => {
        if (isActive) {
          setUser(null);
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const register = useCallback(async (values: AuthFormValues) => {
    const { result, user: nextUser } = await submitAuth("register", values);
    if (result.ok && nextUser) {
      setUser(nextUser);
    }
    return result;
  }, []);

  const login = useCallback(async (values: AuthFormValues) => {
    const { result, user: nextUser } = await submitAuth("login", values);
    if (result.ok && nextUser) {
      setUser(nextUser);
    }
    return result;
  }, []);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, register, login, logout }),
    [user, isLoading, register, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
