/** Statistiques fictives sur 12 mois (montants en FCFA). */
export const monthlySales = [
  { month: "Déc. 25", tenues: 2850000, broderie: 640000, piqueuses: 1710000, couveuses: 555000 },
  { month: "Janv.", tenues: 1920000, broderie: 520000, piqueuses: 1140000, couveuses: 740000 },
  { month: "Févr.", tenues: 2140000, broderie: 610000, piqueuses: 1425000, couveuses: 925000 },
  { month: "Mars", tenues: 3680000, broderie: 880000, piqueuses: 1330000, couveuses: 1110000 },
  { month: "Avr.", tenues: 4920000, broderie: 1240000, piqueuses: 1520000, couveuses: 980000 },
  { month: "Mai", tenues: 6850000, broderie: 1780000, piqueuses: 1995000, couveuses: 1295000 },
  { month: "Juin", tenues: 3150000, broderie: 960000, piqueuses: 1710000, couveuses: 1480000 },
  { month: "Juil.", tenues: 2760000, broderie: 820000, piqueuses: 2185000, couveuses: 1665000 },
  { month: "Août", tenues: 3020000, broderie: 905000, piqueuses: 2470000, couveuses: 1850000 },
  { month: "Sept.", tenues: 3540000, broderie: 1010000, piqueuses: 2280000, couveuses: 1295000 },
  { month: "Oct.", tenues: 4210000, broderie: 1190000, piqueuses: 2660000, couveuses: 1480000 },
  { month: "Nov.", tenues: 4780000, broderie: 1320000, piqueuses: 2755000, couveuses: 1730000 },
];

export const activityLabels = {
  tenues: "Tenues",
  broderie: "Broderie",
  piqueuses: "Piqueuses",
  couveuses: "Couveuses",
} as const;

export const trafficSources = [
  { source: "WhatsApp", value: 38 },
  { source: "Instagram", value: 24 },
  { source: "Facebook", value: 17 },
  { source: "Recherche Google", value: 13 },
  { source: "Accès direct", value: 8 },
];

export const kpis = {
  revenueMonth: 10585000,
  revenueGrowth: 12.4,
  ordersMonth: 87,
  ordersGrowth: 8.1,
  customersTotal: 1248,
  customersGrowth: 5.6,
  averageBasket: 121667,
  basketGrowth: 3.9,
  conversionRate: 2.8,
  requestsOpen: 6,
};
