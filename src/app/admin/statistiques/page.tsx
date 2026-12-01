"use client";

import { useState } from "react";
import { BarChart3, MousePointerClick, Table2, TrendingUp, Wallet } from "lucide-react";
import { ACTIVITY_COLORS, ACTIVITY_LABELS, ActivityLinesChart, ActivityShareBars, RankedBars } from "@/components/admin/charts";
import { AdminPageHeader, KpiCard, Panel, Td, Th } from "@/components/admin/ui";
import { getKpis, getMonthlySales, getTrafficSources } from "@/lib/api";
import { formatCompact, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

type Key = keyof typeof ACTIVITY_COLORS;
const ALL: Key[] = ["tenues", "broderie", "piqueuses", "couveuses"];
const PERIODS = [
  { id: 3, label: "3 mois" },
  { id: 6, label: "6 mois" },
  { id: 12, label: "12 mois" },
];

export default function AdminStatsPage() {
  const [period, setPeriod] = useState(12);
  const [active, setActive] = useState<Key[]>(ALL);
  const [tableView, setTableView] = useState(false);

  const all = getMonthlySales();
  const data = all.slice(-period);
  const prev = all.slice(-period * 2, -period);
  const sum = (rows: typeof data, keys: Key[] = ALL) => rows.reduce((s, r) => s + keys.reduce((a, k) => a + r[k], 0), 0);
  const total = sum(data);
  const prevTotal = prev.length === period ? sum(prev) : 0;
  const growth = prevTotal ? Math.round(((total - prevTotal) / prevTotal) * 1000) / 10 : undefined;
  const totals = Object.fromEntries(ALL.map((k) => [k, data.reduce((s, r) => s + r[k], 0)])) as Record<Key, number>;
  const best = data.reduce((b, r) => (sum([r]) > sum([b]) ? r : b), data[0]);
  const kpis = getKpis();

  return (
    <>
      <AdminPageHeader title="Statistiques" description="Analyse des ventes par activité et par période." />

      {/* Filtres : une seule ligne au-dessus des graphiques */}
      <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-3">
        <div role="radiogroup" aria-label="Période" className="inline-flex rounded-xl bg-muted p-1">
          {PERIODS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={period === p.id}
              onClick={() => setPeriod(p.id)}
              className={cn("rounded-lg px-3 py-1.5 text-sm font-medium transition", period === p.id ? "bg-card shadow-sm" : "text-muted-foreground")}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Activités affichées">
          {ALL.map((k) => {
            const on = active.includes(k);
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => setActive((a) => (on ? (a.length > 1 ? a.filter((x) => x !== k) : a) : ALL.filter((x) => x === k || a.includes(x))))}
                className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium transition", on ? "bg-card" : "opacity-50")}
              >
                <span className="size-2.5 rounded-sm" style={{ background: ACTIVITY_COLORS[k] }} aria-hidden />
                {ACTIVITY_LABELS[k]}
              </button>
            );
          })}
        </div>
        <button type="button" onClick={() => setTableView((t) => !t)} aria-pressed={tableView} className="ml-auto inline-flex h-9 items-center gap-2 rounded-xl border px-3 text-sm font-medium hover:bg-muted">
          {tableView ? <BarChart3 className="size-4" /> : <Table2 className="size-4" />} {tableView ? "Vue graphique" : "Vue tableau"}
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label={`Chiffre d'affaires (${period} mois)`} value={`${formatCompact(total)} FCFA`} delta={growth} icon={<Wallet className="size-4.5" />} hint={growth !== undefined ? "vs période précédente" : "pas de période comparable"} />
        <KpiCard label="Moyenne mensuelle" value={`${formatCompact(Math.round(total / data.length))} FCFA`} icon={<TrendingUp className="size-4.5" />} hint={`sur ${data.length} mois`} />
        <KpiCard label="Meilleur mois" value={best.month} icon={<BarChart3 className="size-4.5" />} hint={`${formatCompact(sum([best]))} FCFA`} />
        <KpiCard label="Taux de conversion" value={`${kpis.conversionRate.toString().replace(".", ",")} %`} delta={0.4} icon={<MousePointerClick className="size-4.5" />} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title="Évolution par activité" description="Chiffre d'affaires mensuel (FCFA)" className="xl:col-span-2">
          {tableView ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <caption className="sr-only">Chiffre d’affaires mensuel par activité</caption>
                <thead className="border-b"><tr><Th>Mois</Th>{active.map((k) => <Th key={k} className="text-right">{ACTIVITY_LABELS[k]}</Th>)}<Th className="text-right">Total</Th></tr></thead>
                <tbody className="divide-y">
                  {data.map((r) => (
                    <tr key={r.month}>
                      <Td className="font-medium">{r.month}</Td>
                      {active.map((k) => <Td key={k} className="text-right tabular-nums">{formatPrice(r[k])}</Td>)}
                      <Td className="text-right font-semibold tabular-nums">{formatPrice(sum([r], active))}</Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <ActivityLinesChart data={data} keys={active} />
          )}
          <p className="mt-4 text-xs text-muted-foreground">Pic des tenues en mai (Tabaski) ; les couveuses progressent régulièrement depuis janvier.</p>
        </Panel>
        <Panel title="Répartition" description={`Sur ${period} mois`}>
          <ActivityShareBars totals={totals} />
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Provenance des visiteurs" description="Part des visites (%)">
          <RankedBars data={getTrafficSources().map((t) => ({ name: t.source, value: t.value }))} valueFormatter={(v) => `${v} %`} />
        </Panel>
        <Panel title="Indicateurs opérationnels">
          <dl className="grid grid-cols-2 gap-4">
            {[
              ["Délai moyen de confirmation", "1 h 40"],
              ["Délai moyen de livraison (Dakar)", "31 h"],
              ["Commandes payées à la livraison", "46 %"],
              ["Demandes de devis transformées", "62 %"],
              ["Taux d'annulation", "4,1 %"],
              ["Clients récurrents", "38 %"],
            ].map(([l, v]) => (
              <div key={l} className="rounded-xl bg-muted/60 p-4">
                <dt className="text-xs text-muted-foreground">{l}</dt>
                <dd className="mt-1 text-xl font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
    </>
  );
}
