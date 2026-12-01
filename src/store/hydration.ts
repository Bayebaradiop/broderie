"use client";

import { useSyncExternalStore } from "react";

/**
 * Renvoie `true` uniquement côté client, après l'hydratation.
 * Évite les écarts serveur/client pour les données persistées (panier, favoris).
 */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
