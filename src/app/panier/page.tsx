import { PageHeader } from "@/components/shop/page-header";
import { CartView } from "@/components/shop/cart-view";

export const metadata = { title: "Mon panier", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHeader title="Mon panier" />
      <div className="container-page py-6">
        <CartView />
      </div>
    </>
  );
}
