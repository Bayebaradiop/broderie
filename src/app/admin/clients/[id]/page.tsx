"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Mail, MapPin, Phone, ShoppingBag, Wallet } from "lucide-react";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { AdminPageHeader, btn, KpiCard, Panel, Td, Th } from "@/components/admin/ui";
import { EmptyState } from "@/components/shared/misc";
import { StatusBadge } from "@/components/shared/status-badge";
import { getCustomer } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";
import { useAdmin } from "@/store/admin";
import { toWhatsappNumber } from "@/lib/phone";

export default function AdminCustomerDetail() {
  const { id } = useParams<{ id: string }>();
  const orders = useAdmin((s) => s.orders);
  const customer = getCustomer(id);

  if (!customer) {
    return <EmptyState icon={<ShoppingBag className="size-7" />} title="Client introuvable" action={<Link href="/admin/clients" className={btn.primary}>Retour</Link>} />;
  }
  const own = orders.filter((o) => o.customerId === customer.id);
  const valid = own.filter((o) => o.status !== "Annulée");
  const spent = valid.reduce((s, o) => s + o.total, 0);

  return (
    <>
      <Link href="/admin/clients" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Clients
      </Link>
      <AdminPageHeader title={customer.name} description={`${customer.type} · client depuis le ${formatDate(customer.createdAt)}`} />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6">
          <Panel title="Coordonnées">
            <div className="space-y-2.5 text-sm">
              <p className="flex items-center gap-2"><Phone className="size-4 text-muted-foreground" /> {customer.phone}</p>
              <p className="flex items-center gap-2"><Mail className="size-4 text-muted-foreground" /> {customer.email}</p>
              <p className="flex items-center gap-2"><MapPin className="size-4 text-muted-foreground" /> {customer.district}</p>
            </div>
            <a href={`https://wa.me/${toWhatsappNumber(customer.phone)}`} target="_blank" rel="noopener noreferrer" className="mt-4 flex h-10 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-semibold text-white">
              <WhatsAppIcon className="size-4" /> Écrire sur WhatsApp
            </a>
          </Panel>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <KpiCard label="Commandes" value={String(valid.length)} icon={<ShoppingBag className="size-4.5" />} hint="hors annulées" />
            <KpiCard label="Total dépensé" value={formatPrice(spent)} icon={<Wallet className="size-4.5" />} hint={valid.length ? `panier moyen ${formatPrice(Math.round(spent / valid.length))}` : "aucun achat"} />
          </div>
        </div>
        <Panel title="Historique des commandes" flush className="xl:col-span-2">
          {own.length === 0 ? (
            <p className="px-6 pb-6 text-sm text-muted-foreground">Aucune commande pour ce client.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead className="border-y bg-muted/50">
                  <tr><Th>Commande</Th><Th>Date</Th><Th>Articles</Th><Th>Total</Th><Th>Statut</Th></tr>
                </thead>
                <tbody className="divide-y">
                  {own.map((o) => (
                    <tr key={o.id} className="hover:bg-muted/40">
                      <Td><Link href={`/admin/commandes/${o.id}`} className="font-semibold hover:underline">{o.reference}</Link></Td>
                      <Td className="text-muted-foreground">{formatDate(o.createdAt)}</Td>
                      <Td className="max-w-56 truncate">{o.items.map((i) => i.name).join(", ")}</Td>
                      <Td className="font-medium tabular-nums">{formatPrice(o.total)}</Td>
                      <Td><StatusBadge status={o.status} /></Td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      </div>
    </>
  );
}
