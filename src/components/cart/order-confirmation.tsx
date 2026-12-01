"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ClipboardCheck, PackageCheck, PhoneCall, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { SmartImage } from "@/components/shared/smart-image";
import { orderWhatsappUrl } from "@/lib/whatsapp";
import { formatDate, formatPrice } from "@/lib/format";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/store/hydration";

export function OrderConfirmation() {
  const hydrated = useHydrated();
  const order = useCart((s) => s.lastOrder);

  if (!hydrated) return <div className="mx-auto h-96 max-w-3xl animate-pulse rounded-3xl bg-sand" />;

  if (!order) {
    return (
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-4xl font-semibold text-brand">Aucune commande récente</h1>
        <p className="mt-3 text-muted-foreground">Retrouvez l’historique de vos commandes dans votre espace client.</p>
        <Link href="/compte" className="mt-6 inline-flex h-12 items-center rounded-full bg-brand px-7 font-semibold text-ivory">
          Mon compte
        </Link>
      </div>
    );
  }

  const itemsTotal = order.items.reduce((s, it) => s + it.price * it.quantity, 0);
  const discount = itemsTotal - order.subtotal;

  const steps = [
    { icon: ClipboardCheck, label: "Commande préparée", done: true },
    { icon: PhoneCall, label: "Confirmation WhatsApp", done: false },
    { icon: PackageCheck, label: "Préparation", done: false },
    { icon: Truck, label: "Livraison et paiement", done: false },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 14 }}>
          <CheckCircle2 className="mx-auto size-20 text-brand-500" aria-hidden />
        </motion.div>
        <p className="eyebrow mt-6">Merci {order.customerName.split(" ")[0]} !</p>
        <h1 className="mt-2 text-4xl font-semibold text-brand sm:text-5xl">Votre commande est prête</h1>
        <p className="mt-4 text-muted-foreground">
          Numéro de commande : <strong className="text-lg text-foreground">{order.reference}</strong>
          <br />
          Le récapitulatif s’est ouvert dans WhatsApp : appuyez sur <strong className="text-foreground">« Envoyer »</strong>{" "}
          pour nous le transmettre. Nous confirmons votre commande au {order.phone} en quelques minutes (de 9 h à 20 h).
        </p>
        <a
          href={orderWhatsappUrl(order, discount)}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-6 flex h-13 w-full max-w-sm items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 font-semibold text-white shadow-lg shadow-[#25D366]/30 transition hover:brightness-105"
        >
          <WhatsAppIcon className="size-5" /> Envoyer sur WhatsApp
        </a>
        <p className="mt-2 text-xs text-muted-foreground">WhatsApp ne s’est pas ouvert ? Appuyez sur ce bouton.</p>
      </div>

      <ol className="mt-12 grid grid-cols-4 gap-2">
        {steps.map(({ icon: Icon, label, done }, i) => (
          <li key={label} className="flex flex-col items-center text-center">
            <div className="flex w-full items-center">
              <span className={`h-0.5 flex-1 ${i === 0 ? "bg-transparent" : done ? "bg-brand" : "bg-border"}`} />
              <span className={`flex size-11 items-center justify-center rounded-full ${done ? "bg-brand text-ivory" : "border-2 bg-card text-muted-foreground"}`}>
                <Icon className="size-5" aria-hidden />
              </span>
              <span className={`h-0.5 flex-1 ${i === steps.length - 1 ? "bg-transparent" : "bg-border"}`} />
            </div>
            <span className="mt-2 text-xs font-medium sm:text-sm">{label}</span>
          </li>
        ))}
      </ol>

      <div className="mt-12 rounded-3xl border bg-card p-6 sm:p-8">
        <div className="flex flex-wrap justify-between gap-4 border-b pb-5 text-sm">
          <div>
            <p className="text-muted-foreground">Date</p>
            <p className="font-medium">{formatDate(order.createdAt, true)}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Paiement</p>
            <p className="font-medium">{order.paymentMethod}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Livraison</p>
            <p className="font-medium">
              {order.district}, {order.address}
            </p>
          </div>
        </div>
        <ul className="divide-y">
          {order.items.map((it) => (
            <li key={it.productId + (it.size ?? "") + (it.color ?? "")} className="flex items-center gap-4 py-4">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-sand">
                <SmartImage src={it.image} alt={it.name} fill sizes="64px" className="object-cover" />
              </div>
              <div className="flex-1 text-sm">
                <p className="font-medium">{it.name}</p>
                <p className="text-muted-foreground">
                  {[it.size && `Taille ${it.size}`, it.color, `Qté ${it.quantity}`].filter(Boolean).join(" · ")}
                </p>
              </div>
              <p className="text-sm font-semibold">{formatPrice(it.price * it.quantity)}</p>
            </li>
          ))}
        </ul>
        <dl className="space-y-2 border-t pt-5 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Sous-total</dt>
            <dd>{formatPrice(itemsTotal)}</dd>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-brand-500">
              <dt>Remise (code promo)</dt>
              <dd>−{formatPrice(discount)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Livraison</dt>
            <dd>{order.deliveryToArrange ? "À convenir" : order.deliveryFee === 0 ? "Offerte" : formatPrice(order.deliveryFee)}</dd>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <dt>{order.deliveryToArrange ? "Total des articles" : "Total à régler"}</dt>
            <dd className="text-brand">{formatPrice(order.total)}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href={`/suivi?ref=${order.reference}`} className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 font-semibold text-ivory">
          Suivre ma commande
        </Link>
        <Link href="/boutique" className="inline-flex h-12 items-center justify-center rounded-full border px-6 font-medium">
          Continuer mes achats
        </Link>
      </div>
    </div>
  );
}
