import { notFound } from "next/navigation";
import { getCategories, getProducts } from "@/lib/data";
import { Catalog, readQuery, type SearchParams } from "@/components/shop/catalog";
import { PageHeader } from "@/components/shop/page-header";

type Props = { params: Promise<{ slug: string }>; searchParams: SearchParams };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const category = (await getCategories()).find((c) => c.slug === slug);
  return category
    ? { title: category.name, description: `${category.name} chez SYNERGIE, supermarché à Dschang.` }
    : { title: "Rayon introuvable" };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const [categories, products, query] = await Promise.all([getCategories(), getProducts(), readQuery(searchParams)]);
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const parent = categories.find((c) => c.id === category.parent_id);
  const root = parent ?? category;
  const children = categories.filter((c) => c.parent_id === root.id);

  return (
    <>
      <PageHeader
        title={category.name}
        crumbs={[
          { href: "/categories", label: "Rayons" },
          ...(parent ? [{ href: `/categorie/${parent.slug}`, label: parent.name }] : []),
          { href: `/categorie/${category.slug}`, label: category.name },
        ]}
      />
      <Catalog
        products={products}
        categories={categories}
        query={{ ...query, category: slug }}
        activeSlug={slug}
        chips={
          children.length
            ? [root, ...children].map((c) => ({ href: `/categorie/${c.slug}`, label: c === root ? `Tout ${c.name.toLowerCase()}` : c.name, slug: c.slug }))
            : []
        }
      />
    </>
  );
}
