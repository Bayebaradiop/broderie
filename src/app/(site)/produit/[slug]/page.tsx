import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product/product-card";
import { ProductHero } from "@/components/product/product-hero";
import { ProductTabs } from "@/components/product/product-tabs";
import { Breadcrumbs } from "@/components/shared/misc";
import { SectionHeading } from "@/components/shared/section-heading";
import { getCategoryLabel, getProductBySlug, getProducts, getRelatedProducts, getReviews } from "@/lib/api";
import { HatchCalculator } from "@/components/product/hatch-calculator";
import { ProductUses } from "@/components/product/product-uses";

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produit/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [{ url: product.images[0].src, alt: product.images[0].alt }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/produit/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const categoryLabel = getCategoryLabel(product.category);
  const related = getRelatedProducts(product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: product.images.map((i) => i.src),
    aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount },
    offers: {
      "@type": "Offer",
      priceCurrency: "XOF",
      price: product.price,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="pb-24 lg:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-page pt-6">
        <Breadcrumbs
          items={[
            { label: "Boutique", href: "/boutique" },
            { label: categoryLabel, href: `/boutique/${product.category}` },
            { label: product.name },
          ]}
        />
      </div>

      <ProductHero product={product} categoryLabel={categoryLabel} />

      <ProductUses product={product} />

      <div className="container-page py-10">
        <ProductTabs product={product} reviews={getReviews(product)} />
      </div>

      {product.category === "couveuses" && (
        <section className="container-page py-10">
          <HatchCalculator defaultModel={product.id === "c-200" ? 200 : 136} />
        </section>
      )}

      {related.length > 0 && (
        <section className="container-page py-16">
          <SectionHeading eyebrow="Vous aimerez aussi" title="Produits similaires" />
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
