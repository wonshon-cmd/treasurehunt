import { useSyncExternalStore } from 'react';
import { SEED_CLOSETS } from './seed';
import type { BuyerProfile, Closet, Item, Order } from './types';

/**
 * Tiny local "backend": everything lives in localStorage so a closet
 * published in the seller app shows up in the buyer feed on the same device.
 * Swap these functions for API calls when there's a real server.
 */
interface State {
  closets: Closet[];
  profile: BuyerProfile | null;
  seen: string[]; // closet ids the buyer has already swiped on
  orders: Order[];
  sellerName: string;
}

const KEY = 'treasurehunt.v2';

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as State;
      if (Array.isArray(s.closets)) return s;
    }
  } catch {
    /* fall through to defaults */
  }
  return { closets: SEED_CLOSETS, profile: null, seen: [], orders: [], sellerName: '' };
}

let state: State = load();
const listeners = new Set<() => void>();

function set(next: Partial<State>) {
  state = { ...state, ...next };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not persist (storage full?)', e);
  }
  listeners.forEach((l) => l());
}

export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => select(state),
  );
}

export const store = {
  get: () => state,
  setProfile(profile: BuyerProfile) {
    set({ profile });
  },
  markSeen(id: string) {
    if (!state.seen.includes(id)) set({ seen: [...state.seen, id] });
  },
  resetSeen() {
    set({ seen: [] });
  },
  publish(closet: Closet) {
    set({ closets: [closet, ...state.closets.filter((c) => c.id !== closet.id)] });
  },
  setSellerName(sellerName: string) {
    set({ sellerName });
  },
  /** Buyer checks out a pile: items leave the closet and the seller is credited. */
  buy(closet: Closet, items: Item[], total: number): Order {
    const order: Order = {
      id: Math.random().toString(36).slice(2, 10),
      closetId: closet.id,
      closetName: closet.name,
      items,
      total,
      createdAt: Date.now(),
    };
    const sold = new Set(items.map((i) => i.id));
    set({
      orders: [order, ...state.orders],
      closets: state.closets.map((c) =>
        c.id === closet.id
          ? { ...c, items: c.items.filter((i) => !sold.has(i.id)), sold: (c.sold ?? 0) + total }
          : c,
      ),
    });
    return order;
  },
  resetDemo() {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* storage unavailable */
    }
    state = { closets: SEED_CLOSETS, profile: null, seen: [], orders: [], sellerName: '' };
    listeners.forEach((l) => l());
  },
};
