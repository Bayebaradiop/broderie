"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { ChevronRight } from "lucide-react";
import { AdminPageHeader, FilterSelect, Pagination, SearchBox, TableShell, Td, Th, useTable } from "@/components/admin/ui";
import { getCustomers } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";
import { useAdmin } from "@/store/admin";
import type { Customer } from "@/types";

export default function AdminCustomersPage() {
  const orders = useAdmin((s) => s.orders);
  const [type, setType] = useState("");

  // Statistiques recalculées à partir des commandes « vivantes »
  const customers = getCustomers().map((c) => {
    const own = orders.filter((o) => o.customerId === c.id && o.status !== "Annulée");
    return { ...c, ordersCount: own.length, totalSpent: own.reduce((s, o) => s + o.total, 0) };
  });
  const scoped = (type ? customers.filter((c) => c.type === type) : customers).sort((a, b) => b.totalSpent - a.totalSpent);
  const table = useTable(scoped, useCallback((c: Customer) => `${c.name} ${c.phone} ${c.email} ${c.district}`, []), 10);

  return (
    <>
      <AdminPageHeader title="Clients" description={`${customers.length} clients enregistrés (échantillon de démonstration)`} />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <SearchBox value={table.query} onChange={table.setQuery} placeholder="Nom, téléphone, quartier…" />
        <FilterSelect label="Type" value={type} onChange={(v) => { setType(v); table.resetPage(); }} options={["Particulier", "Tailleur", "Atelier", "Éleveur"]} />
      </div>
      <TableShell>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="border-b bg-muted/50">
              <tr>
                <Th>Client</Th>
                <Th>Type</Th>
                <Th>Quartier</Th>
                <Th>Commandes</Th>
                <Th>Total dépensé</Th>
                <Th>Client depuis</Th>
                <Th />
              </tr>
            </thead>
            <tbody className="divide-y">
              {table.rows.map((c) => (
                <tr key={c.id} className="hover:bg-muted/40">
                  <Td>
                    <Link href={`/admin/clients/${c.id}`} className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                        {c.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}
                      </span>
                      <span>
                        <span className="block font-semibold hover:underline">{c.name}</span>
                        <span className="block text-xs text-muted-foreground">{c.phone}</span>
                      </span>
                    </Link>
                  </Td>
                  <Td><span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">{c.type}</span></Td>
                  <Td className="text-muted-foreground">{c.district}</Td>
                  <Td className="tabular-nums">{c.ordersCount}</Td>
                  <Td className="font-medium tabular-nums">{formatPrice(c.totalSpent)}</Td>
                  <Td className="text-muted-foreground">{formatDate(c.createdAt)}</Td>
                  <Td className="text-right">
                    <Link href={`/admin/clients/${c.id}`} aria-label={`Fiche de ${c.name}`} className="inline-flex size-8 items-center justify-center rounded-lg hover:bg-muted">
                      <ChevronRight className="size-4" />
                    </Link>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={table.page} pages={table.pages} total={table.total} onPage={table.setPage} />
      </TableShell>
    </>
  );
}
