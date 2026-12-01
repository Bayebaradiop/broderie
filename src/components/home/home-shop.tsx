"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Scissors, Search, Sparkles, X } from "lucide-react";
import { ProductGrid } from "@/components/product/product-card";
import { cn } from "@/lib/utils";
import type { CategorySlug, Product } from "@/types";

const CHIPS: { slug: CategorySlug | ""; label: string }[] = [
  { slug: "", label: "Tout" },
  { slug: "tenues", label: "Tenues" },
  { slug: "piqueuses", label: "Piqueuses" },
  { slug: "couveuses", label: "Couveuses" },
  { slug: "accessoires", label: "Accessoires" },
];

const STEP = 8;
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/**
 * Première chose que voit le client : la boutique, prête à commander.
 * Recherche, catégories et produits avec bouton « Commander », au-dessus de tout le reste.
 */
export function HomeShop({ products }: { products: Product[] }) {
  const [cat, setCat] = useState<CategorySlug | "">("");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(STEP);

  const list = useMemo(() => {
    const q = norm(query.trim());
    return products.filter(
      (p) => (!cat || p.category === cat) && (!q || norm(`${p.name} ${p.subcategory} ${p.shortDescription}`).includes(q)),
    );
  }, [products, cat, query]);

  return (
    <section aria-labelledby="boutique-titre" className="container-page pb-10 pt-6 sm:pt-10">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 id="boutique-titre" className="text-3xl font-semibold text-brand sm:text-5xl">
            Commandez en 1 minute
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            Choisissez un article, appuyez sur <strong className="text-foreground">Commander</strong>. Rien à payer en ligne.
          </p>
        </div>
        <Link href="/boutique" className="hidden items-center gap-1.5 font-semibold text-brand sm:inline-flex">
          Toute la boutique <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Recherche */}
      <div className="relative mt-5">
        <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisible(STEP);
          }}
          type="search"
          enterKeyHint="search"
          placeholder="Que cherchez-vous ? Boubou, piqueuse, couveuse…"
          aria-label="Rechercher un produit"
          className="h-13 w-full rounded-full border bg-card pl-12 pr-12 text-base shadow-sm outline-none focus:border-gold focus:ring-3 focus:ring-gold/20"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Effacer la recherche" className="absolute right-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full hover:bg-sand">
            <X className="size-4" />
          </button>
        )}
      </div>

      {/* Catégories + services */}
      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {CHIPS.map((c) => (
          <button
            key={c.slug || "all"}
            type="button"
            aria-pressed={cat === c.slug}
            onClick={() => {
              setCat(c.slug);
              setVisible(STEP);
            }}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition active:scale-95",
              cat === c.slug ? "border-brand bg-brand text-ivory" : "bg-card hover:border-brand",
            )}
          >
            {c.label}
          </button>
        ))}
        <Link href="/sur-mesure" className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/60 bg-gold-100/50 px-4 py-2 text-sm font-medium text-brand">
          <Scissors className="size-3.5" /> Sur mesure
        </Link>
        <Link href="/broderie" className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold/60 bg-gold-100/50 px-4 py-2 text-sm font-medium text-brand">
          <Sparkles className="size-3.5" /> Broderie
        </Link>
      </div>

      <div className="mt-6" aria-live="polite">
        {list.length === 0 ? (
          <div className="rounded-3xl border border-dashed bg-card p-8 text-center">
            <p className="font-semibold">Aucun produit pour « {query} »</p>
            <button type="button" onClick={() => { setQuery(""); setCat(""); }} className="mt-3 text-sm font-medium text-brand underline">
              Voir tous les produits
            </button>
          </div>
        ) : (
          <>
            <ProductGrid products={list.slice(0, visible)} priorityCount={4} />
            <div className="mt-8 flex justify-center">
              {visible < list.length ? (
                <button type="button" onClick={() => setVisible((v) => v + STEP)} className="h-12 rounded-full border-2 border-brand/25 px-8 font-semibold text-brand transition hover:border-brand">
                  Voir plus de produits ({list.length - visible})
                </button>
              ) : (
                <Link href="/boutique" className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-brand/25 px-8 font-semibold text-brand transition hover:border-brand">
                  Toute la boutique <ArrowRight className="size-4" />
                </Link>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
