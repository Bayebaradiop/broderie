"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { whatsappLink } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * Calculateur de rentabilité pour les éleveurs (étude clients : hausse des coûts,
 * besoin de savoir si l'investissement est rentable avant d'acheter).
 * Valeurs par défaut indicatives, modifiables par le client.
 */
const MODELS = [
  { id: 136, name: "Couveuse 136 œufs", price: 185000, watts: 80 },
  { id: 200, name: "Couveuse 200 œufs", price: 245000, watts: 110 },
];
const DAYS_PER_BATCH = 24; // 21 jours d'incubation + nettoyage et remplissage
const KWH_PRICE = 120; // FCFA, ordre de grandeur, à ajuster

export function HatchCalculator({ defaultModel = 136 }: { defaultModel?: 136 | 200 }) {
  const [modelId, setModelId] = useState<number>(defaultModel);
  const [rate, setRate] = useState(80);
  const [chickPrice, setChickPrice] = useState(600);
  const [eggCost, setEggCost] = useState(150);

  const model = MODELS.find((m) => m.id === modelId)!;
  const chicks = Math.floor((model.id * rate) / 100);
  const revenue = chicks * chickPrice;
  const energy = Math.round(((model.watts * 24 * 21) / 1000) * KWH_PRICE);
  const costs = model.id * eggCost + energy;
  const gain = revenue - costs;
  const perMonth = Math.round((gain * 30) / DAYS_PER_BATCH);
  const months = gain > 0 ? Math.ceil(model.price / perMonth) : null;

  const num = (v: string, min: number, max: number) => Math.max(min, Math.min(max, Number(v.replace(/\D/g, "")) || 0));

  return (
    <div className="overflow-hidden rounded-3xl border bg-card">
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <div className="p-6 sm:p-8">
          <p className="flex items-center gap-2 text-sm font-semibold text-gold-600">
            <Calculator className="size-4" aria-hidden /> Calculateur de rentabilité
          </p>
          <h3 className="mt-2 text-3xl font-semibold text-brand">Combien va vous rapporter votre couveuse ?</h3>
          <p className="mt-2 text-sm text-muted-foreground">Mettez vos propres prix : le calcul se met à jour tout seul.</p>

          <fieldset className="mt-6">
            <legend className="mb-2 text-sm font-medium">Modèle</legend>
            <div className="grid grid-cols-2 gap-2">
              {MODELS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={modelId === m.id}
                  onClick={() => setModelId(m.id)}
                  className={cn("rounded-2xl border-2 p-3 text-left text-sm transition", modelId === m.id ? "border-brand bg-brand-50" : "border-border hover:border-brand/40")}
                >
                  <strong className="block">{m.id} œufs</strong>
                  <span className="text-muted-foreground">{formatPrice(m.price)}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-5">
            <label htmlFor="hc-rate" className="flex justify-between text-sm font-medium">
              Taux d’éclosion <span className="text-brand">{rate} %</span>
            </label>
            <input id="hc-rate" type="range" min={50} max={95} step={1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="mt-2 w-full accent-[#0f3d2e]" />
            <p className="text-xs text-muted-foreground">Avec de bons œufs et un mirage régulier : 75 à 90 %.</p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="hc-chick" className="text-sm font-medium">Prix de vente d’un poussin</label>
              <div className="relative mt-1.5">
                <input id="hc-chick" inputMode="numeric" value={chickPrice} onChange={(e) => setChickPrice(num(e.target.value, 0, 10000))} className="h-11 w-full rounded-xl border bg-background px-3 pr-14 outline-none focus:border-gold" />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">FCFA</span>
              </div>
            </div>
            <div>
              <label htmlFor="hc-egg" className="text-sm font-medium">Prix d’un œuf à couver</label>
              <div className="relative mt-1.5">
                <input id="hc-egg" inputMode="numeric" value={eggCost} onChange={(e) => setEggCost(num(e.target.value, 0, 5000))} className="h-11 w-full rounded-xl border bg-background px-3 pr-14 outline-none focus:border-gold" />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">FCFA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-brand p-6 text-ivory sm:p-8" aria-live="polite">
          <p className="text-sm text-ivory/70">Par fournée (21 jours)</p>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-ivory/75">Poussins éclos</dt><dd className="font-semibold">{chicks}</dd></div>
            <div className="flex justify-between"><dt className="text-ivory/75">Vente des poussins</dt><dd className="font-semibold">{formatPrice(revenue)}</dd></div>
            <div className="flex justify-between"><dt className="text-ivory/75">Œufs + électricité</dt><dd className="font-semibold">−{formatPrice(costs)}</dd></div>
          </dl>
          <div className="mt-4 border-t border-ivory/15 pt-4">
            <p className="text-sm text-ivory/75">Bénéfice par fournée</p>
            <p className={cn("font-serif text-4xl font-semibold", gain > 0 ? "text-gold" : "text-rose-300")}>{formatPrice(gain)}</p>
          </div>
          <div className="mt-4 rounded-2xl bg-ivory/10 p-4">
            {months ? (
              <p>
                Votre couveuse est <strong className="text-gold">remboursée en {months} mois environ</strong>, puis elle vous rapporte
                près de <strong>{formatPrice(perMonth)}</strong> par mois.
              </p>
            ) : (
              <p>Avec ces prix, la fournée n’est pas rentable : augmentez le prix de vente ou le taux d’éclosion.</p>
            )}
          </div>
          <a
            href={whatsappLink(`Bonjour, je suis intéressé(e) par la ${model.name}. D’après le calculateur, je pourrais faire environ ${formatPrice(gain)} par fournée. Pouvez-vous me conseiller ?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] font-semibold text-white"
          >
            <WhatsAppIcon className="size-5" /> En parler avec un conseiller
          </a>
          <p className="mt-3 text-xs text-ivory/60">Estimation indicative. Électricité comptée à {KWH_PRICE} FCFA/kWh ; à adapter à votre situation.</p>
        </div>
      </div>
    </div>
  );
}
