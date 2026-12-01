"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, Check, Heart, Minus, Plus, Scissors, Share2, ShoppingBag, Zap } from "lucide-react";
import { useUI } from "@/store/ui";
import { toast } from "sonner";
import { PriceTag, Rating } from "@/components/shared/misc";
import { whatsappLink } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useAddToCart } from "@/components/cart/use-add-to-cart";
import { useFavorites } from "@/store/favorites";
import { useHydrated } from "@/store/hydration";
import type { Product } from "@/types";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { EventDeadlineBanner, TrustPanel, VoiceNoteHint } from "@/components/shared/trust";
import { SizeGuide } from "./size-guide";

export function ProductInfo({
  product,
  categoryLabel,
  color: controlledColor,
  onColorChange,
}: {
  product: Product;
  categoryLabel: string;
  /** Couleur contrôlée par le parent (la galerie suit alors la couleur) */
  color?: string;
  onColorChange?: (c: string) => void;
}) {
  const hydrated = useHydrated();
  const addToCart = useAddToCart();
  const openExpress = useUI((s) => s.openExpress);
  const toggleFav = useFavorites((s) => s.toggle);
  const isFav = useFavorites((s) => s.ids.includes(product.id));
  const fav = hydrated && isFav;

  const [ownColor, setOwnColor] = useState(product.colors?.[0]?.name);
  const color = controlledColor ?? ownColor;
  const setColor = onColorChange ?? setOwnColor;
  const [size, setSize] = useState<string | undefined>();
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const outOfStock = product.stock === 0;
  const waUrl = whatsappLink(
    `Bonjour, je souhaite commander « ${product.name} »${size ? `, taille ${size}` : ""}${color ? `, couleur ${color}` : ""} (${formatPrice(product.price)}${qty > 1 ? ` × ${qty}` : ""}).\nhttps://maison-teranga.sn/produit/${product.slug}`,
  );
  const lowStock = product.stock > 0 && product.stock <= 5;

  const onAdd = () => {
    if (product.sizes?.length && !size) {
      setSizeError(true);
      document.getElementById("size-picker")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    addToCart(product, { size, color, quantity: qty });
  };

  // Achat immédiat : fenêtre de commande express (taille/couleur/quantité déjà choisies reprises)
  const onBuyNow = () => openExpress(product, { size, color, quantity: qty });

  const onShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: product.name, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Lien copié dans le presse-papiers");
      }
    } catch {
      /* partage annulé */
    }
  };

  return (
    <div className="flex flex-col">
      <p className="eyebrow">{categoryLabel} · {product.subcategory}</p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight text-brand sm:text-5xl">{product.name}</h1>
      <div className="mt-3 flex items-center gap-3">
        <Rating value={product.rating} size="md" />
        <a href="#avis" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
          {product.rating.toFixed(1)} · {product.reviewCount} avis
        </a>
      </div>
      <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} size="lg" className="mt-6" />
      <p className="mt-5 text-base leading-relaxed text-muted-foreground">{product.shortDescription}</p>

      <ul className="mt-5 space-y-1.5 text-sm">
        {product.highlights.map((h) => (
          <li key={h} className="flex gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-gold-600" aria-hidden /> {h}
          </li>
        ))}
      </ul>

      <div className="my-7 h-px bg-border" />

      {product.colors && (
        <fieldset className="mb-6">
          <legend className="mb-3 text-sm">
            Couleur : <span className="font-semibold">{color}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setColor(c.name)}
                aria-label={c.name}
                aria-pressed={color === c.name}
                title={c.name}
                className={cn(
                  "size-10 rounded-full border-2 transition",
                  color === c.name ? "border-gold ring-2 ring-gold/30 ring-offset-2 ring-offset-background" : "border-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]",
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </fieldset>
      )}

      {product.sizes && (
        <fieldset id="size-picker" className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <legend className="text-sm">
              Taille : <span className="font-semibold">{size ?? "à choisir"}</span>
            </legend>
            <SizeGuide />
          </div>
          <div className="grid grid-cols-6 gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => {
                  setSize(s);
                  setSizeError(false);
                }}
                className={cn(
                  "h-11 rounded-lg border text-sm font-medium transition",
                  size === s ? "border-brand bg-brand text-ivory" : "bg-card hover:border-brand",
                  sizeError && !size && "border-destructive",
                )}
              >
                {s}
              </button>
            ))}
          </div>
          {sizeError && (
            <p role="alert" className="mt-2 text-sm text-destructive">
              Veuillez choisir une taille.
            </p>
          )}
          <p className="mt-3 text-sm text-muted-foreground">
            Pas sûr de votre taille ?{" "}
            <a
              href={whatsappLink(`Bonjour, je ne connais pas ma taille pour « ${product.name} ». Je mesure … cm et je porte habituellement du …`)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand underline underline-offset-2"
            >
              Demandez à un tailleur sur WhatsApp
            </a>{" "}
            (même par message vocal). Échange gratuit si elle ne va pas.
          </p>
        </fieldset>
      )}

      {/* Stock */}
      <p className={cn("mb-4 flex items-center gap-2 text-sm", outOfStock ? "text-destructive" : lowStock ? "text-gold-600" : "text-brand-500")}>
        <span className={cn("size-2 rounded-full", outOfStock ? "bg-destructive" : lowStock ? "bg-gold animate-pulse" : "bg-brand-500")} />
        {outOfStock ? "Rupture de stock" : lowStock ? `Plus que ${product.stock} en stock, commandez vite` : "En stock, expédié sous 24 h"}
      </p>

      {/* Mobile : quantité + favori sur une ligne, bouton d'achat pleine largeur dessous */}
      <div className="flex flex-wrap gap-3">
        {!outOfStock && (
          <div className="order-1 flex h-13 items-center rounded-full border bg-card">
            <button type="button" aria-label="Diminuer la quantité" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex size-12 items-center justify-center rounded-full hover:bg-sand">
              <Minus className="size-4" />
            </button>
            <span className="w-8 text-center font-semibold" aria-live="polite" aria-label={`Quantité ${qty}`}>
              {qty}
            </span>
            <button type="button" aria-label="Augmenter la quantité" onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="flex size-12 items-center justify-center rounded-full hover:bg-sand">
              <Plus className="size-4" />
            </button>
          </div>
        )}
        {outOfStock ? (
          <button
            type="button"
            onClick={() => toast.success("C'est noté !", { description: "Nous vous préviendrons dès le retour en stock." })}
            className="order-3 flex h-13 min-w-0 basis-full items-center justify-center gap-2 rounded-full bg-ink font-semibold text-ivory transition hover:bg-ink/90 sm:order-2 sm:basis-auto sm:flex-1"
          >
            <Bell className="size-4" /> M’avertir du retour en stock
          </button>
        ) : (
          <button type="button" onClick={onBuyNow} className="order-3 flex h-13 min-w-0 basis-full items-center justify-center gap-2 rounded-full bg-brand font-semibold text-ivory shadow-lg shadow-brand/20 transition hover:bg-brand-600 active:scale-[0.99] sm:order-2 sm:basis-auto sm:flex-1">
            <Zap className="size-4 text-gold" /> Commander maintenant<span className="hidden sm:inline"> · {formatPrice(product.price * qty)}</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            const added = toggleFav(product.id);
            toast.success(added ? "Ajouté à vos favoris" : "Retiré de vos favoris");
          }}
          aria-pressed={fav}
          aria-label={fav ? "Retirer des favoris" : "Ajouter aux favoris"}
          className="order-2 ml-auto flex size-13 shrink-0 items-center justify-center rounded-full border bg-card transition hover:border-destructive sm:order-3 sm:ml-0"
        >
          <Heart className={cn("size-5", fav && "fill-destructive text-destructive")} />
        </button>
      </div>

      {!outOfStock && (
        <button type="button" onClick={onAdd} className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full border-2 border-brand/25 font-semibold text-brand transition hover:border-brand hover:bg-brand-50">
          <ShoppingBag className="size-4" /> Ajouter au panier
        </button>
      )}
      {!outOfStock && <p className="mt-2 text-center text-xs text-muted-foreground">Rien à payer sur le site · livraison et paiement convenus avec vous</p>}

      {product.category === "tenues" && <EventDeadlineBanner className="mt-4" />}

      {product.madeToMeasure && (
        <Link
          href={`/sur-mesure?modele=${encodeURIComponent(product.subcategory)}&ref=${product.slug}`}
          className="mt-3 flex h-13 items-center justify-center gap-2 rounded-full border-2 border-gold bg-gold-100/40 font-semibold text-brand transition hover:bg-gold-100"
        >
          <Scissors className="size-4" /> Commander sur mesure
        </Link>
      )}

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex h-13 items-center justify-center gap-2 rounded-full border-2 border-[#25D366] bg-[#25D366]/10 font-semibold text-[#0d7a5f] transition hover:bg-[#25D366]/20"
      >
        <WhatsAppIcon className="size-5" /> Une question ? Écrire sur WhatsApp
      </a>
      <VoiceNoteHint className="mt-2" />

      <TrustPanel category={product.category} className="mt-6" />

      <button type="button" onClick={onShare} className="mt-4 inline-flex items-center gap-2 self-start text-sm text-muted-foreground hover:text-brand">
        <Share2 className="size-4" /> Partager ce produit
      </button>

      {/* Barre d'achat collante sur mobile */}
      {!outOfStock && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t bg-ivory/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{product.name}</p>
            <p className="whitespace-nowrap text-sm font-semibold text-brand">{formatPrice(product.price)}</p>
          </div>
          <button type="button" onClick={onAdd} aria-label="Ajouter au panier" className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-brand/25 text-brand">
            <ShoppingBag className="size-5" />
          </button>
          <button type="button" onClick={onBuyNow} className="flex h-11 items-center gap-1.5 rounded-full bg-brand px-5 text-sm font-semibold text-ivory shadow-lg shadow-brand/20">
            <Zap className="size-4 text-gold" /> Commander
          </button>
        </div>
      )}
    </div>
  );
}
