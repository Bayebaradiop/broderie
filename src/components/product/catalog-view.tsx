"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, SearchX, SlidersHorizontal, X } from "lucide-react";
import { ProductGrid } from "@/components/product/product-card";
import { EmptyState } from "@/components/shared/misc";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { categoryLabels } from "@/data/collections";
import { cn } from "@/lib/utils";
import type { CategorySlug, Product } from "@/types";

const PRICE_RANGES = [
  { id: "p1", label: "Moins de 50 000 FCFA", min: 0, max: 50000 },
  { id: "p2", label: "50 000 – 100 000 FCFA", min: 50000, max: 100000 },
  { id: "p3", label: "100 000 – 250 000 FCFA", min: 100000, max: 250000 },
  { id: "p4", label: "Plus de 250 000 FCFA", min: 250000, max: Infinity },
];

const SORTS = [
  { id: "pertinence", label: "Pertinence" },
  { id: "nouveautes", label: "Nouveautés" },
  { id: "prix-asc", label: "Prix croissant" },
  { id: "prix-desc", label: "Prix décroissant" },
  { id: "note", label: "Mieux notés" },
];

const PAGE = 12;

const CHIPS: { slug: CategorySlug | ""; label: string }[] = [
  { slug: "", label: "Tout" },
  { slug: "tenues", label: "Tenues" },
  { slug: "piqueuses", label: "Piqueuses" },
  { slug: "couveuses", label: "Couveuses" },
  { slug: "accessoires", label: "Accessoires" },
];

type Filters = {
  categories: CategorySlug[];
  types: string[];
  prices: string[];
  sizes: string[];
  colors: string[];
  inStock: boolean;
};

