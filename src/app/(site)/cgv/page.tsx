import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Conditions générales de vente" };

export default function CgvPage() {
  return (
    <LegalPage title="Conditions générales de vente" updated="1er novembre 2026">
      <h2>1. Objet</h2>
      <p>
        Les présentes conditions régissent les ventes de tenues traditionnelles, prestations de broderie, machines
        piqueuses, couveuses et accessoires proposées par {siteConfig.name} sur son site et dans son atelier-boutique.
      </p>
      <h2>2. Commandes</h2>
      <p>
        Toute commande passée sur le site est <strong>confirmée par téléphone ou WhatsApp</strong> par notre équipe. La
        commande n’est définitive qu’après cette confirmation. Les demandes sur mesure et de broderie font l’objet d’un
        devis préalable.
      </p>
      <h2>3. Prix</h2>
      <p>Les prix sont indiqués en francs CFA (FCFA), toutes taxes comprises, hors frais de livraison.</p>
      <h2>4. Paiement</h2>
      <p>Aucun paiement n’est effectué sur le site. Les moyens acceptés sont :</p>
      <ul>
        <li>le paiement en espèces à la livraison ;</li>
        <li>Wave et Orange Money, après confirmation de la commande ;</li>
        <li>le virement bancaire.</li>
      </ul>
      <p>Un acompte de 50 % est demandé pour les confections sur mesure et les broderies en série.</p>
      <h2>5. Livraison</h2>
      <p>
        Dakar : 24 à 72 h (2 000 FCFA). Banlieue : 24 à 48 h (3 500 FCFA). Régions : 2 à 5 jours (à partir de 5 000
        FCFA). Livraison et installation des machines offertes à Dakar.
      </p>
      <h2>6. Échanges et retours</h2>
      <p>
        Les articles de prêt-à-porter non portés peuvent être échangés sous 7 jours. Les pièces sur mesure ne sont ni
        reprises ni échangées, mais les retouches sont offertes pendant 30 jours.
      </p>
      <h2>7. Garantie</h2>
      <p>
        Les machines piqueuses et couveuses bénéficient d’une garantie de 12 mois minimum (24 mois pour certains
        modèles), pièces et main-d’œuvre, hors mauvaise utilisation.
      </p>
      <h2>8. Litiges</h2>
      <p>En cas de litige, une solution amiable sera recherchée en priorité. À défaut, les tribunaux de Dakar seront compétents.</p>
    </LegalPage>
  );
}
