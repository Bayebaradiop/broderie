"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SmartImage } from "@/components/shared/smart-image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

/**
 * Galerie produit inspirée d'Amazon, Jumia et des sites fabricants :
 * - photo principale claire (matériel : machine entière sur fond blanc) ;
 * - mobile : on fait défiler les photos au doigt, points de position ;
 * - ordinateur : miniatures + zoom au survol ;
 * - au clic : visionneuse plein écran avec toutes les photos et leur légende.
 */
export function ProductGallery({ images, name }: { images: ImageAsset[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [viewer, setViewer] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const img = images[active];

  const go = (i: number) => {
    const n = (i + images.length) % images.length;
    setActive(n);
    const track = trackRef.current;
    if (track) track.scrollTo({ left: n * track.clientWidth, behavior: "smooth" });
  };

  // Synchronise l'index avec le défilement tactile (mobile)
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== active) setActive(i);
  };

  const frame = (im: ImageAsset) => (im.packshot ? "bg-white" : "bg-sand");
  const fit = (im: ImageAsset) => (im.packshot ? "object-contain p-1 sm:p-2" : "object-cover");

  return (
    <div>
      {/* ---------- Mobile : carrousel au doigt ---------- */}
      <div className="relative md:hidden">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-2xl"
          aria-roledescription="carrousel"
          aria-label={`Photos de ${name}`}
        >
          {images.map((im, i) => (
            <button
              key={im.src}
              type="button"
              onClick={() => {
                setActive(i);
                setViewer(true);
              }}
              className={cn("relative aspect-square w-full shrink-0 snap-center", frame(im))}
              aria-label={`Agrandir la photo ${i + 1} sur ${images.length}${im.caption ? ` : ${im.caption}` : ""}`}
            >
              <SmartImage src={im.src} alt={im.alt} fill preload={i === 0} sizes="100vw" className={fit(im)} />
            </button>
          ))}
        </div>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-medium text-ivory">
          {active + 1} / {images.length}
        </span>
        {img.caption && <p className="mt-2 text-center text-sm text-muted-foreground">{img.caption}</p>}
        {images.length > 1 && (
          <div className="mt-2 flex justify-center gap-1.5" aria-hidden>
            {images.map((im, i) => (
              <span key={im.src} className={cn("h-1.5 rounded-full transition-all", i === active ? "w-5 bg-brand" : "w-1.5 bg-brand/25")} />
            ))}
          </div>
        )}
      </div>

      {/* ---------- Ordinateur : miniatures + photo principale zoomable ---------- */}
      <div className="hidden gap-4 md:flex">
        {images.length > 1 && (
          <div className="flex w-20 shrink-0 flex-col gap-3" role="tablist" aria-label="Photos du produit">
            {images.map((im, i) => (
              <button
                key={im.src}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={im.caption ?? `Photo ${i + 1}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={cn(
                  "relative aspect-square w-full overflow-hidden rounded-lg border-2 transition",
                  frame(im),
                  i === active ? "border-gold" : "border-border/60 opacity-75 hover:opacity-100",
                )}
              >
                <SmartImage src={im.src} alt="" fill sizes="80px" className={im.packshot ? "object-contain p-1.5" : "object-cover"} />
              </button>
            ))}
          </div>
        )}
        <div className="relative flex-1">
          <button
            type="button"
            className={cn("relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-2xl border", frame(img))}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
            onMouseLeave={() => setZoom(null)}
            onClick={() => setViewer(true)}
            aria-label="Voir toutes les photos en grand"
          >
            <SmartImage
              key={img.src}
              src={img.src}
              alt={img.alt}
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={cn("transition-transform duration-200 ease-out animate-in fade-in", fit(img))}
              style={zoom ? { transform: "scale(2)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            />
          </button>
          <span className="pointer-events-none absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-medium text-ivory">
            <Expand className="size-3.5" /> Cliquez pour agrandir
          </span>
          {img.caption && <p className="mt-3 text-center text-sm text-muted-foreground">{img.caption}</p>}
        </div>
      </div>

      <PhotoViewer open={viewer} onOpenChange={setViewer} images={images} index={active} onIndex={go} name={name} />
    </div>
  );
}

/** Visionneuse plein écran : glisser, flèches du clavier, miniatures, légendes. */
function PhotoViewer({
  open,
  onOpenChange,
  images,
  index,
  onIndex,
  name,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  images: ImageAsset[];
  index: number;
  onIndex: (i: number) => void;
  name: string;
}) {
  const touchX = useRef<number | null>(null);
  const im = images[index];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") onIndex(index + 1);
          if (e.key === "ArrowLeft") onIndex(index - 1);
        }}
        className="flex h-[100svh] max-h-none w-screen max-w-none flex-col gap-0 rounded-none bg-ink p-0 text-ivory ring-0 sm:max-w-none"
      >
        <DialogTitle className="sr-only">
          {name} : photo {index + 1} sur {images.length}
        </DialogTitle>
        <div className="flex items-center justify-between px-4 py-3">
          <span className="text-sm text-ivory/80">
            {index + 1} / {images.length}
            {im.caption && <span className="ml-2 font-medium text-ivory">· {im.caption}</span>}
          </span>
          <button type="button" onClick={() => onOpenChange(false)} aria-label="Fermer" className="flex size-11 items-center justify-center rounded-full hover:bg-ivory/10">
            <X className="size-6" />
          </button>
        </div>

        <div
          className="relative min-h-0 flex-1"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) onIndex(index + (dx < 0 ? 1 : -1));
            touchX.current = null;
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center px-4 py-2 sm:px-20">
            <div className={cn("relative h-full w-full max-w-5xl", im.packshot && "overflow-hidden rounded-2xl bg-white")}>
              <SmartImage key={im.src} src={im.src} alt={im.alt} fill sizes="100vw" className={cn("object-contain animate-in fade-in", im.packshot && "p-6")} />
            </div>
          </div>
          {images.length > 1 && (
            <>
              <button type="button" onClick={() => onIndex(index - 1)} aria-label="Photo précédente" className="absolute left-2 top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-ivory shadow-lg hover:bg-ink sm:left-4">
                <ChevronLeft className="size-6" />
              </button>
              <button type="button" onClick={() => onIndex(index + 1)} aria-label="Photo suivante" className="absolute right-2 top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/70 text-ivory shadow-lg hover:bg-ink sm:right-4">
                <ChevronRight className="size-6" />
              </button>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="no-scrollbar flex justify-center gap-2 overflow-x-auto px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
            {images.map((t, i) => (
              <button
                key={t.src}
                type="button"
                onClick={() => onIndex(i)}
                aria-label={t.caption ?? `Photo ${i + 1}`}
                aria-current={i === index}
                className={cn("relative size-16 shrink-0 overflow-hidden rounded-lg border-2", t.packshot ? "bg-white" : "bg-ivory/10", i === index ? "border-gold" : "border-transparent opacity-60")}
              >
                <SmartImage src={t.src} alt="" fill sizes="64px" className={t.packshot ? "object-contain p-1" : "object-cover"} />
              </button>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
