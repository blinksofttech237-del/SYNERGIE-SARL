import { getCategories, getProducts, getPromotions } from "@/lib/data";
import { isOnSale } from "@/lib/catalog";
import { PromotionsList } from "@/components/promotions/promotions-list";
import { ProductGrid } from "@/components/shop/product-card";
import { PageHeader } from "@/components/shop/page-header";

export const metadata = { title: "Promotions", description: "Les offres en cours chez SYNERGIE à Dschang." };

export default async function PromotionsPage() {
  const [promotions, products, categories] = await Promise.all([getPromotions(), getProducts(), getCategories()]);
  const sales = products.filter(isOnSale);
  return (
    <>
      <PageHeader title="Promotions" description="Les offres sont affichées avec leurs dates et leurs conditions." crumbs={[{ href: "/promotions", label: "Promotions" }]} />
      <div className="container-page space-y-10 py-8">
        <PromotionsList promotions={promotions} activeOnly />
        {sales.length > 0 && (
          <section>
            <h2 className="mb-4 text-xl font-extrabold">Produits à prix réduit</h2>
            <ProductGrid products={sales} categories={categories} />
          </section>
        )}
      </div>
    </>
  );
}
