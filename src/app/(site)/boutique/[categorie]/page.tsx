import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogView } from "@/components/product/catalog-view";
import { Breadcrumbs, PageHeader } from "@/components/shared/misc";
import { getProductsByCategory } from "@/lib/api";
import type { CategorySlug } from "@/types";
import { EventDeadlineBanner } from "@/components/shared/trust";

const META: Record<CategorySlug, { title: string; description: string }> = {
  tenues: {
    title: "Tenues traditionnelles pour hommes",
    description: "Grands boubous en bazin riche, kaftans, ensembles et djellabas brodés, en prêt-à-porter ou sur mesure.",
  },
  piqueuses: {
    title: "Machines piqueuses",
    description: "Piqueuses industrielles, électroniques, surjeteuses et machines semi-pro, installées et garanties.",
  },
  couveuses: {
    title: "Couveuses automatiques",
    description: "Couveuses 136 et 200 œufs à retournement automatique, compatibles 12 V et solaire.",
  },
  accessoires: {
    title: "Accessoires",
    description: "Fils à broder, cônes, pieds-de-biche et accessoires d'élevage.",
  },
};

export function generateStaticParams() {
  return Object.keys(META).map((categorie) => ({ categorie }));
}

export async function generateMetadata({ params }: PageProps<"/boutique/[categorie]">): Promise<Metadata> {
  const { categorie } = await params;
  const meta = META[categorie as CategorySlug];
  return meta ? { title: meta.title, description: meta.description } : {};
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/boutique/[categorie]">) {
  const { categorie } = await params;
  const { type } = await searchParams;
  const meta = META[categorie as CategorySlug];
  if (!meta) notFound();
  const products = getProductsByCategory(categorie as CategorySlug);

  return (
    <>
      <PageHeader eyebrow="Boutique" title={meta.title} description={meta.description}>
        <Breadcrumbs items={[{ label: "Boutique", href: "/boutique" }, { label: meta.title }]} />
      </PageHeader>
      <div className="container-page py-12">
        {categorie === "tenues" && <EventDeadlineBanner className="mb-8" />}
        <CatalogView
          key={typeof type === "string" ? type : "all"}
          products={products}
          lockedCategory={categorie as CategorySlug}
          initialType={typeof type === "string" ? type : undefined}
        />
      </div>
    </>
  );
}
