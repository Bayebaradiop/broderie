"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, Banknote, Scissors, ShoppingBag, ShoppingCart, Users } from "lucide-react";
import { ActivityShareBars, RankedBars, SalesStackedChart } from "@/components/admin/charts";
import { AdminPageHeader, KpiCard, Panel, Td, Th } from "@/components/admin/ui";
import { SmartImage } from "@/components/shared/smart-image";
import { StatusBadge } from "@/components/shared/status-badge";
import { getKpis, getMonthlySales } from "@/lib/api";
import { formatCompact, formatDate, formatPrice } from "@/lib/format";
import { useAdmin } from "@/store/admin";

export default function AdminDashboard() {
  const { orders, products, requests } = useAdmin();
  const kpis = getKpis();
  const sales = getMonthlySales();
  const last = sales[sales.length - 1];

  const lowStock = products.filter((p) => p.stock <= 5).sort((a, b) => a.stock - b.stock).slice(0, 6);

  // Top produits (quantités vendues dans les commandes non annulées)
  const qty = new Map<string, { name: string; value: number }>();
  for (const o of orders) {
    if (o.status === "Annulée") continue;
    for (const it of o.items) {
      const cur = qty.get(it.productId) ?? { name: it.name, value: 0 };
      cur.value += it.price * it.quantity;
      qty.set(it.productId, cur);
    }
  }
  const top = [...qty.values()].sort((a, b) => b.value - a.value).slice(0, 6);

  const pending = orders.filter((o) => o.status === "En attente").length;
  const newRequests = requests.filter((r) => r.status === "Nouvelle").length;

  return (
    <>
      <AdminPageHeader
        title="Bonjour Aïssatou"
        description={`Voici l'activité de Maison Teranga au ${formatDate(new Date().toISOString())}.`}
        actions={
          <Link href="/admin/statistiques" className="inline-flex h-10 items-center gap-2 rounded-xl border bg-card px-4 text-sm font-medium hover:bg-muted">
            Statistiques détaillées <ArrowRight className="size-4" />
          </Link>
        }
      />

      {(pending > 0 || newRequests > 0) && (
        <div className="mb-6 flex flex-wrap gap-3">
          {pending > 0 && (
            <Link href="/admin/commandes?statut=En+attente" className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
              <ShoppingCart className="size-4" /> {pending} commande{pending > 1 ? "s" : ""} à confirmer par téléphone
            </Link>
          )}
          {newRequests > 0 && (
            <Link href="/admin/demandes" className="inline-flex items-center gap-2 rounded-xl border border-sky-300 bg-sky-50 px-4 py-2.5 text-sm font-medium text-sky-900 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200">
              <Scissors className="size-4" /> {newRequests} nouvelle{newRequests > 1 ? "s" : ""} demande{newRequests > 1 ? "s" : ""} de devis
            </Link>
          )}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Chiffre d'affaires (nov.)" value={`${formatCompact(kpis.revenueMonth)} FCFA`} delta={kpis.revenueGrowth} icon={<Banknote className="size-4.5" />} />
        <KpiCard label="Commandes (nov.)" value={String(kpis.ordersMonth)} delta={kpis.ordersGrowth} icon={<ShoppingBag className="size-4.5" />} />
        <KpiCard label="Clients" value={kpis.customersTotal.toLocaleString("fr-FR").replace(/ | /g, " ")} delta={kpis.customersGrowth} icon={<Users className="size-4.5" />} />
        <KpiCard label="Panier moyen" value={formatPrice(kpis.averageBasket)} delta={kpis.basketGrowth} icon={<ShoppingCart className="size-4.5" />} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel title="Chiffre d'affaires par mois" description="12 derniers mois, par activité (FCFA)" className="xl:col-span-2">
          <SalesStackedChart data={sales} />
        </Panel>
        <Panel title="Répartition par activité" description="Novembre 2026">
          <ActivityShareBars totals={{ tenues: last.tenues, broderie: last.broderie, piqueuses: last.piqueuses, couveuses: last.couveuses }} />
          <p className="mt-6 rounded-xl bg-muted p-3 text-xs text-muted-foreground">
            Les tenues restent le premier moteur. Les piqueuses progressent de 4 % sur un mois.
          </p>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Panel
          title="Dernières commandes"
          flush className="xl:col-span-2"
          action={
            <Link href="/admin/commandes" className="text-sm font-medium text-primary hover:underline">
              Tout voir
            </Link>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="border-y bg-muted/50">
                <tr>
                  <Th>Commande</Th>
                  <Th>Client</Th>
                  <Th>Date</Th>
                  <Th>Total</Th>
                  <Th>Statut</Th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {orders.slice(0, 7).map((o) => (
                  <tr key={o.id} className="transition hover:bg-muted/40">
                    <Td>
                      <Link href={`/admin/commandes/${o.id}`} className="font-semibold hover:underline">
                        {o.reference}
                      </Link>
                    </Td>
                    <Td>{o.customerName}</Td>
                    <Td className="text-muted-foreground">{formatDate(o.createdAt)}</Td>
                    <Td className="font-medium tabular-nums">{formatPrice(o.total)}</Td>
                    <Td>
                      <StatusBadge status={o.status} />
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel
          title="Alertes de stock"
          description="Produits à 5 unités ou moins"
          action={<Link href="/admin/stocks" className="text-sm font-medium text-primary hover:underline">Gérer</Link>}
        >
          {lowStock.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucune alerte, tous les stocks sont suffisants.</p>
          ) : (
            <ul className="space-y-3">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center gap-3">
                  <div className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
                    <SmartImage src={p.images[0].src} alt="" fill sizes="44px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.subcategory}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${p.stock === 0 ? "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300" : "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"}`}>
                    <AlertTriangle className="size-3" aria-hidden /> {p.stock === 0 ? "Rupture" : `${p.stock} restant${p.stock > 1 ? "s" : ""}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <div className="mt-6">
        <Panel title="Top produits" description="Chiffre d'affaires généré par les commandes enregistrées">
          <RankedBars data={top} />
        </Panel>
      </div>
    </>
  );
}
