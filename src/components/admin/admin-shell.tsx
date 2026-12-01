"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BarChart3,
  Bell,
  Boxes,
  ChevronsLeft,
  ExternalLink,
  LayoutDashboard,
  Menu,
  Moon,
  Package,
  RotateCcw,
  Scissors,
  ShoppingCart,
  Sun,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/store/admin";
import { useHydrated } from "@/store/hydration";

const NAV = [
  { group: "Pilotage", items: [
    { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
    { href: "/admin/statistiques", label: "Statistiques", icon: BarChart3 },
  ] },
  { group: "Catalogue", items: [
    { href: "/admin/produits", label: "Produits", icon: Package },
    { href: "/admin/stocks", label: "Stocks", icon: Boxes },
  ] },
  { group: "Ventes", items: [
    { href: "/admin/commandes", label: "Commandes", icon: ShoppingCart, badge: "orders" as const },
    { href: "/admin/demandes", label: "Sur mesure et broderie", icon: Scissors, badge: "requests" as const },
    { href: "/admin/clients", label: "Clients", icon: Users },
  ] },
  { group: "Opérations", items: [
    { href: "/admin/paiements", label: "Paiements", icon: Wallet },
    { href: "/admin/livraisons", label: "Livraisons", icon: Truck },
  ] },
];

function useBadges() {
  const orders = useAdmin((s) => s.orders);
  const requests = useAdmin((s) => s.requests);
  return {
    orders: orders.filter((o) => o.status === "En attente").length,
    requests: requests.filter((r) => r.status === "Nouvelle").length,
  };
}

function NavList({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const badges = useBadges();
  const hydrated = useHydrated();
  return (
    <nav aria-label="Administration" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
      {NAV.map((section) => (
        <div key={section.group}>
          {!collapsed && <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{section.group}</p>}
          <ul className="space-y-0.5">
            {section.items.map(({ href, label, icon: Icon, ...rest }) => {
              const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
              const count = hydrated && "badge" in rest && rest.badge ? badges[rest.badge] : 0;
              const link = (
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                    active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                    collapsed && "justify-center px-0",
                  )}
                >
                  <Icon className="size-4.5 shrink-0" aria-hidden />
                  {!collapsed && <span className="flex-1 truncate">{label}</span>}
                  {count > 0 && (
                    <span className={cn("rounded-full bg-gold px-1.5 text-[11px] font-bold leading-5 text-brand", collapsed && "absolute right-1 top-1 leading-4")}>{count}</span>
                  )}
                </Link>
              );
              return (
                <li key={href}>
                  {collapsed ? (
                    <Tooltip>
                      <TooltipTrigger render={link} />
                      <TooltipContent side="right">{label}</TooltipContent>
                    </Tooltip>
                  ) : (
                    link
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Brand({ collapsed }: { collapsed: boolean }) {
  return (
    <Link href="/admin" className={cn("flex items-center gap-2.5", collapsed && "justify-center")}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand text-gold dark:bg-gold dark:text-brand">
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
          <path d="M12 2 L22 12 L12 22 L2 12 Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 7 L17 12 L12 17 L7 12 Z" fill="currentColor" />
        </svg>
      </span>
      {!collapsed && (
        <span className="leading-tight">
          <span className="block font-serif text-lg font-semibold">Maison Teranga</span>
          <span className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Administration</span>
        </span>
      )}
    </Link>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const hydrated = useHydrated();
  const { dark, sidebarCollapsed, toggleDark, toggleSidebar, reset } = useAdmin();
  const badges = useBadges();
  const [mobileOpen, setMobileOpen] = useState(false);
  const collapsed = hydrated && sidebarCollapsed;

  // Le mode sombre s'applique à <html> uniquement dans l'admin (portails inclus)
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", hydrated && dark);
    return () => root.classList.remove("dark");
  }, [dark, hydrated]);

  return (
    <TooltipProvider>
      <div className="flex min-h-screen bg-background text-foreground">
        <aside
          className={cn(
            "sticky top-0 hidden h-screen shrink-0 flex-col border-r bg-sidebar transition-[width] duration-300 lg:flex",
            collapsed ? "w-[76px]" : "w-64",
          )}
        >
          <div className={cn("flex h-16 items-center border-b px-4", collapsed && "justify-center px-0")}>
            <Brand collapsed={collapsed} />
          </div>
          <NavList collapsed={collapsed} />
          <div className="space-y-1 border-t p-3">
            <Link href="/" className={cn("flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-sidebar-accent", collapsed && "justify-center px-0")}>
              <ExternalLink className="size-4" /> {!collapsed && "Voir la boutique"}
            </Link>
            <button type="button" onClick={toggleSidebar} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-sidebar-accent", collapsed && "justify-center px-0")}>
              <ChevronsLeft className={cn("size-4 transition", collapsed && "rotate-180")} /> {!collapsed && "Réduire le menu"}
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/85 px-4 backdrop-blur sm:px-6">
            <button type="button" className="inline-flex size-10 items-center justify-center rounded-xl hover:bg-muted lg:hidden" aria-label="Ouvrir le menu" onClick={() => setMobileOpen(true)}>
              <Menu className="size-5" />
            </button>
            <div className="lg:hidden">
              <Brand collapsed />
            </div>
            <p className="hidden text-sm text-muted-foreground md:block">
              Mode démonstration : les données sont fictives et enregistrées dans votre navigateur.
            </p>
            <div className="ml-auto flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  reset();
                  toast.success("Données de démonstration réinitialisées");
                }}
                className="hidden h-10 items-center gap-2 rounded-xl px-3 text-sm text-muted-foreground hover:bg-muted sm:inline-flex"
              >
                <RotateCcw className="size-4" /> Réinitialiser
              </button>
              <button type="button" onClick={toggleDark} aria-label={dark ? "Passer en mode clair" : "Passer en mode sombre"} className="inline-flex size-10 items-center justify-center rounded-xl hover:bg-muted">
                {hydrated && dark ? <Sun className="size-4.5" /> : <Moon className="size-4.5" />}
              </button>
              <Link href="/admin/commandes?statut=En+attente" aria-label={`Notifications : ${badges.orders + badges.requests}`} className="relative inline-flex size-10 items-center justify-center rounded-xl hover:bg-muted">
                <Bell className="size-4.5" />
                {hydrated && badges.orders + badges.requests > 0 && <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-background" />}
              </Link>
              <div className="ml-2 flex items-center gap-2.5 border-l pl-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-gold font-semibold text-brand">AD</span>
                <span className="hidden leading-tight sm:block">
                  <span className="block text-sm font-semibold">Aïssatou Diop</span>
                  <span className="block text-xs text-muted-foreground">Gérante</span>
                </span>
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            {hydrated ? (
              children
            ) : (
              <div className="space-y-6" aria-busy="true">
                <div className="h-9 w-64 animate-pulse rounded-lg bg-muted" />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="h-32 animate-pulse rounded-2xl bg-muted" />
                  ))}
                </div>
                <div className="h-80 animate-pulse rounded-2xl bg-muted" />
              </div>
            )}
          </main>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="w-72 gap-0 bg-sidebar p-0">
            <SheetTitle className="sr-only">Menu d’administration</SheetTitle>
            <div className="flex h-16 items-center border-b px-4">
              <Brand collapsed={false} />
            </div>
            <NavList collapsed={false} onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </TooltipProvider>
  );
}
