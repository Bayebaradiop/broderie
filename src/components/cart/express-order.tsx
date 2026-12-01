"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Lock, MapPin, Minus, Pencil, Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { SmartImage } from "@/components/shared/smart-image";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { formatPrice } from "@/lib/format";
import { makeId, makeReference, nowIso } from "@/lib/ids";
import { normalizeSnPhone } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { orderWhatsappUrl } from "@/lib/whatsapp";
import { useAdmin } from "@/store/admin";
import { useCart } from "@/store/cart";
import { savedProfile, useCustomer } from "@/store/customer";
import { useUI } from "@/store/ui";
import type { Order, Product } from "@/types";

/**
 * « Commander maintenant » : la commande la plus rapide possible.
 * Un seul écran, sans panier ni page de commande. Client déjà venu : coordonnées
 * pré-remplies, il ne reste qu'à appuyer sur le bouton. La commande part sur WhatsApp.
 */
export function ExpressOrder() {
  const express = useUI((s) => s.express);
  const close = useUI((s) => s.closeExpress);
  return (
    <Dialog open={!!express} onOpenChange={(o) => !o && close()}>
      <DialogContent
        initialFocus={() => document.getElementById("xp-submit")}
        className="top-auto bottom-0 max-h-[94svh] max-w-full translate-y-0 gap-0 overflow-y-auto rounded-b-none rounded-t-3xl p-0 sm:top-1/2 sm:bottom-auto sm:max-w-lg sm:-translate-y-1/2 sm:rounded-3xl">
        {express && <ExpressBody key={express.product.id} {...express} onDone={close} />}
      </DialogContent>
    </Dialog>
  );
}

