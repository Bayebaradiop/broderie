"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SmartImage } from "@/components/shared/smart-image";
import { getCategoryLabel, searchProducts } from "@/lib/api";
import { formatPrice } from "@/lib/format";

const suggestions = ["Grand boubou", "Kaftan", "Bazin", "Piqueuse", "Couveuse 136", "Fils à broder"];

export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchProducts(query).slice(0, 6), [query]);

  const close = () => {
    onOpenChange(false);
    setQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? onOpenChange(true) : close())}>
      <DialogContent className="top-[12%] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Rechercher un produit</DialogTitle>
        <div className="flex items-center gap-3 border-b px-4">
          <Search className="size-5 text-muted-foreground" aria-hidden />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Boubou, kaftan, piqueuse, couveuse…"
            aria-label="Rechercher"
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query && (
            <div className="p-3">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Recherches populaires</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setQuery(s)}
                    className="rounded-full border bg-card px-3 py-1.5 text-sm transition hover:border-gold hover:text-brand"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {query && results.length === 0 && (
            <p className="p-6 text-center text-sm text-muted-foreground">
              Aucun résultat pour « {query} ». Essayez « boubou » ou « couveuse ».
            </p>
          )}
          {results.map((p) => (
            <Link
              key={p.id}
              href={`/produit/${p.slug}`}
              onClick={close}
              className="flex items-center gap-4 rounded-lg p-2.5 transition hover:bg-brand-50"
            >
              <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-muted">
                <SmartImage src={p.images[0].src} alt={p.images[0].alt} fill sizes="56px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">{getCategoryLabel(p.category)}</p>
              </div>
              <span className="text-sm font-semibold text-brand">{formatPrice(p.price)}</span>
            </Link>
          ))}
          {query && results.length > 0 && (
            <Link
              href="/boutique"
              onClick={close}
              className="mt-1 flex items-center justify-center gap-2 rounded-lg p-3 text-sm font-medium text-gold-600 hover:bg-brand-50"
            >
              Voir toute la boutique <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
