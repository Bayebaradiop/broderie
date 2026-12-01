"use client";

import { useCallback, useState } from "react";
import { Banknote, Building2, Plus, Smartphone, Wallet } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader, btn, field, KpiCard, Pagination, SearchBox, TableShell, Td, Th, useTable } from "@/components/admin/ui";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatDate, formatPrice } from "@/lib/format";
import { useAdmin } from "@/store/admin";
import type { Payment, PaymentMethod } from "@/types";

const METHODS: PaymentMethod[] = ["Paiement à la livraison", "Wave", "Orange Money", "Virement bancaire"];
const ICONS: Record<PaymentMethod, React.ReactNode> = {
  "Paiement à la livraison": <Banknote className="size-4.5" />,
  Wave: <Wallet className="size-4.5" />,
  "Orange Money": <Smartphone className="size-4.5" />,
  "Virement bancaire": <Building2 className="size-4.5" />,
  "À convenir": <Wallet className="size-4.5" />,
};

export default function AdminPaymentsPage() {
  const { payments, orders, addPayment } = useAdmin();
  const [open, setOpen] = useState(false);
  const table = useTable(payments, useCallback((p: Payment) => `${p.orderReference} ${p.customerName} ${p.reference} ${p.method}`, []), 12);

  const unpaid = orders.filter((o) => o.paymentStatus !== "Payé" && o.status !== "Annulée");
  const [form, setForm] = useState({ order: "", amount: "", method: "Wave" as PaymentMethod, reference: "", date: new Date().toISOString().slice(0, 10) });
  const [error, setError] = useState<string | null>(null);

  const byMethod = METHODS.map((m) => ({ m, total: payments.filter((p) => p.method === m).reduce((s, p) => s + p.amount, 0) }));
  const totalCollected = payments.reduce((s, p) => s + p.amount, 0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = orders.find((o) => o.reference === form.order);
    const amount = Number(form.amount.replace(/\s/g, ""));
    if (!order) return setError("Choisissez une commande");
    if (!amount || amount <= 0) return setError("Montant invalide");
    if (form.method !== "Paiement à la livraison" && form.reference.trim().length < 4) return setError("Indiquez la référence de transaction");
    addPayment({
      id: `pay-${Date.now()}`,
      orderReference: order.reference,
      customerName: order.customerName,
      amount,
      method: form.method,
      reference: form.reference || "Espèces",
      date: new Date(form.date).toISOString(),
    });
    toast.success("Paiement enregistré", { description: `${formatPrice(amount)} · ${order.reference}` });
    setOpen(false);
    setError(null);
    setForm((f) => ({ ...f, order: "", amount: "", reference: "" }));
  };

  return (
    <>
      <AdminPageHeader
        title="Paiements"
        description="Les paiements sont reçus hors du site : enregistrez-les ici pour suivre l'encaissement."
        actions={<button type="button" className={btn.primary} onClick={() => setOpen(true)}><Plus className="size-4" /> Enregistrer un paiement</button>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <KpiCard label="Total encaissé" value={formatPrice(totalCollected)} icon={<Wallet className="size-4.5" />} hint={`${payments.length} paiements`} />
        {byMethod.map(({ m, total }) => (
          <KpiCard key={m} label={m} value={formatPrice(total)} icon={ICONS[m]} hint={`${totalCollected ? Math.round((total / totalCollected) * 100) : 0} % du total`} />
        ))}
      </div>
      <div className="mb-4">
        <SearchBox value={table.query} onChange={table.setQuery} placeholder="Commande, client, référence…" />
      </div>
      <TableShell>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="border-b bg-muted/50">
              <tr><Th>Date</Th><Th>Commande</Th><Th>Client</Th><Th>Mode</Th><Th>Référence</Th><Th className="text-right">Montant</Th></tr>
            </thead>
            <tbody className="divide-y">
              {table.rows.map((p) => (
                <tr key={p.id} className="hover:bg-muted/40">
                  <Td className="text-muted-foreground">{formatDate(p.date)}</Td>
                  <Td className="font-semibold">{p.orderReference}</Td>
                  <Td>{p.customerName}</Td>
                  <Td><span className="inline-flex items-center gap-2">{ICONS[p.method]} {p.method}</span></Td>
                  <Td className="font-mono text-xs">{p.reference}</Td>
                  <Td className="text-right font-semibold tabular-nums">{formatPrice(p.amount)}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={table.page} pages={table.pages} total={table.total} onPage={table.setPage} />
      </TableShell>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Enregistrer un paiement</DialogTitle>
            <DialogDescription>Saisissez un paiement reçu en espèces, par Wave, Orange Money ou virement.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="pay-order" className="mb-1.5 block text-sm font-medium">Commande</label>
              <select
                id="pay-order"
                className={field}
                value={form.order}
                onChange={(e) => {
                  const o = orders.find((x) => x.reference === e.target.value);
                  setForm((f) => ({ ...f, order: e.target.value, amount: o ? String(o.total) : "", method: o?.paymentMethod ?? f.method }));
                }}
              >
                <option value="">Choisir une commande non soldée…</option>
                {unpaid.map((o) => (
                  <option key={o.id} value={o.reference}>{o.reference} · {o.customerName} · {formatPrice(o.total)}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="pay-amount" className="mb-1.5 block text-sm font-medium">Montant (FCFA)</label>
                <input id="pay-amount" inputMode="numeric" className={field} value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} />
              </div>
              <div>
                <label htmlFor="pay-date" className="mb-1.5 block text-sm font-medium">Date</label>
                <input id="pay-date" type="date" className={field} value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
              </div>
            </div>
            <div>
              <label htmlFor="pay-method" className="mb-1.5 block text-sm font-medium">Mode de paiement</label>
              <select id="pay-method" className={field} value={form.method} onChange={(e) => setForm((f) => ({ ...f, method: e.target.value as PaymentMethod }))}>
                {METHODS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="pay-ref" className="mb-1.5 block text-sm font-medium">Référence de transaction</label>
              <input id="pay-ref" className={field} placeholder="Ex. WV983421" value={form.reference} onChange={(e) => setForm((f) => ({ ...f, reference: e.target.value }))} />
            </div>
            {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
            <div className="flex justify-end gap-2 border-t pt-4">
              <button type="button" className={btn.outline} onClick={() => setOpen(false)}>Annuler</button>
              <button type="submit" className={btn.primary}>Enregistrer</button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
