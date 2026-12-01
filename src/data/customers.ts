import type { Customer } from "@/types";

const raw: Array<[string, string, Customer["type"], string]> = [
  ["Pape Moussa Diallo", "Sicap Liberté", "Particulier", "2025-12-04"],
  ["Atelier Sokhna Couture", "Pikine", "Atelier", "2025-08-19"],
  ["El Hadji Ndiaye", "Thiès", "Tailleur", "2025-10-02"],
  ["Ferme Avicole Baobab", "Mbour", "Éleveur", "2026-01-22"],
  ["Ousmane Sarr", "Saint-Louis", "Particulier", "2026-02-11"],
  ["Cheikh Tidiane Fall", "Mermoz", "Particulier", "2026-03-05"],
  ["Mamadou Lamine Ba", "Parcelles Assainies", "Tailleur", "2025-11-14"],
  ["Ibrahima Sow", "Ouakam", "Particulier", "2026-04-28"],
  ["Couture Diarra & Fils", "Médina", "Atelier", "2025-07-09"],
  ["Aliou Thiam", "Keur Massar", "Éleveur", "2026-05-17"],
  ["Abdoulaye Kane", "Almadies", "Particulier", "2026-06-03"],
  ["Serigne Mbacké Gueye", "Touba", "Particulier", "2026-06-21"],
  ["Modou Faye", "Grand Yoff", "Tailleur", "2026-07-30"],
  ["GIE Aviculture Niayes", "Rufisque", "Éleveur", "2026-08-12"],
  ["Babacar Cissé", "Point E", "Particulier", "2026-09-01"],
  ["Assane Mbaye", "Guédiawaye", "Tailleur", "2026-09-16"],
];

export const customers: Customer[] = raw.map(([name, district, type, createdAt], i) => {
  const slug = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z]+/g, ".")
    .replace(/(^\.|\.$)/g, "");
  return {
    id: `cus-${String(i + 1).padStart(3, "0")}`,
    name,
    phone: `+221 7${(i % 3) + 6} ${String(100 + i * 37).slice(-3)} ${String(10 + i * 7).slice(-2)} ${String(20 + i * 3).slice(-2)}`,
    email: `${slug}@exemple.sn`,
    district,
    type,
    ordersCount: 0,
    totalSpent: 0,
    createdAt,
  };
});
