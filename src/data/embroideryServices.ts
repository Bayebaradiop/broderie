import type { EmbroideryService } from "@/types";
import { images } from "./images";

export const embroideryServices: EmbroideryService[] = [
  {
    id: "plastron",
    name: "Plastron de boubou",
    description: "Broderie complète du plastron de grand boubou ou de kaftan, motifs traditionnels ou personnalisés.",
    priceFrom: 7500,
    unit: "par pièce",
    leadTime: "24 à 48 h",
    icon: "crown",
  },
  {
    id: "col-poignets",
    name: "Col et poignets",
    description: "Finitions brodées sur col, poignets et bas de manches pour sublimer une tenue.",
    priceFrom: 3000,
    unit: "par pièce",
    leadTime: "24 h",
    icon: "shirt",
  },
  {
    id: "bonnet",
    name: "Bonnet brodé",
    description: "Bonnets assortis brodés sur toute la surface, coordonnés à la tenue.",
    priceFrom: 2500,
    unit: "par bonnet",
    leadTime: "24 h",
    icon: "sparkles",
  },
  {
    id: "logo",
    name: "Logo et écusson",
    description: "Logos d'entreprise, d'école ou d'association sur polos, blouses et uniformes.",
    priceFrom: 1500,
    unit: "par logo",
    leadTime: "48 à 72 h",
    icon: "badge",
  },
  {
    id: "serie",
    name: "Production en série",
    description: "Tarifs dégressifs pour les ateliers dès 20 pièces identiques, avec planning dédié.",
    priceFrom: 5000,
    unit: "par pièce dès 20 pièces",
    leadTime: "Selon volume",
    icon: "layers",
  },
  {
    id: "digitalisation",
    name: "Digitalisation de motif",
    description: "Transformation de votre dessin, photo ou logo en fichier de broderie machine (DST).",
    priceFrom: 10000,
    unit: "par motif (unique)",
    leadTime: "24 à 48 h",
    icon: "scissors",
  },
];

export const embroideryGallery = [
  images.broderieOrBlanc,
  images.broderieOrDetail,
  images.boubouMannequin,
  images.broderieTurquoise,
  images.blancDetailBroderie,
  images.broderieOrange,
  images.grandBoubouMarine,
  images.brodeuseFils,
];

export const embroideryTypes = [
  "Plastron de boubou",
  "Col et poignets",
  "Bonnet brodé",
  "Logo et écusson",
  "Motif personnalisé",
  "Autre",
];

export const threadOptions = ["Or", "Argent", "Ton sur ton", "Blanc", "Multicolore", "Selon fichier"];
