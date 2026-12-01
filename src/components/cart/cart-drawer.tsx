"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { SmartImage } from "@/components/shared/smart-image";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { getProducts } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { cartWhatsappUrl } from "@/lib/whatsapp";
import { cartCount, cartSubtotal, useCart } from "@/store/cart";
import { useHydrated } from "@/store/hydration";
import { useUI } from "@/store/ui";
import { useAddToCart } from "./use-add-to-cart";
import { VoiceNoteHint } from "@/components/shared/trust";

/** Tiroir panier latéral, ouvert après chaque ajout (référence : Shopify, Zara, Nike). */
export function CartDrawer() {
  const hydrated = useHydrated();
  const { cartOpen, setCartOpen, justAdded } = useUI();
  const { lines, setQuantity, remove } = useCart();
  const addToCart = useAddToCart();
  const count = hydrated ? cartCount(lines) : 0;
  const subtotal = cartSubtotal(lines);
  const close = () => setCartOpen(false);

  // Suggestions : accessoires non présents dans le panier
  const inCart = new Set(lines.map((l) => l.productId));
  const suggestions = getProducts()
    .filter((p) => p.category === "accessoires" && !inCart.has(p.id) && p.stock > 0)
    .slice(0, 2);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="w-full gap-0 bg-ivory p-0 sm:max-w-md!">
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle className="font-serif text-2xl text-brand">
            Mon panier {count > 0 && <span className="font-sans text-base font-normal text-muted-foreground">({count})</span>}
          </SheetTitle>
          <SheetDescription className="flex items-center gap-1.5 text-xs">
            <Truck className="size-3.5" aria-hidden /> Rien à payer sur le site · livraison et paiement convenus avec vous
          </SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-brand-50 text-brand">
              <ShoppingBag className="size-7" />
            </span>
            <p className="font-serif text-2xl font-semibold text-brand">Votre panier est vide</p>
            <p className="text-sm text-muted-foreground">Découvrez nos tenues, machines et couveuses.</p>
            <div className="mt-2 grid w-full grid-cols-2 gap-2">
              {[
                ["Tenues", "/boutique/tenues"],
                ["Piqueuses", "/boutique/piqueuses"],
                ["Couveuses", "/boutique/couveuses"],
                ["Toute la boutique", "/boutique"],
              ].map(([l, h]) => (
                <Link key={h} href={h} onClick={close} className="rounded-full border bg-card px-3 py-2.5 text-sm font-medium transition hover:border-brand">
                  {l}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="space-y-3">
                <AnimatePresence initial={false}>
                  {lines.map((l) => (
                    <motion.li
                      key={l.key}
                      layout
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className={cn(
                        "flex gap-3 rounded-2xl border bg-card p-3 transition-colors",
                        justAdded === l.key && "border-gold/70 ring-2 ring-gold/20",
                      )}
                    >
                      <Link href={`/produit/${l.slug}`} onClick={close} className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                        <SmartImage src={l.image} alt={l.imageAlt} fill sizes="80px" className="object-cover" />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <Link href={`/produit/${l.slug}`} onClick={close} className="line-clamp-2 text-sm font-semibold leading-snug hover:text-brand">
                            {l.name}
                          </Link>
                          <button type="button" onClick={() => remove(l.key)} aria-label={`Retirer ${l.name}`} className="-mr-1 -mt-1 flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-sand hover:text-destructive">
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        <p className="text-xs text-muted-foreground">{[l.size && `Taille ${l.size}`, l.color].filter(Boolean).join(" · ")}</p>
                        {justAdded === l.key && (
                          <span className="mt-1 inline-flex w-fit items-center gap-1 rounded-full bg-gold-100 px-2 py-0.5 text-[11px] font-semibold text-brand">
                            <Check className="size-3" /> Ajouté
                          </span>
                        )}
                        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                          <div className="flex h-9 items-center rounded-full border bg-background">
                            <button type="button" aria-label="Diminuer la quantité" disabled={l.quantity <= 1} onClick={() => setQuantity(l.key, l.quantity - 1)} className="flex size-9 items-center justify-center disabled:opacity-30">
                              <Minus className="size-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold" aria-live="polite">{l.quantity}</span>
                            <button type="button" aria-label="Augmenter la quantité" disabled={l.quantity >= l.stock} onClick={() => setQuantity(l.key, l.quantity + 1)} className="flex size-9 items-center justify-center disabled:opacity-30">
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                          <p className="whitespace-nowrap text-sm font-semibold text-brand">{formatPrice(l.price * l.quantity)}</p>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              {suggestions.length > 0 && (
                <div className="mt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Complétez votre commande</p>
                  <div className="grid grid-cols-2 gap-3">
                    {suggestions.map((p) => (
                      <div key={p.id} className="rounded-2xl border bg-card p-2.5">
                        <div className="relative aspect-square overflow-hidden rounded-xl bg-sand">
                          <SmartImage src={p.images[0].src} alt={p.images[0].alt} fill sizes="160px" className={p.images[0].packshot ? "object-contain bg-white p-1.5" : "object-cover"} />
                        </div>
                        <p className="mt-2 line-clamp-1 text-xs font-medium">{p.name}</p>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-xs font-semibold text-brand">{formatPrice(p.price)}</span>
                          <button type="button" onClick={() => addToCart(p)} aria-label={`Ajouter ${p.name}`} className="flex size-7 items-center justify-center rounded-full bg-brand text-ivory">
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3 border-t bg-card px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Sous-total</span>
                <span className="font-serif text-2xl font-semibold text-brand">{formatPrice(subtotal)}</span>
              </div>
              <Link href="/commande" onClick={close} className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-ivory transition hover:bg-brand-600">
                Commander <ArrowRight className="size-4" />
              </Link>
              <a
                href={cartWhatsappUrl(lines, subtotal)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-white transition hover:brightness-105"
              >
                <WhatsAppIcon className="size-5" /> Commander via WhatsApp
              </a>
              <VoiceNoteHint />
              <Link href="/panier" onClick={close} className="block text-center text-sm font-medium text-muted-foreground underline-offset-4 hover:text-brand hover:underline">
                Voir le panier détaillé
              </Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
