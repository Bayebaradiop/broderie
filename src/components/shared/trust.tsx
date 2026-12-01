import Link from "next/link";
import { BatteryCharging, CalendarClock, Handshake, Mic, Ruler, ShieldCheck, Store, Wrench } from "lucide-react";
import { eventDeadline, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { CategorySlug } from "@/types";

/**
 * Éléments de confiance, issus de l'étude clients (docs/etude-clients.md) :
 * la peur de l'arnaque et le manque de proximité avec le vendeur sont les
 * premiers freins. On rassure par des faits concrets, au bon endroit.
 */

type Point = { icon: typeof ShieldCheck; title: string; text: string; href?: string };

export function trustPoints(category: CategorySlug): Point[] {
  const common: Point[] = [
    { icon: Handshake, title: "Rien à payer sur le site", text: "Nous vous confirmons la commande sur WhatsApp, puis on s’entend sur la livraison et le paiement." },
    { icon: Store, title: "Une vraie boutique à Dakar", text: `Venez voir et toucher avant d’acheter : ${siteConfig.address.split(",").slice(-2).join(",").trim()}.`, href: "/contact" },
  ];
  if (category === "tenues")
    return [
      ...common,
      { icon: Ruler, title: "Taille qui ne va pas ? On échange", text: "Échange gratuit sous 7 jours, retouches offertes sur le sur-mesure." },
      { icon: ShieldCheck, title: "Prix tout compris", text: "Tissu, couture, broderie et bonnet inclus. Aucun frais caché." },
    ];
  if (category === "couveuses")
    return [
      ...common,
      { icon: BatteryCharging, title: "Continue pendant les coupures", text: "Bascule automatiquement sur batterie 12 V ou panneau solaire." },
      { icon: Wrench, title: "Formation et SAV à Dakar", text: "Mise en route expliquée à la livraison, garantie 12 mois." },
    ];
  if (category === "piqueuses")
    return [
      ...common,
      { icon: Wrench, title: "Installée, réglée, garantie", text: "Installation et formation offertes à Dakar, pièces détachées en stock." },
      { icon: ShieldCheck, title: "Paiement en plusieurs fois", text: "Pour les ateliers : échelonnez le paiement, parlons-en sur WhatsApp." },
    ];
  return common;
}

export function TrustPanel({ category, className }: { category: CategorySlug; className?: string }) {
  return (
    <ul className={cn("grid gap-3 rounded-2xl bg-sand/70 p-4 sm:grid-cols-2 sm:p-5", className)}>
      {trustPoints(category).map(({ icon: Icon, title, text, href }) => (
        <li key={title} className="flex gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-card text-brand">
            <Icon className="size-4.5" aria-hidden />
          </span>
          <span className="text-sm">
            <strong className="block leading-snug">{title}</strong>
            <span className="text-muted-foreground">{text}</span>
            {href && (
              <Link href={href} className="ml-1 font-medium text-brand underline-offset-2 hover:underline">
                Itinéraire
              </Link>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Beaucoup de clients préfèrent parler qu'écrire : on les y invite clairement. */
export function VoiceNoteHint({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <p className={cn("flex items-start justify-center gap-1.5 text-center text-xs", light ? "text-white/85" : "text-muted-foreground", className)}>
      <Mic className="mt-px size-3.5 shrink-0" aria-hidden />
      <span>
        Vous préférez parler ? Envoyez un <strong>message vocal</strong>, en {siteConfig.languages}. Réponse {siteConfig.responseTime} ({siteConfig.responseHours}).
      </span>
    </p>
  );
}

/** Date limite pour recevoir une tenue sur mesure avant la prochaine fête (rush des tailleurs). */
export function EventDeadlineBanner({ className }: { className?: string }) {
  const { name, deadline } = eventDeadline();
  const date = deadline.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <div className={cn("flex items-start gap-3 rounded-2xl border border-gold/50 bg-gold-100/50 p-4 text-sm", className)}>
      <CalendarClock className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden />
      <p>
        <strong>Prêt pour la {name} :</strong> commandez votre tenue sur mesure <strong>avant le {date}</strong>. Après
        cette date, nos tailleurs sont débordés et nous ne pouvons plus garantir la livraison à temps.
      </p>
    </div>
  );
}
