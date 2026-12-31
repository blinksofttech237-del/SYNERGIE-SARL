import { getCategories, getProducts } from "@/lib/data";
import { Catalog, readQuery, type SearchParams } from "@/components/shop/catalog";
import { PageHeader } from "@/components/shop/page-header";

export const metadata = {
  title: "Catalogue",
  description: "Les produits du supermarché SYNERGIE à Dschang : épicerie, boissons, produits frais, hygiène, entretien.",
};

export default async function SupermarchePage({ searchParams }: { searchParams: SearchParams }) {
  const [categories, products, query] = await Promise.all([getCategories(), getProducts(), readQuery(searchParams)]);
  return (
    <>
      <PageHeader title={query.q ? "Résultats de recherche" : "Tous les produits"} crumbs={[{ href: "/supermarche", label: "Catalogue" }]} />
      <Catalog
        products={products}
        categories={categories}
        query={query}
        activeSlug={query.category}
        chips={[
          { href: "/supermarche", label: "Tous les rayons" },
          ...categories.filter((c) => !c.parent_id).map((c) => ({ href: `/categorie/${c.slug}`, label: c.name, slug: c.slug })),
        ]}
      />
    </>
  );
}
