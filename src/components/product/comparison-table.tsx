import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { PriceTag } from "@/components/shared/misc";
import { SmartImage } from "@/components/shared/smart-image";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

type Row = { label: string; values: (string | boolean)[] };

export function ComparisonTable({ products, rows, highlight }: { products: Product[]; rows: Row[]; highlight?: string }) {
  return (
    <div className="overflow-x-auto rounded-3xl border bg-card">
      <table className="w-full min-w-[640px] text-sm">
        <caption className="sr-only">Comparatif des modèles</caption>
        <thead>
          <tr>
            <th scope="col" className="w-48 p-5 text-left align-bottom font-sans text-xs uppercase tracking-wider text-muted-foreground">
              Modèle
            </th>
            {products.map((p) => (
              <th key={p.id} scope="col" className={cn("p-5 text-left align-top font-normal", highlight === p.id && "bg-brand-50/70")}>
                <div className={cn("relative mb-4 aspect-[4/3] w-full max-w-56 overflow-hidden rounded-xl", p.images[0].packshot ? "border bg-white" : "bg-sand")}>
                  <SmartImage src={p.images[0].src} alt={p.images[0].alt} fill sizes="224px" className={p.images[0].packshot ? "object-contain p-2" : "object-cover"} />
                  {highlight === p.id && <span className="absolute left-2 top-2 rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-bold text-brand">Recommandé</span>}
                </div>
                <Link href={`/produit/${p.slug}`} className="font-serif text-xl font-semibold text-brand hover:underline">
                  {p.name}
                </Link>
                <PriceTag price={p.price} compareAtPrice={p.compareAtPrice} className="mt-2" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t">
              <th scope="row" className="p-5 text-left font-medium text-muted-foreground">
                {r.label}
              </th>
              {r.values.map((v, i) => (
                <td key={i} className={cn("p-5", highlight === products[i].id && "bg-brand-50/70")}>
                  {typeof v === "boolean" ? (
                    v ? (
                      <Check className="size-5 text-brand-500" aria-label="Oui" />
                    ) : (
                      <Minus className="size-5 text-muted-foreground/50" aria-label="Non" />
                    )
                  ) : (
                    <span className="font-medium">{v}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t">
            <td className="p-5" />
            {products.map((p) => (
              <td key={p.id} className={cn("p-5", highlight === p.id && "bg-brand-50/70")}>
                <Link href={`/produit/${p.slug}`} className="inline-flex h-10 items-center rounded-full bg-brand px-5 text-sm font-semibold text-ivory transition hover:bg-brand-600">
                  Voir le produit
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
