import type { Metadata } from "next";
import { Breadcrumbs, PageHeader } from "@/components/shared/misc";
import { SmartImage } from "@/components/shared/smart-image";
import { images } from "@/data/images";

export const metadata: Metadata = { title: "Crédits photos", robots: { index: false } };

export default function CreditsPage() {
  const list = Object.entries(images);
  return (
    <>
      <PageHeader
        eyebrow="Crédits"
        title="Crédits photos"
        description="Photos de démonstration issues de Pexels, Unsplash et Wikimedia Commons, utilisées selon leurs licences respectives. Elles seront remplacées par les photos de l'atelier."
      >
        <Breadcrumbs items={[{ label: "Crédits photos" }]} />
      </PageHeader>
      <div className="container-page grid gap-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(([key, img]) => (
          <figure key={key} className="flex gap-4 rounded-2xl border bg-card p-3">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-sand">
              <SmartImage src={img.src} alt={img.alt} fill sizes="80px" className="object-cover" />
            </div>
            <figcaption className="min-w-0 text-sm">
              <p className="font-mono text-xs text-gold-600">{key}</p>
              <p className="mt-1 line-clamp-2">{img.alt}</p>
              <p className="mt-1 text-xs text-muted-foreground">{img.credit}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
