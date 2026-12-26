import { useSyncExternalStore } from "react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { getAccount, watchAccount } from "@/lib/account";

/**
 * The shopper's bag and wishlist. Every read and write goes through this module.
 * The bag is kept in this browser. The wishlist belongs to the signed-in customer and
 * lives in the database, so it is never written to this browser's storage.
 */
export type BagItem = { id: string; size: string; qty: number };
export type WishlistResult = "saved" | "removed" | "signed-out" | "loading";
type State = { bag: BagItem[]; wishlist: string[]; wishlistLoading: boolean };

const KEY = "velora-store-v1";
const EMPTY: State = { bag: [], wishlist: [], wishlistLoading: false };

let state: State = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function persistBag(bag: BagItem[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ bag }));
  } catch {
    // Storage can be unavailable (private mode); the bag still works for this visit.
  }
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as { bag?: unknown; wishlist?: unknown };
    const bag = Array.isArray(parsed.bag) ? (parsed.bag as BagItem[]) : [];
    state = { ...state, bag };
    // Earlier versions kept one wishlist per browser, shared by every account: drop it.
    if ("wishlist" in parsed) persistBag(bag);
  } catch {
    state = EMPTY;
  }
}

function set(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

// --- Wishlist: follows the signed-in customer -------------------------------------------

let owner: string | null = null;
let generation = 0;
let watching = false;

async function loadWishlist(userId: string, mine: number) {
  const { data, error } = await supabase
    .from("wishlist_items")
    .select("product_id")
    .eq("user_id", userId)
    .order("created_at");
  if (mine !== generation) return; // someone else signed in, or this person signed out
  if (error) {
    set({ ...state, wishlistLoading: false });
    toast.error("We couldn't load your wishlist. Please refresh the page.");
    return;
  }
  set({ ...state, wishlist: data.map((row) => row.product_id), wishlistLoading: false });
}

function followAccount() {
  const userId = getAccount().user?.id ?? null;
  if (userId === owner) return;
  owner = userId;
  const mine = ++generation;
  // Empty straight away, so one customer's pieces never show for the next person.
  set({ ...state, wishlist: [], wishlistLoading: userId !== null });
  if (!userId) return;
  // Deferred: the Supabase client must not be called from inside its own auth callback.
  setTimeout(() => void loadWishlist(userId, mine), 0);
}

function watch() {
  if (watching || typeof window === "undefined") return;
  watching = true;
  watchAccount(followAccount);
  followAccount();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  watch();
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  load();
  return state;
}

function getServerSnapshot() {
  return EMPTY;
}

export function useStore(): State {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function toggleWishlist(id: string): WishlistResult {
  watch();
  const s = getSnapshot();
  if (!getAccount().ready || s.wishlistLoading) return "loading";
  const userId = owner;
  if (!userId) return "signed-out";

  const has = s.wishlist.includes(id);
  const mine = generation;
  set({ ...s, wishlist: has ? s.wishlist.filter((x) => x !== id) : [...s.wishlist, id] });

  void (async () => {
    const { error } = has
      ? await supabase.from("wishlist_items").delete().eq("user_id", userId).eq("product_id", id)
      : await supabase.from("wishlist_items").insert({ user_id: userId, product_id: id });
    // 23505: already saved (from another tab or device), which is what was asked for.
    if (!error || error.code === "23505" || mine !== generation) return;
    const now = state.wishlist;
    const reverted = has ? (now.includes(id) ? now : [...now, id]) : now.filter((x) => x !== id);
    set({ ...state, wishlist: reverted });
    toast.error("We couldn't update your wishlist. Please try again.");
  })();

  return has ? "removed" : "saved";
}

export function addToBag(id: string, size: string) {
  const s = getSnapshot();
  const existing = s.bag.find((i) => i.id === id && i.size === size);
  const bag = existing
    ? s.bag.map((i) => (i === existing ? { ...i, qty: i.qty + 1 } : i))
    : [...s.bag, { id, size, qty: 1 }];
  persistBag(bag);
  set({ ...s, bag });
}

export function setQty(id: string, size: string, qty: number) {
  const s = getSnapshot();
  const bag =
    qty <= 0
      ? s.bag.filter((i) => !(i.id === id && i.size === size))
      : s.bag.map((i) => (i.id === id && i.size === size ? { ...i, qty } : i));
  persistBag(bag);
  set({ ...s, bag });
}

export function bagCount(bag: BagItem[]): number {
  return bag.reduce((n, i) => n + i.qty, 0);
}
