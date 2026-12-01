"use client";

import { useState } from "react";
import type { Product } from "@/types";
import { ProductGallery } from "./product-gallery";
import { ProductInfo } from "./product-info";

/**
 * Haut de fiche produit : la galerie suit la couleur choisie
 * (comme sur les grands sites : on clique « Rose », la photo devient rose).
 */
export function ProductHero({ product, categoryLabel }: { product: Product; categoryLabel: string }) {
  const [color, setColor] = useState(product.colors?.[0]?.name);
  const colorImage = product.colors?.find((c) => c.name === color)?.image;
  const images = colorImage ? [colorImage, ...product.images.filter((i) => i.src !== colorImage.src)] : product.images;

  return (
    <div className="container-page grid gap-10 py-8 lg:grid-cols-2 lg:gap-16">
      <ProductGallery key={images[0].src} images={images} name={product.name} />
      <ProductInfo product={product} categoryLabel={categoryLabel} color={color} onColorChange={setColor} />
    </div>
  );
}
