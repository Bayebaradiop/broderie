# Maison Teranga : front-end e-commerce

Front-end complet (site client et espace d'administration) de la plateforme e-commerce :
tenues traditionnelles pour hommes, broderie automatique pour tailleurs, machines piqueuses
et couveuses 136 / 200 œufs.

> **Front-end uniquement.** Aucune base de données ni API : toutes les données sont fictives
> (`src/data/`) et les actions (panier, commandes, demandes, statuts admin) sont enregistrées
> dans le navigateur (localStorage). Bouton « Réinitialiser » dans l'admin pour repartir de zéro.

## Lancer le projet

Prérequis : Node.js 20 ou plus récent.

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
```

Version de production (plus rapide, recommandée pour une démonstration) :

```bash
npm run build
npm start          # http://localhost:3000
```

### Si `npm run dev` affiche « OS file watch limit reached »

C'est une limite de Linux (nombre de fichiers surveillés), souvent saturée par VS Code. Deux solutions :

```bash
# Solution durable : augmenter la limite (demande le mot de passe administrateur)
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p

# Ou utiliser la version de production, qui ne surveille aucun fichier
npm run build && npm start
```

## Pages

| Site client | Administration (`/admin`) |
|---|---|
| `/` accueil (slider, univers, collections, best-sellers…) | `/admin` tableau de bord (KPI, graphiques, alertes de stock) |
| `/boutique`, `/boutique/[categorie]` catalogue et filtres | `/admin/produits` ajout, modification, suppression |
| `/produit/[slug]` fiche produit | `/admin/stocks` ajustement des quantités |
| `/collections`, `/collections/[slug]` lookbook | `/admin/commandes` et détail : statuts manuels, export CSV |
| `/sur-mesure` formulaire en 4 étapes avec mensurations | `/admin/demandes` sur mesure et broderie, devis |
| `/broderie` services, réalisations, demande de devis avec fichier | `/admin/clients` et fiche client |
| `/machines-piqueuses`, `/couveuses` avec comparatifs | `/admin/paiements` enregistrement manuel |
| `/panier`, `/commande`, `/commande/confirmation` | `/admin/livraisons` livreur, date, statut |
| `/compte` (connexion de démo), `/favoris` | `/admin/statistiques` par période et par activité |
| `/a-propos`, `/contact`, `/faq`, `/cgv`, `/mentions-legales`, `/credits-photos` | Mode clair / sombre, menu repliable |

Codes promo de démonstration : `TERANGA10` (−10 %) et `TABASKI26` (−15 %).

## Expérience d'achat

Inspirée des meilleures boutiques et applis (Shopify, Zara, Nike, Jumia) :

- **Ajout au panier depuis la boutique**, sans ouvrir la fiche : bouton « + » sur mobile, barre au survol sur
  ordinateur. Pour les tenues, le choix de la taille s'ouvre directement sur la photo.
- **Aperçu rapide** (icône œil sur ordinateur) : couleur, taille et quantité dans une fenêtre.
- **Tiroir panier** qui s'ouvre après chaque ajout, avec suggestions d'accessoires.
- **Commandes envoyées sur WhatsApp** :
  - *Commande express* : depuis le tiroir ou le panier, le contenu du panier part en un clic.
  - *Commande complète* : le formulaire `/commande` enregistre la commande (visible dans l'admin) puis ouvre
    WhatsApp avec un récapitulatif complet (articles, total, adresse, mode de paiement).
  - Le numéro qui reçoit les commandes se règle dans `src/config/site.ts` (`whatsapp`, format international sans « + »).
  - Le texte des messages se modifie dans `src/lib/whatsapp.ts`.
- **Mobile comme une appli** : barre d'onglets en bas (Accueil, Boutique, WhatsApp, Favoris, Panier),
  catégories en puces défilantes, barre Filtres/Tri qui reste visible, barres d'action collantes sur la fiche
  produit et la commande, zones tactiles larges, prise en compte des encoches (iPhone).

## Facile à utiliser pour les clients

- **Commande en 3 champs** (nom, numéro WhatsApp, adresse) ; livraison et paiement en gros boutons ; instructions au livreur facultatives.
- **Coordonnées mémorisées sur le téléphone du client** : à la commande suivante (et dans les formulaires
  sur mesure, broderie, contact), tout est déjà rempli. Lien « Commander pour quelqu'un d'autre » pour effacer.
- **Numéro de téléphone accepté sous toutes ses formes** : `771234567`, `77 123 45 67`, `+221 77…`, `00221…`.
- **Suivi de commande sans compte** (`/suivi`) avec le numéro de téléphone ou la référence.
- **Sur mesure** : par défaut, « Un tailleur vient chez moi » ; la saisie des mensurations reste possible.
- **Broderie** : seuls les champs essentiels sont affichés ; les précisions sont facultatives.
- **Accueil mobile** : accès direct aux 4 univers et boutons « Commander » / « Sur mesure » sous le visuel.
- **Fiche produit** : « Commander directement sur WhatsApp » avec la taille et la couleur choisies.

## Personnaliser

| Quoi | Où |
|---|---|
| Nom de l'entreprise, téléphone, WhatsApp, adresse, horaires, réseaux | `src/config/site.ts` (le nom apparaît aussi dans le logo, `src/components/shared/misc.tsx`) |
| Couleurs et polices | `src/app/globals.css` (bloc `:root`) et `src/app/layout.tsx` |
| Produits, prix, collections, FAQ, témoignages | `src/data/*.ts` |
| **Photos** | **`src/data/images.ts`** (voir ci-dessous) |
| Menus | `src/config/navigation.ts` |

### Remplacer les photos de démonstration

Toutes les images du site sont déclarées dans **`src/data/images.ts`**. Pour mettre vos photos :

1. Copiez vos fichiers dans `public/images/` (ex. `public/images/boubou-serigne.jpg`).
2. Dans `images.ts`, remplacez le `src` de l'entrée concernée par `"/images/boubou-serigne.jpg"`.
3. Mettez à jour le texte `alt` (description de la photo) et le `credit`.

**Photo n° 1 à remplacer : `boutique`** (section « Venez nous voir »). Mettez une vraie photo de votre boutique
ou de votre équipe : c'est ce qui rassure le plus les clients (voir `../docs/etude-clients.md`).

**Photos du matériel (style « fabricant »)** : chaque machine a une photo principale **détourée sur fond blanc**
(`public/images/produits/`), puis des photos avec légende (détail, en action, en atelier) et une section
« Ce que fait cette machine » + « Dans le carton » (`uses` et `inBox` dans `src/data/products.ts`).
Les photos de démonstration montrent des machines d'autres marques (Brother, Singer…) : **remplacez-les par les
photos de vos propres machines avant la mise en ligne**, avec le même cadrage (machine entière, fond blanc,
lumière du jour, 1 400 × 1 400 px). Un fond blanc uni (drap, carton) et un téléphone suffisent.

Photos à remplacer en priorité (ce sont celles de vos produits) :

- **Tenues** : `boubouBleuBrode`, `kaftanBordeaux`, `kaftanCreme`, `boubouBlancBrode`, `kaftanMenthe`,
  `grandBoubouMarine`, `boubouNoir`, `boubouRoyal`, `tenueBleueRoyale`, `blancDetailBroderie`, `blancProfil`,
  `tenueBlancheChale`, `duoBoubous`, `kaftanTerracotta`, `boubouMannequin`
- **Broderie** : `broderieOrBlanc`, `broderieOrDetail`, `brodeuseMultiTetes`, `brodeuseFils`
- **Piqueuses** : `piqueuseTable`, `piqueuseAtelier`, `piqueuseGrosPlan`, `piqueuseBlanche`, `atelierConfection`
- **Couveuses** : `couveuseCompacte`, `couveuseCompacteDessus`, `couveusesArmoire`, `oeufsCouveuseLumiere`

La page `/credits-photos` affiche chaque image avec son nom dans `images.ts` : pratique pour savoir quoi remplacer.
Les photos actuelles proviennent de Pexels, Unsplash et Wikimedia Commons (licences libres, détaillées sur cette page).

## Brancher une vraie API plus tard

Les composants ne lisent jamais `src/data/` directement : ils passent par **`src/lib/api.ts`**.
Le jour où le backend existe, il suffit de remplacer le contenu de ces fonctions par des appels
`fetch()`, sans réécrire les pages.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Base UI), Framer Motion,
Zustand (panier, favoris, état de l'admin), React Hook Form et Zod (formulaires), Recharts (graphiques),
Sonner (notifications), Lucide (icônes).

## Structure

```
src/
├── app/
│   ├── (site)/        pages du site client (avec en-tête et pied de page)
│   ├── admin/         espace d'administration
│   ├── layout.tsx     polices, métadonnées SEO
│   └── globals.css    thème (couleurs, typographies)
├── components/
│   ├── layout/        en-tête, méga-menu, pied de page, recherche, WhatsApp
│   ├── home/          slider, compteurs, témoignages
│   ├── product/       cartes, catalogue filtrable, galerie, fiche, comparatifs
│   ├── cart/          panier, commande, confirmation
│   ├── forms/         sur mesure, broderie, contact, champs accessibles
│   ├── account/       espace client
│   ├── admin/         coque admin, graphiques, tableaux
│   ├── shared/        image avec repli, animations, badges, etc.
│   └── ui/            composants shadcn/ui
├── config/            infos entreprise et menus
├── data/              données fictives + images.ts
├── lib/               api.ts (accès aux données), formatage
├── store/             Zustand : panier, favoris, auth de démo, admin
└── types/             types TypeScript
```
