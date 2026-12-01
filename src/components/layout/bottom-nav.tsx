"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, LayoutGrid, ShoppingBag } from "lucide-react";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./social-icons";
import { cn } from "@/lib/utils";
import { cartCount, useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { useHydrated } from "@/store/hydration";
import { useUI } from "@/store/ui";

/** Pages qui ont déjà leur propre barre d'action en bas d'écran */
export const HIDE_BOTTOM_NAV = [/^\/produit\//, /^\/commande/];

/** Barre d'onglets mobile, comme dans une application (masquée sur ordinateur). */
export function BottomNav() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const count = useCart((s) => cartCount(s.lines));
  const favs = useFavorites((s) => s.ids.length);
  const openCart = useUI((s) => s.openCart);

  if (HIDE_BOTTOM_NAV.some((r) => r.test(pathname))) return null;

  const item = "relative flex flex-1 flex-col items-center justify-center gap-0.5 pt-2 pb-1.5 text-[11px] font-medium transition active:scale-95";
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav
      aria-label="Navigation rapide"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-ivory/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgba(15,61,46,0.2)] backdrop-blur-md lg:hidden"
    >
      <div className="flex">
        <Link href="/" className={cn(item, active("/") ? "text-brand" : "text-muted-foreground")} aria-current={active("/") ? "page" : undefined}>
          <Home className="size-5" /> Accueil
        </Link>
        <Link href="/boutique" className={cn(item, active("/boutique") ? "text-brand" : "text-muted-foreground")} aria-current={active("/boutique") ? "page" : undefined}>
          <LayoutGrid className="size-5" /> Boutique
        </Link>
        {/* Action centrale mise en avant : commander / discuter sur WhatsApp */}
        <a
          href={whatsappLink("Bonjour Maison Teranga, je souhaite passer commande.")}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(item, "text-[#128C7E]")}
          aria-label="Commander sur WhatsApp"
        >
          <span className="-mt-6 flex size-13 items-center justify-center rounded-full border-4 border-ivory bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40">
            <WhatsAppIcon className="size-6" />
          </span>
          WhatsApp
        </a>
        <Link href="/favoris" className={cn(item, active("/favoris") ? "text-brand" : "text-muted-foreground")}>
          <span className="relative">
            <Heart className="size-5" />
            {hydrated && favs > 0 && <span className="absolute -right-2 -top-1 size-2 rounded-full bg-destructive" aria-hidden />}
          </span>
          Favoris
        </Link>
        <button type="button" onClick={() => openCart()} className={cn(item, "text-muted-foreground")} aria-label={`Panier (${hydrated ? count : 0})`}>
          <span className="relative">
            <ShoppingBag className="size-5" />
            {hydrated && count > 0 && (
              <span className="absolute -right-2.5 -top-1.5 flex min-w-4.5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold leading-4.5 text-brand">
                {count}
              </span>
            )}
          </span>
          Panier
        </button>
      </div>
    </nav>
  );
}
