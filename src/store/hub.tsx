import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Category, Condition, Listing } from "@/data/mockData";

export const COLLECTIONS = ["owned", "wishlist", "selling"] as const;
export type CollectionKey = (typeof COLLECTIONS)[number];

export const COLLECTION_LABELS: Record<CollectionKey, string> = {
  owned: "Owned",
  wishlist: "Wishlist",
  selling: "Selling",
};

export interface CollectionItem {
  id: string;
  listingId: string;
  title: string;
  category: Category;
  condition: Condition;
  image: string | null;
  estimatedValue: number;
  dateAdded: string;
  collection: CollectionKey;
}

interface HubState {
  items: CollectionItem[];
  likedPosts: string[];
  savedPosts: string[];
}

const STORAGE_KEY = "collectors-hub:v1";

const EMPTY: HubState = { items: [], likedPosts: [], savedPosts: [] };

function seed(): HubState {
  return EMPTY;
}

function readStorage(): HubState {
  if (typeof window === "undefined") return seed();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw) as Partial<HubState>;
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      likedPosts: Array.isArray(parsed.likedPosts) ? parsed.likedPosts : [],
      savedPosts: Array.isArray(parsed.savedPosts) ? parsed.savedPosts : [],
    };
  } catch {
    return seed();
  }
}

type AddResult = { ok: true } | { ok: false; reason: "duplicate"; collection: CollectionKey };

interface HubContextValue extends HubState {
  hydrated: boolean;
  addToCollection: (listing: Listing, collection: CollectionKey) => AddResult;
  removeItem: (itemId: string) => void;
  moveItem: (itemId: string, collection: CollectionKey) => AddResult;
  isInCollection: (listingId: string, collection: CollectionKey) => boolean;
  toggleLike: (postId: string) => void;
  toggleSave: (postId: string) => void;
}

const HubContext = createContext<HubContextValue | null>(null);

export function HubProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<HubState>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable — app still works in-memory */
    }
  }, [state, hydrated]);

  const isInCollection = useCallback(
    (listingId: string, collection: CollectionKey) =>
      state.items.some((item) => item.listingId === listingId && item.collection === collection),
    [state.items],
  );

  const addToCollection = useCallback<HubContextValue["addToCollection"]>(
    (listing, collection) => {
      const duplicate = state.items.some(
        (item) => item.listingId === listing.id && item.collection === collection,
      );
      if (duplicate) return { ok: false, reason: "duplicate", collection };

      const item: CollectionItem = {
        id: `${listing.id}-${collection}`,
        listingId: listing.id,
        title: listing.title,
        category: listing.category,
        condition: listing.condition,
        image: listing.image,
        // Mock valuation: listed price nudged by a deterministic market factor.
        estimatedValue: Math.round(listing.price * 1.08),
        dateAdded: new Date().toISOString(),
        collection,
      };
      setState((prev) => ({ ...prev, items: [item, ...prev.items] }));
      return { ok: true };
    },
    [state.items],
  );

  const removeItem = useCallback((itemId: string) => {
    setState((prev) => ({ ...prev, items: prev.items.filter((item) => item.id !== itemId) }));
  }, []);

  const moveItem = useCallback<HubContextValue["moveItem"]>(
    (itemId, collection) => {
      const current = state.items.find((item) => item.id === itemId);
      if (!current) return { ok: true };
      if (current.collection === collection) return { ok: false, reason: "duplicate", collection };
      const clash = state.items.some(
        (item) => item.listingId === current.listingId && item.collection === collection,
      );
      if (clash) return { ok: false, reason: "duplicate", collection };

      setState((prev) => ({
        ...prev,
        items: prev.items.map((item) =>
          item.id === itemId
            ? { ...item, collection, id: `${item.listingId}-${collection}` }
            : item,
        ),
      }));
      return { ok: true };
    },
    [state.items],
  );

  const toggleLike = useCallback((postId: string) => {
    setState((prev) => ({
      ...prev,
      likedPosts: prev.likedPosts.includes(postId)
        ? prev.likedPosts.filter((id) => id !== postId)
        : [...prev.likedPosts, postId],
    }));
  }, []);

  const toggleSave = useCallback((postId: string) => {
    setState((prev) => ({
      ...prev,
      savedPosts: prev.savedPosts.includes(postId)
        ? prev.savedPosts.filter((id) => id !== postId)
        : [...prev.savedPosts, postId],
    }));
  }, []);

  const value = useMemo<HubContextValue>(
    () => ({
      ...state,
      hydrated,
      addToCollection,
      removeItem,
      moveItem,
      isInCollection,
      toggleLike,
      toggleSave,
    }),
    [state, hydrated, addToCollection, removeItem, moveItem, isInCollection, toggleLike, toggleSave],
  );

  return <HubContext.Provider value={value}>{children}</HubContext.Provider>;
}

export function useHub() {
  const ctx = useContext(HubContext);
  if (!ctx) throw new Error("useHub must be used inside HubProvider");
  return ctx;
}
