import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, Crown, Layers, Scissors, Shirt, Sparkles } from "lucide-react";
import { EmbroideryForm } from "@/components/forms/embroidery-form";
import { Breadcrumbs } from "@/components/shared/misc";
import { EmbroideryPattern } from "@/components/shared/pattern";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SmartImage } from "@/components/shared/smart-image";
import { images } from "@/data/images";
import { getEmbroideryGallery, getEmbroideryServices } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { EmbroideryService } from "@/types";

export const metadata: Metadata = {
  title: "Broderie automatique pour tailleurs",
  description: "Plastrons, cols, bonnets, logos : broderie automatique multi-têtes à Dakar pour tailleurs et ateliers. Devis gratuit sous 24 h.",
};

const icons: Record<EmbroideryService["icon"], typeof Crown> = {
  crown: Crown,
  shirt: Shirt,
  sparkles: Sparkles,
  badge: BadgeCheck,
  layers: Layers,
  scissors: Scissors,
};

export default function BroderiePage() {
  const services = getEmbroideryServices();
  const gallery = getEmbroideryGallery();
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand text-ivory">
        <SmartImage src={images.brodeuseMultiTetes.src} alt="" fill preload sizes="100vw" className="-z-10 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-brand via-brand/90 to-brand/40" />
        <div className="container-page py-16 lg:py-24">
          <Breadcrumbs items={[{ label: "Broderie" }]} className="text-ivory/60 [&_a:hover]:text-gold [&_span]:text-ivory" />
          <p className="eyebrow mt-8 text-gold">Service pour tailleurs et ateliers</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">Broderie automatique, finitions d’exception</h1>
          <p className="mt-5 max-w-2xl text-lg text-ivory/75">
            Douze têtes de broderie, des fils de qualité et des opérateurs expérimentés : nous brodons vos plastrons, cols,
            bonnets et logos, de la pièce unique à la grande série.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#demande" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-7 font-semibold text-brand transition hover:bg-gold-100">
              Demander un devis <ArrowRight className="size-4" />
            </a>
            <a href="#realisations" className="inline-flex h-12 items-center justify-center rounded-full border border-ivory/30 px-7 font-medium transition hover:bg-ivory/10">
              Voir nos réalisations
            </a>
          </div>
          <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-ivory/15 pt-8">
            {[
              ["24 h", "délai moyen"],
              ["12", "têtes de broderie"],
              ["350+", "ateliers clients"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-serif text-4xl font-semibold text-gold">{n}</dd>
                <dd className="text-sm text-ivory/70">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="services" className="container-page scroll-mt-28 py-20">
        <SectionHeading eyebrow="Nos services" title="Tarifs indicatifs" description="Prix par pièce, hors tissu. Devis précis selon la densité du motif et la quantité." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.id} delay={i * 0.06}>
                <article className="group h-full rounded-2xl border bg-card p-7 transition hover:-translate-y-1 hover:border-gold/60 hover:shadow-xl">
                  <span className="flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand transition group-hover:bg-brand group-hover:text-gold">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold text-brand">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  <div className="mt-6 flex items-end justify-between border-t pt-5">
                    <div>
                      <p className="text-xs text-muted-foreground">À partir de</p>
                      <p className="text-xl font-semibold text-brand">{formatPrice(s.priceFrom)}</p>
                      <p className="text-xs text-muted-foreground">{s.unit}</p>
                    </div>
                    <p className="flex items-center gap-1.5 rounded-full bg-sand px-3 py-1 text-xs font-medium">
                      <Clock className="size-3.5" aria-hidden /> {s.leadTime}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-sand/70 py-20">
        <EmbroideryPattern className="text-brand opacity-[0.04]" id="br-pattern" />
        <div className="container-page relative">
          <SectionHeading eyebrow="Comment ça marche" title="Simple comme un message WhatsApp" align="center" />
          <ol className="grid gap-6 md:grid-cols-4">
            {[
              ["Envoyez", "Votre motif (photo, logo, fichier) et vos quantités via le formulaire."],
              ["Validez", "Nous vous envoyons un aperçu numérique et un devis sous 24 h."],
              ["Déposez", "Vos tissus à l'atelier, ou faites-les récupérer par notre coursier."],
              ["Récupérez", "Vos pièces brodées, contrôlées une à une, dans les délais."],
            ].map(([t, d], i) => (
              <li key={t} className="text-center">
                <span className="mx-auto flex size-14 items-center justify-center rounded-full border-2 border-gold bg-ivory font-serif text-2xl font-semibold text-brand">{i + 1}</span>
                <h3 className="mt-4 text-2xl font-semibold text-brand">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="realisations" className="container-page scroll-mt-28 py-20">
        <SectionHeading eyebrow="Réalisations" title="Quelques-unes de nos broderies" description="Plastrons, détails et motifs réalisés pour nos clients tailleurs." />
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {gallery.map((img, i) => (
            <Reveal key={img.src} delay={(i % 4) * 0.05}>
              <figure className="group relative overflow-hidden rounded-2xl">
                <div className={`relative ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`}>
                  <SmartImage src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-linear-to-t from-brand/90 to-transparent p-4 text-sm text-ivory transition group-hover:translate-y-0">
                  {img.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="demande" className="scroll-mt-28 bg-ivory pb-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <p className="eyebrow">Devis gratuit</p>
            <h2 className="mt-3 text-4xl font-semibold text-brand sm:text-5xl">Parlez-nous de votre projet</h2>
            <p className="mt-4 text-muted-foreground">
              Remplissez ce formulaire en deux minutes. Nous revenons vers vous sous 24 h avec un aperçu de la broderie et un
              prix ferme.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Aucun minimum de commande", "Tarifs dégressifs dès 20 pièces", "Digitalisation de motif disponible", "Coursier pour vos tissus à Dakar"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <BadgeCheck className="size-5 text-gold-600" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted-foreground">
              Besoin de fils ou d’accessoires ?{" "}
              <Link href="/boutique/accessoires" className="font-semibold text-brand hover:underline">
                Voir la boutique
              </Link>
            </p>
          </div>
          <EmbroideryForm />
        </div>
      </section>
    </>
  );
}
