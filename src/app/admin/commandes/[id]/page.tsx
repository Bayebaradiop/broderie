"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, MapPin, Phone, Printer, User } from "lucide-react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { AdminPageHeader, btn, Panel } from "@/components/admin/ui";
import { EmptyState } from "@/components/shared/misc";
import { SmartImage } from "@/components/shared/smart-image";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/store/admin";
import type { OrderStatus } from "@/types";
import { toWhatsappNumber } from "@/lib/phone";

const FLOW: OrderStatus[] = ["En attente", "Confirmée", "Payée", "En livraison", "Livrée"];

export default function AdminOrderDetail() {
  const { id } = useParams<{ id: string }>();
  const { orders, setOrderStatus, payments, deliveries } = useAdmin();
  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <EmptyState
        icon={<User className="size-7" />}
        title="Commande introuvable"
        action={<Link href="/admin/commandes" className={btn.primary}>Retour aux commandes</Link>}
      />
    );
  }

  const idx = FLOW.indexOf(order.status);
  const itemsTotal = order.items.reduce((s, it) => s + it.price * it.quantity, 0);
  const next = idx >= 0 && idx < FLOW.length - 1 ? FLOW[idx + 1] : null;
  const orderPayments = payments.filter((p) => p.orderReference === order.reference);
  const delivery = deliveries.find((d) => d.orderReference === order.reference);
  const phoneDigits = toWhatsappNumber(order.phone);

  const change = (s: OrderStatus) => {
    setOrderStatus(order.id, s);
    toast.success(`Commande ${order.reference}`, { description: `Statut : ${s}` });
  };

  return (
    <>
      <Link href="/admin/commandes" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Commandes
      </Link>
      <AdminPageHeader
        title={`Commande ${order.reference}`}
        description={`Passée le ${formatDate(order.createdAt, true)}`}
        actions={
          <>
            <button type="button" onClick={() => window.print()} className={btn.outline}>
              <Printer className="size-4" /> Imprimer
            </button>
            {order.status !== "Annulée" && order.status !== "Livrée" && (
              <button type="button" onClick={() => change("Annulée")} className={cn(btn.outline, "text-destructive")}>
                Annuler la commande
              </button>
            )}
            {next && order.status !== "Annulée" && (
              <button type="button" onClick={() => change(next)} className={btn.primary}>
                <Check className="size-4" /> Passer à « {next} »
              </button>
            )}
          </>
        }
      />

      <Panel className="mb-6">
        {order.status === "Annulée" ? (
          <p className="flex items-center gap-3 text-sm">
            <StatusBadge status="Annulée" /> Cette commande a été annulée.
            <button type="button" onClick={() => change("En attente")} className="font-medium text-primary hover:underline">
              Réactiver
            </button>
          </p>
        ) : (
          <ol className="grid grid-cols-5 gap-2">
            {FLOW.map((s, i) => (
              <li key={s}>
                <button type="button" onClick={() => change(s)} className="w-full text-left" aria-current={s === order.status ? "step" : undefined}>
                  <span className={cn("block h-1.5 rounded-full transition", i <= idx ? "bg-primary" : "bg-muted")} />
                  <span className={cn("mt-2 block text-xs sm:text-sm", i <= idx ? "font-semibold" : "text-muted-foreground")}>{s}</span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </Panel>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title="Articles" className="xl:col-span-2">
          <ul className="divide-y">
            {order.items.map((it) => (
              <li key={it.productId + (it.size ?? "")} className="flex items-center gap-4 py-3">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                  <SmartImage src={it.image} alt="" fill sizes="56px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{it.name}</p>
                  <p className="text-sm text-muted-foreground">{[it.size && `Taille ${it.size}`, it.color].filter(Boolean).join(" · ") || "—"}</p>
                </div>
                <p className="text-sm tabular-nums text-muted-foreground">{formatPrice(it.price)} × {it.quantity}</p>
                <p className="w-28 text-right font-semibold tabular-nums">{formatPrice(it.price * it.quantity)}</p>
              </li>
            ))}
          </ul>
          <dl className="ml-auto mt-4 max-w-xs space-y-2 border-t pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Sous-total</dt><dd className="tabular-nums">{formatPrice(itemsTotal)}</dd></div>
            {itemsTotal > order.subtotal && (
              <div className="flex justify-between"><dt className="text-muted-foreground">Remise</dt><dd className="tabular-nums">−{formatPrice(itemsTotal - order.subtotal)}</dd></div>
            )}
            <div className="flex justify-between"><dt className="text-muted-foreground">Livraison</dt><dd className="tabular-nums">{order.deliveryToArrange ? "À convenir" : order.deliveryFee ? formatPrice(order.deliveryFee) : "Offerte"}</dd></div>
            <div className="flex justify-between text-base font-semibold"><dt>Total</dt><dd className="tabular-nums">{formatPrice(order.total)}</dd></div>
          </dl>
        </Panel>

        <div className="space-y-6">
          <Panel title="Client">
            <div className="space-y-2.5 text-sm">
              <p className="flex items-center gap-2"><User className="size-4 text-muted-foreground" /> {order.customerName}</p>
              <p className="flex items-center gap-2"><Phone className="size-4 text-muted-foreground" /> <a href={`tel:+${phoneDigits}`} className="hover:underline">{order.phone}</a></p>
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 text-muted-foreground" /> {order.district}, {order.address}</p>
              {order.note && <p className="rounded-lg bg-muted p-3 text-xs">Note : {order.note}</p>}
            </div>
            <a
              href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(`Bonjour ${order.customerName.split(" ")[0]}, Maison Teranga vous confirme la commande ${order.reference} (${formatPrice(order.total)}).`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex h-10 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-semibold text-white"
            >
              <WhatsAppIcon className="size-4" /> Confirmer sur WhatsApp
            </a>
          </Panel>
          <Panel title="Paiement">
            <div className="flex items-center justify-between text-sm">
              <span>{order.paymentMethod}</span>
              <StatusBadge status={order.paymentStatus} />
            </div>
            {orderPayments.length > 0 ? (
              <ul className="mt-3 space-y-1.5 border-t pt-3 text-xs text-muted-foreground">
                {orderPayments.map((p) => (
                  <li key={p.id} className="flex justify-between"><span>{formatDate(p.date)} · {p.reference}</span><span className="font-medium text-foreground">{formatPrice(p.amount)}</span></li>
                ))}
              </ul>
            ) : (
              <Link href="/admin/paiements" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">Enregistrer un paiement</Link>
            )}
          </Panel>
          <Panel title="Livraison">
            {delivery ? (
              <div className="space-y-1 text-sm">
                <div className="flex items-center justify-between"><span>{delivery.courier}</span><StatusBadge status={delivery.status} /></div>
                <p className="text-muted-foreground">Prévue le {formatDate(delivery.date)}</p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Pas encore planifiée.</p>
            )}
            <Link href="/admin/livraisons" className="mt-3 inline-block text-sm font-medium text-primary hover:underline">Gérer les livraisons</Link>
          </Panel>
        </div>
      </div>
    </>
  );
}
