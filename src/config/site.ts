/**
 * Informations de l'entreprise : modifiez ce fichier pour personnaliser
 * le nom, les coordonnées et les réseaux sociaux sur tout le site.
 */
export const siteConfig = {
  name: "Maison Teranga",
  shortName: "Teranga",
  tagline: "L'élégance cousue main, la technique en plus",
  description:
    "Tenues traditionnelles pour hommes, broderie automatique pour tailleurs, machines piqueuses et couveuses automatiques. Qualité, savoir-faire et service à Dakar.",
  city: "Dakar",
  country: "Sénégal",
  address: "Rue 10 x Bourguiba, Sicap Liberté 6, Dakar",
  phone: "+226 67 74 22 74",
  phoneHref: "tel:+22667742274",
  /** Numéro WhatsApp qui reçoit les commandes (indicatif + numéro, sans « + ») */
  whatsapp: "22667742274",
  email: "contact@maison-teranga.sn",
  hours: [
    { days: "Lundi – Samedi", time: "9h00 – 20h00" },
    { days: "Dimanche", time: "10h00 – 14h00" },
  ],
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
  },
  announcement: [
    "Commandez en 1 minute : rien à payer sur le site",
    "Livraison partout à Dakar sous 24 à 72h",
    "Nous répondons sur WhatsApp en wolof et en français",
  ],
  currency: "FCFA",

  /* ---- Éléments de confiance (issus de l'étude clients, voir docs/etude-clients.md) ---- */
  /** Langues parlées par l'équipe : affichées près des boutons WhatsApp */
  languages: "wolof et français",
  /** Délai de réponse que l'équipe s'engage à tenir (à ajuster selon la réalité) */
  responseTime: "en moins de 30 minutes",
  responseHours: "de 9h à 20h",

  /**
   * Prochaine fête : affiche la date limite de commande des tenues sur mesure.
   * Dates estimées (calendrier lunaire) : à confirmer chaque année.
   */
  nextEvent: { name: "Korité", date: "2027-03-09", customOrderDaysBefore: 21 },
} as const;

/** Date limite de commande sur mesure pour être livré avant la prochaine fête. */
export function eventDeadline(now = new Date()) {
  const { name, date, customOrderDaysBefore } = siteConfig.nextEvent;
  const event = new Date(`${date}T00:00:00Z`);
  const deadline = new Date(event.getTime() - customOrderDaysBefore * 86_400_000);
  const daysLeft = Math.ceil((deadline.getTime() - now.getTime()) / 86_400_000);
  return { name, event, deadline, daysLeft };
}

export function whatsappLink(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${siteConfig.whatsapp}${text}`;
}
