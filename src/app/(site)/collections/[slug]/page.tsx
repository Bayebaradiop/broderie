import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/product/product-card";
import { Breadcrumbs } from "@/components/shared/misc";
import { OrnamentDivider } from "@/components/shared/pattern";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SmartImage } from "@/components/shared/smart-image";
import { getCollection, getCollections, getProductsByCollection } from "@/lib/api";

export function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  return c ? { title: c.name, description: c.description, openGraph: { images: [c.cover.src] } } : {};
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const products = getProductsByCollection(slug);
  const others = getCollections().filter((c) => c.slug !== slug);

  return (
    <>
      <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden bg-brand text-ivory">
        <SmartImage src={collection.cover.src} alt={collection.cover.alt} fill preload sizes="100vw" className="-z-10 object-cover object-[50%_25%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-brand-700 via-brand-700/40 to-transparent" />
        <div className="container-page pb-14 pt-32">
          <Breadcrumbs
            items={[{ label: "Collections", href: "/collections" }, { label: collection.name }]}
            className="text-ivory/70 [&_a:hover]:text-gold [&_span]:text-ivory"
          />
          <p className="eyebrow mt-6 text-gold">{collection.season}</p>
          <h1 className="mt-2 text-5xl font-semibold sm:text-7xl">{collection.name}</h1>
          <p className="mt-3 font-serif text-2xl italic text-ivory/85">{collection.tagline}</p>
        </div>
      </section>

      <section className="container-page py-16 text-center">
        <OrnamentDivider />
        <p className="mx-auto mt-6 max-w-2xl font-serif text-2xl leading-relaxed text-brand sm:text-3xl">{collection.description}</p>
      </section>

      {/* Lookbook éditorial */}
      <section className="container-page grid gap-4 pb-16 md:grid-cols-3">
        {collection.gallery.slice(0, 3).map((g, i) => (
          <Reveal key={g.src} delay={i * 0.08} className={i === 1 ? "md:mt-16" : ""}>
            <figure className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <SmartImage src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </figure>
          </Reveal>
        ))}
      </section>

      <section className="container-page py-12">
        <SectionHeading eyebrow="La collection" title={`${products.length} pièces à découvrir`} />
        <ProductGrid products={products} />
      </section>

      <section className="bg-sand/70 py-16">
        <div className="container-page">
          <h2 className="mb-8 text-3xl font-semibold text-brand">Autres collections</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {others.map((c) => (
              <Link key={c.slug} href={`/collections/${c.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-2xl">
                <SmartImage src={c.cover.src} alt={c.cover.alt} fill sizes="33vw" className="object-cover object-[50%_25%] transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-brand/85 to-transparent" />
                <p className="absolute bottom-4 left-5 flex items-center gap-2 font-serif text-2xl font-semibold text-ivory">
                  {c.name} <ArrowRight className="size-5 transition group-hover:translate-x-1" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
