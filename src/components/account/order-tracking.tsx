"use client";

import Link from "next/link";
import { useState } from "react";
import { PackageSearch, Search } from "lucide-react";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { SmartImage } from "@/components/shared/smart-image";
import { StatusBadge } from "@/components/shared/status-badge";
import { whatsappLink } from "@/config/site";
import { formatDate, formatPrice } from "@/lib/format";
import { normalizeSnPhone } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/store/admin";
import { savedProfile } from "@/store/customer";
import { useHydrated } from "@/store/hydration";
import type { OrderStatus } from "@/types";

const FLOW: OrderStatus[] = ["En attente", "Confirmée", "Payée", "En livraison", "Livrée"];
const HELP: Record<OrderStatus, string> = {
  "En attente": "Nous avons reçu votre commande et allons vous contacter sur WhatsApp.",
  Confirmée: "Commande confirmée, nous la préparons.",
  Payée: "Paiement reçu, préparation en cours.",
  "En livraison": "Votre livreur est en route.",
  Livrée: "Commande livrée. Merci pour votre confiance !",
  Annulée: "Cette commande a été annulée. Contactez-nous en cas de question.",
};

/** Suivi sans compte : numéro de téléphone ou référence de commande. */
export function OrderTracking({ initialQuery = "" }: { initialQuery?: string }) {
  const hydrated = useHydrated();
  const orders = useAdmin((s) => s.orders);
  // null = pas encore saisi : on propose alors le numéro mémorisé (après chargement, pour éviter un écart serveur/navigateur)
  const [typed, setTyped] = useState<string | null>(initialQuery || null);
  const [searched, setSearched] = useState<string | null>(initialQuery || null);
  const remembered = hydrated ? savedProfile().phone : "";
  const query = typed ?? remembered;

  const q = (searched ?? remembered).trim();
  const phone = normalizeSnPhone(q);
  const results = q
    ? orders.filter((o) => (phone ? normalizeSnPhone(o.phone) === phone : o.reference.toLowerCase() === q.toLowerCase().replace(/\s/g, "")))
    : [];

  return (
    <div className="mx-auto max-w-2xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSearched(query);
        }}
        className="flex gap-2"
        role="search"
      >
        <label htmlFor="suivi" className="sr-only">
          Numéro de téléphone ou référence de commande
        </label>
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="suivi"
            value={query}
            onChange={(e) => setTyped(e.target.value)}
            inputMode="text"
            placeholder="Votre numéro ou MT-2611"
            className="h-14 w-full rounded-full border bg-card pl-12 pr-4 text-base outline-none focus:border-gold"
          />
        </div>
        <button type="submit" className="h-14 rounded-full bg-brand px-6 font-semibold text-ivory">
          Suivre
        </button>
      </form>
      <p className="mt-2 text-center text-sm text-muted-foreground">Votre numéro de téléphone suffit : pas besoin de compte.</p>

      <div className="mt-10" aria-live="polite">
        {!hydrated ? null : !q ? null : results.length === 0 ? (
          <div className="rounded-3xl border bg-card p-8 text-center">
            <PackageSearch className="mx-auto size-10 text-muted-foreground" aria-hidden />
            <p className="mt-3 font-semibold">Aucune commande trouvée pour « {q} »</p>
            <p className="mt-1 text-sm text-muted-foreground">Vérifiez le numéro, ou écrivez-nous : nous retrouvons votre commande en un instant.</p>
            <a
              href={whatsappLink(`Bonjour, je souhaite suivre ma commande (${q}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 font-semibold text-white"
            >
              <WhatsAppIcon className="size-5" /> Demander sur WhatsApp
            </a>
          </div>
        ) : (
          <ul className="space-y-4">
            {results.map((o) => {
              const idx = FLOW.indexOf(o.status);
              return (
                <li key={o.id} className="rounded-3xl border bg-card p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">Commande {o.reference}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(o.createdAt)} · {formatPrice(o.total)}
                      </p>
                    </div>
                    <StatusBadge status={o.status} />
                  </div>
                  {o.status !== "Annulée" && (
                    <ol className="mt-5 grid grid-cols-5 gap-1.5">
                      {FLOW.map((s, i) => (
                        <li key={s}>
                          <div className={cn("h-2 rounded-full", i <= idx ? "bg-brand" : "bg-border")} />
                          <p className={cn("mt-1.5 text-[11px] leading-tight sm:text-xs", i <= idx ? "font-semibold text-brand" : "text-muted-foreground")}>{s}</p>
                        </li>
                      ))}
                    </ol>
                  )}
                  <p className="mt-4 rounded-xl bg-sand/70 p-3 text-sm">{HELP[o.status]}</p>
                  <div className="mt-4 flex -space-x-2">
                    {o.items.slice(0, 4).map((it) => (
                      <div key={it.productId + (it.size ?? "")} className="relative size-11 overflow-hidden rounded-full border-2 border-card bg-sand" title={it.name}>
                        <SmartImage src={it.image} alt={it.name} fill sizes="44px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <p className="mt-10 text-center text-sm text-muted-foreground">
        Vous avez un compte ?{" "}
        <Link href="/compte" className="font-semibold text-brand hover:underline">
          Accéder à mon espace
        </Link>
      </p>
    </div>
  );
}
