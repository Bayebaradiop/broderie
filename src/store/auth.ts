"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type DemoUser = { name: string; email: string; phone: string };

type AuthState = {
  user: DemoUser | null;
  login: (user: DemoUser) => void;
  logout: () => void;
};

/** Authentification fictive (UI uniquement) : aucune donnée n'est envoyée. */
export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    { name: "teranga-auth" },
  ),
);
