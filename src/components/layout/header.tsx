"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Logo } from "@/components/shared/misc";
import { SmartImage } from "@/components/shared/smart-image";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { mainNav, megaMenu } from "@/config/navigation";
import { siteConfig, whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";
import { cartCount, useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { useHydrated } from "@/store/hydration";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { ExpressOrder } from "@/components/cart/express-order";
import { QuickView } from "@/components/product/quick-view";
import { useUI } from "@/store/ui";
import { BottomNav } from "./bottom-nav";
import { SearchDialog } from "./search-dialog";

function AnnouncementBar() {
  const messages = siteConfig.announcement;
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % messages.length), 4500);
    return () => clearInterval(t);
  }, [messages.length]);
  return (
    <div className="bg-brand text-ivory">
      <div className="container-page flex h-9 items-center justify-center text-xs tracking-wide sm:text-[13px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="truncate"
          >
            <span className="mr-2 text-gold">◆</span>
            {messages[index]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

function IconLink({ href, label, children, badge }: { href: string; label: string; children: React.ReactNode; badge?: number }) {
  return (
    <Link
      href={href}
      aria-label={badge ? `${label} (${badge})` : label}
      className="relative inline-flex size-10 items-center justify-center rounded-full text-ink transition hover:bg-brand-50 hover:text-brand"
    >
      {children}
      {!!badge && (
        <span className="absolute right-0.5 top-0.5 flex min-w-4.5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold leading-4.5 text-brand">
          {badge}
        </span>
      )}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const favCount = useFavorites((s) => s.ids.length);
  const count = hydrated ? cartCount(lines) : 0;
  const openCart = useUI((s) => s.openCart);

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<number | null>(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <AnnouncementBar />
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-all duration-300",
          scrolled ? "border-border bg-ivory/90 shadow-[0_8px_30px_-12px_rgba(15,61,46,0.18)] backdrop-blur-md" : "border-transparent bg-ivory",
        )}
      >
        <div className="container-page flex h-16 items-center gap-4 lg:h-20">
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full hover:bg-brand-50 lg:hidden"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-5" />
          </button>

          <Logo className="mr-auto lg:mr-6" />

          {/* Navigation desktop */}
          <nav aria-label="Navigation principale" className="hidden min-w-0 flex-1 items-center gap-0.5 lg:flex xl:gap-1">
            <div onMouseEnter={openMega} onMouseLeave={scheduleClose}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-controls="mega-menu"
                onClick={() => setMegaOpen((v) => !v)}
                className={cn(
                  "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm xl:px-4 font-medium transition hover:text-brand",
                  (megaOpen || pathname.startsWith("/boutique")) && "text-brand",
                )}
              >
                Boutique
                <ChevronDown className={cn("size-4 transition-transform", megaOpen && "rotate-180")} />
              </button>
            </div>
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative whitespace-nowrap rounded-full px-2.5 py-2 text-sm xl:px-4 font-medium transition hover:text-brand",
                  isActive(item.href) && "text-brand after:absolute after:inset-x-2.5 xl:after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gold",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Rechercher (Ctrl + K)"
              className="inline-flex size-10 items-center justify-center rounded-full hover:bg-brand-50 hover:text-brand"
            >
              <Search className="size-5" />
            </button>
            <span className="hidden sm:contents">
              <IconLink href="/favoris" label="Mes favoris" badge={hydrated ? favCount : 0}>
                <Heart className="size-5" />
              </IconLink>
              <IconLink href="/compte" label="Mon compte">
                <User className="size-5" />
              </IconLink>
            </span>
            <button
              type="button"
              onClick={() => openCart()}
              aria-label={count ? `Mon panier (${count})` : "Mon panier"}
              className="relative inline-flex size-10 items-center justify-center rounded-full text-ink transition hover:bg-brand-50 hover:text-brand"
            >
              <ShoppingBag className="size-5" />
              {!!count && (
                <motion.span
                  key={count}
                  initial={{ scale: 1.6 }}
                  animate={{ scale: 1 }}
                  className="absolute right-0.5 top-0.5 flex min-w-4.5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold leading-4.5 text-brand"
                >
                  {count}
                </motion.span>
              )}
            </button>
          </div>
        </div>

        {/* Méga-menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id="mega-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onMouseEnter={openMega}
              onMouseLeave={scheduleClose}
              className="absolute inset-x-0 top-full hidden border-b bg-ivory shadow-xl lg:block"
            >
              <div className="container-page grid grid-cols-4 gap-8 py-10">
                {megaMenu.map((col) => (
                  <div key={col.title} className="group">
                    <Link href={col.href} onClick={() => setMegaOpen(false)} className="block">
                      <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl">
                        <SmartImage
                          src={col.image.src}
                          alt={col.image.alt}
                          fill
                          sizes="300px"
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-brand/70 to-transparent" />
                        <p className="absolute bottom-3 left-4 font-serif text-xl font-semibold text-ivory">{col.title}</p>
                      </div>
                    </Link>
                    <ul className="space-y-2">
                      {col.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            onClick={() => setMegaOpen(false)}
                            className="text-sm text-muted-foreground transition hover:pl-1 hover:text-brand"
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Menu mobile */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[88%] max-w-sm gap-0 overflow-y-auto bg-ivory p-0">
          <SheetHeader className="border-b p-5">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Logo />
          </SheetHeader>
          <nav aria-label="Navigation mobile" className="flex flex-col p-3">
            {megaMenu.map((col, i) => (
              <div key={col.title} className="border-b border-border/60">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-2 py-3.5 text-left font-serif text-lg font-semibold text-brand"
                  aria-expanded={mobileSection === i}
                  onClick={() => setMobileSection(mobileSection === i ? null : i)}
                >
                  {col.title}
                  <ChevronDown className={cn("size-4 transition-transform", mobileSection === i && "rotate-180")} />
                </button>
                {mobileSection === i && (
                  <ul className="space-y-1 pb-3 pl-3">
                    <li>
                      <Link href={col.href} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm font-medium text-gold-600">
                        Tout voir
                      </Link>
                    </li>
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-muted-foreground">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            {[{ label: "Collections", href: "/collections" }, { label: "Suivre ma commande", href: "/suivi" }, { label: "Mes favoris", href: "/favoris" }, { label: "Mon compte", href: "/compte" }, { label: "À propos", href: "/a-propos" }, { label: "Contact", href: "/contact" }, { label: "FAQ", href: "/faq" }].map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="border-b border-border/60 px-2 py-3.5 text-[15px] font-medium">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-3 p-5">
            <a
              href={whatsappLink("Bonjour Maison Teranga, j'ai une question.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white"
            >
              Nous écrire sur WhatsApp
            </a>
            <a href={siteConfig.phoneHref} className="block text-center text-sm text-muted-foreground">
              {siteConfig.phone}
            </a>
          </div>
        </SheetContent>
      </Sheet>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <CartDrawer />
      <QuickView />
      <ExpressOrder />
      <BottomNav />
    </>
  );
}
