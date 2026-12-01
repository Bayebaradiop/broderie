import type { Metadata } from "next";
import { FavoritesView } from "@/components/account/favorites-view";
import { Breadcrumbs, PageHeader } from "@/components/shared/misc";

export const metadata: Metadata = { title: "Mes favoris", robots: { index: false } };

export default function FavoritesPage() {
  return (
    <>
      <PageHeader eyebrow="Ma sélection" title="Mes favoris" description="Les pièces et machines que vous avez mises de côté.">
        <Breadcrumbs items={[{ label: "Favoris" }]} />
      </PageHeader>
      <div className="container-page py-12">
        <FavoritesView />
      </div>
    </>
  );
}
