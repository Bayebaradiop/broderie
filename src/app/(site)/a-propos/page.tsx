import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HandHeart, Gem, Users, Wrench } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/misc";
import { EmbroideryPattern, OrnamentDivider } from "@/components/shared/pattern";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SmartImage } from "@/components/shared/smart-image";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "À propos",
  description: "Depuis 2012, Maison Teranga habille, brode et équipe. Découvrez notre histoire, notre atelier et nos valeurs.",
};

const timeline = [
  ["2012", "Ouverture d'un petit atelier de couture à Sicap Liberté, avec trois machines à pédale."],
  ["2016", "Acquisition de notre première brodeuse automatique : les tailleurs du quartier deviennent nos clients."],
  ["2019", "Lancement de la distribution de machines piqueuses, avec installation et formation."],
  ["2022", "Les couveuses automatiques rejoignent le catalogue pour accompagner les éleveurs de la région."],
  ["2026", "Ouverture de la boutique en ligne pour servir tout le Sénégal."],
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand text-ivory">
        <EmbroideryPattern className="text-gold opacity-[0.06]" id="about-pattern" />
        <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <Breadcrumbs items={[{ label: "À propos" }]} className="text-ivory/60 [&_a:hover]:text-gold [&_span]:text-ivory" />
            <p className="eyebrow mt-8 text-gold">Notre histoire</p>
            <h1 className="mt-3 text-5xl font-semibold leading-tight sm:text-6xl">La teranga, cousue dans chaque fil</h1>
            <p className="mt-6 max-w-xl text-lg text-ivory/75">
              « Teranga », c’est l’hospitalité sénégalaise. C’est l’esprit qui nous guide depuis nos débuts : recevoir
              chaque client comme un hôte, et lui offrir le meilleur de notre savoir-faire.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <SmartImage src={images.ancienBoubou.src} alt={images.ancienBoubou.alt} fill preload sizes="25vw" className="object-cover" />
            </div>
            <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-2xl">
              <SmartImage src={images.tailleurNoirBlanc.src} alt={images.tailleurNoirBlanc.alt} fill sizes="25vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20 text-center">
        <OrnamentDivider />
        <p className="mx-auto mt-8 max-w-3xl font-serif text-3xl leading-snug text-brand sm:text-4xl">
          Nous croyons qu’un vêtement bien coupé, une broderie nette et une machine fiable changent le quotidien de
          ceux qui les portent et de ceux qui en vivent.
        </p>
      </section>

      <section className="bg-sand/70 py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Nos valeurs" title="Ce qui nous anime" align="center" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Gem, t: "L'exigence", d: "Chaque pièce est contrôlée avant de quitter l'atelier." },
              { icon: HandHeart, t: "La teranga", d: "Un accueil chaleureux et des conseils sincères." },
              { icon: Users, t: "La transmission", d: "Nous formons chaque année des apprentis tailleurs." },
              { icon: Wrench, t: "La fiabilité", d: "Des machines testées, un SAV qui répond présent." },
            ].map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 0.06}>
                <div className="h-full rounded-2xl bg-card p-7">
                  <Icon className="size-8 text-gold-600" aria-hidden />
                  <h3 className="mt-4 text-2xl font-semibold text-brand">{t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <SectionHeading eyebrow="Repères" title="Plus de dix ans de passion" />
        <ol className="relative ml-3 border-l-2 border-gold/30">
          {timeline.map(([year, text], i) => (
            <Reveal key={year} delay={i * 0.05}>
              <li className="relative mb-10 pl-8 last:mb-0">
                <span className="absolute -left-[9px] top-1.5 size-4 rounded-full border-4 border-ivory bg-gold" />
                <p className="font-serif text-3xl font-semibold text-brand">{year}</p>
                <p className="mt-1 max-w-xl text-muted-foreground">{text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="container-page pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand p-10 text-ivory sm:p-14">
          <EmbroideryPattern className="text-gold opacity-[0.07]" id="about-cta" />
          <div className="relative max-w-2xl">
            <h2 className="text-4xl font-semibold sm:text-5xl">Venez nous rendre visite</h2>
            <p className="mt-4 text-ivory/75">Notre atelier-boutique vous accueille du lundi au samedi à Sicap Liberté 6, Dakar.</p>
            <Link href="/contact" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-gold px-7 font-semibold text-brand">
              Nous trouver <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
