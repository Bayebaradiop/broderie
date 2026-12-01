"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  getCustomRequests,
  getDeliveries,
  getOrders,
  getPayments,
  getProducts,
} from "@/lib/api";
import type {
  CustomRequest,
  Delivery,
  DeliveryStatus,
  Order,
  OrderStatus,
  Payment,
  Product,
  RequestStatus,
} from "@/types";

/**
 * État « vivant » de la démo : les commandes passées sur le site et les
 * demandes envoyées apparaissent dans l'admin, et les actions de l'admin
 * (statuts, stocks, paiements…) sont conservées dans le navigateur.
 */
type AdminState = {
  products: Product[];
  orders: Order[];
  requests: CustomRequest[];
  payments: Payment[];
  deliveries: Delivery[];
  dark: boolean;
  sidebarCollapsed: boolean;

  upsertProduct: (p: Product) => void;
  deleteProduct: (id: string) => void;
  setStock: (id: string, stock: number) => void;

  addOrder: (o: Order) => void;
  setOrderStatus: (id: string, status: OrderStatus) => void;

  addRequest: (r: CustomRequest) => void;
  setRequestStatus: (id: string, status: RequestStatus) => void;
  setRequestQuote: (id: string, quote: number) => void;

  addPayment: (p: Payment) => void;
  setDelivery: (id: string, patch: Partial<Pick<Delivery, "courier" | "date" | "status">>) => void;

  toggleDark: () => void;
  toggleSidebar: () => void;
  reset: () => void;
};

const initial = () => ({
  products: getProducts(),
  orders: getOrders(),
  requests: getCustomRequests(),
  payments: getPayments(),
  deliveries: getDeliveries(),
});

export const useAdmin = create<AdminState>()(
  persist(
    (set) => ({
      ...initial(),
      dark: false,
      sidebarCollapsed: false,

      upsertProduct: (p) =>
        set((s) => ({
          products: s.products.some((x) => x.id === p.id)
            ? s.products.map((x) => (x.id === p.id ? p : x))
            : [p, ...s.products],
        })),
      deleteProduct: (id) => set((s) => ({ products: s.products.filter((p) => p.id !== id) })),
      setStock: (id, stock) =>
        set((s) => ({ products: s.products.map((p) => (p.id === id ? { ...p, stock: Math.max(0, stock) } : p)) })),

      addOrder: (o) => set((s) => ({ orders: [o, ...s.orders] })),
      setOrderStatus: (id, status) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === id
              ? {
                  ...o,
                  status,
                  paymentStatus: status === "Payée" || status === "Livrée" ? "Payé" : o.paymentStatus,
                }
              : o,
          ),
          deliveries: s.deliveries.map((d) => {
            const order = s.orders.find((o) => o.id === id);
            if (!order || d.orderReference !== order.reference) return d;
            const map: Partial<Record<OrderStatus, DeliveryStatus>> = {
              "En livraison": "En cours",
              Livrée: "Livrée",
              Confirmée: "Planifiée",
            };
            return map[status] ? { ...d, status: map[status]! } : d;
          }),
        })),

      addRequest: (r) => set((s) => ({ requests: [r, ...s.requests] })),
      setRequestStatus: (id, status) =>
        set((s) => ({ requests: s.requests.map((r) => (r.id === id ? { ...r, status } : r)) })),
      setRequestQuote: (id, quote) =>
        set((s) => ({
          requests: s.requests.map((r) => (r.id === id ? { ...r, quote, status: "Devis envoyé" } : r)),
        })),

      addPayment: (p) =>
        set((s) => ({
          payments: [p, ...s.payments],
          orders: s.orders.map((o) => {
            if (o.reference !== p.orderReference) return o;
            const paid = s.payments.filter((x) => x.orderReference === o.reference).reduce((a, x) => a + x.amount, 0) + p.amount;
            return { ...o, paymentStatus: paid >= o.total ? "Payé" : "Partiel" };
          }),
        })),
      setDelivery: (id, patch) =>
        set((s) => ({ deliveries: s.deliveries.map((d) => (d.id === id ? { ...d, ...patch } : d)) })),

      toggleDark: () => set((s) => ({ dark: !s.dark })),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      reset: () => set({ ...initial() }),
    }),
    { name: "teranga-admin", version: 1 },
  ),
);
