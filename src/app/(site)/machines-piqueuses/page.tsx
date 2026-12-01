import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, Truck, Wrench, ShieldCheck } from "lucide-react";
import { ComparisonTable } from "@/components/product/comparison-table";
import { ProductGrid } from "@/components/product/product-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SmartImage } from "@/components/shared/smart-image";
import { UniverseHero } from "@/components/shared/universe-hero";
import { whatsappLink } from "@/config/site";
import { images } from "@/data/images";
import { getProductsByCategory } from "@/lib/api";

export const metadata: Metadata = {
  title: "Machines piqueuses industrielles",
  description: "Piqueuses industrielles, électroniques, surjeteuses et machines semi-pro à Dakar : livraison, installation et formation offertes.",
};

export default function PiqueusesPage() {
  const products = getProductsByCategory("piqueuses");
  const compare = ["p-005", "p-001", "p-002"].map((id) => products.find((p) => p.id === id)!);
  const spec = (id: string, label: string) => products.find((p) => p.id === id)!.specs.find((s) => s.label === label)?.value ?? "—";

  return (
    <>
      <UniverseHero
        crumb="Machines piqueuses"
        eyebrow="Équipement d'atelier"
        title="Des piqueuses robustes pour les tailleurs exigeants"
        description="Point noué, électroniques, surjeteuses ou semi-pro : nous vous conseillons la machine adaptée à votre activité, puis nous l'installons et formons vos équipes."
        image={images.psPiqueuseElectronique}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#modeles" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 font-semibold text-ivory">
            Voir les modèles <ArrowRight className="size-4" />
          </a>
          <a
            href={whatsappLink("Bonjour, j'aimerais un conseil pour choisir une piqueuse.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-brand/20 px-7 font-medium text-brand"
          >
            Demander conseil
          </a>
        </div>
      </UniverseHero>

      <section className="container-page grid gap-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Truck, t: "Livraison offerte", d: "et installation à Dakar" },
          { icon: GraduationCap, t: "Formation incluse", d: "prise en main de 2 h" },
          { icon: ShieldCheck, t: "Garantie 12 à 24 mois", d: "pièces et main-d'œuvre" },
          { icon: Wrench, t: "SAV à Dakar", d: "pièces détachées en stock" },
        ].map(({ icon: Icon, t, d }) => (
          <div key={t} className="flex items-center gap-4 rounded-2xl border bg-card p-5">
            <Icon className="size-8 shrink-0 text-gold-600" aria-hidden />
            <div>
              <p className="font-semibold">{t}</p>
              <p className="text-sm text-muted-foreground">{d}</p>
            </div>
          </div>
        ))}
      </section>

      <section id="modeles" className="container-page scroll-mt-28 py-10">
        <SectionHeading eyebrow="Catalogue" title="Nos machines" description="Toutes nos machines sont testées et réglées dans notre atelier avant livraison." />
        <ProductGrid products={products} />
      </section>

      <section id="comparatif" className="container-page scroll-mt-28 py-20">
        <SectionHeading eyebrow="Comparatif" title="Quelle piqueuse choisir ?" description="Comparez nos trois modèles les plus demandés, du premier atelier à la production intensive." />
        <ComparisonTable
          products={compare}
          highlight="p-001"
          rows={[
            { label: "Usage idéal", values: ["Débutant, atelier à domicile", "Atelier de couture", "Production intensive"] },
            { label: "Vitesse max.", values: compare.map((p) => spec(p.id, "Vitesse max.")) },
            { label: "Moteur", values: ["Intégré", spec("p-001", "Moteur"), spec("p-002", "Moteur")] },
            { label: "Coupe-fil automatique", values: [false, false, true] },
            { label: "Points programmables", values: [true, false, true] },
            { label: "Table et lampe LED", values: [false, true, true] },
            { label: "Installation offerte", values: [true, true, true] },
            { label: "Garantie", values: compare.map((p) => spec(p.id, "Garantie")) },
          ]}
        />
      </section>

      <section className="bg-brand py-20 text-ivory">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <SmartImage src={images.piqueuseArtisan.src} alt={images.piqueuseArtisan.alt} fill sizes="50vw" className="object-cover" />
          </Reveal>
          <div>
            <p className="eyebrow text-gold">Ateliers et écoles</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Vous équipez tout un atelier ?</h2>
            <p className="mt-4 text-ivory/75">
              Tarifs dégressifs à partir de 3 machines, paiement échelonné possible, contrat d’entretien annuel et
              formation de vos apprentis. Parlons de votre projet.
            </p>
            <Link href="/contact" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-gold px-7 font-semibold text-brand">
              Demander un devis atelier <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
