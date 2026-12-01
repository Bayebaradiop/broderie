"use client";

import { useState } from "react";
import { AlertTriangle, Boxes, Minus, PackageX, Plus } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader, KpiCard, TableShell, Td, Th } from "@/components/admin/ui";
import { SmartImage } from "@/components/shared/smart-image";
import { StatusBadge, stockStatus } from "@/components/shared/status-badge";
import { categoryLabels } from "@/data/collections";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/store/admin";

const FILTERS = ["Tous", "En stock", "Faible", "Rupture"] as const;

export default function AdminStocksPage() {
  const { products, setStock } = useAdmin();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Tous");

  const counts = {
    Tous: products.length,
    "En stock": products.filter((p) => stockStatus(p.stock) === "En stock").length,
    Faible: products.filter((p) => stockStatus(p.stock) === "Faible").length,
    Rupture: products.filter((p) => p.stock === 0).length,
  };
  const value = products.reduce((s, p) => s + p.price * p.stock, 0);
  const rows = products
    .filter((p) => filter === "Tous" || stockStatus(p.stock) === filter)
    .sort((a, b) => a.stock - b.stock);

  return (
    <>
      <AdminPageHeader title="Stocks" description="Ajustez les quantités après réception ou inventaire." />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <KpiCard label="Valeur du stock" value={formatPrice(value)} icon={<Boxes className="size-4.5" />} hint="au prix de vente" />
        <KpiCard label="Stock faible (≤ 5)" value={String(counts.Faible)} icon={<AlertTriangle className="size-4.5" />} hint="à réapprovisionner" />
        <KpiCard label="Ruptures" value={String(counts.Rupture)} icon={<PackageX className="size-4.5" />} hint="produits indisponibles" />
      </div>

      <div role="tablist" aria-label="Filtrer par état" className="mb-4 inline-flex rounded-xl border bg-card p-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn("rounded-lg px-3 py-1.5 text-sm font-medium transition", filter === f ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            {f} <span className="opacity-70">({counts[f]})</span>
          </button>
        ))}
      </div>

      <TableShell>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="border-b bg-muted/50">
              <tr>
                <Th>Produit</Th>
                <Th>Catégorie</Th>
                <Th>État</Th>
                <Th>Niveau</Th>
                <Th className="text-right">Quantité</Th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-muted/40">
                  <Td>
                    <div className="flex items-center gap-3">
                      <div className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-muted">
                        <SmartImage src={p.images[0]?.src} alt="" fill sizes="40px" className="object-cover" unoptimized={p.images[0]?.src.startsWith("blob:")} />
                      </div>
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </Td>
                  <Td className="text-muted-foreground">{categoryLabels[p.category]}</Td>
                  <Td>
                    <StatusBadge status={stockStatus(p.stock)} />
                  </Td>
                  <Td>
                    <div className="h-2 w-32 overflow-hidden rounded-full bg-muted" aria-hidden>
                      <div
                        className={cn("h-full rounded-full", p.stock === 0 ? "bg-rose-500" : p.stock <= 5 ? "bg-amber-500" : "bg-emerald-600")}
                        style={{ width: `${Math.min(100, (p.stock / 40) * 100)}%` }}
                      />
                    </div>
                  </Td>
                  <Td className="text-right">
                    <div className="inline-flex items-center rounded-xl border">
                      <button type="button" aria-label={`Retirer une unité de ${p.name}`} onClick={() => setStock(p.id, p.stock - 1)} disabled={p.stock === 0} className="flex size-9 items-center justify-center disabled:opacity-30">
                        <Minus className="size-3.5" />
                      </button>
                      <input
                        type="number"
                        min={0}
                        value={p.stock}
                        aria-label={`Stock de ${p.name}`}
                        onChange={(e) => setStock(p.id, Number(e.target.value) || 0)}
                        onBlur={() => toast.success("Stock mis à jour", { description: `${p.name} : ${p.stock}` })}
                        className="h-9 w-14 border-x bg-transparent text-center tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button type="button" aria-label={`Ajouter une unité à ${p.name}`} onClick={() => setStock(p.id, p.stock + 1)} className="flex size-9 items-center justify-center">
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TableShell>
    </>
  );
}
