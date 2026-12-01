import type { Metadata } from "next";
import { AccountView } from "@/components/account/account-view";
import { Breadcrumbs } from "@/components/shared/misc";

export const metadata: Metadata = { title: "Mon compte", robots: { index: false } };

export default function AccountPage() {
  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumbs items={[{ label: "Mon compte" }]} className="mb-8" />
      <AccountView />
    </div>
  );
}
