"use client";

import { useSyncExternalStore } from "react";
import { MAX_QTY, type CartLine, type Order } from "@/lib/checkout";

/** Stockage local (cet appareil). À remplacer par la base de données quand les comptes existeront. */
export interface Profile { name: string; phone: string; district: string; landmark: string }
interface State { cart: CartLine[]; favorites: string[]; orders: Order[]; profile: Profile }

const KEY = "synergie:v1";
const EMPTY: State = { cart: [], favorites: [], orders: [], profile: { name: "", phone: "", district: "", landmark: "" } };

let state: State | null = null;
const listeners = new Set<() => void>();

export function parseState(raw: string | null): State {
  try {
    const data = JSON.parse(raw ?? "") as Partial<State>;
    return {
      cart: Array.isArray(data.cart)
        ? data.cart.filter((l) => typeof l?.id === "string" && Number.isInteger(l.qty) && l.qty > 0 && l.qty <= MAX_QTY)
        : [],
      favorites: Array.isArray(data.favorites) ? data.favorites.filter((f) => typeof f === "string") : [],
      orders: Array.isArray(data.orders) ? data.orders.filter((o) => Array.isArray(o?.lines)) : [],
      profile: { ...EMPTY.profile, ...data.profile },
    };
  } catch {
    return EMPTY;
  }
}

function read(): State {
  if (!state) {
    let raw: string | null = null;
    try { raw = localStorage.getItem(KEY); } catch { /* stockage indisponible */ }
    state = parseState(raw);
  }
  return state;
}

function write(next: State) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* idem */ }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) { state = null; listener(); }
  };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
}

export const useStore = () => useSyncExternalStore(subscribe, read, () => EMPTY);
/** false pendant le rendu serveur et l'hydratation : évite d'afficher « panier vide » trop tôt. */
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false);

const clamp = (n: number) => Math.min(MAX_QTY, Math.max(0, Math.trunc(n) || 0));

export const actions = {
  add(id: string, qty = 1) {
    const current = read().cart.find((l) => l.id === id)?.qty ?? 0;
    actions.setQty(id, current + qty);
  },
  setQty(id: string, qty: number) {
    const s = read();
    const value = clamp(qty);
    const exists = s.cart.some((l) => l.id === id);
    const cart = exists
      ? s.cart.map((l) => (l.id === id ? { id, qty: value } : l)).filter((l) => l.qty > 0)
      : value > 0 ? [...s.cart, { id, qty: value }] : s.cart;
    write({ ...s, cart });
  },
  toggleFavorite(id: string) {
    const s = read();
    write({ ...s, favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id] });
  },
  saveProfile(profile: Profile) {
    write({ ...read(), profile });
  },
  placeOrder(order: Order) {
    const s = read();
    write({ ...s, cart: [], orders: [order, ...s.orders].slice(0, 20) });
  },
  markSent(ref: string) {
    const s = read();
    write({ ...s, orders: s.orders.map((o) => (o.ref === ref ? { ...o, sent: true } : o)) });
  },
};
