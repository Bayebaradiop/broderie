"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Search, TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminPageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, description, action, children, className, flush = false }: { title?: string; description?: string; action?: ReactNode; children: ReactNode; className?: string; flush?: boolean }) {
  return (
    <section className={cn("rounded-2xl border bg-card", flush ? "overflow-hidden" : "p-5 sm:p-6", className)}>
      {(title || action) && (
        <div className={cn("flex items-start justify-between gap-3", flush ? "px-5 pb-4 pt-5 sm:px-6 sm:pt-6" : "mb-5")}>
          <div>
            {title && <h2 className="font-sans text-base font-semibold">{title}</h2>}
            {description && <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function KpiCard({ label, value, delta, icon, hint }: { label: string; value: string; delta?: number; icon: ReactNode; hint?: string }) {
  const up = (delta ?? 0) >= 0;
  return (
    <div className="rounded-2xl border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <span className="flex size-9 items-center justify-center rounded-xl bg-muted text-foreground">{icon}</span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-[1.7rem]">{value}</p>
      <div className="mt-2 flex items-center gap-2 text-xs">
        {delta !== undefined && (
          <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold", up ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300" : "bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300")}>
            {up ? <TrendingUp className="size-3" aria-hidden /> : <TrendingDown className="size-3" aria-hidden />}
            {up ? "+" : ""}
            {delta.toString().replace(".", ",")} %
          </span>
        )}
        <span className="text-muted-foreground">{hint ?? "vs mois précédent"}</span>
      </div>
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-10 w-full rounded-xl border bg-card pl-9 pr-3 text-sm outline-none focus:border-ring"
      />
    </div>
  );
}

export function FilterSelect({ value, onChange, options, label }: { value: string; onChange: (v: string) => void; options: string[]; label: string }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} className="h-10 rounded-xl border bg-card px-3 text-sm outline-none focus:border-ring">
      <option value="">{label} : tous</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Recherche + pagination côté client pour les tableaux de l'admin. */
export function useTable<T>(rows: T[], searchable: (row: T) => string, pageSize = 10) {
  const [query, setQueryRaw] = useState("");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => (query ? rows.filter((r) => norm(searchable(r)).includes(norm(query))) : rows), [rows, query, searchable]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  return {
    query,
    setQuery: (q: string) => {
      setQueryRaw(q);
      setPage(1);
    },
    rows: filtered.slice((current - 1) * pageSize, current * pageSize),
    total: filtered.length,
    page: current,
    pages,
    setPage,
    resetPage: () => setPage(1),
  };
}

export function Pagination({ page, pages, total, onPage }: { page: number; pages: number; total: number; onPage: (p: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t px-4 py-3 text-sm text-muted-foreground">
      <span>
        {total} résultat{total > 1 ? "s" : ""}
      </span>
      <div className="flex items-center gap-1">
        <button type="button" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label="Page précédente" className="flex size-8 items-center justify-center rounded-lg border disabled:opacity-40">
          <ChevronLeft className="size-4" />
        </button>
        <span className="px-2">
          {page} / {pages}
        </span>
        <button type="button" disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label="Page suivante" className="flex size-8 items-center justify-center rounded-lg border disabled:opacity-40">
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function TableShell({ children }: { children: ReactNode }) {
  return <div className="overflow-hidden rounded-2xl border bg-card">{children}</div>;
}

export function Th({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <th scope="col" className={cn("whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground", className)}>
      {children}
    </th>
  );
}

export function Td({ children, className }: { children?: ReactNode; className?: string }) {
  return <td className={cn("px-4 py-3.5 align-middle", className)}>{children}</td>;
}

export const btn = {
  primary: "inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50",
  outline: "inline-flex h-10 items-center gap-2 rounded-xl border bg-card px-4 text-sm font-medium transition hover:bg-muted disabled:opacity-50",
  ghost: "inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium transition hover:bg-muted",
};

export const field = "h-10 w-full rounded-xl border bg-background px-3 text-sm outline-none focus:border-ring focus:ring-3 focus:ring-ring/20";
