import { images } from "@/data/images";

export const megaMenu = [
  {
    title: "Tenues traditionnelles",
    href: "/boutique/tenues",
    image: images.boubouBleuBrode,
    links: [
      { label: "Grands boubous", href: "/boutique/tenues?type=Grand+boubou" },
      { label: "Kaftans", href: "/boutique/tenues?type=Kaftan" },
      { label: "Tuniques et ensembles", href: "/boutique/tenues?type=Tunique+et+pantalon" },
      { label: "Djellabas", href: "/boutique/tenues?type=Djellaba" },
      { label: "Confection sur mesure", href: "/sur-mesure" },
    ],
  },
  {
    title: "Broderie automatique",
    href: "/broderie",
    image: images.brodeuseFils,
    links: [
      { label: "Nos services", href: "/broderie#services" },
      { label: "Réalisations", href: "/broderie#realisations" },
      { label: "Demander un devis", href: "/broderie#demande" },
      { label: "Fils et accessoires", href: "/boutique/accessoires" },
    ],
  },
  {
    title: "Machines piqueuses",
    href: "/machines-piqueuses",
    image: images.piqueuseIndustrielleClaire,
    links: [
      { label: "Piqueuses industrielles", href: "/boutique/piqueuses" },
      { label: "Comparer les modèles", href: "/machines-piqueuses#comparatif" },
      { label: "Pièces et accessoires", href: "/boutique/accessoires" },
    ],
  },
  {
    title: "Couveuses automatiques",
    href: "/couveuses",
    image: images.oeufsCouveuseLumiere,
    links: [
      { label: "Couveuse 136 œufs", href: "/produit/couveuse-automatique-136-oeufs" },
      { label: "Couveuse 200 œufs", href: "/produit/couveuse-automatique-200-oeufs" },
      { label: "Comparatif 136 / 200", href: "/couveuses#comparatif" },
      { label: "Accessoires d'élevage", href: "/boutique/accessoires" },
    ],
  },
];

export const mainNav = [
  { label: "Collections", href: "/collections" },
  { label: "Sur mesure", href: "/sur-mesure" },
  { label: "Broderie", href: "/broderie" },
  { label: "Piqueuses", href: "/machines-piqueuses" },
  { label: "Couveuses", href: "/couveuses" },
];

export const footerNav = {
  boutique: [
    { label: "Tenues traditionnelles", href: "/boutique/tenues" },
    { label: "Collections", href: "/collections" },
    { label: "Machines piqueuses", href: "/machines-piqueuses" },
    { label: "Couveuses", href: "/couveuses" },
    { label: "Accessoires", href: "/boutique/accessoires" },
  ],
  services: [
    { label: "Confection sur mesure", href: "/sur-mesure" },
    { label: "Broderie pour tailleurs", href: "/broderie" },
    { label: "Installation de machines", href: "/machines-piqueuses" },
    { label: "Suivre ma commande", href: "/suivi" },
  ],
  aide: [
    { label: "À propos", href: "/a-propos" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "CGV", href: "/cgv" },
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Crédits photos", href: "/credits-photos" },
    { label: "Espace admin (démo)", href: "/admin" },
  ],
};
