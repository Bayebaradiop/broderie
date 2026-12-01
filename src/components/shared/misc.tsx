import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { discountPercent, formatPrice } from "@/lib/format";

/* ------------------------------- Fil d'Ariane ------------------------------- */
export function Breadcrumbs({ items, className }: { items: { label: string; href?: string }[]; className?: string }) {
  return (
    <nav aria-label="Fil d'Ariane" className={cn("text-sm text-muted-foreground", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-brand">
            Accueil
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <ChevronRight className="size-3.5 opacity-60" aria-hidden />
            {item.href ? (
              <Link href={item.href} className="hover:text-brand">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* --------------------------------- Étoiles --------------------------------- */
export function Rating({ value, count, size = "sm" }: { value: number; count?: number; size?: "sm" | "md" }) {
  const s = size === "sm" ? "size-3.5" : "size-4.5";
  return (
    <div className="flex items-center gap-1.5" aria-label={`Note ${value.toFixed(1)} sur 5`}>
      <div className="flex">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            aria-hidden
            className={cn(s, i < Math.round(value) ? "fill-gold text-gold" : "fill-transparent text-gold/40")}
          />
        ))}
      </div>
      {count !== undefined && <span className="text-xs text-muted-foreground">({count})</span>}
    </div>
  );
}

/* ---------------------------------- Prix ---------------------------------- */
export function PriceTag({
  price,
  compareAtPrice,
  size = "md",
  className,
}: {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const discount = discountPercent(price, compareAtPrice);
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
      <span
        className={cn(
          "font-semibold text-brand",
          size === "sm" && "text-sm",
          size === "md" && "text-base",
          size === "lg" && "text-2xl sm:text-3xl",
        )}
      >
        {formatPrice(price)}
      </span>
      {discount > 0 && (
        <>
          <span className={cn("text-muted-foreground line-through", size === "lg" ? "text-base" : "text-xs")}>
            {formatPrice(compareAtPrice!)}
          </span>
          <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">
            −{discount} %
          </span>
        </>
      )}
    </div>
  );
}

/* ------------------------------- État vide ------------------------------- */
export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-brand-50 text-brand">{icon}</div>
      <h3 className="text-2xl font-semibold text-brand">{title}</h3>
      {description && <p className="mt-2 max-w-md text-muted-foreground">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/* --------------------------------- Logo --------------------------------- */
export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="Maison Teranga, accueil">
      <span
        className={cn(
          "relative flex size-9 items-center justify-center rounded-full border",
          light ? "border-gold/60 text-gold" : "border-brand/20 text-brand",
        )}
      >
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
          <path d="M12 2 L22 12 L12 22 L2 12 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 7 L17 12 L12 17 L7 12 Z" fill="#c9a227" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("whitespace-nowrap font-serif text-lg font-semibold tracking-wide sm:text-xl", light ? "text-ivory" : "text-brand")}>
          Maison Teranga
        </span>
        <span className={cn("whitespace-nowrap text-[10px] uppercase tracking-[0.3em] max-[359px]:hidden", light ? "text-gold" : "text-gold-600")}>
          Dakar · depuis 2012
        </span>
      </span>
    </Link>
  );
}

/* ------------------------------ En-tête de page ------------------------------ */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b bg-sand/60">
      <div className="container-page py-10 sm:py-14">
        {children}
        {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
        <h1 className="mt-2 text-4xl font-semibold text-brand sm:text-5xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-muted-foreground sm:text-lg">{description}</p>}
      </div>
    </div>
  );
}
