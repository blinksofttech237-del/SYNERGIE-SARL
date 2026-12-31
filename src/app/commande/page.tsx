import { PageHeader } from "@/components/shop/page-header";
import { Checkout } from "@/components/shop/checkout";

export const metadata = { title: "Valider ma commande", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHeader title="Valider ma commande" />
      <div className="container-page py-6">
        <Checkout />
      </div>
    </>
  );
}
