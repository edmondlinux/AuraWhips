"use client";

import { useSyncExternalStore } from "react";
import { findProduct } from "@/content/products";
import { site } from "@/content/site";

/** Product slug to quantity. Kept in this browser only; there is no backend. */
export type Cart = Record<string, number>;

export const MAX_QUANTITY = 99;
const KEY = "cart";
const initial: Cart = site.header.initialCart;
const listeners = new Set<() => void>();
let cart: Cart | null = null;

const clamp = (n: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(n)));

/** Drops anything that is not a known product with a sensible quantity. */
function read(): Cart {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === null) return initial;
    const entries = Object.entries(JSON.parse(saved) ?? {});
    return Object.fromEntries(
      entries
        .filter(([slug, n]) => findProduct(slug) && Number.isFinite(n) && (n as number) >= 1)
        .map(([slug, n]) => [slug, clamp(n as number)]),
    );
  } catch {
    return initial;
  }
}

const snapshot = () => (cart ??= read());

function write(next: Cart) {
  cart = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked; the cart then lasts until the page is reloaded.
  }
  listeners.forEach((notify) => notify());
}

function onStorage(event: StorageEvent) {
  if (event.key !== KEY && event.key !== null) return;
  cart = null;
  listeners.forEach((notify) => notify());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function addToCart(slug: string, quantity = 1) {
  const current = snapshot();
  write({ ...current, [slug]: clamp((current[slug] ?? 0) + quantity) });
}

export function setQuantity(slug: string, quantity: number) {
  write({ ...snapshot(), [slug]: clamp(quantity) });
}

export function removeFromCart(slug: string) {
  write(Object.fromEntries(Object.entries(snapshot()).filter(([key]) => key !== slug)));
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, snapshot, () => initial);
  const count = Object.values(items).reduce((sum, n) => sum + n, 0);
  return { items, count };
}
