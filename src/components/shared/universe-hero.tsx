import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/shared/misc";
import { SmartImage } from "@/components/shared/smart-image";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

export function UniverseHero({
  eyebrow,
  title,
  description,
  image,
  crumb,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: ImageAsset;
  crumb: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-sand/60">
      <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          <Breadcrumbs items={[{ label: crumb }]} />
          <p className="eyebrow mt-8">{eyebrow}</p>
          <h1 className="mt-3 text-5xl font-semibold leading-tight text-brand sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">{description}</p>
          {children}
        </div>
        <div className={cn("relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-brand/10", image.packshot && "bg-white")}>
          <SmartImage src={image.src} alt={image.alt} fill preload sizes="(min-width: 1024px) 50vw, 100vw" className={image.packshot ? "object-contain p-8" : "object-cover"} />
        </div>
      </div>
    </section>
  );
}
