"use client";

import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ImagePlus, X } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { categoryLabels } from "@/data/collections";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/store/admin";
import type { CategorySlug, Product, ProductBadge } from "@/types";
import { makeId, nowIso } from "@/lib/ids";
import { btn, field } from "./ui";

const schema = z
  .object({
    name: z.string().min(3, "3 caractères minimum"),
    category: z.enum(["tenues", "piqueuses", "couveuses", "accessoires"]),
    subcategory: z.string().min(2, "Requis"),
    price: z.string().regex(/^\d{3,9}$/, "Prix en FCFA, chiffres uniquement"),
    compareAtPrice: z.string().regex(/^(\d{3,9})?$/, "Chiffres uniquement"),
    stock: z.string().regex(/^\d{1,5}$/, "Nombre entier"),
    shortDescription: z.string().min(10, "10 caractères minimum").max(160, "160 caractères maximum"),
    description: z.string().max(2000),
    badges: z.array(z.string()),
  })
  .refine((v) => !v.compareAtPrice || Number(v.compareAtPrice) > Number(v.price), { path: ["compareAtPrice"], message: "Doit être supérieur au prix" });

type FormValues = z.infer<typeof schema>;
const BADGES: ProductBadge[] = ["Nouveau", "Promo", "Best-seller", "Sur mesure"];

