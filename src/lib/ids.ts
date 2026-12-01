/**
 * Génération d'identifiants et de dates pour la démo.
 * À appeler uniquement dans des gestionnaires d'événements (jamais pendant le rendu).
 * Avec un vrai backend, ces valeurs seront fournies par l'API.
 */
export function makeId(prefix: string) {
  return `${prefix}-${Date.now()}`;
}

export function makeReference(prefix: string, base: number, spread = 800) {
  return `${prefix}-${base + Math.floor(Math.random() * spread)}`;
}

export function nowIso() {
  return new Date().toISOString();
}

/** Date au format AAAA-MM-JJ, décalée de `days` jours à partir d'aujourd'hui. */
export function isoDateInDays(days: number) {
  return new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);
}