export function CatalogView({
  products,
  lockedCategory,
  initialType,
}: {
  products: Product[];
  lockedCategory?: CategorySlug;
  initialType?: string;
}) {
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    types: initialType ? [initialType] : [],
    prices: [],
    sizes: [],
    colors: [],
    inStock: false,
  });
  const [sort, setSort] = useState("pertinence");
  const [visible, setVisible] = useState(PAGE);
  const [drawer, setDrawer] = useState(false);

  // Options disponibles, calculées à partir des produits
  const options = useMemo(() => {
    const scope = filters.categories.length ? products.filter((p) => filters.categories.includes(p.category)) : products;
    const uniq = <T,>(arr: T[]) => Array.from(new Set(arr));
    return {
      categories: uniq(products.map((p) => p.category)),
      types: uniq(scope.map((p) => p.subcategory)),
      sizes: uniq(scope.flatMap((p) => p.sizes ?? [])),
      colors: Array.from(new Map(scope.flatMap((p) => p.colors ?? []).map((c) => [c.name, c])).values()),
    };
  }, [products, filters.categories]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false;
      if (filters.types.length && !filters.types.includes(p.subcategory)) return false;
      if (filters.prices.length) {
        const ok = filters.prices.some((id) => {
          const r = PRICE_RANGES.find((x) => x.id === id)!;
          return p.price >= r.min && p.price < r.max;
        });
        if (!ok) return false;
      }
      if (filters.sizes.length && !p.sizes?.some((s) => filters.sizes.includes(s))) return false;
      if (filters.colors.length && !p.colors?.some((c) => filters.colors.includes(c.name))) return false;
      if (filters.inStock && p.stock === 0) return false;
      return true;
    });
    list = [...list];
    if (sort === "prix-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "prix-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "nouveautes") list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (sort === "note") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, filters, sort]);

  const toggle = <K extends keyof Omit<Filters, "inStock">>(key: K, value: Filters[K][number]) => {
    setVisible(PAGE);
    setFilters((f) => {
      const arr = f[key] as string[];
      return { ...f, [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value] };
    });
  };

  const activeChips = [
    ...filters.categories.map((v) => ({ key: "categories" as const, value: v, label: categoryLabels[v] })),
    ...filters.types.map((v) => ({ key: "types" as const, value: v, label: v })),
    ...filters.prices.map((v) => ({ key: "prices" as const, value: v, label: PRICE_RANGES.find((r) => r.id === v)!.label })),
    ...filters.sizes.map((v) => ({ key: "sizes" as const, value: v, label: `Taille ${v}` })),
    ...filters.colors.map((v) => ({ key: "colors" as const, value: v, label: v })),
  ];

  const reset = () => {
    setFilters({ categories: [], types: [], prices: [], sizes: [], colors: [], inStock: false });
    setVisible(PAGE);
  };

  const panel = (
    <div className="space-y-8">
      {!lockedCategory && options.categories.length > 1 && (
        <FilterGroup title="Univers">
          {options.categories.map((c) => (
            <CheckRow key={c} label={categoryLabels[c]} checked={filters.categories.includes(c)} onChange={() => toggle("categories", c)} count={products.filter((p) => p.category === c).length} />
          ))}
        </FilterGroup>
      )}
      {options.types.length > 1 && (
        <FilterGroup title="Type">
          {options.types.map((t) => (
            <CheckRow key={t} label={t} checked={filters.types.includes(t)} onChange={() => toggle("types", t)} count={products.filter((p) => p.subcategory === t).length} />
          ))}
        </FilterGroup>
      )}
      <FilterGroup title="Prix">
        {PRICE_RANGES.map((r) => (
          <CheckRow key={r.id} label={r.label} checked={filters.prices.includes(r.id)} onChange={() => toggle("prices", r.id)} />
        ))}
      </FilterGroup>
      {options.sizes.length > 0 && (
        <FilterGroup title="Taille">
          <div className="flex flex-wrap gap-2">
            {options.sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={filters.sizes.includes(s)}
                onClick={() => toggle("sizes", s)}
                className={cn(
                  "min-w-11 rounded-lg border px-3 py-2 text-sm font-medium transition",
                  filters.sizes.includes(s) ? "border-brand bg-brand text-ivory" : "bg-card hover:border-brand",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </FilterGroup>
      )}
      {options.colors.length > 0 && (
        <FilterGroup title="Couleur">
          <div className="flex flex-wrap gap-2.5">
            {options.colors.map((c) => {
              const on = filters.colors.includes(c.name);
              return (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  aria-label={c.name}
                  aria-pressed={on}
                  onClick={() => toggle("colors", c.name)}
                  className={cn("relative size-9 rounded-full border-2 transition", on ? "border-gold ring-2 ring-gold/30" : "border-white shadow-[0_0_0_1px_rgba(0,0,0,0.12)]")}
                  style={{ backgroundColor: c.hex }}
                >
                  {on && <Check className="absolute inset-0 m-auto size-4 text-white mix-blend-difference" />}
                </button>
              );
            })}
          </div>
        </FilterGroup>
      )}
      <FilterGroup title="Disponibilité">
        <CheckRow
          label="En stock uniquement"
          checked={filters.inStock}
          onChange={() => {
            setVisible(PAGE);
            setFilters((f) => ({ ...f, inStock: !f.inStock }));
          }}
        />
      </FilterGroup>
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      <aside className="hidden lg:block" aria-label="Filtres">
        <div className="sticky top-28">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.18em]">Filtrer</h2>
            {activeChips.length + Number(filters.inStock) > 0 && (
              <button type="button" onClick={reset} className="text-sm text-gold-600 hover:underline">
                Tout effacer
              </button>
            )}
          </div>
          {panel}
        </div>
      </aside>

      <div className="min-w-0">
        {/* Catégories en puces défilantes (style applis mode) */}
        <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {CHIPS.map((c) => {
            const on = lockedCategory ? c.slug === lockedCategory : c.slug === "" ? filters.categories.length === 0 : filters.categories.length === 1 && filters.categories[0] === c.slug;
            const cls = cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition active:scale-95",
              on ? "border-brand bg-brand text-ivory" : "bg-card hover:border-brand",
            );
            return lockedCategory ? (
              <Link key={c.slug || "all"} href={c.slug ? `/boutique/${c.slug}` : "/boutique"} className={cls} aria-current={on ? "page" : undefined}>
                {c.label}
              </Link>
            ) : (
              <button
                key={c.slug || "all"}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setVisible(PAGE);
                  setFilters((f) => ({ ...f, categories: c.slug ? [c.slug] : [], types: [] }));
                }}
                className={cls}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div className="sticky top-16 z-20 -mx-4 mb-6 flex flex-wrap items-center justify-between gap-3 border-b bg-ivory/95 px-4 py-3 backdrop-blur sm:mx-0 sm:px-0 lg:static lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            <span className="font-semibold text-foreground">{filtered.length}</span> produit{filtered.length > 1 ? "s" : ""}
          </p>
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="inline-flex h-10 items-center gap-2 rounded-full border bg-card px-4 text-sm font-medium lg:hidden"
            >
              <SlidersHorizontal className="size-4" /> Filtres
              {activeChips.length > 0 && <span className="rounded-full bg-brand px-1.5 text-xs text-ivory">{activeChips.length}</span>}
            </button>
            <label htmlFor="sort" className="sr-only">
              Trier par
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-10 min-w-0 max-w-full flex-1 rounded-full border bg-card px-4 pr-8 text-sm font-medium outline-none focus:border-gold sm:max-w-56 sm:flex-none"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  Trier : {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {activeChips.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {activeChips.map((c) => (
              <button
                key={`${c.key}-${c.value}`}
                type="button"
                onClick={() => toggle(c.key, c.value as never)}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-sm text-brand transition hover:bg-brand-100"
              >
                {c.label} <X className="size-3.5" aria-label="Retirer" />
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <EmptyState
            icon={<SearchX className="size-7" />}
            title="Aucun produit ne correspond"
            description="Essayez d'élargir vos critères ou de retirer certains filtres."
            action={
              <button type="button" onClick={reset} className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-ivory">
                Réinitialiser les filtres
              </button>
            }
          />
        ) : (
          <>
            <ProductGrid products={filtered.slice(0, visible)} priorityCount={4} />
            {visible < filtered.length && (
              <div className="mt-14 flex flex-col items-center gap-3">
                <p className="text-sm text-muted-foreground">
                  {Math.min(visible, filtered.length)} sur {filtered.length} produits
                </p>
                <div className="h-1 w-48 overflow-hidden rounded-full bg-sand">
                  <div className="h-full bg-gold" style={{ width: `${(visible / filtered.length) * 100}%` }} />
                </div>
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE)}
                  className="mt-2 rounded-full border border-brand/25 px-8 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-ivory"
                >
                  Charger plus
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent side="bottom" className="max-h-[88vh] gap-0 rounded-t-3xl bg-ivory">
          <SheetHeader className="border-b px-5">
            <SheetTitle className="font-serif text-2xl">Filtres</SheetTitle>
          </SheetHeader>
          <div className="overflow-y-auto px-5 py-6">{panel}</div>
          <div className="flex gap-3 border-t p-4">
            <button type="button" onClick={reset} className="h-12 flex-1 rounded-full border text-sm font-medium">
              Effacer
            </button>
            <button type="button" onClick={() => setDrawer(false)} className="h-12 flex-[2] rounded-full bg-brand text-sm font-semibold text-ivory">
              Voir {filtered.length} produit{filtered.length > 1 ? "s" : ""}
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold">{title}</legend>
      <div className="space-y-2">{children}</div>
    </fieldset>
  );
}

function CheckRow({ label, checked, onChange, count }: { label: string; checked: boolean; onChange: () => void; count?: number }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-muted-foreground transition hover:text-foreground">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden
        className={cn(
          "flex size-5 items-center justify-center rounded-md border transition peer-focus-visible:ring-2 peer-focus-visible:ring-gold",
          checked ? "border-brand bg-brand text-ivory" : "bg-card",
        )}
      >
        {checked && <Check className="size-3.5" />}
      </span>
      <span className={cn("flex-1", checked && "font-medium text-foreground")}>{label}</span>
      {count !== undefined && <span className="text-xs">{count}</span>}
    </label>
  );
}
