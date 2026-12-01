import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/cart/order-confirmation";

export const metadata: Metadata = { title: "Commande confirmée", robots: { index: false } };

export default function ConfirmationPage() {
  return (
    <div className="container-page py-12 lg:py-20">
      <OrderConfirmation />
    </div>
  );
}
