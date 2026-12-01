"use client";

import { Ruler } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const rows = [
  ["S", "88 – 94", "76 – 82", "165 – 172", "135"],
  ["M", "95 – 101", "83 – 89", "170 – 177", "140"],
  ["L", "102 – 108", "90 – 96", "175 – 182", "145"],
  ["XL", "109 – 115", "97 – 104", "178 – 186", "148"],
  ["XXL", "116 – 124", "105 – 113", "180 – 190", "152"],
  ["3XL", "125 – 134", "114 – 124", "182 – 195", "155"],
];

export function SizeGuide() {
  return (
    <Dialog>
      <DialogTrigger className="inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline">
        <Ruler className="size-4" /> Guide des tailles
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl text-brand">Guide des tailles</DialogTitle>
          <DialogDescription>
            Mesures du corps en centimètres. Entre deux tailles, prenez la plus grande pour un tombé plus ample, ou
            choisissez le sur mesure.
          </DialogDescription>
        </DialogHeader>
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-sm">
            <caption className="sr-only">Correspondance des tailles</caption>
            <thead className="bg-sand text-left">
              <tr>
                {["Taille", "Tour de poitrine", "Tour de taille", "Hauteur", "Longueur boubou"].map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-t">
                  {r.map((c, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="px-4 py-3 font-semibold text-brand">
                        {c}
                      </th>
                    ) : (
                      <td key={i} className="px-4 py-3 text-muted-foreground">
                        {c}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-3">
          <li><strong className="text-foreground">Poitrine :</strong> sous les aisselles, au plus large.</li>
          <li><strong className="text-foreground">Taille :</strong> au niveau du nombril, sans serrer.</li>
          <li><strong className="text-foreground">Longueur :</strong> de l’épaule jusqu’à la cheville.</li>
        </ul>
      </DialogContent>
    </Dialog>
  );
}
