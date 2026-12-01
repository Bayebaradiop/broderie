"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, ChevronDown, Lock, Phone, ShoppingBag } from "lucide-react";
import { Field, TextArea, TextInput } from "@/components/forms/fields";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { EmptyState } from "@/components/shared/misc";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { makeId, makeReference, nowIso } from "@/lib/ids";
import { normalizeSnPhone, snPhoneSchema } from "@/lib/phone";
import { orderWhatsappUrl } from "@/lib/whatsapp";
import { useAdmin } from "@/store/admin";
import { useCart } from "@/store/cart";
import { savedProfile, useCustomer } from "@/store/customer";
import { useHydrated } from "@/store/hydration";
import type { Order } from "@/types";
import { computeTotals, OrderSummary } from "./order-summary";
import { VoiceNoteHint } from "@/components/shared/trust";

const schema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom"),
  phone: snPhoneSchema,
  address: z.string().trim().min(3, "Indiquez votre quartier et un repère"),
  note: z.string().max(400, "400 caractères maximum"),
});

type FormValues = z.infer<typeof schema>;

/**
 * Commande en 1 écran et 3 champs (nom, téléphone, adresse), pré-remplis si le
 * client a déjà commandé. La commande part ensuite sur WhatsApp.
 */
export function CheckoutForm() {
  const hydrated = useHydrated();
  const router = useRouter();
  const { lines, promoCode, clear, setLastOrder } = useCart();
  const addOrder = useAdmin((s) => s.addOrder);
  const saveProfile = useCustomer((s) => s.save);
  const [showNote, setShowNote] = useState(false);

  const [defaults] = useState<FormValues>(() => {
    const p = savedProfile();
    return {
      name: p.name,
      phone: p.phone,
      address: [p.district, p.address].filter(Boolean).join(", "),
      note: "",
    };
  });
  const returning = !!defaults.name && !!defaults.phone;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: "onTouched", defaultValues: defaults });

  // Livraison et paiement gérés hors du site : rien à calculer ici
  const deliveryFee = null;

  if (!hydrated) return <div className="mt-10 h-96 animate-pulse rounded-3xl bg-sand" aria-busy="true" />;

  if (lines.length === 0) {
    return (
      <div className="mt-10">
        <EmptyState
          icon={<ShoppingBag className="size-7" />}
          title="Votre panier est vide"
          description="Ajoutez des articles à votre panier avant de passer commande."
          action={
            <Link href="/boutique" className="inline-flex h-12 items-center rounded-full bg-brand px-7 font-semibold text-ivory">
              Aller à la boutique
            </Link>
          }
        />
      </div>
    );
  }

  const onSubmit = async (v: FormValues) => {
    const phone = normalizeSnPhone(v.phone)!;
    const [district, ...rest] = v.address.split(",");
    const { subtotal, discount, total } = computeTotals(lines, promoCode, deliveryFee);
    const order: Order = {
      id: makeId("ord"),
      reference: makeReference("MT", 2612),
      customerId: "cus-web",
      customerName: v.name.trim(),
      phone,
      district: district.trim(),
      address: rest.join(",").trim() || "Adresse à préciser",
      items: lines.map((l) => ({ productId: l.productId, name: l.name, image: l.image, price: l.price, quantity: l.quantity, size: l.size, color: l.color })),
      subtotal: subtotal - discount,
      deliveryFee: 0,
      deliveryToArrange: true,
      total,
      status: "En attente",
      paymentMethod: "À convenir",
      paymentStatus: "Non payé",
      createdAt: nowIso(),
      note: v.note || undefined,
    };
    addOrder(order);
    setLastOrder(order);
    saveProfile({ name: order.customerName, phone, district: order.district, address: rest.join(",").trim() });
    // Envoi de la commande sur WhatsApp (message pré-rempli vers le numéro de la boutique).
    // Si le navigateur bloque l'ouverture, la page de confirmation propose un bouton.
    window.open(orderWhatsappUrl(order, discount), "_blank", "noopener,noreferrer");
    clear();
    router.push("/commande/confirmation");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 grid gap-8 pb-24 sm:mt-8 lg:grid-cols-[1fr_400px] lg:gap-10 lg:pb-0">
      <div className="space-y-5">
        <div className="flex items-start gap-3 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/10 p-4 text-sm">
          <WhatsAppIcon className="mt-0.5 size-6 shrink-0 text-[#128C7E]" />
          <p>
            <strong>3 informations et c’est fini.</strong> Votre commande s’ouvre ensuite dans WhatsApp : appuyez sur
            « Envoyer ». Rien à payer maintenant : livraison et paiement se règlent ensuite avec nous.
          </p>
        </div>

        <section className="rounded-3xl border bg-card p-5 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl font-semibold text-brand">Vos informations</h2>
            {returning && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand">
                <Check className="size-3.5" /> Pré-rempli depuis votre dernière commande
              </span>
            )}
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Votre nom" required error={errors.name?.message}>
              {(a) => <TextInput {...a} autoComplete="name" autoCapitalize="words" enterKeyHint="next" {...register("name")} placeholder="Ex. Moussa Diop" />}
            </Field>
            <Field label="Numéro WhatsApp" required error={errors.phone?.message} hint="Pour confirmer la commande">
              {(a) => <TextInput {...a} type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" {...register("phone")} placeholder="Votre numéro WhatsApp" />}
            </Field>
            <Field label="Adresse de livraison" required error={errors.address?.message} hint="Quartier + un repère : « Mermoz, près de la pharmacie »" className="sm:col-span-2">
              {(a) => <TextInput {...a} autoComplete="street-address" enterKeyHint="done" {...register("address")} placeholder="Ex. Sacré-Cœur 3, villa 42, près de la boulangerie" />}
            </Field>
          </div>


          {showNote ? (
            <Field label="Instructions pour le livreur" error={errors.note?.message} className="mt-6">
              {(a) => <TextArea {...a} autoFocus {...register("note")} placeholder="Appeler avant de passer, portail vert…" className="min-h-20" />}
            </Field>
          ) : (
            <button type="button" onClick={() => setShowNote(true)} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline">
              <ChevronDown className="size-4" /> Ajouter une instruction pour le livreur (facultatif)
            </button>
          )}
          {returning && (
            <button
              type="button"
              onClick={() => {
                setValue("name", "");
                setValue("phone", "");
                setValue("address", "");
              }}
              className="ml-4 mt-5 text-sm text-muted-foreground underline-offset-4 hover:underline"
            >
              Commander pour quelqu’un d’autre
            </button>
          )}
        </section>

        <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground lg:justify-start">
          <Phone className="size-4" /> Besoin d’aide ? Appelez-nous au{" "}
          <a href={siteConfig.phoneHref} className="font-semibold text-brand">
            {siteConfig.phone}
          </a>
        </p>
        <VoiceNoteHint className="lg:justify-start lg:text-left" />
      </div>

      <div className="space-y-4 lg:sticky lg:top-28 lg:h-fit">
        <OrderSummary lines={lines} promoCode={promoCode} deliveryFee={deliveryFee} compact>
          <button type="submit" disabled={isSubmitting} className="mt-5 hidden h-13 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-white transition hover:brightness-105 disabled:opacity-60 lg:flex">
            <WhatsAppIcon className="size-5" /> Envoyer ma commande sur WhatsApp
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <Lock className="size-3.5" /> Rien à payer maintenant · livraison et paiement à convenir
          </p>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            En envoyant votre commande, vous acceptez nos{" "}
            <Link href="/cgv" target="_blank" className="underline underline-offset-2 hover:text-brand">
              conditions générales de vente
            </Link>
            .
          </p>
        </OrderSummary>
      </div>

      {/* Barre d'envoi collante sur mobile */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t bg-ivory/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="font-serif text-xl font-semibold leading-tight text-brand">{formatPrice(computeTotals(lines, promoCode, deliveryFee).total)}</p>
        </div>
        <button type="submit" disabled={isSubmitting} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-white disabled:opacity-60">
          <WhatsAppIcon className="size-5 shrink-0" /> <span className="max-[359px]:hidden">Envoyer sur WhatsApp</span><span className="min-[360px]:hidden">Envoyer</span>
        </button>
      </div>
    </form>
  );
}
