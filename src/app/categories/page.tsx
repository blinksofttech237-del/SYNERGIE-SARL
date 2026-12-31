import { getCategories } from "@/lib/data";
import { CategoryGrid } from "@/components/shop/category-grid";
import { PageHeader } from "@/components/shop/page-header";

export const metadata = { title: "Rayons", description: "Tous les rayons du supermarché SYNERGIE à Dschang." };

export default async function CategoriesPage() {
  const categories = await getCategories();
  return (
    <>
      <PageHeader title="Tous les rayons" crumbs={[{ href: "/categories", label: "Rayons" }]} />
      <div className="container-page py-8">
        <CategoryGrid categories={categories.filter((c) => !c.parent_id)} />
      </div>
    </>
  );
}
