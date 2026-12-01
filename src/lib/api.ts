/**
 * Couche d'accès aux données.
 * ---------------------------------------------------------------------------
 * Aujourd'hui ces fonctions lisent les données fictives de /src/data.
 * Demain, il suffira de remplacer leur contenu par des appels `fetch()` vers
 * l'API réelle : les composants n'auront pas à changer.
 */
import { categories, categoryLabels, collections } from "@/data/collections";
import { customers } from "@/data/customers";
import { embroideryGallery, embroideryServices } from "@/data/embroideryServices";
import { faq } from "@/data/faq";
import { customRequests, deliveries, orders, payments } from "@/data/orders";
import { getReviews, products } from "@/data/products";
import { kpis, monthlySales, trafficSources } from "@/data/stats";
import { testimonials } from "@/data/testimonials";
import type { CategorySlug, Product } from "@/types";

/* -------------------------------- Catalogue -------------------------------- */
export function getProducts() {
  return products;
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategorySlug) {
  return products.filter((p) => p.category === category);
}

export function getProductsByCollection(slug: string) {
  return products.filter((p) => p.collection === slug);
}

export function getBestSellers(limit = 8) {
  return [...products]
    .filter((p) => p.badges.includes("Best-seller"))
    .concat(products.filter((p) => !p.badges.includes("Best-seller")).sort((a, b) => b.reviewCount - a.reviewCount))
    .slice(0, limit);
}

export function getNewArrivals(limit = 8) {
  return [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .sort((a, b) => Number(b.subcategory === product.subcategory) - Number(a.subcategory === product.subcategory))
    .slice(0, limit);
}

export function searchProducts(query: string) {
  const q = normalize(query);
  if (!q) return [];
  return products.filter((p) =>
    normalize(`${p.name} ${p.subcategory} ${p.shortDescription} ${categoryLabels[p.category]}`).includes(q),
  );
}

function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
}

export { getReviews };

/* ------------------------------- Contenus ------------------------------- */
export const getCategories = () => categories;
export const getCategoryLabel = (slug: string) => categoryLabels[slug];
export const getCollections = () => collections;
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const getEmbroideryServices = () => embroideryServices;
export const getEmbroideryGallery = () => embroideryGallery;
export const getTestimonials = () => testimonials;
export const getFaq = () => faq;

/* -------------------------------- Admin -------------------------------- */
export const getOrders = () => orders;
export const getCustomers = () => customers;
export const getCustomer = (id: string) => customers.find((c) => c.id === id);
export const getCustomRequests = () => customRequests;
export const getPayments = () => payments;
export const getDeliveries = () => deliveries;
export const getMonthlySales = () => monthlySales;
export const getTrafficSources = () => trafficSources;
export const getKpis = () => kpis;

/* ------------------------------- Livraison ------------------------------- */
export const deliveryZones = [
  { id: "dakar", label: "Dakar ville", fee: 2000, delay: "24 h" },
  { id: "banlieue", label: "Banlieue (Pikine, Guédiawaye, Rufisque…)", fee: 3500, delay: "24 à 48 h" },
  { id: "region", label: "Régions du Sénégal", fee: 5000, delay: "2 à 5 jours" },
] as const;

export const promoCodes: Record<string, number> = {
  TERANGA10: 10,
  TABASKI26: 15,
};
