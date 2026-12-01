import type { Category, Collection } from "@/types";
import { images } from "./images";

export const collections: Collection[] = [
  {
    slug: "tabaski-2026",
    name: "Collection Tabaski 2026",
    season: "Fêtes 2026",
    tagline: "La lumière des grands jours",
    description:
      "Bazins riches aux teintes lumineuses, plastrons brodés au fil d'or et coupes majestueuses : notre collection Tabaski célèbre la générosité et l'élégance des retrouvailles en famille.",
    cover: images.boubouBleuBrode,
    gallery: [images.boubouBlancBrode, images.boubouRoyal, images.broderieOrBlanc, images.broderieOrDetail],
  },
  {
    slug: "bazin-riche",
    name: "Bazin Riche",
    season: "Collection permanente",
    tagline: "L'excellence du bazin",
    description:
      "Le meilleur du bazin riche, teint et battu selon la tradition, sublimé par des broderies d'exception. Des pièces signature pour les hommes de goût.",
    cover: images.grandBoubouMarine,
    gallery: [images.boubouMannequin, images.broderieOrDetail, images.ancienBoubou],
  },
  {
    slug: "ceremonie",
    name: "Cérémonie",
    season: "Mariages et baptêmes",
    tagline: "Être à la hauteur de l'instant",
    description:
      "Mariages, baptêmes, réceptions : des tenues pensées pour marquer les esprits, entre sobriété raffinée et audace maîtrisée.",
    cover: images.kaftanBordeaux,
    gallery: [images.boubouNoir, images.duoBoubous, images.tenueBleueRoyale],
  },
  {
    slug: "essentiels",
    name: "Les Essentiels",
    season: "Au quotidien",
    tagline: "Le chic de tous les jours",
    description:
      "Kaftans, tuniques et djellabas aux coupes confortables et aux tissus respirants : la base d'un vestiaire élégant, du vendredi à la semaine.",
    cover: images.kaftanCreme,
    gallery: [images.kaftanMenthe, images.blancDetailBroderie, images.kaftanTerracotta],
  },
];

export const categories: Category[] = [
  {
    slug: "tenues",
    name: "Tenues traditionnelles",
    tagline: "Prêt-à-porter et sur mesure",
    description: "Grands boubous, kaftans et ensembles brodés, confectionnés dans notre atelier.",
    image: images.boubouBleuBrode,
    href: "/boutique/tenues",
  },
  {
    slug: "accessoires",
    name: "Broderie automatique",
    tagline: "Service pour tailleurs",
    description: "Vos tissus brodés sur nos machines multi-têtes, en petite ou grande série.",
    image: images.brodeuseFils,
    href: "/broderie",
  },
  {
    slug: "piqueuses",
    name: "Machines piqueuses",
    tagline: "Pour les ateliers",
    description: "Piqueuses industrielles, surjeteuses et machines semi-pro avec installation.",
    image: images.piqueuseIndustrielleClaire,
    href: "/machines-piqueuses",
  },
  {
    slug: "couveuses",
    name: "Couveuses automatiques",
    tagline: "136 et 200 œufs",
    description: "Incubation automatique, compatible batterie 12 V et énergie solaire.",
    image: images.oeufsCouveuseLumiere,
    href: "/couveuses",
  },
];

export const categoryLabels: Record<string, string> = {
  tenues: "Tenues traditionnelles",
  piqueuses: "Machines piqueuses",
  couveuses: "Couveuses",
  accessoires: "Accessoires",
};