export function ProductDialog({ open, onOpenChange, product }: { open: boolean; onOpenChange: (o: boolean) => void; product: Product | null }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto p-6 sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">{product ? "Modifier le produit" : "Nouveau produit"}</DialogTitle>
          <DialogDescription>Les modifications sont enregistrées localement (démo).</DialogDescription>
        </DialogHeader>
        {/* La clé remonte le formulaire à chaque ouverture : état initial propre, sans effet */}
        {open && <ProductForm key={product?.id ?? "nouveau"} product={product} onDone={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  );
}

function ProductForm({ product, onDone }: { product: Product | null; onDone: () => void }) {
  const upsert = useAdmin((s) => s.upsertProduct);
  const [images, setImages] = useState<{ src: string; alt: string; credit: string }[]>(product?.images ?? []);
  const fileRef = useRef<HTMLInputElement>(null);

  const { register, handleSubmit, control, setValue, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: product?.name ?? "",
      category: product?.category ?? "tenues",
      subcategory: product?.subcategory ?? "",
      price: product ? String(product.price) : "",
      compareAtPrice: product?.compareAtPrice ? String(product.compareAtPrice) : "",
      stock: product ? String(product.stock) : "0",
      shortDescription: product?.shortDescription ?? "",
      description: product?.description ?? "",
      badges: product?.badges ?? [],
    },
  });

  const badges = useWatch({ control, name: "badges" }) ?? [];

  const onFiles = (files: FileList | null) => {
    if (!files) return;
    const next = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, 6 - images.length)
      .map((f) => ({ src: URL.createObjectURL(f), alt: f.name.replace(/\.[^.]+$/, ""), credit: "Photo de l'atelier" }));
    setImages((imgs) => [...imgs, ...next]);
  };

  const onSubmit = async (v: FormValues) => {
    if (images.length === 0) {
      toast.error("Ajoutez au moins une photo");
      return;
    }
    await new Promise((r) => setTimeout(r, 400));
    const slug = v.name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const p: Product = {
      ...(product ?? { rating: 0, reviewCount: 0, specs: [], highlights: [], createdAt: nowIso().slice(0, 10) }),
      id: product?.id ?? makeId("new"),
      slug: product?.slug ?? slug,
      name: v.name,
      category: v.category as CategorySlug,
      subcategory: v.subcategory,
      price: Number(v.price),
      compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : undefined,
      stock: Number(v.stock),
      shortDescription: v.shortDescription,
      description: v.description || v.shortDescription,
      badges: v.badges as ProductBadge[],
      images,
    };
    upsert(p);
    toast.success(product ? "Produit mis à jour" : "Produit créé", { description: p.name });
    onDone();
  };

  const err = (m?: string) => m && <p className="mt-1 text-xs font-medium text-destructive">{m}</p>;

  return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium" htmlFor="p-name">Nom du produit *</label>
            <input id="p-name" className={field} {...register("name")} aria-invalid={!!errors.name} />
            {err(errors.name?.message)}
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium" htmlFor="p-cat">Catégorie *</label>
            <select id="p-cat" className={field} {...register("category")}>
              {Object.entries(categoryLabels).map(([k, l]) => (
                <option key={k} value={k}>{l}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium" htmlFor="p-sub">Type *</label>
            <input id="p-sub" className={field} placeholder="Grand boubou, Kaftan, Point noué…" {...register("subcategory")} aria-invalid={!!errors.subcategory} />
            {err(errors.subcategory?.message)}
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium" htmlFor="p-price">Prix (FCFA) *</label>
            <input id="p-price" inputMode="numeric" className={field} {...register("price")} aria-invalid={!!errors.price} />
            {err(errors.price?.message)}
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium" htmlFor="p-compare">Prix barré (FCFA)</label>
            <input id="p-compare" inputMode="numeric" className={field} {...register("compareAtPrice")} aria-invalid={!!errors.compareAtPrice} />
            {err(errors.compareAtPrice?.message)}
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium" htmlFor="p-stock">Stock *</label>
            <input id="p-stock" inputMode="numeric" className={field} {...register("stock")} aria-invalid={!!errors.stock} />
            {err(errors.stock?.message)}
          </div>
          <fieldset>
            <legend className="mb-1.5 text-sm font-medium">Badges</legend>
            <div className="flex flex-wrap gap-1.5">
              {BADGES.map((b) => {
                const on = badges.includes(b);
                return (
                  <button
                    key={b}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setValue("badges", on ? badges.filter((x) => x !== b) : [...badges, b])}
                    className={cn("rounded-full border px-3 py-1.5 text-xs font-medium transition", on ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium" htmlFor="p-short">Description courte *</label>
            <input id="p-short" className={field} {...register("shortDescription")} aria-invalid={!!errors.shortDescription} />
            {err(errors.shortDescription?.message)}
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium" htmlFor="p-desc">Description détaillée</label>
            <textarea id="p-desc" rows={4} className={cn(field, "h-auto py-2")} {...register("description")} />
          </div>
          <div className="sm:col-span-2">
            <p className="mb-1.5 text-sm font-medium">Photos * <span className="font-normal text-muted-foreground">(6 maximum, la première est la photo principale)</span></p>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {images.map((img, i) => (
                <div key={img.src + i} className="group relative aspect-square overflow-hidden rounded-xl border bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element -- aperçu local (blob:) ou distant, hors optimisation */}
                  <img src={img.src} alt={img.alt} className="size-full object-cover" />
                  {i === 0 && <span className="absolute left-1 top-1 rounded bg-primary px-1.5 text-[10px] font-semibold text-primary-foreground">Principale</span>}
                  <button type="button" onClick={() => setImages((imgs) => imgs.filter((_, j) => j !== i))} aria-label="Retirer la photo" className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-background/90 opacity-0 transition group-hover:opacity-100 focus:opacity-100">
                    <X className="size-3.5" />
                  </button>
                </div>
              ))}
              {images.length < 6 && (
                <button type="button" onClick={() => fileRef.current?.click()} className="flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed text-xs text-muted-foreground transition hover:border-primary hover:text-foreground">
                  <ImagePlus className="size-5" /> Ajouter
                </button>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" multiple className="sr-only" aria-label="Ajouter des photos" onChange={(e) => onFiles(e.target.files)} />
          </div>
          <div className="flex justify-end gap-2 border-t pt-4 sm:col-span-2">
            <button type="button" onClick={onDone} className={btn.outline}>
              Annuler
            </button>
            <button type="submit" disabled={isSubmitting} className={btn.primary}>
              {isSubmitting ? "Enregistrement…" : product ? "Enregistrer" : "Créer le produit"}
            </button>
          </div>
        </form>
  );
}
