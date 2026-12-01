import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, PageHeader } from "@/components/shared/misc";
import { Reveal } from "@/components/shared/reveal";
import { SmartImage } from "@/components/shared/smart-image";
import { getCollections, getProductsByCollection } from "@/lib/api";

export const metadata: Metadata = {
  title: "Collections",
  description: "Tabaski 2026, Bazin Riche, Cérémonie, Essentiels : découvrez les collections de tenues traditionnelles Maison Teranga.",
};

export default function CollectionsPage() {
  const collections = getCollections();
  return (
    <>
      <PageHeader eyebrow="Lookbook" title="Nos collections" description="Chaque collection raconte une histoire : celle d'un moment, d'un tissu, d'un savoir-faire.">
        <Breadcrumbs items={[{ label: "Collections" }]} />
      </PageHeader>
      <div className="container-page space-y-24 py-16 lg:py-24">
        {collections.map((c, i) => {
          const count = getProductsByCollection(c.slug).length;
          return (
            <Reveal key={c.slug}>
              <article className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <Link href={`/collections/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem]">
                  <SmartImage src={c.cover.src} alt={c.cover.alt} fill preload={i === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_25%] transition duration-1000 group-hover:scale-105" />
                </Link>
                <div>
                  <p className="eyebrow">{c.season}</p>
                  <h2 className="mt-3 text-5xl font-semibold text-brand sm:text-6xl">{c.name}</h2>
                  <p className="mt-3 font-serif text-2xl italic text-gold-600">{c.tagline}</p>
                  <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">{c.description}</p>
                  <div className="mt-8 grid max-w-md grid-cols-3 gap-3">
                    {c.gallery.slice(0, 3).map((g) => (
                      <div key={g.src} className="relative aspect-square overflow-hidden rounded-xl">
                        <SmartImage src={g.src} alt={g.alt} fill sizes="140px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <Link href={`/collections/${c.slug}`} className="group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-ivory transition hover:bg-brand-600">
                    Découvrir les {count} pièces <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
