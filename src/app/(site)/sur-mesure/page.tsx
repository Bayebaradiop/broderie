import type { Metadata } from "next";
import { BadgeCheck, Ruler, Scissors, Sparkles } from "lucide-react";
import { CustomOrderForm } from "@/components/forms/custom-order-form";
import { Breadcrumbs } from "@/components/shared/misc";
import { EmbroideryPattern } from "@/components/shared/pattern";
import { Reveal } from "@/components/shared/reveal";
import { SmartImage } from "@/components/shared/smart-image";
import { images } from "@/data/images";
import { EventDeadlineBanner } from "@/components/shared/trust";

export const metadata: Metadata = {
  title: "Confection sur mesure",
  description: "Grand boubou, kaftan ou ensemble confectionné à vos mesures exactes dans notre atelier de Dakar. Devis gratuit sous 24 h.",
};

const steps = [
  { icon: Scissors, title: "Choisissez", text: "Modèle, tissu, couleur et broderie." },
  { icon: Ruler, title: "Mesurez", text: "En ligne avec notre schéma, à l'atelier ou à domicile." },
  { icon: Sparkles, title: "Nous confectionnons", text: "5 à 10 jours dans notre atelier dakarois." },
  { icon: BadgeCheck, title: "Essayez", text: "Essayage, retouches offertes et livraison." },
];

export default async function SurMesurePage({ searchParams }: PageProps<"/sur-mesure">) {
  const { modele } = await searchParams;
  return (
    <>
      <section className="relative overflow-hidden bg-brand text-ivory">
        <EmbroideryPattern className="text-gold opacity-[0.06]" id="sm-pattern" />
        <div className="container-page relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <Breadcrumbs items={[{ label: "Sur mesure" }]} className="text-ivory/60 [&_a:hover]:text-gold [&_span]:text-ivory" />
            <p className="eyebrow mt-8 text-gold">Confection sur mesure</p>
            <h1 className="mt-3 text-5xl font-semibold leading-tight sm:text-6xl">Votre tenue, à vos mesures exactes</h1>
            <p className="mt-5 max-w-xl text-lg text-ivory/75">
              Un vêtement taillé pour vous tombe toujours mieux. Composez votre tenue en quelques minutes : nos tailleurs
              vous rappellent sous 24 h avec un devis précis.
            </p>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
            <SmartImage src={images.kaftanBordeaux.src} alt={images.kaftanBordeaux.alt} fill preload sizes="50vw" className="object-cover object-[50%_30%]" />
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <li className="relative h-full rounded-2xl border bg-card p-6">
                <span className="absolute right-5 top-4 font-serif text-5xl font-semibold text-gold/25">0{i + 1}</span>
                <Icon className="size-7 text-gold-600" aria-hidden />
                <h2 className="mt-4 text-2xl font-semibold text-brand">{title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="formulaire" className="container-page pb-24">
        <EventDeadlineBanner className="mb-6" />
        <CustomOrderForm initialModel={typeof modele === "string" ? modele : undefined} />
      </section>
    </>
  );
}
