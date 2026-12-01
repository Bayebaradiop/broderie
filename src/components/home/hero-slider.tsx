"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SmartImage } from "@/components/shared/smart-image";
import { images } from "@/data/images";
import { cn } from "@/lib/utils";

const slides = [
  {
    eyebrow: "Collection Tabaski 2026",
    title: "L'élégance des grands jours, brodée à Dakar",
    text: "Grands boubous en bazin riche, kaftans et ensembles brodés au fil d'or, en prêt-à-porter ou sur mesure.",
    cta: { label: "Découvrir la collection", href: "/collections/tabaski-2026" },
    cta2: { label: "Créer ma tenue sur mesure", href: "/sur-mesure" },
    image: images.boubouBleuBrode,
    position: "object-[50%_25%]",
  },
  {
    eyebrow: "Broderie automatique",
    title: "Vos créations, brodées à la perfection",
    text: "Tailleurs et ateliers : confiez-nous vos plastrons, cols, bonnets et logos. Brodeuses multi-têtes, rendu net et délais tenus.",
    cta: { label: "Demander un devis", href: "/broderie#demande" },
    cta2: { label: "Voir nos réalisations", href: "/broderie#realisations" },
    image: images.brodeuseFils,
    position: "object-center",
  },
  {
    eyebrow: "Machines piqueuses et couveuses",
    title: "Des machines fiables pour faire grandir votre activité",
    text: "Piqueuses industrielles installées chez vous, couveuses automatiques 136 et 200 œufs compatibles 12 V et solaire.",
    cta: { label: "Voir les piqueuses", href: "/machines-piqueuses" },
    cta2: { label: "Voir les couveuses", href: "/couveuses" },
    image: images.oeufsCouveuseLumiere,
    position: "object-center",
  },
];

const DURATION = 7000;

export function HeroSlider() {
  const [index, setIndexRaw] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const elapsed = useRef(0);

  const setIndex = useCallback((i: number) => {
    elapsed.current = 0;
    setProgress(0);
    setIndexRaw(i);
  }, []);
  const go = useCallback(
    (dir: 1 | -1) => setIndex((index + dir + slides.length) % slides.length),
    [index, setIndex],
  );

  // Minuteur qui se met réellement en pause (survol, bouton pause)
  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      if (elapsed.current >= DURATION) {
        go(1);
        return;
      }
      setProgress(elapsed.current / DURATION);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, go]);

  const slide = slides[index];

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="À la une"
      className="relative isolate h-[68svh] min-h-[500px] overflow-hidden bg-brand sm:h-[calc(100svh-6.25rem)] sm:min-h-[560px] lg:h-[calc(100svh-7.25rem)] lg:max-h-[860px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: 7, ease: "linear" } }}
        >
          <SmartImage
            src={slide.image.src}
            alt={slide.image.alt}
            fill
            preload={index === 0}
            sizes="100vw"
            className={cn("object-cover", slide.position)}
          />
        </motion.div>
      </AnimatePresence>

      {/* Voiles pour la lisibilité */}
      <div className="absolute inset-0 bg-linear-to-r from-brand-700/95 via-brand-700/70 to-brand-700/10" />
      <div className="absolute inset-0 bg-linear-to-t from-brand-700/80 via-transparent to-transparent" />

      <div className="container-page relative flex h-full items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
              exit: { opacity: 0, transition: { duration: 0.25 } },
            }}
            className="max-w-2xl text-ivory"
            aria-live="polite"
          >
            {[
              <p key="e" className="eyebrow text-gold">
                <span className="mr-2 inline-block h-px w-8 bg-gold align-middle" />
                {slide.eyebrow}
              </p>,
              <h2 key="t" className="mt-5 text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
                {slide.title}
              </h2>,
              <p key="p" className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
                {slide.text}
              </p>,
              <div key="c" className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={slide.cta.href}
                  className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gold px-7 font-semibold text-brand transition hover:bg-gold-100"
                >
                  {slide.cta.label}
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </Link>
                <Link
                  href={slide.cta2.href}
                  className="inline-flex h-13 items-center justify-center rounded-full border border-ivory/40 px-7 font-medium text-ivory backdrop-blur-sm transition hover:border-ivory hover:bg-ivory/10"
                >
                  {slide.cta2.label}
                </Link>
              </div>,
            ].map((el, i) => (
              <motion.div
                key={i}
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } }}
              >
                {el}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Contrôles */}
      <div className="container-page absolute inset-x-0 bottom-6 flex items-center justify-between gap-4 sm:bottom-10">
        <div className="flex flex-1 gap-2 sm:max-w-md">
          {slides.map((s, i) => (
            <button
              key={s.eyebrow}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Diapositive ${i + 1} : ${s.eyebrow}`}
              aria-current={i === index}
              className="group flex-1 py-3 text-left"
            >
              <span className="block h-0.5 overflow-hidden rounded-full bg-ivory/25">
                <span
                  className="block h-full bg-gold"
                  style={{ width: `${i < index ? 100 : i === index ? progress * 100 : 0}%` }}
                />
              </span>
              <span className={cn("mt-2 hidden text-xs text-ivory/60 transition sm:block", i === index && "text-ivory")}>
                0{i + 1} · {s.eyebrow}
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Lire le carrousel" : "Mettre en pause le carrousel"}
            className="flex size-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:bg-ivory/10"
          >
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Diapositive précédente"
            className="flex size-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:bg-ivory/10"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Diapositive suivante"
            className="flex size-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:bg-ivory/10"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
