"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Rating } from "@/components/shared/misc";
import { formatDate } from "@/lib/format";
import type { Product, Review } from "@/types";

export function ProductTabs({ product, reviews }: { product: Product; reviews: Review[] }) {
  const isMachine = product.category === "piqueuses" || product.category === "couveuses";
  const dist = [5, 4, 3, 2, 1].map((n) => ({
    n,
    pct: n === 5 ? 78 : n === 4 ? 16 : n === 3 ? 4 : n === 2 ? 2 : 0,
  }));

  return (
    <Tabs defaultValue="description" className="gap-0">
      <TabsList
        variant="line"
        className="no-scrollbar h-auto! w-full justify-start gap-6 overflow-x-auto rounded-none border-b p-0"
      >
        {[
          ["description", "Description"],
          ["caracteristiques", "Caractéristiques"],
          ["livraison", "Livraison et retours"],
          ["avis", `Avis (${product.reviewCount})`],
        ].map(([v, l]) => (
          <TabsTrigger
            key={v}
            value={v}
            className="h-12 flex-none rounded-none border-0 border-b-2 border-transparent px-0 text-[15px] font-medium text-muted-foreground shadow-none! data-active:border-gold data-active:bg-transparent data-active:text-brand"
          >
            {l}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="description" className="py-8">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{product.description}</p>
          <ul className="space-y-3 rounded-2xl bg-sand/60 p-6 text-sm">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3">
                <span className="text-gold">◆</span> {h}
              </li>
            ))}
          </ul>
        </div>
      </TabsContent>

      <TabsContent value="caracteristiques" className="py-8">
        <dl className="grid overflow-hidden rounded-2xl border sm:grid-cols-2">
          {product.specs.map((s, i) => (
            <div key={s.label} className={`flex justify-between gap-6 px-5 py-4 text-sm ${i % 4 < 2 ? "bg-card" : "bg-sand/40"} border-b`}>
              <dt className="text-muted-foreground">{s.label}</dt>
              <dd className="text-right font-medium">{s.value}</dd>
            </div>
          ))}
        </dl>
      </TabsContent>

      <TabsContent value="livraison" className="py-8">
        <div className="grid gap-6 text-sm leading-relaxed text-muted-foreground md:grid-cols-3">
          <div className="rounded-2xl border bg-card p-6">
            <h3 className="mb-2 font-sans text-base font-semibold text-foreground">Livraison</h3>
            <p>Dakar ville : 2 000 FCFA (24 h). Banlieue : 3 500 FCFA (24 à 48 h). Régions : à partir de 5 000 FCFA (2 à 5 jours).</p>
            {isMachine && <p className="mt-2 font-medium text-brand">Livraison et installation offertes à Dakar pour cette machine.</p>}
          </div>
          <div className="rounded-2xl border bg-card p-6">
            <h3 className="mb-2 font-sans text-base font-semibold text-foreground">Paiement</h3>
            <p>Aucun paiement en ligne. Vous réglez à la livraison en espèces, ou par Wave, Orange Money ou virement après confirmation de la commande par notre équipe.</p>
          </div>
          <div className="rounded-2xl border bg-card p-6">
            <h3 className="mb-2 font-sans text-base font-semibold text-foreground">{isMachine ? "Garantie" : "Échanges"}</h3>
            <p>
              {isMachine
                ? "Garantie constructeur de 12 mois minimum, pièces et main-d'œuvre. SAV et pièces détachées disponibles à Dakar."
                : "Échange de taille gratuit sous 7 jours pour le prêt-à-porter non porté. Les pièces sur mesure ne sont pas échangeables mais les retouches sont offertes."}
            </p>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="avis" className="py-8" id="avis">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
          <div>
            <p className="font-serif text-6xl font-semibold text-brand">{product.rating.toFixed(1)}</p>
            <Rating value={product.rating} size="md" />
            <p className="mt-1 text-sm text-muted-foreground">Basé sur {product.reviewCount} avis vérifiés</p>
            <div className="mt-6 space-y-2">
              {dist.map((d) => (
                <div key={d.n} className="flex items-center gap-3 text-sm">
                  <span className="w-3">{d.n}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-sand">
                    <div className="h-full rounded-full bg-gold" style={{ width: `${d.pct}%` }} />
                  </div>
                  <span className="w-9 text-right text-muted-foreground">{d.pct} %</span>
                </div>
              ))}
            </div>
          </div>
          <ul className="divide-y">
            {reviews.map((r) => (
              <li key={r.author + r.date} className="py-6 first:pt-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-brand-50 font-semibold text-brand">{r.author[0]}</span>
                    <div>
                      <p className="font-semibold">{r.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {r.city} · {formatDate(r.date)} · Achat vérifié
                      </p>
                    </div>
                  </div>
                  <Rating value={r.rating} />
                </div>
                <p className="mt-3 leading-relaxed text-muted-foreground">{r.comment}</p>
              </li>
            ))}
          </ul>
        </div>
      </TabsContent>
    </Tabs>
  );
}
