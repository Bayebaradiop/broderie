import { siteConfig, whatsappLink } from "@/config/site";
import { formatPrice } from "@/lib/format";
import type { CartLine } from "@/store/cart";
import type { Order } from "@/types";

const SITE_URL = "https://maison-teranga.sn";

function lineText(l: { name: string; quantity: number; price: number; size?: string; color?: string }) {
  const opts = [l.size && `taille ${l.size}`, l.color].filter(Boolean).join(", ");
  return `• ${l.quantity} × ${l.name}${opts ? ` (${opts})` : ""} : ${formatPrice(l.price * l.quantity)}`;
}

/** Message de commande complet, envoyé au numéro WhatsApp de la boutique. */
export function orderMessage(order: Order, discount = 0) {
  const lines = [
    `🛍️ *Nouvelle commande ${order.reference}*`,
    "",
    ...order.items.map(lineText),
    "",
    discount > 0 ? `Remise : −${formatPrice(discount)}` : null,
    order.deliveryToArrange ? null : `Livraison : ${order.deliveryFee === 0 ? "offerte" : formatPrice(order.deliveryFee)}`,
    `*Total${order.deliveryToArrange ? " des articles" : ""} : ${formatPrice(order.total)}*`,
    "",
    `👤 ${order.customerName}`,
    `📞 ${order.phone}`,
    `📍 ${order.district}, ${order.address}`,
    order.deliveryToArrange ? "🚚 Livraison et paiement : à convenir ensemble" : `💳 Paiement : ${order.paymentMethod}`,
    order.note ? `📝 ${order.note}` : null,
    "",
    "Merci de me confirmer la disponibilité et le délai de livraison.",
  ].filter((l) => l !== null);
  return lines.join("\n");
}

/** Commande express : le panier tel quel, sans formulaire. */
export function cartMessage(lines: CartLine[], total: number) {
  return [
    `Bonjour ${siteConfig.name} 👋`,
    "Je souhaite commander :",
    "",
    ...lines.map(lineText),
    "",
    `*Total articles : ${formatPrice(total)}* (hors livraison)`,
    "",
    "Pouvez-vous me confirmer la disponibilité et les frais de livraison ?",
    ...lines.slice(0, 3).map((l) => `${SITE_URL}/produit/${l.slug}`),
  ].join("\n");
}

/**
 * Message générique pour les demandes (devis broderie, sur mesure, contact).
 * Les champs vides sont ignorés.
 */
export function requestMessage(opts: { title: string; reference?: string; fields: [string, string | undefined][]; footer?: string }) {
  return [
    `${opts.title}${opts.reference ? ` *${opts.reference}*` : ""}`,
    "",
    ...opts.fields.filter(([, v]) => v && v.trim()).map(([k, v]) => `• ${k} : ${v}`),
    "",
    opts.footer ?? null,
  ]
    .filter((l) => l !== null)
    .join("\n")
    .trim();
}

export const requestWhatsappUrl = (opts: Parameters<typeof requestMessage>[0]) => whatsappLink(requestMessage(opts));

/** Ouvre WhatsApp dans un nouvel onglet (ou l'application sur mobile). */
export function openWhatsapp(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export const orderWhatsappUrl =(order: Order, discount = 0) => whatsappLink(orderMessage(order, discount));
export const cartWhatsappUrl = (lines: CartLine[], total: number) => whatsappLink(cartMessage(lines, total));
