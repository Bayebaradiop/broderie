import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Mentions légales" };

export default function MentionsPage() {
  return (
    <LegalPage title="Mentions légales" updated="1er novembre 2026">
      <h2>Éditeur du site</h2>
      <p>
        <strong>{siteConfig.name}</strong> (raison sociale à compléter)
        <br />
        {siteConfig.address}
        <br />
        NINEA : à compléter · RCCM : à compléter
        <br />
        Téléphone : {siteConfig.phone} · E-mail : {siteConfig.email}
      </p>
      <h2>Directeur de la publication</h2>
      <p>À compléter.</p>
      <h2>Hébergement</h2>
      <p>À compléter (nom, adresse et contact de l’hébergeur).</p>
      <h2>Données personnelles</h2>
      <p>
        Les informations collectées via les formulaires (nom, téléphone, adresse, mensurations) sont utilisées uniquement
        pour traiter vos commandes et demandes. Conformément à la loi sénégalaise n° 2008-12 sur la protection des données
        à caractère personnel, vous disposez d’un droit d’accès, de rectification et de suppression en écrivant à{" "}
        {siteConfig.email}.
      </p>
      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, logos et créations du site sont la propriété de {siteConfig.name}. Les photographies de démonstration
        proviennent de banques d’images libres (voir la page Crédits photos).
      </p>
    </LegalPage>
  );
}
