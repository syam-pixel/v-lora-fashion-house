import { useSyncExternalStore } from "react";

/**
 * The shopper's bag and wishlist, kept in this browser.
 * Every read and write goes through this module so it can move to a real backend later.
 */
export type BagItem = { id: string; size: string; qty: number };
type State = { bag: BagItem[]; wishlist: string[] };

const KEY = "velora-store-v1";
const EMPTY: State = { bag: [], wishlist: [] };

let state: State = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<State>;
    state = {
      bag: Array.isArray(parsed.bag) ? parsed.bag : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
    };
  } catch {
    state = EMPTY;
  }
}

function commit(next: State) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable (private mode); the bag still works for this visit.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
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

export function toggleWishlist(id: string): boolean {
  const s = getSnapshot();
  const has = s.wishlist.includes(id);
  commit({ ...s, wishlist: has ? s.wishlist.filter((x) => x !== id) : [...s.wishlist, id] });
  return !has;
}

export function addToBag(id: string, size: string) {
  const s = getSnapshot();
  const existing = s.bag.find((i) => i.id === id && i.size === size);
  const bag = existing
    ? s.bag.map((i) => (i === existing ? { ...i, qty: i.qty + 1 } : i))
    : [...s.bag, { id, size, qty: 1 }];
  commit({ ...s, bag });
}

export function setQty(id: string, size: string, qty: number) {
  const s = getSnapshot();
  const bag =
    qty <= 0
      ? s.bag.filter((i) => !(i.id === id && i.size === size))
      : s.bag.map((i) => (i.id === id && i.size === size ? { ...i, qty } : i));
  commit({ ...s, bag });
}

export function bagCount(bag: BagItem[]): number {
  return bag.reduce((n, i) => n + i.qty, 0);
}
