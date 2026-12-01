import { PackageCheck } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { SmartImage } from "@/components/shared/smart-image";
import type { Product } from "@/types";

const TITLES: Partial<Record<Product["category"], string>> = {
  piqueuses: "Ce que fait cette machine",
  couveuses: "Ce que fait cette couveuse",
  accessoires: "À quoi ça sert",
};

/**
 * « Ce que fait cette machine » + « Dans le carton » (référence : fiches Amazon / fabricants) :
 * le client voit concrètement le résultat et sait exactement ce qu'il reçoit.
 */
export function ProductUses({ product }: { product: Product }) {
  if (!product.uses?.length && !product.inBox?.length) return null;
  return (
    <section className="container-page py-12" aria-labelledby="usages">
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        {product.uses?.length ? (
          <div>
            <h2 id="usages" className="text-3xl font-semibold text-brand sm:text-4xl">
              {TITLES[product.category] ?? "En pratique"}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {product.uses.map((u, i) => (
                <Reveal key={u.title} delay={i * 0.06}>
                  <article className="h-full overflow-hidden rounded-2xl border bg-card">
                    <div className="relative aspect-[4/3] bg-sand">
                      <SmartImage src={u.image.src} alt={u.image.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-sans text-base font-semibold">{u.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{u.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ) : (
          <div />
        )}
        {product.inBox?.length ? (
          <aside className="h-fit rounded-2xl bg-sand/70 p-6 lg:mt-14">
            <h3 className="flex items-center gap-2 font-sans text-base font-semibold">
              <PackageCheck className="size-5 text-gold-600" aria-hidden /> Dans le carton
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {product.inBox.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </div>
    </section>
  );
}
