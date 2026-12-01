"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Zap } from "lucide-react";
import { useAddToCart } from "@/components/cart/use-add-to-cart";
import { PriceTag, Rating } from "@/components/shared/misc";
import { SmartImage } from "@/components/shared/smart-image";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { categoryLabels } from "@/data/collections";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useUI } from "@/store/ui";
import type { Product } from "@/types";

/** Aperçu rapide (modale) : choisir taille, couleur et quantité sans quitter la liste. */
export function QuickView() {
  const product = useUI((s) => s.quickView);
  const close = useUI((s) => s.closeQuickView);
  return (
    <Dialog open={!!product} onOpenChange={(o) => !o && close()}>
      <DialogContent className="top-auto bottom-0 max-h-[92svh] max-w-full translate-y-0 overflow-y-auto rounded-b-none rounded-t-3xl p-0 sm:top-1/2 sm:bottom-auto sm:max-w-3xl sm:-translate-y-1/2 sm:rounded-3xl">
        {product && <QuickViewBody key={product.id} product={product} />}
      </DialogContent>
    </Dialog>
  );
}

function QuickViewBody({ product }: { product: Product }) {
  const addToCart = useAddToCart();
  const openExpress = useUI((s) => s.openExpress);
  const [image, setImage] = useState(0);
  const [color, setColorRaw] = useState(product.colors?.[0]?.name);
  const colorImage = product.colors?.find((c) => c.name === color)?.image;
  // La photo principale suit la couleur choisie
  const shown = image === 0 && colorImage ? colorImage : product.images[image];
  const setColor = (c: string) => {
    setColorRaw(c);
    setImage(0);
  };
  const [size, setSize] = useState<string | undefined>();
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const out = product.stock === 0;

  const submit = () => {
    if (product.sizes?.length && !size) return setError(true);
    addToCart(product, { size, color, quantity: qty });
  };

  return (
    <div className="grid sm:grid-cols-2">
      <div className="bg-sand p-3 sm:p-4">
        <div className={cn("relative aspect-[4/5] overflow-hidden rounded-2xl", shown.packshot && "bg-white")}>
          <SmartImage key={shown.src} src={shown.src} alt={shown.alt} fill sizes="(min-width: 640px) 380px, 100vw" className={shown.packshot ? "object-contain p-4" : "object-cover"} />
        </div>
        {product.images.length > 1 && (
          <div className="mt-3 flex gap-2">
            {product.images.map((im, i) => (
              <button
                key={im.src}
                type="button"
                onClick={() => setImage(i)}
                aria-label={`Photo ${i + 1}`}
                aria-pressed={i === image}
                className={cn("relative size-14 overflow-hidden rounded-lg border-2", i === image ? "border-gold" : "border-transparent opacity-70")}
              >
                <SmartImage src={im.src} alt="" fill sizes="56px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-col p-5 sm:p-7">
        <p className="eyebrow">{categoryLabels[product.category]} · {product.subcategory}</p>
        <DialogTitle className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand">{product.name}</DialogTitle>
        <div className="mt-2"><Rating value={product.rating} count={product.reviewCount} /></div>
        <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="lg" className="mt-4" />
        <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.shortDescription}</DialogDescription>

        {product.colors && (
          <div className="mt-5">
            <p className="mb-2 text-sm">Couleur : <strong>{color}</strong></p>
            <div className="flex flex-wrap gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  aria-pressed={color === c.name}
                  onClick={() => setColor(c.name)}
                  className={cn("size-9 rounded-full border-2", color === c.name ? "border-gold ring-2 ring-gold/30 ring-offset-2" : "border-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]")}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>
        )}

        {product.sizes && (
          <div className="mt-5">
            <p className="mb-2 text-sm">Taille : <strong>{size ?? "à choisir"}</strong></p>
            <div className="grid grid-cols-6 gap-1.5">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={size === s}
                  onClick={() => { setSize(s); setError(false); }}
                  className={cn("h-10 rounded-lg border text-sm font-medium transition", size === s ? "border-brand bg-brand text-ivory" : "bg-card hover:border-brand", error && !size && "border-destructive")}
                >
                  {s}
                </button>
              ))}
            </div>
            {error && <p role="alert" className="mt-2 text-sm text-destructive">Choisissez votre taille.</p>}
          </div>
        )}

        <div className="mt-6 flex gap-2.5">
          {!out && (
            <div className="flex h-12 items-center rounded-full border bg-card">
              <button type="button" aria-label="Diminuer la quantité" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex size-11 items-center justify-center"><Minus className="size-4" /></button>
              <span className="w-6 text-center font-semibold">{qty}</span>
              <button type="button" aria-label="Augmenter la quantité" onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="flex size-11 items-center justify-center"><Plus className="size-4" /></button>
            </div>
          )}
          <button
            type="button"
            disabled={out}
            onClick={submit}
            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border-2 border-brand/25 font-semibold text-brand transition hover:border-brand disabled:border-transparent disabled:bg-ink/60 disabled:text-ivory"
          >
            <ShoppingBag className="size-4" /> {out ? "Rupture de stock" : "Ajouter au panier"}
          </button>
        </div>
        {!out && (
          <button
            type="button"
            onClick={() => openExpress(product, { size, color, quantity: qty })}
            className="mt-3 flex h-13 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-ivory shadow-lg shadow-brand/20 transition hover:bg-brand-600"
          >
            <Zap className="size-4 text-gold" /> Commander maintenant · {formatPrice(product.price * qty)}
          </button>
        )}
        <Link href={`/produit/${product.slug}`} className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-medium text-brand underline-offset-4 hover:underline">
          Voir la fiche complète <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
