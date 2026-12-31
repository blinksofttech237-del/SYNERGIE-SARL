import { PageHeader } from "@/components/shop/page-header";
import { OrderHistory } from "@/components/shop/orders";

export const metadata = { title: "Mes commandes", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHeader title="Mes commandes" />
      <div className="container-page py-6">
        <OrderHistory />
      </div>
    </>
  );
}
