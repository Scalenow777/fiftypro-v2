"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const STORAGE_KEY = "fiftypro-favorites";
const EMPTY: string[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedFavorites: string[] = EMPTY;

function readFavorites(): string[] {
  if (typeof window === "undefined") return EMPTY;

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedFavorites;

  cachedRaw = raw;
  if (!raw) {
    cachedFavorites = EMPTY;
    return cachedFavorites;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    cachedFavorites = Array.isArray(parsed)
      ? parsed.filter((name): name is string => typeof name === "string")
      : EMPTY;
  } catch {
    cachedFavorites = EMPTY;
  }

  return cachedFavorites;
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function writeFavorites(next: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors (private mode, quota, etc.)
  }
  listeners.forEach((listener) => listener());
}

type FavoritesContextValue = {
  favorites: string[];
  count: number;
  isFavorite: (name: string) => boolean;
  toggleFavorite: (name: string) => void;
  removeFavorite: (name: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const favorites = useSyncExternalStore(subscribe, readFavorites, () => EMPTY);

  const isFavorite = useCallback(
    (name: string) => favorites.includes(name),
    [favorites]
  );

  const toggleFavorite = useCallback((name: string) => {
    const current = readFavorites();
    writeFavorites(
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  }, []);

  const removeFavorite = useCallback((name: string) => {
    writeFavorites(readFavorites().filter((item) => item !== name));
  }, []);

  const value = useMemo(
    () => ({
      favorites,
      count: favorites.length,
      isFavorite,
      toggleFavorite,
      removeFavorite,
    }),
    [favorites, isFavorite, toggleFavorite, removeFavorite]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }
  return context;
}
