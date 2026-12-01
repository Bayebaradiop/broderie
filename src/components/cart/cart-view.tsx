"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Lock, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ProductCard } from "@/components/product/product-card";
import { EmptyState } from "@/components/shared/misc";
import { SmartImage } from "@/components/shared/smart-image";
import { getBestSellers, getProductBySlug, promoCodes } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { cartCount, cartSubtotal, useCart } from "@/store/cart";
import { cartWhatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { useHydrated } from "@/store/hydration";
import { OrderSummary } from "./order-summary";

export function CartView() {
  const hydrated = useHydrated();
  const { lines, promoCode, setQuantity, remove, applyPromo, add } = useCart();
  const [code, setCode] = useState("");

  if (!hydrated) {
    return (
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]" aria-busy="true">
        <div className="space-y-4">
          {[0, 1].map((i) => (
            <div key={i} className="flex gap-5 rounded-2xl border bg-card p-4">
              <div className="size-28 animate-pulse rounded-xl bg-sand" />
              <div className="flex-1 space-y-3 py-2">
                <div className="h-5 w-1/2 animate-pulse rounded bg-sand" />
                <div className="h-4 w-1/3 animate-pulse rounded bg-sand" />
              </div>
            </div>
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-3xl bg-sand" />
      </div>
    );
  }

  if (lines.length === 0) {
    const suggestions = getBestSellers(4);
    return (
      <div className="mt-10">
        <EmptyState
          icon={<ShoppingBag className="size-7" />}
          title="Votre panier est vide"
          description="Parcourez nos collections et laissez-vous inspirer : grands boubous, kaftans, machines et couveuses vous attendent."
          action={
            <Link href="/boutique" className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-ivory">
              Découvrir la boutique <ArrowRight className="size-4" />
            </Link>
          }
        />
        <h2 className="mb-8 mt-16 text-3xl font-semibold text-brand">Nos best-sellers</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {suggestions.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    );
  }

  const onApply = (e: React.FormEvent) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (promoCodes[c]) {
      applyPromo(c);
      toast.success(`Code ${c} appliqué`, { description: `−${promoCodes[c]} % sur votre commande` });
      setCode("");
    } else {
      toast.error("Code promo invalide", { description: "Essayez TERANGA10 pour la démo." });
    }
  };

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
      <div>
        <p className="mb-4 text-sm text-muted-foreground">
          {cartCount(lines)} article{cartCount(lines) > 1 ? "s" : ""}
        </p>
        <ul className="space-y-4">
          <AnimatePresence initial={false}>
            {lines.map((l) => (
              <motion.li
                key={l.key}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -40, height: 0, marginTop: 0 }}
                className="flex gap-4 rounded-2xl border bg-card p-4 sm:gap-5"
              >
                <Link href={`/produit/${l.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-sand sm:size-32">
                  <SmartImage src={l.image} alt={l.imageAlt} fill sizes="128px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex justify-between gap-3">
                    <div className="min-w-0">
                      <Link href={`/produit/${l.slug}`} className="font-serif text-xl font-semibold leading-tight text-brand hover:underline">
                        {l.name}
                      </Link>
                      <p className="mt-1 text-sm text-muted-foreground">{[l.size && `Taille ${l.size}`, l.color].filter(Boolean).join(" · ") || "Article standard"}</p>
                    </div>
                    <p className="shrink-0 font-semibold">{formatPrice(l.price * l.quantity)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex h-10 items-center rounded-full border">
                      <button type="button" aria-label={`Diminuer la quantité de ${l.name}`} onClick={() => setQuantity(l.key, l.quantity - 1)} disabled={l.quantity <= 1} className="flex size-10 items-center justify-center rounded-full disabled:opacity-30">
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-7 text-center text-sm font-semibold">{l.quantity}</span>
                      <button type="button" aria-label={`Augmenter la quantité de ${l.name}`} onClick={() => setQuantity(l.key, l.quantity + 1)} disabled={l.quantity >= l.stock} className="flex size-10 items-center justify-center rounded-full disabled:opacity-30">
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const line = l;
                        remove(l.key);
                        toast("Article retiré", {
                          description: line.name,
                          action: {
                            label: "Annuler",
                            onClick: () =>
                              useCart.setState((s) => ({ lines: [...s.lines, line] })),
                          },
                        });
                      }}
                      aria-label={`Retirer ${l.name}`}
                      className="-mr-2 inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-full px-2 text-sm text-muted-foreground transition hover:text-destructive"
                    >
                      <Trash2 className="size-4" /> <span className="hidden sm:inline">Retirer</span>
                    </button>
                  </div>
                  {l.quantity >= l.stock && <p className="mt-2 text-xs text-gold-600">Quantité maximale disponible atteinte</p>}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <Link href="/boutique" className="mt-6 inline-flex text-sm font-medium text-brand hover:underline">
          ← Continuer mes achats
        </Link>
      </div>

      <div className="space-y-4 lg:sticky lg:top-28 lg:h-fit">
        <OrderSummary lines={lines} promoCode={promoCode} deliveryFee={null}>
          <form onSubmit={onApply} className="mt-5 flex gap-2">
            <label htmlFor="promo" className="sr-only">
              Code promo
            </label>
            <div className="relative flex-1">
              <Tag className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input id="promo" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code promo" className="h-11 w-full rounded-full border bg-background pl-10 pr-3 text-sm uppercase outline-none focus:border-gold" />
            </div>
            <button type="submit" className="h-11 rounded-full border border-brand px-4 text-sm font-semibold text-brand hover:bg-brand hover:text-ivory">
              Appliquer
            </button>
          </form>
          {promoCode && (
            <button type="button" onClick={() => applyPromo(null)} className="mt-2 text-xs text-muted-foreground hover:text-destructive">
              Retirer le code {promoCode}
            </button>
          )}
          <Link href="/commande" className="mt-6 flex h-13 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-ivory transition hover:bg-brand-600">
            <Lock className="size-4" /> Valider ma commande
          </Link>
          <a
            href={cartWhatsappUrl(lines, cartSubtotal(lines))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-white transition hover:brightness-105"
          >
            <WhatsAppIcon className="size-5" /> Commander via WhatsApp
          </a>
          <p className="mt-3 text-center text-xs text-muted-foreground">Aucun paiement en ligne : vous réglez à la livraison ou par mobile money.</p>
        </OrderSummary>
        {/* Suggestion d'accessoire */}
        <div className="rounded-2xl bg-sand/70 p-4 text-sm">
          <p className="font-medium">Pensez aux accessoires</p>
          <p className="mt-1 text-muted-foreground">Fils, pieds-de-biche, mireuse… livrés avec votre commande.</p>
          <button
            type="button"
            onClick={() => {
              const p = getProductBySlug("lot-10-cones-fil-a-coudre");
              if (p) {
                add(p);
                toast.success("Ajouté au panier", { description: p.name });
              }
            }}
            className="mt-3 font-semibold text-brand hover:underline"
          >
            + Ajouter un lot de 10 cônes de fil ({formatPrice(18000)})
          </button>
        </div>
      </div>
    </div>
  );
}
