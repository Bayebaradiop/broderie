"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types";

export function FaqList({ items }: { items: FaqItem[] }) {
  const categories = useMemo(() => ["Toutes", ...Array.from(new Set(items.map((i) => i.category)))], [items]);
  const [cat, setCat] = useState("Toutes");
  const [q, setQ] = useState("");

  const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const list = items.filter((i) => (cat === "Toutes" || i.category === cat) && (!q || norm(i.question + i.answer).includes(norm(q))));

  return (
    <div>
      <div className="relative">
        <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Rechercher une question (livraison, paiement, délai…)"
          aria-label="Rechercher dans la FAQ"
          className="h-14 w-full rounded-full border bg-card pl-12 pr-5 outline-none focus:border-gold"
        />
      </div>
      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition", cat === c ? "border-brand bg-brand text-ivory" : "bg-card hover:border-brand")}
          >
            {c}
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <p className="mt-10 text-center text-muted-foreground">Aucune question ne correspond à « {q} ».</p>
      ) : (
        <Accordion className="mt-8 rounded-3xl border bg-card px-5 sm:px-8">
          {list.map((i) => (
            <AccordionItem key={i.question} value={i.question} className="border-b last:border-b-0">
              <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">{i.question}</AccordionTrigger>
              <AccordionContent className="pb-5 text-[15px] leading-relaxed text-muted-foreground">{i.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}
