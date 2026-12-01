"use client";

import { useCallback } from "react";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";
import type { Product } from "@/types";

/**
 * Ajout au panier « à la Shopify » : on ajoute, puis on ouvre le tiroir panier
 * en mettant en valeur l'article ajouté. Petite vibration sur mobile.
 */
export function useAddToCart() {
  const add = useCart((s) => s.add);
  const openCart = useUI((s) => s.openCart);
  return useCallback(
    (product: Product, opts?: { size?: string; color?: string; quantity?: number }) => {
      const key = add(product, { color: product.colors?.[0]?.name, ...opts });
      if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate?.(12);
      openCart(key);
    },
    [add, openCart],
  );
}
