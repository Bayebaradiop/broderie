import type { Metadata } from "next";
import { CheckoutForm } from "@/components/cart/checkout-form";
import { Breadcrumbs } from "@/components/shared/misc";

export const metadata: Metadata = { title: "Validation de la commande", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumbs items={[{ label: "Panier", href: "/panier" }, { label: "Commande" }]} />
      <h1 className="mt-6 text-4xl font-semibold text-brand sm:text-5xl">Finaliser ma commande</h1>
      <CheckoutForm />
    </div>
  );
}
