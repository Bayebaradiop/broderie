import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  // Commandes
  "En attente": "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  Confirmée: "bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300",
  Payée: "bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300",
  "En livraison": "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-300",
  Livrée: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  Annulée: "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300",
  // Paiement
  Payé: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  "Non payé": "bg-stone-200 text-stone-700 dark:bg-stone-500/20 dark:text-stone-300",
  Partiel: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  // Demandes
  Nouvelle: "bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300",
  "Devis envoyé": "bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300",
  Acceptée: "bg-teal-100 text-teal-800 dark:bg-teal-500/15 dark:text-teal-300",
  "En production": "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-300",
  Terminée: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  Refusée: "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300",
  // Livraisons
  "À planifier": "bg-stone-200 text-stone-700 dark:bg-stone-500/20 dark:text-stone-300",
  Planifiée: "bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300",
  "En cours": "bg-indigo-100 text-indigo-800 dark:bg-indigo-500/15 dark:text-indigo-300",
  Échec: "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300",
  // Stock
  "En stock": "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300",
  Faible: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  Rupture: "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold", styles[status] ?? "bg-muted text-muted-foreground", className)}>
      <span className="size-1.5 rounded-full bg-current opacity-70" aria-hidden />
      {status}
    </span>
  );
}

export function stockStatus(stock: number) {
  return stock === 0 ? "Rupture" : stock <= 5 ? "Faible" : "En stock";
}
