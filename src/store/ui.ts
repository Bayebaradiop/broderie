"use client";

import { create } from "zustand";
import type { Product } from "@/types";

/** État d'interface non persisté : tiroir panier et aperçu rapide. */
type UIState = {
  cartOpen: boolean;
  /** Clé de la ligne tout juste ajoutée, mise en valeur dans le tiroir */
  justAdded: string | null;
  quickView: Product | null;
  /** Commande express (« Commander maintenant ») : un seul écran, sans passer par le panier */
  express: { product: Product; size?: string; color?: string; quantity: number } | null;
  openExpress: (product: Product, opts?: { size?: string; color?: string; quantity?: number }) => void;
  closeExpress: () => void;
  openCart: (justAdded?: string | null) => void;
  setCartOpen: (open: boolean) => void;
  openQuickView: (p: Product) => void;
  closeQuickView: () => void;
};

export const useUI = create<UIState>()((set) => ({
  cartOpen: false,
  justAdded: null,
  quickView: null,
  express: null,
  openExpress: (product, opts = {}) =>
    set({ express: { product, size: opts.size, color: opts.color ?? product.colors?.[0]?.name, quantity: opts.quantity ?? 1 }, quickView: null, cartOpen: false }),
  closeExpress: () => set({ express: null }),
  openCart: (justAdded = null) => set({ cartOpen: true, justAdded, quickView: null }),
  setCartOpen: (cartOpen) => set({ cartOpen, ...(cartOpen ? {} : { justAdded: null }) }),
  openQuickView: (quickView) => set({ quickView }),
  closeQuickView: () => set({ quickView: null }),
}));
