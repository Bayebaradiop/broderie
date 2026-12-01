"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useState } from "react";
import { Download, Eye, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader, btn, Pagination, SearchBox, TableShell, Td, Th, useTable } from "@/components/admin/ui";
import { EmptyState } from "@/components/shared/misc";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/store/admin";
import type { Order, OrderStatus } from "@/types";

const STATUSES: OrderStatus[] = ["En attente", "Confirmée", "Payée", "En livraison", "Livrée", "Annulée"];

function OrdersView() {
  const params = useSearchParams();
  const initial = params.get("statut");
  const { orders, setOrderStatus } = useAdmin();
  const [status, setStatus] = useState<string>(initial && STATUSES.includes(initial as OrderStatus) ? initial : "");

  const scoped = status ? orders.filter((o) => o.status === status) : orders;
  const table = useTable(scoped, useCallback((o: Order) => `${o.reference} ${o.customerName} ${o.phone} ${o.district}`, []), 12);

  const exportCsv = () => {
    const header = "Référence;Client;Téléphone;Quartier;Date;Total;Statut;Paiement\n";
    const body = scoped.map((o) => [o.reference, o.customerName, o.phone, o.district, formatDate(o.createdAt), o.total, o.status, o.paymentMethod].join(";")).join("\n");
    const url = URL.createObjectURL(new Blob(["﻿" + header + body], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "commandes-maison-teranga.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Export CSV téléchargé");
  };

  return (
    <>
      <AdminPageHeader
        title="Commandes"
        description="Confirmez chaque commande par téléphone, puis faites évoluer son statut."
        actions={
          <button type="button" onClick={exportCsv} className={btn.outline}>
            <Download className="size-4" /> Exporter (CSV)
          </button>
        }
      />
      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
        {["", ...STATUSES].map((s) => {
          const count = s ? orders.filter((o) => o.status === s).length : orders.length;
          return (
            <button
              key={s || "all"}
              type="button"
              aria-pressed={status === s}
              onClick={() => {
                setStatus(s);
                table.resetPage();
              }}
              className={cn("shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition", status === s ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-muted")}
            >
              {s || "Toutes"} <span className="opacity-70">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="mb-4">
        <SearchBox value={table.query} onChange={table.setQuery} placeholder="Référence, client, téléphone…" />
      </div>

      {table.total === 0 ? (
        <EmptyState icon={<ShoppingCart className="size-7" />} title="Aucune commande" description="Aucune commande ne correspond à ces critères." />
      ) : (
        <TableShell>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-sm">
              <thead className="border-b bg-muted/50">
                <tr>
                  <Th>Commande</Th>
                  <Th>Client</Th>
                  <Th>Date</Th>
                  <Th>Articles</Th>
                  <Th>Total</Th>
                  <Th>Paiement</Th>
                  <Th>Statut</Th>
                  <Th className="text-right">Détail</Th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {table.rows.map((o) => (
                  <tr key={o.id} className="hover:bg-muted/40">
                    <Td className="font-semibold">{o.reference}</Td>
                    <Td>
                      <p className="font-medium">{o.customerName}</p>
                      <p className="text-xs text-muted-foreground">{o.phone} · {o.district}</p>
                    </Td>
                    <Td className="whitespace-nowrap text-muted-foreground">{formatDate(o.createdAt, true)}</Td>
                    <Td className="tabular-nums">{o.items.reduce((s, i) => s + i.quantity, 0)}</Td>
                    <Td className="whitespace-nowrap font-medium tabular-nums">{formatPrice(o.total)}</Td>
                    <Td>
                      <p className="text-xs text-muted-foreground">{o.paymentMethod}</p>
                      <StatusBadge status={o.paymentStatus} className="mt-1" />
                    </Td>
                    <Td>
                      <select
                        value={o.status}
                        aria-label={`Statut de la commande ${o.reference}`}
                        onChange={(e) => {
                          setOrderStatus(o.id, e.target.value as OrderStatus);
                          toast.success(`Commande ${o.reference}`, { description: `Statut : ${e.target.value}` });
                        }}
                        className="h-9 rounded-lg border bg-background px-2 text-sm outline-none focus:border-ring"
                      >
                        {STATUSES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </Td>
                    <Td className="text-right">
                      <Link href={`/admin/commandes/${o.id}`} className={btn.ghost} aria-label={`Voir la commande ${o.reference}`}>
                        <Eye className="size-4" />
                      </Link>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={table.page} pages={table.pages} total={table.total} onPage={table.setPage} />
        </TableShell>
      )}
    </>
  );
}

export default function AdminOrdersPage() {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-muted" />}>
      <OrdersView />
    </Suspense>
  );
}
