import { z } from "zod";

/**
 * Numéros acceptés : Burkina Faso (+226, 8 chiffres) et Sénégal (+221, 9 chiffres),
 * écrits de toutes les façons courantes : 67742274, 67 74 22 74, +226 67-74-22-74,
 * 00226…, 771234567, 77 123 45 67, +221 77…
 * Renvoie le numéro mis en forme (avec indicatif), ou null s'il est invalide.
 */
export function normalizePhone(raw: string): string | null {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  // Burkina Faso : 8 chiffres
  if (d.length === 11 && d.startsWith("226")) d = d.slice(3);
  if (/^[0-7]\d{7}$/.test(d)) return `+226 ${d.slice(0, 2)} ${d.slice(2, 4)} ${d.slice(4, 6)} ${d.slice(6)}`;
  // Sénégal : 9 chiffres
  if (d.length === 12 && d.startsWith("221")) d = d.slice(3);
  if (/^(7[05-8]|3[03])\d{7}$/.test(d)) return `+221 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7)}`;
  return null;
}

/** @deprecated nom historique, conservé pour compatibilité */
export const normalizeSnPhone = normalizePhone;

/** Numéro au format attendu par WhatsApp (indicatif + chiffres, sans « + »). */
export function toWhatsappNumber(phone: string): string {
  const n = normalizePhone(phone);
  return (n ?? phone).replace(/\D/g, "");
}

export const snPhoneSchema = z
  .string()
  .trim()
  .min(1, "Indiquez votre numéro de téléphone")
  .refine((v) => normalizePhone(v) !== null, "Numéro invalide, par exemple 67 74 22 74 ou +226 67 74 22 74");
