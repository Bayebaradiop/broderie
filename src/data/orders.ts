import type {
  CustomRequest,
  Delivery,
  Order,
  OrderStatus,
  Payment,
  PaymentMethod,
} from "@/types";
import { customers } from "./customers";
import { products } from "./products";

/** Générateur pseudo-aléatoire déterministe : les données restent identiques à chaque rendu. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const rand = seeded(42);
const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)];

const statuses: OrderStatus[] = [
  "Livrée", "Livrée", "Livrée", "Livrée", "Payée", "En livraison", "Confirmée", "En attente", "En attente", "Annulée",
];
const methods: PaymentMethod[] = ["Paiement à la livraison", "Wave", "Wave", "Orange Money", "Virement bancaire"];
const couriers = ["Moussa (moto)", "Babacar (moto)", "Yobantel", "Tiak Tiak Express", "Allô Dakar Livraison"];

function deliveryFeeFor(district: string) {
  if (["Thiès", "Mbour", "Saint-Louis", "Touba"].includes(district)) return 5000;
  if (["Pikine", "Guédiawaye", "Keur Massar", "Rufisque"].includes(district)) return 3500;
  return 2000;
}

export const orders: Order[] = Array.from({ length: 32 }, (_, i) => {
  const customer = customers[Math.floor(rand() * customers.length)];
  const pool =
    customer.type === "Éleveur"
      ? products.filter((p) => p.category === "couveuses" || p.subcategory === "Élevage")
      : customer.type === "Particulier"
        ? products.filter((p) => p.category === "tenues")
        : products.filter((p) => p.category !== "couveuses");
  const lines = 1 + Math.floor(rand() * 2);
  const items = Array.from({ length: lines }, () => {
    const p = pick(pool);
    return {
      productId: p.id,
      name: p.name,
      image: p.images[0].src,
      price: p.price,
      quantity: p.category === "accessoires" ? 1 + Math.floor(rand() * 3) : 1,
      size: p.sizes ? pick(p.sizes.slice(1, 5)) : undefined,
      color: p.colors ? p.colors[0].name : undefined,
    };
  });
  const subtotal = items.reduce((s, it) => s + it.price * it.quantity, 0);
  const deliveryFee = items.some((it) => it.productId.startsWith("p-") || it.productId.startsWith("c-"))
    ? 0
    : deliveryFeeFor(customer.district);
  // Dates réparties du 15 août au 24 novembre 2026, les plus récentes en premier
  const day = new Date(Date.UTC(2026, 10, 24 - Math.floor(i * 3.1), 9 + (i % 10), (i * 17) % 60));
  const status: OrderStatus = i < 3 ? "En attente" : i < 5 ? "Confirmée" : i < 7 ? "En livraison" : pick(statuses);
  const paymentMethod = pick(methods);
  return {
    id: `ord-${String(i + 1).padStart(3, "0")}`,
    reference: `MT-${2611 - i}`,
    customerId: customer.id,
    customerName: customer.name,
    phone: customer.phone,
    district: customer.district,
    address: `${customer.district}, villa n° ${10 + ((i * 13) % 180)}`,
    items,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    status,
    paymentMethod,
    paymentStatus: status === "Livrée" || status === "Payée" ? "Payé" : status === "En livraison" && i % 2 ? "Partiel" : "Non payé",
    createdAt: day.toISOString(),
    note: i % 5 === 0 ? "Appeler avant de livrer, portail vert." : undefined,
  };
});

// Statistiques clients calculées à partir des commandes
for (const c of customers) {
  const own = orders.filter((o) => o.customerId === c.id && o.status !== "Annulée");
  c.ordersCount = own.length;
  c.totalSpent = own.reduce((s, o) => s + o.total, 0);
}

export const payments: Payment[] = orders
  .filter((o) => o.paymentStatus !== "Non payé")
  .map((o, i) => ({
    id: `pay-${String(i + 1).padStart(3, "0")}`,
    orderReference: o.reference,
    customerName: o.customerName,
    amount: o.paymentStatus === "Partiel" ? Math.round(o.total / 2 / 500) * 500 : o.total,
    method: o.paymentMethod,
    reference:
      o.paymentMethod === "Wave"
        ? `WV${(983421 + i * 7919) % 1000000}`
        : o.paymentMethod === "Orange Money"
          ? `OM${(554120 + i * 6271) % 1000000}`
          : o.paymentMethod === "Virement bancaire"
            ? `VIR-${2026}${String(i).padStart(3, "0")}`
            : "Espèces",
    date: o.createdAt,
  }));

export const deliveries: Delivery[] = orders
  .filter((o) => o.status !== "Annulée")
  .slice(0, 22)
  .map((o, i) => ({
    id: `liv-${String(i + 1).padStart(3, "0")}`,
    orderReference: o.reference,
    customerName: o.customerName,
    district: o.district,
    courier: couriers[i % couriers.length],
    date: o.createdAt,
    status:
      o.status === "Livrée"
        ? "Livrée"
        : o.status === "En livraison"
          ? "En cours"
          : o.status === "Confirmée" || o.status === "Payée"
            ? "Planifiée"
            : "À planifier",
  }));

export const customRequests: CustomRequest[] = [
  {
    id: "req-001", reference: "SM-1048", kind: "sur-mesure", customerName: "Cheikh Tidiane Fall", phone: "+221 77 412 33 21",
    summary: "Grand boubou bazin bleu nuit, broderie or", quantity: 1, desiredDate: "2026-12-10", status: "Nouvelle", createdAt: "2026-11-24T08:40:00Z",
    details: { Modèle: "Grand boubou", Tissu: "Bazin riche", Couleur: "Bleu nuit", Broderie: "Fil d'or", "Tour de poitrine": "108 cm", "Longueur": "145 cm" },
  },
  {
    id: "req-002", reference: "BR-2231", kind: "broderie", customerName: "Atelier Sokhna Couture", phone: "+221 76 102 45 67",
    summary: "30 plastrons de boubou, fil or, motif fourni", quantity: 30, desiredDate: "2026-12-05", status: "Devis envoyé", quote: 210000, createdAt: "2026-11-23T15:12:00Z",
    details: { Type: "Plastron de boubou", Fil: "Or", Fichier: "motif-sokhna.dst", Tissu: "Bazin fourni par le client" },
  },
  {
    id: "req-003", reference: "SM-1047", kind: "sur-mesure", customerName: "Abdoulaye Kane", phone: "+221 78 334 90 12",
    summary: "3 kaftans assortis pour mariage (père et fils)", quantity: 3, desiredDate: "2026-12-20", status: "Acceptée", quote: 195000, createdAt: "2026-11-21T11:05:00Z",
    details: { Modèle: "Kaftan", Tissu: "Gabardine satinée", Couleur: "Bordeaux", Broderie: "Ton sur ton" },
  },
  {
    id: "req-004", reference: "BR-2230", kind: "broderie", customerName: "Mamadou Lamine Ba", phone: "+221 77 221 54 09",
    summary: "Logo école sur 120 polos", quantity: 120, desiredDate: "2026-12-01", status: "En production", quote: 168000, createdAt: "2026-11-19T09:30:00Z",
    details: { Type: "Logo et écusson", Fil: "Multicolore", Fichier: "logo-ecole.png", Taille: "8 × 8 cm" },
  },
  {
    id: "req-005", reference: "SM-1046", kind: "sur-mesure", customerName: "Serigne Mbacké Gueye", phone: "+221 76 908 11 45",
    summary: "Grand boubou blanc pour Magal", quantity: 1, desiredDate: "2026-11-30", status: "En production", quote: 160000, createdAt: "2026-11-15T17:45:00Z",
    details: { Modèle: "Grand boubou", Tissu: "Bazin riche", Couleur: "Blanc", Broderie: "Ajourée ivoire" },
  },
  {
    id: "req-006", reference: "BR-2229", kind: "broderie", customerName: "Couture Diarra & Fils", phone: "+221 77 650 22 81",
    summary: "15 bonnets brodés assortis", quantity: 15, desiredDate: "2026-11-25", status: "Terminée", quote: 37500, createdAt: "2026-11-12T10:20:00Z",
    details: { Type: "Bonnet brodé", Fil: "Argent", Tissu: "Bazin fourni" },
  },
  {
    id: "req-007", reference: "SM-1045", kind: "sur-mesure", customerName: "Babacar Cissé", phone: "+221 78 120 76 30",
    summary: "Ensemble tunique-pantalon lin", quantity: 1, desiredDate: "2026-11-28", status: "Terminée", quote: 85000, createdAt: "2026-11-08T13:00:00Z",
    details: { Modèle: "Tunique et pantalon", Tissu: "Lin", Couleur: "Crème" },
  },
  {
    id: "req-008", reference: "BR-2228", kind: "broderie", customerName: "Modou Faye", phone: "+221 77 845 61 02",
    summary: "Digitalisation d'un motif dessiné à la main", quantity: 1, desiredDate: "2026-11-20", status: "Refusée", createdAt: "2026-11-05T16:10:00Z",
    details: { Type: "Motif personnalisé", Fichier: "croquis.jpg", Remarque: "Image trop floue, nouvelle photo demandée" },
  },
  {
    id: "req-009", reference: "BR-2232", kind: "broderie", customerName: "Assane Mbaye", phone: "+221 76 554 39 18",
    summary: "8 kaftans : col et poignets brodés", quantity: 8, desiredDate: "2026-12-03", status: "Nouvelle", createdAt: "2026-11-24T10:02:00Z",
    details: { Type: "Col et poignets", Fil: "Ton sur ton", Tissu: "Gabardine fournie" },
  },
];
