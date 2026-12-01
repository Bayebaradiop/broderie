import type { Metadata } from "next";
import { OrderTracking } from "@/components/account/order-tracking";
import { Breadcrumbs, PageHeader } from "@/components/shared/misc";

export const metadata: Metadata = {
  title: "Suivre ma commande",
  description: "Suivez votre commande avec votre numéro de téléphone ou votre référence, sans créer de compte.",
};

export default async function TrackingPage({ searchParams }: { searchParams: Promise<{ ref?: string | string[] }> }) {
  const { ref } = await searchParams;
  return (
    <>
      <PageHeader eyebrow="Suivi" title="Où en est ma commande ?" description="Entrez votre numéro de téléphone ou la référence reçue sur WhatsApp.">
        <Breadcrumbs items={[{ label: "Suivre ma commande" }]} />
      </PageHeader>
      <div className="container-page py-12">
        <OrderTracking initialQuery={typeof ref === "string" ? ref : ""} />
      </div>
    </>
  );
}
