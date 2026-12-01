"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { ExternalLink, Package, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ProductDialog } from "@/components/admin/product-dialog";
import { AdminPageHeader, btn, FilterSelect, Pagination, SearchBox, TableShell, Td, Th, useTable } from "@/components/admin/ui";
import { EmptyState } from "@/components/shared/misc";
import { SmartImage } from "@/components/shared/smart-image";
import { StatusBadge, stockStatus } from "@/components/shared/status-badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { categoryLabels } from "@/data/collections";
import { formatPrice } from "@/lib/format";
import { useAdmin } from "@/store/admin";
import type { Product } from "@/types";

export default function AdminProductsPage() {
  const { products, deleteProduct } = useAdmin();
  const [category, setCategory] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [toDelete, setToDelete] = useState<Product | null>(null);

  const scoped = category ? products.filter((p) => categoryLabels[p.category] === category) : products;
  const table = useTable(scoped, useCallback((p: Product) => `${p.name} ${p.subcategory} ${p.id}`, []), 10);

  return (
    <>
      <AdminPageHeader
        title="Produits"
        description={`${products.length} produits au catalogue`}
        actions={
          <button
            type="button"
            className={btn.primary}
            onClick={() => {
              setEditing(null);
              setDialogOpen(true);
            }}
          >
            <Plus className="size-4" /> Nouveau produit
          </button>
        }
      />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <SearchBox value={table.query} onChange={table.setQuery} placeholder="Rechercher un produit…" />
        <FilterSelect
          label="Catégorie"
          value={category}
          onChange={(v) => {
            setCategory(v);
            table.resetPage();
          }}
          options={Object.values(categoryLabels)}
        />
      </div>

      {table.total === 0 ? (
        <EmptyState icon={<Package className="size-7" />} title="Aucun produit trouvé" description="Modifiez votre recherche ou vos filtres." />
      ) : (
        <TableShell>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-sm">
              <thead className="border-b bg-muted/50">
                <tr>
                  <Th>Produit</Th>
                  <Th>Catégorie</Th>
                  <Th>Prix</Th>
                  <Th>Stock</Th>
                  <Th>Badges</Th>
                  <Th className="text-right">Actions</Th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {table.rows.map((p) => (
                  <tr key={p.id} className="transition hover:bg-muted/40">
                    <Td>
                      <div className="flex items-center gap-3">
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                          <SmartImage src={p.images[0]?.src} alt="" fill sizes="48px" className="object-cover" unoptimized={p.images[0]?.src.startsWith("blob:")} />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.subcategory} · {p.id}</p>
                        </div>
                      </div>
                    </Td>
                    <Td className="text-muted-foreground">{categoryLabels[p.category]}</Td>
                    <Td className="tabular-nums">
                      <span className="font-medium">{formatPrice(p.price)}</span>
                      {p.compareAtPrice && <span className="block text-xs text-muted-foreground line-through">{formatPrice(p.compareAtPrice)}</span>}
                    </Td>
                    <Td>
                      <div className="flex items-center gap-2">
                        <span className="w-8 tabular-nums font-medium">{p.stock}</span>
                        <StatusBadge status={stockStatus(p.stock)} />
                      </div>
                    </Td>
                    <Td>
                      <div className="flex flex-wrap gap-1">
                        {p.badges.length ? p.badges.map((b) => <span key={b} className="rounded-full bg-muted px-2 py-0.5 text-xs">{b}</span>) : <span className="text-muted-foreground">—</span>}
                      </div>
                    </Td>
                    <Td className="text-right">
                      <div className="flex justify-end gap-1">
                        {!p.id.startsWith("new-") && (
                          <Link href={`/produit/${p.slug}`} target="_blank" aria-label={`Voir ${p.name} sur le site`} className={btn.ghost}>
                            <ExternalLink className="size-4" />
                          </Link>
                        )}
                        <button
                          type="button"
                          aria-label={`Modifier ${p.name}`}
                          className={btn.ghost}
                          onClick={() => {
                            setEditing(p);
                            setDialogOpen(true);
                          }}
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button type="button" aria-label={`Supprimer ${p.name}`} className={`${btn.ghost} hover:text-destructive`} onClick={() => setToDelete(p)}>
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={table.page} pages={table.pages} total={table.total} onPage={table.setPage} />
        </TableShell>
      )}

      <ProductDialog open={dialogOpen} onOpenChange={setDialogOpen} product={editing} />

      <Dialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <DialogContent className="p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">Supprimer ce produit ?</DialogTitle>
            <DialogDescription>
              « {toDelete?.name} » sera retiré du catalogue. Cette action peut être annulée en réinitialisant la démo.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="-mx-6 -mb-6 mt-2 rounded-b-xl p-4">
            <button type="button" className={btn.outline} onClick={() => setToDelete(null)}>
              Annuler
            </button>
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-destructive px-4 text-sm font-semibold text-white"
              onClick={() => {
                if (toDelete) {
                  deleteProduct(toDelete.id);
                  toast.success("Produit supprimé", { description: toDelete.name });
                }
                setToDelete(null);
              }}
            >
              <Trash2 className="size-4" /> Supprimer
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
