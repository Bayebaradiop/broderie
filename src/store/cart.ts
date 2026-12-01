"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order, Product } from "@/types";

export type CartLine = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  price: number;
  quantity: number;
  stock: number;
  size?: string;
  color?: string;
};

type CartState = {
  lines: CartLine[];
  promoCode: string | null;
  /** Dernière commande validée, affichée sur la page de confirmation */
  lastOrder: Order | null;
  setLastOrder: (o: Order) => void;
  /** Ajoute (ou incrémente) une ligne et renvoie sa clé */
  add: (product: Product, opts?: { quantity?: number; size?: string; color?: string }) => string;
  setQuantity: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  applyPromo: (code: string | null) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      promoCode: null,
      lastOrder: null,
      setLastOrder: (o) => set({ lastOrder: o }),
      add: (product, opts = {}) => {
        const key = [product.id, opts.size, opts.color].filter(Boolean).join("|");
        // Photo de la couleur choisie si elle existe (machine rose → photo rose dans le panier)
        const photo = product.colors?.find((c) => c.name === opts.color)?.image ?? product.images[0];
        set((state) => {
          const quantity = opts.quantity ?? 1;
          const existing = state.lines.find((l) => l.key === key);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.key === key ? { ...l, quantity: Math.min(l.quantity + quantity, Math.max(l.stock, 1)) } : l,
              ),
            };
          }
          return {
            lines: [
              ...state.lines,
              {
                key,
                productId: product.id,
                slug: product.slug,
                name: product.name,
                image: photo.src,
                imageAlt: photo.alt,
                price: product.price,
                quantity,
                stock: product.stock,
                size: opts.size,
                color: opts.color,
              },
            ],
          };
        });
        return key;
      },
      setQuantity: (key, quantity) =>
        set((state) => ({
          lines: state.lines.map((l) =>
            l.key === key ? { ...l, quantity: Math.max(1, Math.min(quantity, Math.max(l.stock, 1))) } : l,
          ),
        })),
      remove: (key) => set((state) => ({ lines: state.lines.filter((l) => l.key !== key) })),
      clear: () => set({ lines: [], promoCode: null }),
      applyPromo: (code) => set({ promoCode: code }),
    }),
    { name: "teranga-cart" },
  ),
);

export const cartCount = (lines: CartLine[]) => lines.reduce((s, l) => s + l.quantity, 0);
export const cartSubtotal = (lines: CartLine[]) => lines.reduce((s, l) => s + l.price * l.quantity, 0);
