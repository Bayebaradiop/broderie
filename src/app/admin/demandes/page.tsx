"use client";

import { useState } from "react";
import { CalendarDays, Phone, Scissors, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { WhatsAppIcon } from "@/components/layout/social-icons";
import { AdminPageHeader, btn, field } from "@/components/admin/ui";
import { EmptyState } from "@/components/shared/misc";
import { StatusBadge } from "@/components/shared/status-badge";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { formatDate, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/store/admin";
import type { CustomRequest, RequestStatus } from "@/types";
import { toWhatsappNumber } from "@/lib/phone";

const STATUSES: RequestStatus[] = ["Nouvelle", "Devis envoyé", "Acceptée", "En production", "Terminée", "Refusée"];

export default function AdminRequestsPage() {
  const { requests, setRequestStatus, setRequestQuote } = useAdmin();
  const [kind, setKind] = useState<"tous" | CustomRequest["kind"]>("tous");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [quote, setQuote] = useState("");

  const list = requests.filter((r) => kind === "tous" || r.kind === kind);
  const selected = requests.find((r) => r.id === selectedId) ?? null;

  // Vue Kanban simplifiée : colonnes par statut actif
  const columns: RequestStatus[] = ["Nouvelle", "Devis envoyé", "Acceptée", "En production"];

  const open = (r: CustomRequest) => {
    setSelectedId(r.id);
    setQuote(r.quote ? String(r.quote) : "");
  };

  return (
    <>
      <AdminPageHeader title="Sur mesure et broderie" description="Demandes de confection et de broderie reçues depuis le site." />

      <div role="tablist" className="mb-6 inline-flex rounded-xl border bg-card p-1">
        {[
          ["tous", "Toutes", requests.length],
          ["sur-mesure", "Sur mesure", requests.filter((r) => r.kind === "sur-mesure").length],
          ["broderie", "Broderie", requests.filter((r) => r.kind === "broderie").length],
        ].map(([k, l, n]) => (
          <button
            key={k as string}
            role="tab"
            aria-selected={kind === k}
            type="button"
            onClick={() => setKind(k as typeof kind)}
            className={cn("rounded-lg px-3.5 py-1.5 text-sm font-medium transition", kind === k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            {l} <span className="opacity-70">({n})</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState icon={<Scissors className="size-7" />} title="Aucune demande" />
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
            {columns.map((col) => {
              const items = list.filter((r) => r.status === col);
              return (
                <section key={col} className="rounded-2xl bg-muted/50 p-3" aria-label={col}>
                  <h2 className="mb-3 flex items-center justify-between px-1 font-sans text-sm font-semibold">
                    <StatusBadge status={col} />
                    <span className="text-muted-foreground">{items.length}</span>
                  </h2>
                  <ul className="space-y-3">
                    {items.map((r) => (
                      <li key={r.id}>
                        <button type="button" onClick={() => open(r)} className="w-full rounded-xl border bg-card p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            {r.kind === "sur-mesure" ? <Scissors className="size-3" /> : <Sparkles className="size-3" />}
                            {r.reference}
                          </p>
                          <p className="mt-1.5 line-clamp-2 text-sm font-semibold">{r.summary}</p>
                          <p className="mt-2 text-xs text-muted-foreground">{r.customerName}</p>
                          <div className="mt-3 flex items-center justify-between text-xs">
                            <span className="flex items-center gap-1 text-muted-foreground"><CalendarDays className="size-3.5" /> {formatDate(r.desiredDate)}</span>
                            {r.quote && <span className="font-semibold tabular-nums">{formatPrice(r.quote)}</span>}
                          </div>
                        </button>
                      </li>
                    ))}
                    {items.length === 0 && <li className="rounded-xl border border-dashed p-4 text-center text-xs text-muted-foreground">Aucune demande</li>}
                  </ul>
                </section>
              );
            })}
          </div>

          <h2 className="mb-3 mt-10 font-sans text-base font-semibold">Archivées (terminées ou refusées)</h2>
          <ul className="divide-y rounded-2xl border bg-card">
            {list.filter((r) => r.status === "Terminée" || r.status === "Refusée").map((r) => (
              <li key={r.id}>
                <button type="button" onClick={() => open(r)} className="flex w-full flex-wrap items-center gap-3 px-4 py-3 text-left text-sm hover:bg-muted/40">
                  <span className="w-20 font-semibold">{r.reference}</span>
                  <span className="min-w-0 flex-1 truncate">{r.summary}</span>
                  <span className="text-muted-foreground">{r.customerName}</span>
                  <StatusBadge status={r.status} />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelectedId(null)}>
        <SheetContent className="w-full gap-0 overflow-y-auto p-0 sm:max-w-md!">
          {selected && (
            <>
              <SheetHeader className="border-b p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {selected.kind === "sur-mesure" ? "Confection sur mesure" : "Broderie"} · {selected.reference}
                </p>
                <SheetTitle className="font-serif text-2xl">{selected.summary}</SheetTitle>
                <SheetDescription>Reçue le {formatDate(selected.createdAt, true)}</SheetDescription>
              </SheetHeader>
              <div className="space-y-6 p-6">
                <div>
                  <label htmlFor="req-status" className="mb-1.5 block text-sm font-medium">Statut</label>
                  <select
                    id="req-status"
                    value={selected.status}
                    onChange={(e) => {
                      setRequestStatus(selected.id, e.target.value as RequestStatus);
                      toast.success("Statut mis à jour", { description: `${selected.reference} : ${e.target.value}` });
                    }}
                    className={field}
                  >
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="rounded-xl bg-muted/60 p-4 text-sm">
                  <p className="font-semibold">{selected.customerName}</p>
                  <p className="mt-1 flex items-center gap-2 text-muted-foreground"><Phone className="size-3.5" /> {selected.phone}</p>
                  <p className="mt-1 flex items-center gap-2 text-muted-foreground"><CalendarDays className="size-3.5" /> Souhaitée le {formatDate(selected.desiredDate)} · Quantité {selected.quantity}</p>
                </div>
                <dl className="divide-y rounded-xl border text-sm">
                  {Object.entries(selected.details).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 px-4 py-2.5">
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="text-right font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <form
                  className="space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const n = Number(quote.replace(/\s/g, ""));
                    if (!n || n < 500) {
                      toast.error("Montant du devis invalide");
                      return;
                    }
                    setRequestQuote(selected.id, n);
                    toast.success("Devis enregistré", { description: `${formatPrice(n)} pour ${selected.customerName}` });
                  }}
                >
                  <label htmlFor="req-quote" className="block text-sm font-medium">Montant du devis (FCFA)</label>
                  <div className="flex gap-2">
                    <input id="req-quote" inputMode="numeric" value={quote} onChange={(e) => setQuote(e.target.value)} placeholder="150000" className={field} />
                    <button type="submit" className={btn.primary}><Send className="size-4" /> Envoyer</button>
                  </div>
                  {selected.quote && (
                    <a
                      href={`https://wa.me/${toWhatsappNumber(selected.phone)}?text=${encodeURIComponent(`Bonjour, voici le devis Maison Teranga pour votre demande ${selected.reference} : ${formatPrice(selected.quote)}. Un acompte de 50 % lance la production.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-semibold text-white"
                    >
                      <WhatsAppIcon className="size-4" /> Transmettre le devis sur WhatsApp
                    </a>
                  )}
                </form>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}
