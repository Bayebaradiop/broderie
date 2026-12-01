"use client";

import { SmartImage } from "@/components/shared/smart-image";
import { promoCodes } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { cartSubtotal, type CartLine } from "@/store/cart";

export function computeTotals(lines: CartLine[], promoCode: string | null, deliveryFee: number | null) {
  const subtotal = cartSubtotal(lines);
  const pct = promoCode ? (promoCodes[promoCode] ?? 0) : 0;
  const discount = Math.round((subtotal * pct) / 100 / 100) * 100;
  const total = subtotal - discount + (deliveryFee ?? 0);
  return { subtotal, discount, pct, total };
}

export const hasMachine = (lines: CartLine[]) => lines.some((l) => l.productId.startsWith("p-") || l.productId.startsWith("c-"));

export function OrderSummary({
  lines,
  promoCode,
  deliveryFee,
  compact = false,
  children,
}: {
  lines: CartLine[];
  promoCode: string | null;
  deliveryFee: number | null;
  compact?: boolean;
  children?: React.ReactNode;
}) {
  const { subtotal, discount, pct, total } = computeTotals(lines, promoCode, deliveryFee);
  return (
    <div className="rounded-3xl border bg-card p-6 sm:p-7">
      <h2 className="font-serif text-2xl font-semibold text-brand">Récapitulatif</h2>
      {compact && (
        <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
          {lines.map((l) => (
            <li key={l.key} className="flex gap-3">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-sand">
                <SmartImage src={l.image} alt={l.imageAlt} fill sizes="64px" className="object-cover" />
                <span className="absolute -right-0 -top-0 flex size-5 items-center justify-center rounded-bl-lg bg-brand text-[10px] font-bold text-ivory">{l.quantity}</span>
              </div>
              <div className="min-w-0 flex-1 text-sm">
                <p className="truncate font-medium">{l.name}</p>
                <p className="text-xs text-muted-foreground">{[l.size && `Taille ${l.size}`, l.color].filter(Boolean).join(" · ")}</p>
              </div>
              <p className="text-sm font-medium">{formatPrice(l.price * l.quantity)}</p>
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-5 space-y-3 border-t pt-5 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Sous-total</dt>
          <dd className="font-medium">{formatPrice(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-brand-500">
            <dt>Code {promoCode} (−{pct} %)</dt>
            <dd className="font-medium">−{formatPrice(discount)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Livraison</dt>
          <dd className="font-medium">{deliveryFee === null ? "À convenir avec vous" : deliveryFee === 0 ? "Offerte" : formatPrice(deliveryFee)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t pt-4">
          <dt className="font-semibold">{deliveryFee === null ? "Total des articles" : "Total"}</dt>
          <dd className="font-serif text-3xl font-semibold text-brand">{formatPrice(total)}</dd>
        </div>
      </dl>
      {children}
    </div>
  );
}
