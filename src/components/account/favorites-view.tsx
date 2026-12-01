"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { ProductCardSkeleton, ProductGrid } from "@/components/product/product-card";
import { EmptyState } from "@/components/shared/misc";
import { getProducts } from "@/lib/api";
import { useFavorites } from "@/store/favorites";
import { useHydrated } from "@/store/hydration";

export function FavoritesView() {
  const hydrated = useHydrated();
  const ids = useFavorites((s) => s.ids);

  if (!hydrated) {
    return (
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const products = getProducts().filter((p) => ids.includes(p.id));
  if (products.length === 0) {
    return (
      <EmptyState
        icon={<Heart className="size-7" />}
        title="Aucun favori pour le moment"
        description="Cliquez sur le cœur d'un produit pour l'ajouter à votre sélection."
        action={
          <Link href="/boutique" className="inline-flex h-12 items-center rounded-full bg-brand px-7 font-semibold text-ivory">
            Découvrir la boutique
          </Link>
        }
      />
    );
  }
  return <ProductGrid products={products} />;
}
