"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Heart, Home, LayoutDashboard, LogOut, MapPin, Package, Plus, Scissors } from "lucide-react";
import { toast } from "sonner";
import { ProductCard } from "@/components/product/product-card";
import { EmptyState } from "@/components/shared/misc";
import { SmartImage } from "@/components/shared/smart-image";
import { StatusBadge } from "@/components/shared/status-badge";
import { getProducts } from "@/lib/api";
import { formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/store/admin";
import { useAuth } from "@/store/auth";
import { useFavorites } from "@/store/favorites";
import { useHydrated } from "@/store/hydration";
import type { Order, OrderStatus } from "@/types";
import { AuthPanel } from "./auth-panel";

const TABS = [
  { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { id: "orders", label: "Mes commandes", icon: Package },
  { id: "requests", label: "Sur mesure et broderie", icon: Scissors },
  { id: "favorites", label: "Mes favoris", icon: Heart },
  { id: "addresses", label: "Mes adresses", icon: MapPin },
] as const;

type Tab = (typeof TABS)[number]["id"];

const FLOW: OrderStatus[] = ["En attente", "Confirmée", "Payée", "En livraison", "Livrée"];

export function AccountView() {
  const hydrated = useHydrated();
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const allOrders = useAdmin((s) => s.orders);
  const allRequests = useAdmin((s) => s.requests);
  const favIds = useFavorites((s) => s.ids);
  const [tab, setTab] = useState<Tab>("dashboard");

  if (!hydrated) return <div className="h-96 animate-pulse rounded-3xl bg-sand" aria-busy="true" />;
  if (!user) return <AuthPanel />;

  // Démo : commandes du client fictif « cus-001 » + commandes passées sur le site
  const orders = allOrders.filter((o) => o.customerId === "cus-001" || o.customerId === "cus-web");
  const requests = allRequests.filter((r) => r.customerName === user.name || ["req-001", "req-005"].includes(r.id) || r.id.startsWith("req-1"));
  const favorites = getProducts().filter((p) => favIds.includes(p.id));
  const spent = orders.filter((o) => o.status !== "Annulée").reduce((s, o) => s + o.total, 0);

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="h-fit rounded-3xl border bg-card p-4 lg:sticky lg:top-28">
        <div className="flex items-center gap-3 border-b p-2 pb-5">
          <span className="flex size-12 items-center justify-center rounded-full bg-brand font-serif text-lg font-semibold text-gold">
            {user.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <nav aria-label="Espace client" className="no-scrollbar mt-3 flex gap-1 overflow-x-auto lg:flex-col">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-current={tab === id ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                tab === id ? "bg-brand text-ivory" : "text-muted-foreground hover:bg-sand hover:text-foreground",
              )}
            >
              <Icon className="size-4" /> {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              logout();
              toast("Vous êtes déconnecté");
            }}
            className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-sand hover:text-destructive"
          >
            <LogOut className="size-4" /> Déconnexion
          </button>
        </nav>
      </aside>

      <div className="min-w-0">
        {tab === "dashboard" && (
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-semibold text-brand">Bonjour {user.name.split(" ")[0]} 👋</h1>
              <p className="mt-1 text-muted-foreground">Voici un aperçu de votre activité.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Commandes", value: String(orders.length) },
                { label: "Demandes en cours", value: String(requests.filter((r) => !["Terminée", "Refusée"].includes(r.status)).length) },
                { label: "Total des achats", value: formatPrice(spent) },
              ].map((k) => (
                <div key={k.label} className="rounded-2xl border bg-card p-5">
                  <p className="text-sm text-muted-foreground">{k.label}</p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-brand">{k.value}</p>
                </div>
              ))}
            </div>
            {orders[0] && (
              <div>
                <h2 className="mb-4 text-2xl font-semibold text-brand">Dernière commande</h2>
                <OrderCard order={orders[0]} defaultOpen />
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/sur-mesure" className="group rounded-2xl bg-brand p-6 text-ivory">
                <Scissors className="size-6 text-gold" aria-hidden />
                <p className="mt-3 font-serif text-2xl font-semibold">Nouvelle tenue sur mesure</p>
                <p className="mt-1 text-sm text-ivory/70">Vos mensurations sont enregistrées.</p>
              </Link>
              <Link href="/broderie#demande" className="group rounded-2xl bg-gold-100 p-6 text-brand">
                <Package className="size-6" aria-hidden />
                <p className="mt-3 font-serif text-2xl font-semibold">Demande de broderie</p>
                <p className="mt-1 text-sm text-brand/70">Devis gratuit sous 24 h.</p>
              </Link>
            </div>
          </div>
        )}

        {tab === "orders" && (
          <div>
            <h1 className="mb-6 text-4xl font-semibold text-brand">Mes commandes</h1>
            {orders.length === 0 ? (
              <EmptyState icon={<Package className="size-7" />} title="Aucune commande" description="Vos commandes apparaîtront ici." />
            ) : (
              <div className="space-y-4">
                {orders.map((o, i) => (
                  <OrderCard key={o.id} order={o} defaultOpen={i === 0} />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "requests" && (
          <div>
            <h1 className="mb-6 text-4xl font-semibold text-brand">Sur mesure et broderie</h1>
            <div className="space-y-4">
              {requests.map((r) => (
                <div key={r.id} className="rounded-2xl border bg-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gold-600">{r.kind === "sur-mesure" ? "Confection sur mesure" : "Broderie"} · {r.reference}</p>
                      <p className="mt-1 font-semibold">{r.summary}</p>
                    </div>
                    <StatusBadge status={r.status} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
                    <span>Envoyée le {formatDate(r.createdAt)}</span>
                    <span>Souhaitée pour le {formatDate(r.desiredDate)}</span>
                    {r.quote && <span className="font-medium text-foreground">Devis : {formatPrice(r.quote)}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "favorites" && (
          <div>
            <h1 className="mb-6 text-4xl font-semibold text-brand">Mes favoris</h1>
            {favorites.length === 0 ? (
              <EmptyState
                icon={<Heart className="size-7" />}
                title="Aucun favori pour le moment"
                description="Cliquez sur le cœur d'un produit pour le retrouver ici."
                action={<Link href="/boutique" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-ivory">Parcourir la boutique</Link>}
              />
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
                {favorites.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "addresses" && (
          <div>
            <h1 className="mb-6 text-4xl font-semibold text-brand">Mes adresses</h1>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border-2 border-brand bg-card p-5">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 font-semibold"><Home className="size-4" /> Domicile</p>
                  <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-ivory">Par défaut</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {user.name}<br />Sicap Liberté 6, villa 118<br />Près de la mosquée, Dakar<br />{user.phone}
                </p>
              </div>
              <div className="rounded-2xl border bg-card p-5">
                <p className="flex items-center gap-2 font-semibold"><MapPin className="size-4" /> Bureau</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {user.name}<br />Immeuble Kébé, 3e étage<br />Avenue Lamine Guèye, Plateau<br />{user.phone}
                </p>
              </div>
              <button type="button" onClick={() => toast.info("Formulaire d'adresse (démo)")} className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed text-sm font-medium text-muted-foreground transition hover:border-brand hover:text-brand">
                <Plus className="size-6" /> Ajouter une adresse
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function OrderCard({ order, defaultOpen = false }: { order: Order; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const stepIndex = FLOW.indexOf(order.status);
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full flex-wrap items-center gap-4 p-5 text-left">
        <div className="flex -space-x-3">
          {order.items.slice(0, 3).map((it) => (
            <div key={it.productId + it.size} className="relative size-12 overflow-hidden rounded-full border-2 border-card bg-sand">
              <SmartImage src={it.image} alt="" fill sizes="48px" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold">Commande {order.reference}</p>
          <p className="text-sm text-muted-foreground">
            {formatDate(order.createdAt)} · {order.items.length} article{order.items.length > 1 ? "s" : ""} · {formatPrice(order.total)}
          </p>
        </div>
        <StatusBadge status={order.status} />
        <ChevronDown className={cn("size-5 text-muted-foreground transition", open && "rotate-180")} />
      </button>
      {open && (
        <div className="border-t p-5">
          {order.status !== "Annulée" && (
            <ol className="mb-6 grid grid-cols-5 gap-1">
              {FLOW.map((s, i) => (
                <li key={s} className="text-center">
                  <div className={cn("h-1.5 rounded-full", i <= stepIndex ? "bg-brand" : "bg-border")} />
                  <p className={cn("mt-2 text-[11px] sm:text-xs", i <= stepIndex ? "font-medium text-brand" : "text-muted-foreground")}>{s}</p>
                </li>
              ))}
            </ol>
          )}
          <ul className="space-y-3 text-sm">
            {order.items.map((it) => (
              <li key={it.productId + it.size} className="flex justify-between gap-4">
                <span>
                  {it.name} <span className="text-muted-foreground">× {it.quantity}{it.size ? ` · ${it.size}` : ""}</span>
                </span>
                <span className="font-medium">{formatPrice(it.price * it.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap justify-between gap-2 border-t pt-4 text-sm text-muted-foreground">
            <span>{order.paymentMethod} · <StatusBadge status={order.paymentStatus} className="ml-1" /></span>
            <span>Livraison : {order.district}</span>
          </div>
        </div>
      )}
    </div>
  );
}
