import type { Metadata } from "next";
import { ArrowRight, BatteryCharging, Egg, RotateCw, Thermometer } from "lucide-react";
import { ComparisonTable } from "@/components/product/comparison-table";
import { ProductGrid } from "@/components/product/product-card";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SmartImage } from "@/components/shared/smart-image";
import { UniverseHero } from "@/components/shared/universe-hero";
import { images } from "@/data/images";
import { getProducts, getProductsByCategory } from "@/lib/api";
import { HatchCalculator } from "@/components/product/hatch-calculator";

export const metadata: Metadata = {
  title: "Couveuses automatiques 136 et 200 œufs",
  description: "Couveuses automatiques à retournement des œufs, régulation digitale et alimentation 12 V / solaire. Livraison et formation à Dakar.",
};

export default function CouveusesPage() {
  const allCouveuses = getProductsByCategory("couveuses");
  // Le comparatif porte sur les 2 modèles de base ; les packs (solaire, batterie) sont listés plus bas
  const couveuses = ["c-136", "c-200"].map((id) => allCouveuses.find((p) => p.id === id)!);
  const spec = (i: number, label: string) => couveuses[i].specs.find((s) => s.label === label)?.value ?? "—";
  const accessoires = getProducts().filter((p) => p.subcategory === "Élevage");

  return (
    <>
      <UniverseHero
        crumb="Couveuses"
        eyebrow="Élevage avicole"
        title="Des éclosions réussies, même pendant les coupures"
        description="Nos couveuses 136 et 200 œufs gèrent automatiquement la température, l'humidité et le retournement des œufs. Elles basculent sur batterie 12 V ou solaire en cas de coupure."
        image={images.oeufsCouveuseLumiere}
      >
        <a href="#comparatif" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 font-semibold text-ivory">
          Comparer les modèles <ArrowRight className="size-4" />
        </a>
      </UniverseHero>

      <section className="container-page py-20">
        <SectionHeading eyebrow="Technologie" title="Tout est automatique" align="center" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Thermometer, t: "Température ±0,1 °C", d: "Régulation digitale précise, alarme en cas d'écart." },
            { icon: RotateCw, t: "Retournement auto", d: "Les œufs sont retournés toutes les 2 heures." },
            { icon: BatteryCharging, t: "220 V + 12 V", d: "Bascule automatique sur batterie ou panneau solaire." },
            { icon: Egg, t: "Jusqu'à 90 % d'éclosion", d: "Ventilation optimisée et humidité contrôlée." },
          ].map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.06}>
              <div className="h-full rounded-2xl border bg-card p-7 text-center">
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-gold-100 text-brand">
                  <Icon className="size-7" aria-hidden />
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-brand">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="comparatif" className="container-page scroll-mt-28 pb-20">
        <SectionHeading eyebrow="Comparatif" title="136 ou 200 œufs ?" description="La 136 œufs convient aux éleveurs qui démarrent ; la 200 œufs aux élevages qui produisent en continu." />
        <ComparisonTable
          products={couveuses}
          highlight="c-200"
          rows={[
            { label: "Capacité", values: [spec(0, "Capacité"), spec(1, "Capacité")] },
            { label: "Retournement", values: [spec(0, "Retournement"), spec(1, "Retournement")] },
            { label: "Humidité", values: [spec(0, "Humidité"), spec(1, "Humidité")] },
            { label: "Alimentation", values: [spec(0, "Alimentation"), spec(1, "Alimentation")] },
            { label: "Consommation", values: [spec(0, "Consommation"), spec(1, "Consommation")] },
            { label: "Plateaux universels", values: [false, true] },
            { label: "Hublot panoramique", values: [false, true] },
            { label: "Dimensions", values: [spec(0, "Dimensions"), spec(1, "Dimensions")] },
            { label: "Profil idéal", values: ["Petit élevage, démarrage", "Élevage professionnel"] },
          ]}
        />
      </section>

      <section id="rentabilite" className="container-page scroll-mt-28 pb-20">
        <HatchCalculator />
      </section>

      <section className="bg-sand/70 py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Accompagnement</p>
            <h2 className="mt-3 text-4xl font-semibold text-brand sm:text-5xl">21 jours pour réussir vos éclosions</h2>
            <ol className="mt-8 space-y-5">
              {[
                ["Jours 1 à 18", "Incubation à 37,7 °C, humidité 50 à 55 %, retournement automatique."],
                ["Jour 7 et 14", "Mirage des œufs pour retirer les œufs non fécondés."],
                ["Jours 19 à 21", "Arrêt du retournement, humidité portée à 65 à 70 % : place à l'éclosion !"],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 size-3 shrink-0 rounded-full bg-gold ring-4 ring-gold/20" />
                  <div>
                    <p className="font-semibold">{t}</p>
                    <p className="text-sm text-muted-foreground">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <SmartImage src={images.poussinEclos.src} alt={images.poussinEclos.alt} fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-2xl">
              <SmartImage src={images.poussinsEleveuse.src} alt={images.poussinsEleveuse.alt} fill sizes="25vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <SectionHeading eyebrow="Nos modèles et accessoires" title="Tout pour votre élevage" />
        <ProductGrid products={[...allCouveuses, ...accessoires]} />
      </section>
    </>
  );
}
