import { cn } from "@/lib/utils";

export const MEASURES = [
  { key: "cou", label: "Tour de cou", hint: "À la base du cou", min: 30, max: 60 },
  { key: "epaules", label: "Largeur d'épaules", hint: "D'une épaule à l'autre, dans le dos", min: 35, max: 70 },
  { key: "poitrine", label: "Tour de poitrine", hint: "Au plus large, sous les aisselles", min: 70, max: 170 },
  { key: "taille", label: "Tour de taille", hint: "Au niveau du nombril", min: 60, max: 170 },
  { key: "bras", label: "Longueur de bras", hint: "De l'épaule au poignet", min: 45, max: 80 },
  { key: "longueur", label: "Longueur du vêtement", hint: "De l'épaule à la cheville", min: 90, max: 170 },
  { key: "pantalon", label: "Longueur de pantalon", hint: "De la taille à la cheville", min: 80, max: 130 },
] as const;

export type MeasureKey = (typeof MEASURES)[number]["key"];

/** Silhouette avec repères numérotés : le repère du champ actif s'illumine. */
export function MeasurementDiagram({ active }: { active?: MeasureKey | null }) {
  const markers: Record<MeasureKey, { x: number; y: number; line: string }> = {
    cou: { x: 100, y: 52, line: "M86 52 H114" },
    epaules: { x: 100, y: 70, line: "M58 72 H142" },
    poitrine: { x: 100, y: 100, line: "M62 100 H138" },
    taille: { x: 100, y: 140, line: "M66 140 H134" },
    bras: { x: 160, y: 120, line: "M146 74 L168 160" },
    longueur: { x: 40, y: 170, line: "M48 70 V292" },
    pantalon: { x: 122, y: 260, line: "M118 196 V300" },
  };
  return (
    <svg viewBox="0 0 200 320" className="h-full w-full" role="img" aria-label="Schéma des mensurations">
      {/* Silhouette en boubou */}
      <g fill="#efe7d8" stroke="#0f3d2e" strokeWidth="1.2" strokeLinejoin="round">
        <circle cx="100" cy="30" r="16" />
        <path d="M88 46 Q100 54 112 46 L114 58 Q100 62 86 58 Z" />
        <path d="M86 58 L56 70 L30 170 L50 176 L66 108 L60 296 L140 296 L134 108 L150 176 L170 170 L144 70 L114 58 Q100 64 86 58 Z" />
        <path d="M84 296 L82 312 L96 312 L98 296 M102 296 L104 312 L118 312 L116 296" fill="#0f3d2e" />
      </g>
      {/* Plastron brodé */}
      <path d="M90 62 L100 120 L110 62" fill="none" stroke="#c9a227" strokeWidth="1.5" strokeDasharray="3 2" />
      {MEASURES.map((m, i) => {
        const mk = markers[m.key];
        const on = active === m.key;
        return (
          <g key={m.key} className="transition-opacity" opacity={active && !on ? 0.35 : 1}>
            <path d={mk.line} stroke={on ? "#c9a227" : "#1d6b53"} strokeWidth={on ? 2.5 : 1.5} strokeDasharray={on ? "0" : "4 3"} fill="none" />
            <circle cx={mk.x} cy={mk.y} r={on ? 10 : 8} className={cn("transition-all")} fill={on ? "#c9a227" : "#0f3d2e"} />
            <text x={mk.x} y={mk.y + 3.5} textAnchor="middle" fontSize="10" fontWeight="700" fill={on ? "#0f3d2e" : "#faf7f2"}>
              {i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
