"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCompact, formatPrice } from "@/lib/format";

/**
 * Graphiques de l'admin.
 * Palette validée (daltonisme et contraste, clair et sombre) via les variables
 * --chart-1..4 : une couleur FIXE par activité, jamais réattribuée.
 */
export const ACTIVITY_COLORS = {
  tenues: "var(--chart-1)",
  broderie: "var(--chart-2)",
  piqueuses: "var(--chart-3)",
  couveuses: "var(--chart-4)",
} as const;

export const ACTIVITY_LABELS = {
  tenues: "Tenues",
  broderie: "Broderie",
  piqueuses: "Piqueuses",
  couveuses: "Couveuses",
} as const;

type ActivityKey = keyof typeof ACTIVITY_COLORS;
const KEYS = Object.keys(ACTIVITY_COLORS) as ActivityKey[];

const axis = { stroke: "var(--muted-foreground)", fontSize: 12, tickLine: false, axisLine: false } as const;

type TipPayload = { name?: string; value?: number; color?: string; dataKey?: string | number; payload?: Record<string, unknown> };

function ChartTooltip({ active, payload, label, total }: { active?: boolean; payload?: TipPayload[]; label?: string | number; total?: boolean }) {
  if (!active || !payload?.length) return null;
  const sum = payload.reduce((s, p) => s + (Number(p.value) || 0), 0);
  return (
    <div className="min-w-44 rounded-xl border bg-popover px-3.5 py-3 text-sm text-popover-foreground shadow-xl">
      <p className="mb-2 font-semibold">{label}</p>
      <ul className="space-y-1">
        {[...payload].reverse().map((p) => (
          <li key={String(p.dataKey)} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className="size-2.5 rounded-sm" style={{ background: p.color }} aria-hidden />
              {p.name}
            </span>
            <span className="font-medium tabular-nums">{formatPrice(Number(p.value))}</span>
          </li>
        ))}
      </ul>
      {total && payload.length > 1 && (
        <p className="mt-2 flex justify-between border-t pt-2 font-semibold">
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(sum)}</span>
        </p>
      )}
    </div>
  );
}

export function Legend({ keys = KEYS }: { keys?: ActivityKey[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
      {keys.map((k) => (
        <li key={k} className="flex items-center gap-2">
          <span className="size-3 rounded-[3px]" style={{ background: ACTIVITY_COLORS[k] }} aria-hidden />
          {ACTIVITY_LABELS[k]}
        </li>
      ))}
    </ul>
  );
}

type MonthRow = { month: string } & Record<ActivityKey, number>;

/** Barres empilées : chiffre d'affaires mensuel par activité. */
export function SalesStackedChart({ data, height = 300 }: { data: MonthRow[]; height?: number }) {
  return (
    <div>
      <Legend />
      <div className="mt-4" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 4, left: -8, bottom: 0 }} barCategoryGap="28%">
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="month" {...axis} />
            <YAxis {...axis} tickFormatter={(v) => formatCompact(Number(v))} width={48} />
            <Tooltip content={<ChartTooltip total />} cursor={{ fill: "var(--muted)", opacity: 0.6 }} />
            {KEYS.map((k, i) => (
              <Bar
                key={k}
                dataKey={k}
                name={ACTIVITY_LABELS[k]}
                stackId="ca"
                fill={ACTIVITY_COLORS[k]}
                stroke="var(--card)"
                strokeWidth={2}
                radius={i === KEYS.length - 1 ? [4, 4, 0, 0] : 0}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/** Courbes : évolution de chaque activité (pour la page Statistiques). */
export function ActivityLinesChart({ data, height = 320, keys = KEYS }: { data: MonthRow[]; height?: number; keys?: ActivityKey[] }) {
  return (
    <div>
      <Legend keys={keys} />
      <div className="mt-4" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="month" {...axis} />
            <YAxis {...axis} tickFormatter={(v) => formatCompact(Number(v))} width={48} />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: "var(--muted-foreground)", strokeDasharray: "4 4" }} />
            {keys.map((k) => (
              <Line
                key={k}
                type="monotone"
                dataKey={k}
                name={ACTIVITY_LABELS[k]}
                stroke={ACTIVITY_COLORS[k]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 5, stroke: "var(--card)", strokeWidth: 2 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/** Barres horizontales colorées par entité (part de chaque activité), étiquetées. */
export function ActivityShareBars({ totals }: { totals: Record<ActivityKey, number> }) {
  const sum = KEYS.reduce((s, k) => s + totals[k], 0);
  return (
    <ul className="space-y-4">
      {KEYS.map((k) => {
        const pct = sum ? (totals[k] / sum) * 100 : 0;
        return (
          <li key={k}>
            <div className="mb-1.5 flex items-baseline justify-between text-sm">
              <span className="flex items-center gap-2 font-medium">
                <span className="size-2.5 rounded-sm" style={{ background: ACTIVITY_COLORS[k] }} aria-hidden />
                {ACTIVITY_LABELS[k]}
              </span>
              <span className="tabular-nums text-muted-foreground">
                {formatPrice(totals[k])} · <span className="font-semibold text-foreground">{pct.toFixed(0)} %</span>
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-muted" title={`${ACTIVITY_LABELS[k]} : ${pct.toFixed(1)} %`}>
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: ACTIVITY_COLORS[k] }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Une seule série : barres horizontales, couleur unique, valeurs en bout de barre. */
export function RankedBars({ data, valueFormatter = formatPrice, height }: { data: { name: string; value: number }[]; valueFormatter?: (v: number) => string; height?: number }) {
  return (
    <div style={{ height: height ?? data.length * 44 + 10 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 96, left: 0, bottom: 0 }} barCategoryGap="30%">
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" {...axis} width={230} tick={{ fill: "var(--foreground)", fontSize: 12 }} />
          <Tooltip
            cursor={{ fill: "var(--muted)", opacity: 0.6 }}
            content={({ active, payload }) =>
              active && payload?.length ? (
                <div className="rounded-xl border bg-popover px-3 py-2 text-sm shadow-xl">
                  <p className="font-semibold">{String(payload[0].payload.name)}</p>
                  <p className="tabular-nums text-muted-foreground">{valueFormatter(Number(payload[0].value))}</p>
                </div>
              ) : null
            }
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]} fill="var(--chart-1)">
            {data.map((d) => (
              <Cell key={d.name} />
            ))}
            <LabelList dataKey="value" position="right" formatter={(v: unknown) => valueFormatter(Number(v))} style={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
