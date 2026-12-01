import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";
import { Breadcrumbs } from "@/components/shared/misc";

export const metadata: Metadata = { title: "Mon panier", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumbs items={[{ label: "Panier" }]} />
      <h1 className="mt-6 text-4xl font-semibold text-brand sm:text-5xl">Mon panier</h1>
      <CartView />
    </div>
  );
}
