"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CustomerProfile = {
  name: string;
  phone: string;
  district: string;
  address: string;
};

type CustomerState = {
  profile: CustomerProfile;
  save: (patch: Partial<CustomerProfile>) => void;
  forget: () => void;
};

const empty: CustomerProfile = { name: "", phone: "", district: "", address: "" };

/**
 * Coordonnées mémorisées sur l'appareil du client : il n'a pas à les retaper
 * à chaque commande ou demande de devis. Rien n'est envoyé à un serveur.
 */
export const useCustomer = create<CustomerState>()(
  persist(
    (set) => ({
      profile: empty,
      save: (patch) => set((s) => ({ profile: { ...s.profile, ...Object.fromEntries(Object.entries(patch).filter(([, v]) => v)) } })),
      forget: () => set({ profile: empty }),
    }),
    { name: "teranga-client" },
  ),
);

/** Lecture ponctuelle (valeurs par défaut des formulaires). */
export const savedProfile = () => useCustomer.getState().profile;
