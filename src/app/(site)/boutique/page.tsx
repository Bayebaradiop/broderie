import type { Metadata } from "next";
import { CatalogView } from "@/components/product/catalog-view";
import { Breadcrumbs, PageHeader } from "@/components/shared/misc";
import { getProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Boutique",
  description: "Tenues traditionnelles, machines piqueuses, couveuses automatiques et accessoires : toute la boutique Maison Teranga.",
};

export default function BoutiquePage() {
  return (
    <>
      <PageHeader
        eyebrow="Boutique"
        title="Toute la boutique"
        description="Tenues traditionnelles, machines piqueuses, couveuses et accessoires, livrés partout au Sénégal."
      >
        <Breadcrumbs items={[{ label: "Boutique" }]} />
      </PageHeader>
      <div className="container-page py-12">
        <CatalogView products={getProducts()} />
      </div>
    </>
  );
}
