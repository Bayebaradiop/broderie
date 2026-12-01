import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Clock,
  Handshake,
  MapPin,
  Mic,
  Phone,
  Ruler,
  Scissors,
  Sparkles,
  Store,
  Truck,
  Zap,
} from "lucide-react";
import { HeroSlider } from "@/components/home/hero-slider";
import { HomeShop } from "@/components/home/home-shop";
import { siteConfig } from "@/config/site";
import { CountUp } from "@/components/home/stats-counter";
import { TestimonialsCarousel } from "@/components/home/testimonials-carousel";
import { ProductGrid } from "@/components/product/product-card";
import { PriceTag } from "@/components/shared/misc";
import { EmbroideryPattern, OrnamentDivider } from "@/components/shared/pattern";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SmartImage } from "@/components/shared/smart-image";
import { images } from "@/data/images";
import {
  getBestSellers,
  getProducts,
  getCategories,
  getCollections,
  getEmbroideryServices,
  getProductsByCategory,
  getTestimonials,
} from "@/lib/api";
import { formatPrice } from "@/lib/format";

export default function HomePage() {
  const categories = getCategories();
  const collections = getCollections();
  const shopProducts = getBestSellers(100);
  const promos = getProducts().filter((p) => p.compareAtPrice && p.stock > 0).slice(0, 4);
  const couveuses = getProductsByCategory("couveuses").filter((p) => p.id === "c-136" || p.id === "c-200");
  const services = getEmbroideryServices().slice(0, 4);

  return (
    <>
      {/* ------------- Ce que le client voit en premier : la boutique, prête à commander ------------- */}
      <HomeShop products={shopProducts} />

      {/* ------------------------------ Réassurance ------------------------------ */}
      <section aria-label="Nos engagements" className="border-b bg-ivory">
        <div className="container-page grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {[
            { icon: Handshake, title: "Rien à payer en ligne", text: "Paiement convenu avec vous" },
            { icon: Store, title: "Boutique à Sicap Liberté", text: "Venez voir et essayer" },
            { icon: Mic, title: "On parle wolof", text: "Vocal WhatsApp bienvenu" },
            { icon: Truck, title: "Livraison 24 à 72 h", text: "Partout à Dakar" },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3.5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                <Icon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-muted-foreground sm:text-sm">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {promos.length > 0 && (
        <section className="bg-gold-100/40 py-12 lg:py-16">
          <div className="container-page">
            <SectionHeading eyebrow="Petits prix" title="Promotions en cours" className="mb-8 md:mb-10" />
            <ProductGrid products={promos} />
          </div>
        </section>
      )}

      <HeroSlider />

      {/* ------------------------------ 4 univers ------------------------------ */}
      <section className="container-page py-20 lg:py-28">
        <SectionHeading
          eyebrow="Nos univers"
          title="Quatre savoir-faire, une même exigence"
          description="De la tenue de cérémonie à la couveuse automatique, nous sélectionnons et fabriquons ce que nous utiliserions nous-mêmes."
          align="center"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <Link
                href={c.href}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl sm:aspect-[4/5] lg:aspect-[3/5]"
              >
                <SmartImage
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-1000 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-700/95 via-brand-700/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">{c.tagline}</p>
                  <h3 className="mt-2 text-3xl font-semibold leading-tight">{c.name}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm text-ivory/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {c.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                    Découvrir
                    <span className="flex size-8 items-center justify-center rounded-full bg-gold text-brand transition group-hover:translate-x-1">
                      <ArrowRight className="size-4" />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------ Collections ------------------------------ */}
      <section className="bg-sand/70 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Nouvelles collections"
            title={
              <>
                Des collections pensées
                <br className="hidden sm:block" /> pour chaque moment
              </>
            }
            action={
              <Link href="/collections" className="group inline-flex items-center gap-2 font-semibold text-brand">
                Toutes les collections <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </Link>
            }
          />
          <div className="grid gap-5 md:grid-cols-12">
            {collections.map((col, i) => (
              <Reveal key={col.slug} delay={i * 0.08} className={i === 0 ? "md:col-span-7 md:row-span-2" : i === 1 ? "md:col-span-5" : "md:col-span-5 lg:col-span-5"}>
                <Link href={`/collections/${col.slug}`} className="group relative block h-full overflow-hidden rounded-2xl">
                  <div className={i === 0 ? "relative aspect-[4/5] md:aspect-auto md:h-full md:min-h-[640px]" : "relative aspect-[16/10]"}>
                    <SmartImage
                      src={col.cover.src}
                      alt={col.cover.alt}
                      fill
                      sizes="(min-width: 768px) 60vw, 100vw"
                      className="object-cover object-[50%_25%] transition duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-brand-700/90 via-brand-700/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-8">
                      <p className="text-xs uppercase tracking-[0.2em] text-gold">{col.season}</p>
                      <h3 className={i === 0 ? "mt-2 text-4xl font-semibold sm:text-5xl" : "mt-2 text-3xl font-semibold"}>{col.name}</h3>
                      <p className="mt-2 max-w-md text-sm text-ivory/80">{col.tagline}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )).slice(0, 3)}
          </div>
        </div>
      </section>

      {/* ------------------------------ Sur mesure ------------------------------ */}
      <section className="relative overflow-hidden bg-ivory py-20 lg:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <SmartImage src={images.boubouMannequin.src} alt={images.boubouMannequin.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-56 overflow-hidden rounded-2xl border-8 border-ivory shadow-2xl sm:block lg:-right-10">
              <div className="relative aspect-square">
                <SmartImage src={images.broderieOrBlanc.src} alt={images.broderieOrBlanc.alt} fill sizes="224px" className="object-cover" />
              </div>
            </div>
            <div className="absolute -left-4 top-8 rounded-2xl bg-brand px-5 py-4 text-ivory shadow-xl lg:-left-8">
              <p className="font-serif text-4xl font-semibold text-gold">5 à 10 j</p>
              <p className="text-xs uppercase tracking-wider">de délai de confection</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Confection sur mesure"
              title="Une tenue unique, à vos mesures exactes"
              description="Choisissez votre modèle, votre tissu et votre broderie. Nos tailleurs s'occupent du reste, avec la précision d'un atelier qui coud depuis plus de dix ans."
              className="mb-8 md:mb-8"
            />
            <ol className="space-y-5">
              {[
                { icon: Scissors, title: "Modèle et tissu", text: "Grand boubou, kaftan, ensemble : bazin, gabardine, lin…" },
                { icon: Ruler, title: "Vos mensurations", text: "Guidées par un schéma clair, ou prises à l'atelier ou à domicile." },
                { icon: Sparkles, title: "Broderie et finitions", text: "Fil d'or, ton sur ton, motif personnalisé." },
                { icon: BadgeCheck, title: "Essayage et livraison", text: "Retouches offertes, livraison partout au Sénégal." },
              ].map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <li className="flex gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold-100/60 text-brand">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-semibold">
                        <span className="mr-2 font-serif text-gold-600">0{i + 1}</span>
                        {title}
                      </p>
                      <p className="text-sm text-muted-foreground">{text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/sur-mesure" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 font-semibold text-ivory transition hover:bg-brand-600">
                Commencer ma tenue <ArrowRight className="size-4" />
              </Link>
              <Link href="/boutique/tenues" className="inline-flex h-12 items-center justify-center rounded-full border border-brand/20 px-7 font-medium text-brand transition hover:border-brand">
                Voir le prêt-à-porter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ Broderie ------------------------------ */}
      <section className="relative overflow-hidden bg-brand py-20 text-ivory lg:py-28">
        <EmbroideryPattern className="text-gold opacity-[0.06]" id="home-emb" />
        <div className="container-page relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow text-gold">Broderie pour tailleurs</p>
              <h2 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
                Nos brodeuses multi-têtes au service de votre atelier
              </h2>
              <p className="mt-5 max-w-xl text-ivory/75 sm:text-lg">
                Vous cousez, nous brodons. Envoyez vos tissus et vos motifs : nous livrons un travail net, régulier et
                dans les délais, de la pièce unique à la grande série.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {services.map((s, i) => (
                <Reveal key={s.id} delay={i * 0.06}>
                  <div className="h-full rounded-2xl border border-ivory/10 bg-ivory/5 p-5 backdrop-blur-sm transition hover:border-gold/50">
                    <p className="font-serif text-xl font-semibold">{s.name}</p>
                    <p className="mt-1 text-sm text-ivory/65">{s.leadTime}</p>
                    <p className="mt-3 text-sm">
                      À partir de <span className="font-semibold text-gold">{formatPrice(s.priceFrom)}</span>
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/broderie#demande" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-7 font-semibold text-brand transition hover:bg-gold-100">
                Demander un devis gratuit <ArrowRight className="size-4" />
              </Link>
              <Link href="/broderie" className="inline-flex h-12 items-center justify-center rounded-full border border-ivory/30 px-7 font-medium transition hover:bg-ivory/10">
                Tous nos services
              </Link>
            </div>
          </div>
          <Reveal className="grid grid-cols-2 gap-4" delay={0.1}>
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl">
              <SmartImage src={images.brodeuseMultiTetes.src} alt={images.brodeuseMultiTetes.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <SmartImage src={images.broderieOrDetail.src} alt={images.broderieOrDetail.alt} fill sizes="25vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <SmartImage src={images.filsMur.src} alt={images.filsMur.alt} fill sizes="25vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------ Couveuses ------------------------------ */}
      <section className="container-page py-20 lg:py-28">
        <SectionHeading
          eyebrow="Élevage avicole"
          title="Couveuses automatiques 136 et 200 œufs"
          description="Retournement automatique, contrôle digital et alimentation 12 V : vos éclosions continuent même pendant les coupures de courant."
          align="center"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {couveuses.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.1}>
              <article className="group grid h-full overflow-hidden rounded-3xl border bg-card sm:grid-cols-2">
                <div className="relative aspect-square sm:aspect-auto">
                  <SmartImage src={c.images[0].src} alt={c.images[0].alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className={c.images[0].packshot ? "bg-white object-contain p-6 transition duration-700 group-hover:scale-105" : "object-cover transition duration-700 group-hover:scale-105"} />
                  <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold text-brand">
                    {c.id === "c-136" ? "136 œufs" : "200 œufs"}
                  </span>
                </div>
                <div className="flex flex-col p-6 sm:p-8">
                  <h3 className="text-2xl font-semibold text-brand">{c.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.shortDescription}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {c.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-gold-600" aria-hidden />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <PriceTag price={c.price} size="lg" className="mt-6" />
                  <Link href={`/produit/${c.slug}`} className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ivory transition hover:bg-brand-600">
                    Voir la fiche <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Zap className="mr-1 inline size-4 text-gold-600" aria-hidden />
          Formation à l’utilisation offerte et SAV assuré à Dakar.{" "}
          <Link href="/couveuses#comparatif" className="font-semibold text-brand underline-offset-4 hover:underline">
            Comparer les deux modèles
          </Link>
        </p>
      </section>

      {/* ------------------------------ Chiffres ------------------------------ */}
      <section className="relative overflow-hidden bg-sand/70 py-16">
        <div className="container-page grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {[
            { to: 12, suffix: " ans", label: "de savoir-faire" },
            { to: 8500, suffix: "+", label: "tenues confectionnées" },
            { to: 350, suffix: "+", label: "tailleurs partenaires" },
            { to: 1200, suffix: "+", label: "machines installées" },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-serif text-5xl font-semibold text-brand sm:text-6xl">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------ Venez nous voir ------------------------------ */}
      <section className="container-page pb-4 pt-20 lg:pt-28">
        <div className="grid overflow-hidden rounded-[2rem] border bg-card lg:grid-cols-2">
          <div className="relative min-h-64 lg:min-h-full">
            <SmartImage src={images.boutique.src} alt={images.boutique.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="p-6 sm:p-10">
            <p className="eyebrow">Une vraie boutique, de vraies personnes</p>
            <h2 className="mt-3 text-3xl font-semibold text-brand sm:text-4xl">Venez nous voir avant d’acheter</h2>
            <p className="mt-3 text-muted-foreground">
              Touchez les tissus, essayez les tenues, testez les machines et les couveuses. Notre équipe vous accueille et vous
              conseille, en {siteConfig.languages}.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-gold-600" aria-hidden /> {siteConfig.address}</li>
              <li className="flex gap-3">
                <Clock className="size-5 shrink-0 text-gold-600" aria-hidden />
                <span>{siteConfig.hours.map((h) => `${h.days} : ${h.time}`).join(" · ")}</span>
              </li>
            </ul>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-ivory"
              >
                <MapPin className="size-4" /> Itinéraire
              </a>
              <a href={siteConfig.phoneHref} className="flex h-12 items-center justify-center gap-2 rounded-full border border-brand/25 font-semibold text-brand">
                <Phone className="size-4" /> Appeler
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ Témoignages ------------------------------ */}
      <section className="container-page py-20 lg:py-28">
        <OrnamentDivider className="mb-6" />
        <p className="eyebrow text-center">Ils nous font confiance</p>
        <div className="mt-6">
          <TestimonialsCarousel items={getTestimonials()} />
        </div>
      </section>

      {/* ------------------------------ Galerie ------------------------------ */}
      <section className="pb-20 lg:pb-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="@maisonteranga"
            title="Suivez l'atelier sur Instagram"
            align="center"
            description="Coulisses, nouveautés et clients sublimes : rejoignez notre communauté."
          />
        </div>
        <div className="grid grid-cols-3 gap-1 sm:gap-2 lg:grid-cols-6">
          {[images.kaftanCreme, images.broderieOrDetail, images.boubouBlancBrode, images.brodeuseFils, images.kaftanBordeaux, images.poussinEclos].map((img, i) => (
            <a
              key={img.src}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden"
              aria-label={`Publication Instagram ${i + 1}`}
            >
              <SmartImage src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 16vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 bg-brand/0 transition group-hover:bg-brand/40" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
