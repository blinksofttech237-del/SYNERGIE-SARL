import { Suspense } from "react";
import Link from "next/link";
import { CatalogFilters } from "@/components/shop/catalog-filters";
import { ProductGrid } from "@/components/shop/product-card";
import { EmptyState } from "@/components/shop/page-header";
import { filterProducts, type CatalogQuery, type Sort } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { Category, Product } from "@/types";

export type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export async function readQuery(searchParams: SearchParams): Promise<CatalogQuery> {
  const p = await searchParams;
  const one = (k: string) => (Array.isArray(p[k]) ? p[k]?.[0] : p[k]) as string | undefined;
  return {
    q: one("q"),
    category: one("category"),
    sort: one("tri") as Sort | undefined,
    promo: one("promo") === "1",
    available: one("dispo") === "1",
  };
}

export function Catalog({ products, categories, chips, query, activeSlug }: {
  products: Product[];
  categories: Category[];
  chips: { href: string; label: string; slug?: string }[];
  query: CatalogQuery;
  activeSlug?: string;
}) {
  const results = filterProducts(products, categories, query);
  return (
    <div className="container-page py-6">
      <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-3 scrollbar-hide">
        {chips.map((c) => (
          <li key={c.href}>
            <Link href={c.href} aria-current={c.slug === activeSlug ? "page" : undefined} className={cn("flex h-10 items-center whitespace-nowrap rounded-full border border-zinc-300 px-4 text-sm font-medium", c.slug === activeSlug && "border-vert-profond bg-vert-profond text-white")}>
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
      <Suspense>
        <CatalogFilters count={results.length} />
      </Suspense>
      {results.length ? (
        <ProductGrid products={results} categories={categories} />
      ) : (
        <EmptyState title="Aucun produit trouvé" text="Essayez un autre mot, retirez un filtre ou demandez le produit au magasin." href="/contact" cta="Demander au magasin" />
      )}
    </div>
  );
}
