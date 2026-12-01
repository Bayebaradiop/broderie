export type ImageAsset = {
  src: string;
  alt: string;
  /** Source et licence, affichées sur la page Crédits photos */
  credit: string;
  /** Photo produit détourée sur fond blanc (affichée entière, sans recadrage) */
  packshot?: boolean;
  /** Légende affichée dans la galerie (« Vue de face », « En action »…) */
  caption?: string;
};

/** Usage concret d'un matériel, illustré (section « Ce que fait cette machine ») */
export type ProductUse = { title: string; text: string; image: ImageAsset };

export type CategorySlug = "tenues" | "piqueuses" | "couveuses" | "accessoires";

export type Category = {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: ImageAsset;
  href: string;
};

export type ProductBadge = "Nouveau" | "Promo" | "Best-seller" | "Sur mesure";

/** Couleur proposée ; `image` = photo du produit dans cette couleur (change la photo au clic) */
export type ProductColor = { name: string; hex: string; image?: ImageAsset };

export type Spec = { label: string; value: string };

export type Review = {
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string;
  collection?: string;
  price: number;
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  images: ImageAsset[];
  badges: ProductBadge[];
  rating: number;
  reviewCount: number;
  stock: number;
  sizes?: string[];
  colors?: ProductColor[];
  specs: Spec[];
  highlights: string[];
  madeToMeasure?: boolean;
  /** Matériel : ce que la machine permet de faire */
  uses?: ProductUse[];
  /** Matériel : contenu du carton */
  inBox?: string[];
  createdAt: string;
};

export type Collection = {
  slug: string;
  name: string;
  season: string;
  tagline: string;
  description: string;
  cover: ImageAsset;
  gallery: ImageAsset[];
};

export type EmbroideryService = {
  id: string;
  name: string;
  description: string;
  priceFrom: number;
  unit: string;
  leadTime: string;
  icon: "sparkles" | "shirt" | "badge" | "layers" | "scissors" | "crown";
};

export type OrderStatus =
  | "En attente"
  | "Confirmée"
  | "Payée"
  | "En livraison"
  | "Livrée"
  | "Annulée";

export type PaymentMethod =
  | "Paiement à la livraison"
  | "Wave"
  | "Orange Money"
  | "Virement bancaire"
  /** Paiement géré hors du site, convenu avec le client */
  | "À convenir";

export type OrderItem = {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  size?: string;
  color?: string;
};

export type Order = {
  id: string;
  reference: string;
  customerId: string;
  customerName: string;
  phone: string;
  district: string;
  address: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  /** Livraison et paiement gérés hors du site, à convenir avec le client */
  deliveryToArrange?: boolean;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: "Non payé" | "Payé" | "Partiel";
  createdAt: string;
  note?: string;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string;
  district: string;
  type: "Particulier" | "Tailleur" | "Éleveur" | "Atelier";
  ordersCount: number;
  totalSpent: number;
  createdAt: string;
};

export type RequestStatus =
  | "Nouvelle"
  | "Devis envoyé"
  | "Acceptée"
  | "En production"
  | "Terminée"
  | "Refusée";

export type CustomRequest = {
  id: string;
  reference: string;
  kind: "sur-mesure" | "broderie";
  customerName: string;
  phone: string;
  summary: string;
  details: Record<string, string>;
  quantity: number;
  desiredDate: string;
  status: RequestStatus;
  quote?: number;
  createdAt: string;
};

export type Payment = {
  id: string;
  orderReference: string;
  customerName: string;
  amount: number;
  method: PaymentMethod;
  reference: string;
  date: string;
};

export type DeliveryStatus = "À planifier" | "Planifiée" | "En cours" | "Livrée" | "Échec";

export type Delivery = {
  id: string;
  orderReference: string;
  customerName: string;
  district: string;
  courier: string;
  date: string;
  status: DeliveryStatus;
};

export type Testimonial = {
  name: string;
  role: string;
  city: string;
  quote: string;
  rating: number;
  activity: string;
};

export type FaqItem = { question: string; answer: string; category: string };
