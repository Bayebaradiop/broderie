import type { ImageAsset } from "@/types";

/**
 * ============================================================================
 *  TOUTES LES IMAGES DU SITE SONT DÉFINIES ICI.
 * ============================================================================
 *  Pour mettre vos propres photos :
 *   1. Copiez vos fichiers dans /public/images (ex. /public/images/boubou-or.jpg)
 *   2. Remplacez la valeur `src` correspondante par "/images/boubou-or.jpg"
 *   3. Mettez à jour `alt` (description pour l'accessibilité et le SEO)
 *
 *  Photos de démonstration :
 *   - Pexels (licence Pexels, usage libre)
 *   - Unsplash (licence Unsplash, usage libre)
 *   - Wikimedia Commons (licences indiquées dans `credit`), copiées en local
 *  Toutes les URL ont été vérifiées et contrôlées visuellement.
 * ============================================================================
 */

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

const PEXELS = "Pexels (licence Pexels)";
const UNSPLASH = "Unsplash (licence Unsplash)";

export const images = {
  /* ----------------------- BOUTIQUE ET ÉQUIPE (confiance) ----------------------- */
  /**
   * ⚠️ À REMPLACER EN PRIORITÉ par une vraie photo de votre boutique ou de votre équipe :
   * les clients achètent quand ils voient QUI est derrière le site (voir docs/etude-clients.md).
   */
  boubouBleuCielArgent: {
    src: pexels(35100572),
    alt: "Homme en grand boubou bleu ciel richement brodé lors d'une cérémonie",
    credit: PEXELS,
  },
  ensembleNoirBlanc: {
    src: pexels(6109288),
    alt: "Homme en boubou noir sur tunique blanche, studio fond blanc",
    credit: PEXELS,
  },
  ensembleNoirBlancCadre: {
    src: pexels(6109441),
    alt: "Ensemble noir et blanc à plastron brodé, posé avec un cadre",
    credit: PEXELS,
  },
  tenueCeremonieRayee: {
    src: pexels(32184660),
    alt: "Homme en tenue de cérémonie rayée jaune et vert avec chèche",
    credit: PEXELS,
  },
  tenueCeremonieRayeeDetail: {
    src: pexels(32185254),
    alt: "Tenue de cérémonie rayée portée avec chèche et voile",
    credit: PEXELS,
  },
  boutique: {
    src: pexels(18652118),
    alt: "Tailleur au travail dans l'atelier",
    credit: `Photo Q. Hưng Phạm · ${PEXELS} · à remplacer par une photo de la boutique`,
  },

  /* ------------------- PACKSHOTS MATÉRIEL (fond blanc, produit entier) -------------------
   * Machines détourées et posées sur fond blanc, comme sur les sites des fabricants.
   * ⚠️ À remplacer par les photos de VOS machines (même cadrage : fond blanc, produit entier).
   */
  psPiqueuseTable: {
    src: "/images/produits/piqueuse-table.jpg",
    alt: "Piqueuse industrielle point noué montée sur sa table, vue de trois quarts",
    credit: "Wikimedia Commons · « Industrial sewing machine » · CC BY-SA 4.0 · détourée",
    packshot: true,
  },
  psPiqueuseTete: {
    src: "/images/produits/piqueuse-tete.jpg",
    alt: "Tête de piqueuse industrielle point noué, vue de face",
    credit: "Wikimedia Commons · « Brother Nähmaschine » · CC BY 3.0 · détourée",
    packshot: true,
  },
  psPiqueuseElectronique: {
    src: "/images/produits/piqueuse-electronique.jpg",
    alt: "Piqueuse électronique avec boîtier de commande, sur table",
    credit: "Wikimedia Commons · « Brother Exedra DB2-B737-403 » · CC BY-SA 4.0 · détourée",
    packshot: true,
  },
  psSurjeteuse: {
    src: "/images/produits/surjeteuse.jpg",
    alt: "Surjeteuse industrielle 4 fils",
    credit: "Wikimedia Commons · « Brother EF4-B651 industrial overlocker » · CC BY-SA 4.0 · détourée",
    packshot: true,
  },
  psPiqueuseBeige: {
    src: "/images/produits/piqueuse-industrielle.jpg",
    alt: "Piqueuse industrielle robuste à bâti métallique",
    credit: "Wikimedia Commons · « Brother sewing machine » · CC BY 4.0 · détourée",
    packshot: true,
  },
  psSemiPro: {
    src: "/images/produits/machine-semi-pro.jpg",
    alt: "Machine à coudre semi-professionnelle blanche à écran",
    credit: "Wikimedia Commons · « Sewing machine CPS5032 » · CC0 · détourée",
    packshot: true,
  },
  psMecanique: {
    src: "/images/produits/machine-mecanique.jpg",
    alt: "Machine à coudre mécanique classique en fonte noire",
    credit: `Photo Zulfugar Karimov · ${PEXELS} · détourée`,
    packshot: true,
  },
  psCouveuse136: {
    src: "/images/produits/couveuse-136.jpg",
    alt: "Couveuse automatique compacte blanche avec deux hublots",
    credit: "Wikimedia Commons · « Small Chicken Egg Incubator » · CC BY 2.0 · détourée",
    packshot: true,
  },
  psCouveuse200: {
    src: "/images/produits/couveuse-200.jpg",
    alt: "Couveuse automatique en armoire, porte ouverte sur les plateaux d'œufs",
    credit: "Wikimedia Commons · « Máy ấp trứng Tuyên Quang » · CC BY-SA 4.0 · détourée",
    packshot: true,
  },
  psCouveuseArmoire: {
    src: "/images/produits/couveuse-armoire.jpg",
    alt: "Couveuse armoire professionnelle à plateaux inclinés",
    credit: "Wikimedia Commons · « Kiwi egg incubators » · Domaine public · détourée",
    packshot: true,
  },
  psBartack: {
    src: "/images/produits/machine-bartack.jpg",
    alt: "Machine à points d'arrêt électronique avec bobines de fil bleu",
    credit: "Wikimedia Commons · « Sewing machine Juki » · CC BY-SA 4.0 · détourée",
    packshot: true,
  },
  psPortableBlanc: {
    src: "/images/produits/machine-portable-blanc.jpg",
    alt: "Machine à coudre portable blanche",
    credit: "Photo Pexels (licence Pexels) · détourée",
    packshot: true,
  },
  psPortableBleu: {
    src: "/images/produits/machine-portable-bleu.jpg",
    alt: "Machine à coudre portable bleu ciel",
    credit: "Photo Pexels (licence Pexels) · détourée, couleur de démonstration",
    packshot: true,
  },
  psPortableRose: {
    src: "/images/produits/machine-portable-rose.jpg",
    alt: "Machine à coudre portable rose",
    credit: "Photo Pexels (licence Pexels) · détourée, couleur de démonstration",
    packshot: true,
  },
  psSemiProBleu: {
    src: "/images/produits/machine-semi-pro-bleu.jpg",
    alt: "Machine semi-professionnelle bleu ciel à écran",
    credit: "Wikimedia Commons · « Sewing machine CPS5032 » · CC0 · couleur de démonstration",
    packshot: true,
  },
  psSemiProRose: {
    src: "/images/produits/machine-semi-pro-rose.jpg",
    alt: "Machine semi-professionnelle rose à écran",
    credit: "Wikimedia Commons · « Sewing machine CPS5032 » · CC0 · couleur de démonstration",
    packshot: true,
  },
  psSemiProVert: {
    src: "/images/produits/machine-semi-pro-vert.jpg",
    alt: "Machine semi-professionnelle vert d'eau à écran",
    credit: "Wikimedia Commons · « Sewing machine CPS5032 » · CC0 · couleur de démonstration",
    packshot: true,
  },
  surjetResultat: {
    src: "/images/produits/surjet-resultat.jpg",
    alt: "Bord de tissu fini par un surjet 3 fils rouge",
    credit: "Wikimedia Commons · « 3 thread overlock stitch » · CC BY-SA 3.0",
  },
  piedDeBicheIndustriel: {
    src: "/images/produits/pied-de-biche.jpg",
    alt: "Gros plan du pied-de-biche et de l'aiguille d'une piqueuse",
    credit: "Wikimedia Commons · « Sewing machine 20260830 » · CC BY 4.0",
  },

  /* ------------------------------ TENUES ------------------------------ */
  boubouBleuBrode: {
    src: pexels(8526759),
    alt: "Homme en grand boubou bleu ciel richement brodé de fils dorés",
    credit: `Photo Olawale Adeniji · ${PEXELS}`,
  },
  kaftanBordeaux: {
    src: pexels(31485635),
    alt: "Homme en kaftan bordeaux brodé avec bonnet assorti dans un salon",
    credit: `Photo Muhammad-Taha Ibrahim · ${PEXELS}`,
  },
  kaftanCreme: {
    src: pexels(19583851),
    alt: "Homme assis en kaftan crème à broderies fines et bonnet brodé",
    credit: PEXELS,
  },
  boubouBlancBrode: {
    src: pexels(34445229),
    alt: "Homme en grand boubou blanc brodé en extérieur, lunettes de soleil",
    credit: PEXELS,
  },
  kaftanMenthe: {
    src: pexels(35331756),
    alt: "Homme en kaftan vert menthe coupe ajustée et bonnet brodé",
    credit: PEXELS,
  },
  grandBoubouMarine: {
    src: pexels(6109557),
    alt: "Grand boubou bleu nuit à broderie blanche, bonnet assorti",
    credit: PEXELS,
  },
  boubouNoir: {
    src: pexels(6109439),
    alt: "Homme en boubou noir élégant sur fond blanc studio",
    credit: PEXELS,
  },
  boubouRoyal: {
    src: pexels(37320663),
    alt: "Homme souriant en boubou bleu roi et fuchsia avec colliers",
    credit: PEXELS,
  },
  tenueBleueRoyale: {
    src: pexels(30452332),
    alt: "Homme debout en tenue traditionnelle bleue brodée sur fond sombre",
    credit: PEXELS,
  },
  blancDetailBroderie: {
    src: pexels(30791196),
    alt: "Détail d'une tunique blanche à broderie géométrique noire",
    credit: PEXELS,
  },
  blancProfil: {
    src: pexels(30791197),
    alt: "Homme de profil en tenue blanche et bonnet doré brodé",
    credit: PEXELS,
  },
  tenueBlancheChale: {
    src: pexels(18407482),
    alt: "Homme en tenue blanche traditionnelle avec châle sur la tête",
    credit: PEXELS,
  },
  duoBoubous: {
    src: pexels(7122397),
    alt: "Deux hommes en grands boubous amples au coucher du soleil",
    credit: PEXELS,
  },
  groupeTenues: {
    src: pexels(31856861),
    alt: "Groupe d'hommes en tenues traditionnelles lors d'une célébration",
    credit: PEXELS,
  },
  ancienBoubou: {
    src: pexels(31655938),
    alt: "Portrait noir et blanc d'un ancien en boubou brodé",
    credit: PEXELS,
  },
  kaftanTerracotta: {
    src: pexels(29133965),
    alt: "Kaftan terracotta présenté sur cintre en plein air",
    credit: PEXELS,
  },
  boubouMannequin: {
    src: "/images/boubou-brode-mannequin.jpg",
    alt: "Grand boubou rayé à plastron brodé présenté sur mannequin",
    credit: "Wikimedia Commons · « Tenue symbolique de l'ouest » · CC BY-SA 4.0",
  },
  portraitArtisan: {
    src: unsplash("1531384441138-2736e62e0919"),
    alt: "Portrait d'un homme souriant en col roulé et béret",
    credit: UNSPLASH,
  },

  boubouNoirOr: {
    src: pexels(31762078),
    alt: "Homme assis en boubou noir à plastron brodé or, fond uni",
    credit: PEXELS,
  },
  ensembleBlancStudio: {
    src: pexels(33356780),
    alt: "Homme en ensemble blanc traditionnel sur fond rouge studio",
    credit: PEXELS,
  },
  piqueuseIndustrielleClaire: {
    src: pexels(783590),
    alt: "Piqueuse industrielle crème en gros plan, bien éclairée",
    credit: PEXELS,
  },
  piqueuseIndustrielleTete: {
    src: pexels(5894261),
    alt: "Tête de piqueuse industrielle chromée en gros plan",
    credit: PEXELS,
  },
  machineBlancheTable: {
    src: pexels(2030476),
    alt: "Machine à coudre blanche moderne posée sur un bureau",
    credit: PEXELS,
  },
  machineBlancheMinimal: {
    src: pexels(3738107),
    alt: "Machine à coudre blanche, cadrage épuré",
    credit: PEXELS,
  },
  piedDeBicheGrosPlan: {
    src: pexels(6461130),
    alt: "Gros plan du pied-de-biche et de l'aiguille d'une machine blanche",
    credit: PEXELS,
  },
  bobinesFondBlanc: {
    src: pexels(1772891),
    alt: "Quatre bobines de fil de couleur sur fond blanc",
    credit: PEXELS,
    packshot: true,
  },
  conesColores: {
    src: pexels(15470479),
    alt: "Cônes de fil de couleurs vives en gros plan",
    credit: PEXELS,
  },
  nuancierFils: {
    src: pexels(3091200),
    alt: "Nuancier de bobines de fil alignées par couleur",
    credit: PEXELS,
  },
  bobinesMulticolores: {
    src: pexels(20578931),
    alt: "Centaines de bobines de fil multicolores vues de dessus",
    credit: PEXELS,
  },

  /* ----------------------------- BRODERIE ----------------------------- */
  broderieOrBlanc: {
    src: pexels(11086625),
    alt: "Broderie dorée à motifs entrelacés sur tissu blanc",
    credit: PEXELS,
  },
  brodeuseFils: {
    src: pexels(19644395),
    alt: "Bobines de fils colorés montées sur une brodeuse industrielle",
    credit: PEXELS,
  },
  filsMur: {
    src: pexels(20190770),
    alt: "Mur de bobines de fils à broder de toutes les couleurs",
    credit: PEXELS,
  },
  broderieOrDetail: {
    src: pexels(20610677),
    alt: "Gros plan d'une broderie en relief au fil d'or",
    credit: PEXELS,
  },
  broderieTurquoise: {
    src: pexels(14284122),
    alt: "Broderie dorée ornementale sur tissu bleu canard",
    credit: PEXELS,
  },
  broderieOrange: {
    src: pexels(9850825),
    alt: "Motifs de passementerie dorée sur satin orange",
    credit: PEXELS,
  },
  machineFilOr: {
    src: pexels(33952439),
    alt: "Machine à coudre ancienne avec bobine de fil d'or et tissu brodé",
    credit: `Photo Zulfugar Karimov · ${PEXELS}`,
  },
  brodeuseMultiTetes: {
    src: "/images/brodeuse-multi-tetes.jpg",
    alt: "Brodeuse automatique multi-têtes en production dans un atelier",
    credit: "Wikimedia Commons · « Industrial embroidery machine » · Domaine public",
  },
  conesFil: {
    src: pexels(6717035),
    alt: "Cônes de fil blanc alignés sur une machine textile",
    credit: PEXELS,
  },

  /* ------------------------- MACHINES PIQUEUSES ------------------------ */
  piqueuseTable: {
    src: "/images/piqueuse-industrielle-table.jpg",
    alt: "Machine piqueuse industrielle blanche montée sur sa table",
    credit: "Wikimedia Commons · « Industrial sewing machine » · CC BY-SA 4.0",
  },
  piqueuseAtelier: {
    src: "/images/piqueuse-atelier.jpg",
    alt: "Tailleur souriant à côté de sa piqueuse industrielle bleue et blanche",
    credit: "Wikimedia Commons · « RK Gupta Govind with industrial sewing machine » · CC0",
  },
  piqueuseGrosPlan: {
    src: pexels(5830695),
    alt: "Gros plan d'une piqueuse industrielle cousant un tissu épais",
    credit: PEXELS,
  },
  piqueuseArtisan: {
    src: pexels(3814539),
    alt: "Artisan expérimenté travaillant sur une piqueuse industrielle",
    credit: PEXELS,
  },
  atelierConfection: {
    src: pexels(4492087),
    alt: "Atelier de confection équipé de surjeteuses industrielles",
    credit: PEXELS,
  },
  tailleurNoirBlanc: {
    src: pexels(18652118),
    alt: "Tailleur au travail sur sa machine, photo noir et blanc",
    credit: `Photo Q. Hưng Phạm · ${PEXELS}`,
  },
  piqueuseDomestique: {
    src: pexels(6461151),
    alt: "Mains guidant un tissu sous le pied-de-biche d'une machine",
    credit: PEXELS,
  },
  piqueuseBlanche: {
    src: pexels(9850087),
    alt: "Couturière concentrée sur une machine à coudre blanche",
    credit: PEXELS,
  },
  createurAtelier: {
    src: pexels(7147484),
    alt: "Créatrice dessinant des patrons à côté de sa machine à coudre",
    credit: PEXELS,
  },

  /* ----------------------------- COUVEUSES ----------------------------- */
  oeufsCouveuseLumiere: {
    src: pexels(10691027),
    alt: "Œufs en incubation et poussins éclos dans une couveuse éclairée",
    credit: PEXELS,
  },
  poussinsEleveuse: {
    src: pexels(4530413),
    alt: "Poussins sous lampe chauffante dans une éleveuse",
    credit: PEXELS,
  },
  couveuseCompacte: {
    src: "/images/couveuse-compacte.jpg",
    alt: "Couveuse automatique compacte blanche à hublots",
    credit: "Wikimedia Commons · « Small Chicken Egg Incubator » · CC BY 2.0",
  },
  couveuseCompacteDessus: {
    src: "/images/couveuse-compacte-dessus.jpg",
    alt: "Vue de dessus d'une couveuse avec ses deux hublots et voyants",
    credit: "Wikimedia Commons · « Small Chicken Egg Incubator overhead » · CC BY 2.0",
  },
  couveusesArmoire: {
    src: "/images/couveuses-armoire.jpg",
    alt: "Couveuses armoires professionnelles à plateaux dans une salle d'éclosion",
    credit: "Wikimedia Commons · « Kiwi egg incubators » · Domaine public",
  },
  poussinEclos: {
    src: "/images/couveuse-poussin-eclos.jpg",
    alt: "Poussin fraîchement éclos devant une couveuse ouverte",
    credit: "Wikimedia Commons · « Incubator with freshly hatched chick » · CC BY-SA 4.0",
  },
  oeufsPlateau: {
    src: "/images/oeufs-en-couveuse.jpg",
    alt: "Œufs disposés sur le plateau d'une couveuse",
    credit: "Wikimedia Commons · « Eggs in incubator » · CC BY-SA 4.0",
  },
  oeufsBoite: {
    src: unsplash("1569288052389-dac9b01c9c05"),
    alt: "Œufs frais bruns dans une boîte blanche",
    credit: UNSPLASH,
  },
  oeufsMains: {
    src: unsplash("1582722872445-44dc5f7e3c8f"),
    alt: "Mains tenant un bol d'œufs frais",
    credit: UNSPLASH,
  },
  poulesFerme: {
    src: unsplash("1548550023-2bdb3c5beed7"),
    alt: "Poules rousses dans une cour de ferme",
    credit: UNSPLASH,
  },
  pouleHerbe: {
    src: unsplash("1612170153139-6f881ff067e0"),
    alt: "Poule rousse courant dans l'herbe",
    credit: UNSPLASH,
  },
  pouleNid: {
    src: pexels(13690434),
    alt: "Poule couvant ses œufs dans un nid de paille",
    credit: PEXELS,
  },
} satisfies Record<string, ImageAsset>;

/** Même photo, avec une légende propre à la galerie d'un produit. */
export const withCaption = (image: ImageAsset, caption: string): ImageAsset => ({ ...image, caption });

export type ImageKey = keyof typeof images;
