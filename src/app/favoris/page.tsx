import { PageHeader } from "@/components/shop/page-header";
import { Favorites } from "@/components/shop/favorites";

export const metadata = { title: "Mes favoris", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHeader title="Mes favoris" />
      <div className="container-page py-6">
        <Favorites />
      </div>
    </>
  );
}
