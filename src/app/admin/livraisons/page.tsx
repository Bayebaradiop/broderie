"use client";

import { CalendarClock, CheckCircle2, Truck, XCircle } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader, KpiCard, TableShell, Td, Th } from "@/components/admin/ui";
import { StatusBadge } from "@/components/shared/status-badge";
import { useAdmin } from "@/store/admin";
import type { DeliveryStatus } from "@/types";

const STATUSES: DeliveryStatus[] = ["À planifier", "Planifiée", "En cours", "Livrée", "Échec"];
const COURIERS = ["Moussa (moto)", "Babacar (moto)", "Yobantel", "Tiak Tiak Express", "Allô Dakar Livraison"];

export default function AdminDeliveriesPage() {
  const { deliveries, setDelivery } = useAdmin();
  const count = (s: DeliveryStatus) => deliveries.filter((d) => d.status === s).length;
  const sorted = [...deliveries].sort((a, b) => STATUSES.indexOf(a.status) - STATUSES.indexOf(b.status));

  return (
    <>
      <AdminPageHeader title="Livraisons" description="Planifiez les tournées et suivez chaque livraison, gérée manuellement par vos livreurs." />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="À planifier" value={String(count("À planifier"))} icon={<CalendarClock className="size-4.5" />} hint="en attente d'un livreur" />
        <KpiCard label="Planifiées" value={String(count("Planifiée"))} icon={<CalendarClock className="size-4.5" />} hint="livreur assigné" />
        <KpiCard label="En cours" value={String(count("En cours"))} icon={<Truck className="size-4.5" />} hint="sur la route" />
        <KpiCard label="Livrées" value={String(count("Livrée"))} icon={<CheckCircle2 className="size-4.5" />} hint={count("Échec") ? `${count("Échec")} échec(s)` : "aucun échec"} />
      </div>
      <TableShell>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-sm">
            <thead className="border-b bg-muted/50">
              <tr><Th>Commande</Th><Th>Client</Th><Th>Zone</Th><Th>Livreur</Th><Th>Date</Th><Th>Statut</Th></tr>
            </thead>
            <tbody className="divide-y">
              {sorted.map((d) => (
                <tr key={d.id} className="hover:bg-muted/40">
                  <Td className="font-semibold">{d.orderReference}</Td>
                  <Td>{d.customerName}</Td>
                  <Td className="text-muted-foreground">{d.district}</Td>
                  <Td>
                    <select
                      aria-label={`Livreur pour ${d.orderReference}`}
                      value={d.courier}
                      onChange={(e) => {
                        setDelivery(d.id, { courier: e.target.value, status: d.status === "À planifier" ? "Planifiée" : d.status });
                        toast.success("Livreur assigné", { description: `${e.target.value} · ${d.orderReference}` });
                      }}
                      className="h-9 rounded-lg border bg-background px-2 text-sm outline-none focus:border-ring"
                    >
                      {COURIERS.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </Td>
                  <Td>
                    <input
                      type="date"
                      aria-label={`Date de livraison pour ${d.orderReference}`}
                      value={d.date.slice(0, 10)}
                      onChange={(e) => setDelivery(d.id, { date: new Date(e.target.value).toISOString() })}
                      className="h-9 rounded-lg border bg-background px-2 text-sm outline-none focus:border-ring"
                    />
                  </Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={d.status} />
                      <select
                        aria-label={`Statut de livraison pour ${d.orderReference}`}
                        value={d.status}
                        onChange={(e) => {
                          setDelivery(d.id, { status: e.target.value as DeliveryStatus });
                          toast.success("Livraison mise à jour", { description: `${d.orderReference} : ${e.target.value}` });
                        }}
                        className="h-9 rounded-lg border bg-background px-2 text-sm outline-none focus:border-ring"
                      >
                        {STATUSES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TableShell>
      <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <XCircle className="size-3.5" /> En cas d’échec, recontactez le client puis replanifiez la livraison.
      </p>
    </>
  );
}
