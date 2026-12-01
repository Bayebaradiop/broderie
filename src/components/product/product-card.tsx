"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Eye, Heart, Plus, ShoppingBag, X, Zap } from "lucide-react";
import { toast } from "sonner";
import { useAddToCart } from "@/components/cart/use-add-to-cart";
import { PriceTag, Rating } from "@/components/shared/misc";
import { SmartImage } from "@/components/shared/smart-image";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/store/favorites";
import { useHydrated } from "@/store/hydration";
import { useUI } from "@/store/ui";
import type { Product } from "@/types";

const badgeStyle: Record<string, string> = {
  Nouveau: "bg-brand text-ivory",
  Promo: "bg-destructive text-white",
  "Best-seller": "bg-gold text-brand",
  "Sur mesure": "bg-ivory text-brand ring-1 ring-brand/15",
};

/**
 * Carte produit inspirée des meilleures applis mode (Zara, H&M, Nike) :
 * - ajout au panier en un geste, sans quitter la liste ;
 * - pour les tenues, choix de la taille directement sur la photo ;
 * - aperçu rapide, favoris, seconde photo au survol.
 */
export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const hydrated = useHydrated();
  const addToCart = useAddToCart();
  const openQuickView = useUI((s) => s.openQuickView);
  const openExpress = useUI((s) => s.openExpress);
  const toggleFav = useFavorites((s) => s.toggle);
  const isFav = useFavorites((s) => s.ids.includes(product.id));
  const fav = hydrated && isFav;
  const [picking, setPicking] = useState(false);
  // Couleur choisie sur la carte : la photo change (pastilles façon Zara)
  const [colorName, setColorName] = useState<string | undefined>();
  const selected = product.colors?.find((c) => c.name === colorName);

  const [baseImg1, baseImg2] = product.images;
  const img1 = selected?.image ?? baseImg1;
  const img2 = selected?.image ? undefined : baseImg2;
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;
  const needsSize = !!product.sizes?.length;

  const onFav = () => {
    const added = toggleFav(product.id);
    toast.success(added ? "Ajouté à vos favoris" : "Retiré de vos favoris", { description: product.name });
  };

  const onAdd = () => {
    if (outOfStock) {
      toast.success("C’est noté !", { description: "Nous vous préviendrons du retour en stock." });
      return;
    }
    if (needsSize) {
      setPicking(true);
      return;
    }
    addToCart(product, { color: selected?.name });
  };

  return (
    <article className="group relative flex flex-col">
      <div className={cn("relative aspect-[4/5] overflow-hidden rounded-2xl", img1.packshot ? "border bg-white" : "bg-sand")}>
        <Link href={`/produit/${product.slug}`} aria-label={product.name} className="absolute inset-0">
          <SmartImage
            src={img1.src}
            alt={img1.alt}
            fill
            preload={priority}
            sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
            quality={60}
            className={cn(
              "transition duration-700 ease-out group-hover:scale-105",
              img1.packshot ? "object-contain p-1.5 sm:p-2" : "object-cover",
              img2 && "lg:group-hover:opacity-0",
            )}
          />
          {img2 && (
            <SmartImage
              src={img2.src}
              alt=""
              fill
              sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
            quality={60}
              className="hidden object-cover opacity-0 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-100 lg:block"
            />
          )}
          {outOfStock && <span className="absolute inset-0 bg-ivory/40" aria-hidden />}
        </Link>

        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {outOfStock && <span className="rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-semibold text-ivory">Rupture</span>}
          {product.badges.slice(0, 2).map((b) => (
            <span key={b} className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", badgeStyle[b])}>
              {b}
            </span>
          ))}
        </div>

        <div className="absolute right-2.5 top-2.5 flex flex-col gap-2">
          <button
            type="button"
            onClick={onFav}
            aria-pressed={fav}
            aria-label={fav ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
            className="flex size-9 items-center justify-center rounded-full bg-ivory/90 text-ink shadow-sm backdrop-blur transition hover:scale-110 active:scale-90"
          >
            <Heart className={cn("size-4.5 transition", fav && "fill-destructive text-destructive")} />
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Aperçu rapide de ${product.name}`}
            className="hidden size-9 items-center justify-center rounded-full bg-ivory/90 text-ink shadow-sm backdrop-blur transition hover:scale-110 lg:flex lg:translate-x-12 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:focus-visible:translate-x-0 lg:focus-visible:opacity-100"
          >
            <Eye className="size-4.5" />
          </button>
        </div>

        {/* Mobile : bouton « + » toujours visible, comme dans les applis */}
        {!picking && (
          <button
            type="button"
            onClick={onAdd}
            aria-label={outOfStock ? `M’avertir du retour de ${product.name}` : `Ajouter ${product.name} au panier`}
            className="absolute bottom-2.5 right-2.5 flex size-10 items-center justify-center rounded-full bg-brand text-ivory shadow-lg transition active:scale-90 lg:hidden"
          >
            {outOfStock ? <Bell className="size-4.5" /> : <Plus className="size-5" />}
          </button>
        )}

        {/* Desktop : barre d'ajout au survol */}
        {!picking && (
          <div className="absolute inset-x-3 bottom-3 hidden translate-y-3 opacity-0 transition duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 lg:block">
            <button
              type="button"
              onClick={onAdd}
              className={cn(
                "flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold backdrop-blur transition",
                outOfStock ? "bg-ivory/95 text-ink" : "bg-brand/95 text-ivory hover:bg-brand",
              )}
            >
              {outOfStock ? (
                <>
                  <Bell className="size-4" /> M’avertir du retour
                </>
              ) : (
                <>
                  <ShoppingBag className="size-4" /> Ajouter au panier
                </>
              )}
            </button>
          </div>
        )}

        {/* Sélecteur de taille directement sur la carte */}
        <AnimatePresence>
          {picking && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="absolute inset-x-0 bottom-0 rounded-t-2xl bg-ivory/95 p-3 shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.25)] backdrop-blur"
              role="group"
              aria-label={`Choisir la taille de ${product.name}`}
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider">Votre taille</p>
                <button type="button" onClick={() => setPicking(false)} aria-label="Fermer le choix de taille" className="-mr-1 flex size-7 items-center justify-center rounded-full hover:bg-sand">
                  <X className="size-4" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {product.sizes!.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setPicking(false);
                      addToCart(product, { size: s, color: selected?.name });
                    }}
                    className="h-9 rounded-lg border bg-card text-sm font-semibold transition hover:border-brand hover:bg-brand hover:text-ivory active:scale-95"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <Link href={`/produit/${product.slug}`} className="mt-2 block text-center text-[11px] text-muted-foreground underline-offset-2 hover:underline">
                Guide des tailles et sur mesure
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-3 flex flex-1 flex-col gap-1 px-0.5 sm:mt-4">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[10px] font-medium uppercase tracking-[0.18em] text-gold-600 sm:text-[11px]">{product.subcategory}</p>
          {product.colors && product.colors.length > 1 && (
            <div className="flex shrink-0 items-center" role="group" aria-label="Couleurs disponibles">
              {product.colors.slice(0, 4).map((c) => {
                const on = (selected?.name ?? product.colors![0].name) === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    aria-label={`Couleur ${c.name}`}
                    aria-pressed={on}
                    onClick={() => setColorName(c.name)}
                    className="relative flex size-7 items-center justify-center after:absolute after:-inset-y-2 after:inset-x-0 after:content-['']"
                  >
                    <span
                      className={cn("block size-4 rounded-full border transition", on ? "ring-2 ring-gold ring-offset-1 ring-offset-background" : "border-black/15")}
                      style={{ backgroundColor: c.hex }}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <h3 className="font-serif text-base font-semibold leading-snug text-ink sm:text-xl">
          <Link href={`/produit/${product.slug}`} className="hover:text-brand">
            {product.name}
          </Link>
        </h3>
        <Rating value={product.rating} count={product.reviewCount} />
        <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} className="mt-auto pt-1" />
        {lowStock && <p className="text-[11px] font-medium text-gold-600">Plus que {product.stock} en stock</p>}
        {!outOfStock && (
          <button
            type="button"
            onClick={() => openExpress(product, { color: selected?.name })}
            className="mt-2 flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-brand text-xs font-semibold text-ivory transition hover:bg-brand-600 active:scale-95 sm:text-sm"
            aria-label={`Commander ${product.name} maintenant`}
          >
            <Zap className="size-3.5 text-gold" /> Commander
          </button>
        )}
      </div>
    </article>
  );
}

export function ProductGrid({ products, priorityCount = 0 }: { products: Product[]; priorityCount?: number }) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 xl:grid-cols-4">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={i < priorityCount} />
      ))}
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-[4/5] animate-pulse rounded-2xl bg-sand" />
      <div className="h-3 w-1/3 animate-pulse rounded bg-sand" />
      <div className="h-5 w-3/4 animate-pulse rounded bg-sand" />
      <div className="h-4 w-1/2 animate-pulse rounded bg-sand" />
    </div>
  );
}
