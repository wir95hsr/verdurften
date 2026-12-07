'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'verduften_wishlist_v1';

interface WishlistContextValue {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggle: (id: string) => void;
  clear: () => void;
  hydrated: boolean;
}

const WishlistContext = createContext<WishlistContextValue>({
  savedIds: [],
  isSaved: () => false,
  toggle: () => {},
  clear: () => {},
  hydrated: false,
});

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedIds(parsed.filter((item): item is string => typeof item === 'string'));
        }
      }
    } catch {
      // Ignore storage errors in private browsing
    }
    setHydrated(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      try {
        const next = event.newValue ? JSON.parse(event.newValue) : [];
        if (Array.isArray(next)) {
          setSavedIds(next.filter((item): item is string => typeof item === 'string'));
        }
      } catch {
        // Ignore invalid storage payload
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const persist = useCallback((nextIds: string[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggle = useCallback(
    (id: string) => {
      setSavedIds((prev) => {
        const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const clear = useCallback(() => {
    setSavedIds([]);
    persist([]);
  }, [persist]);

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds]);

  return (
    <WishlistContext.Provider value={{ savedIds, isSaved, toggle, clear, hydrated }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