function ExpressBody({ product, size: initialSize, color: initialColor, quantity, onDone }: { product: Product; size?: string; color?: string; quantity: number; onDone: () => void }) {
  const router = useRouter();
  const addOrder = useAdmin((s) => s.addOrder);
  const setLastOrder = useCart((s) => s.setLastOrder);
  const saveProfile = useCustomer((s) => s.save);

  const [profile] = useState(savedProfile);
  const known = !!(profile.name && profile.phone && (profile.district || profile.address));
  const [editing, setEditing] = useState(!known);

  const [size, setSize] = useState(initialSize);
  const [color, setColor] = useState(initialColor);
  const [qty, setQty] = useState(quantity);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState([profile.district, profile.address].filter(Boolean).join(", "));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const thumb = product.colors?.find((c) => c.name === color)?.image ?? product.images[0];
  const subtotal = product.price * qty;
  const total = subtotal;

  const submit = () => {
    const e: Record<string, string> = {};
    if (product.sizes?.length && !size) e.size = "Choisissez votre taille";
    if (name.trim().length < 2) e.name = "Indiquez votre nom";
    if (!normalizeSnPhone(phone)) e.phone = "Numéro invalide, ex. 67 74 22 74 ou +226 67 74 22 74";
    if (address.trim().length < 3) e.address = "Indiquez votre quartier et un repère";
    setErrors(e);
    if (Object.keys(e).length) {
      if (e.name || e.phone || e.address) setEditing(true);
      return;
    }
    const tel = normalizeSnPhone(phone)!;
    const [district, ...rest] = address.split(",");
    const order: Order = {
      id: makeId("ord"),
      reference: makeReference("MT", 2612),
      customerId: "cus-web",
      customerName: name.trim(),
      phone: tel,
      district: district.trim(),
      address: rest.join(",").trim() || "Adresse à préciser",
      items: [{ productId: product.id, name: product.name, image: (product.colors?.find((c) => c.name === color)?.image ?? product.images[0]).src, price: product.price, quantity: qty, size, color }],
      subtotal,
      deliveryFee: 0,
      deliveryToArrange: true,
      total,
      status: "En attente",
      paymentMethod: "À convenir",
      paymentStatus: "Non payé",
      createdAt: nowIso(),
    };
    addOrder(order);
    setLastOrder(order);
    saveProfile({ name: order.customerName, phone: tel, district: order.district, address: rest.join(",").trim() });
    window.open(orderWhatsappUrl(order), "_blank", "noopener,noreferrer");
    onDone();
    router.push("/commande/confirmation");
  };

  const input = (err?: string) =>
    cn("h-12 w-full rounded-xl border bg-card px-3.5 text-[15px] outline-none focus:border-gold focus:ring-3 focus:ring-gold/20", err && "border-destructive");

  return (
    <div className="flex flex-col">
      <div className="border-b px-5 pb-4 pt-5">
        <DialogTitle className="font-serif text-2xl font-semibold text-brand">Commander maintenant</DialogTitle>
        <DialogDescription className="mt-0.5 text-sm">Rien à payer maintenant : livraison et paiement se règlent ensuite avec nous.</DialogDescription>
      </div>

      <div className="space-y-5 px-5 py-5">
        {/* Produit */}
        <div className="flex gap-3">
          <div className={cn("relative size-20 shrink-0 overflow-hidden rounded-xl", thumb.packshot ? "border bg-white" : "bg-sand")}>
            <SmartImage key={thumb.src} src={thumb.src} alt={thumb.alt} fill sizes="80px" className={thumb.packshot ? "object-contain p-1" : "object-cover"} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold leading-snug">{product.name}</p>
            <p className="text-sm font-semibold text-brand">{formatPrice(product.price)}</p>
            <div className="mt-2 flex h-9 w-fit items-center rounded-full border bg-card">
              <button type="button" aria-label="Diminuer la quantité" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex size-9 items-center justify-center"><Minus className="size-3.5" /></button>
              <span className="w-6 text-center text-sm font-semibold" aria-live="polite">{qty}</span>
              <button type="button" aria-label="Augmenter la quantité" onClick={() => setQty((q) => Math.min(Math.max(product.stock, 1), q + 1))} className="flex size-9 items-center justify-center"><Plus className="size-3.5" /></button>
            </div>
          </div>
        </div>

        {product.sizes && (
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Taille {errors.size && <span className="font-normal text-destructive">: {errors.size}</span>}</legend>
            <div className="grid grid-cols-6 gap-1.5">
              {product.sizes.map((s) => (
                <button key={s} type="button" aria-pressed={size === s} onClick={() => setSize(s)} className={cn("h-10 rounded-lg border text-sm font-semibold", size === s ? "border-brand bg-brand text-ivory" : "bg-card", errors.size && !size && "border-destructive")}>
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
        )}
        {product.colors && product.colors.length > 1 && (
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Couleur : <strong>{color}</strong></legend>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button key={c.name} type="button" aria-label={c.name} aria-pressed={color === c.name} onClick={() => setColor(c.name)} className={cn("size-8 rounded-full border-2", color === c.name ? "border-gold ring-2 ring-gold/30" : "border-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]")} style={{ backgroundColor: c.hex }} />
              ))}
            </div>
          </fieldset>
        )}

        {/* Coordonnées : résumé pour un client déjà venu, sinon 3 champs */}
        {!editing ? (
          <div className="flex items-start gap-3 rounded-2xl bg-sand/70 p-4 text-sm">
            <MapPin className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">Livrer à {name}</p>
              <p className="text-muted-foreground">{phone} · {address}</p>
            </div>
            <button type="button" onClick={() => setEditing(true)} className="inline-flex items-center gap-1 text-sm font-medium text-brand">
              <Pencil className="size-3.5" /> Modifier
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <label htmlFor="xp-name" className="mb-1 block text-sm font-medium">Votre nom</label>
              <input id="xp-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Ex. Moussa Diop" className={input(errors.name)} aria-invalid={!!errors.name} />
              {errors.name && <p role="alert" className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="xp-phone" className="mb-1 block text-sm font-medium">Numéro WhatsApp</label>
              <input id="xp-phone" value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="Votre numéro WhatsApp" className={input(errors.phone)} aria-invalid={!!errors.phone} />
              {errors.phone && <p role="alert" className="mt-1 text-xs text-destructive">{errors.phone}</p>}
            </div>
            <div>
              <label htmlFor="xp-address" className="mb-1 block text-sm font-medium">Où vous livrer ?</label>
              <input id="xp-address" value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" placeholder="Quartier + repère, ex. Mermoz, près de la pharmacie" className={input(errors.address)} aria-invalid={!!errors.address} />
              {errors.address && <p role="alert" className="mt-1 text-xs text-destructive">{errors.address}</p>}
            </div>
          </div>
        )}

        <dl className="space-y-1.5 rounded-2xl border p-4 text-sm">
          <div className="flex justify-between"><dt className="text-muted-foreground">Article{qty > 1 ? "s" : ""} ({qty})</dt><dd>{formatPrice(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Livraison et paiement</dt><dd>À convenir avec vous</dd></div>
          <div className="flex items-baseline justify-between border-t pt-2"><dt className="font-semibold">Total des articles</dt><dd className="font-serif text-2xl font-semibold text-brand">{formatPrice(total)}</dd></div>
        </dl>
      </div>

      <div className="sticky bottom-0 border-t bg-card px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
        <button id="xp-submit" type="button" onClick={submit} className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-base font-semibold text-white shadow-lg shadow-[#25D366]/25 transition hover:brightness-105 active:scale-[0.99]">
          <WhatsAppIcon className="size-5" /> Commander · {formatPrice(total)}
        </button>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <Lock className="size-3" /> La commande s’ouvre dans WhatsApp : appuyez sur « Envoyer ».
        </p>
      </div>
    </div>
  );
}
