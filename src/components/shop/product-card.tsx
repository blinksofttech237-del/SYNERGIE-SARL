import Link from "next/link";
import { AddToCart, FavoriteButton } from "@/components/shop/actions";
import { ProductVisual } from "@/components/shop/product-visual";
import { formatPriceXAF } from "@/lib/format";
import { isOnSale } from "@/lib/catalog";
import type { Category, Product } from "@/types";

export function ProductCard({ product, categories }: { product: Product; categories: Category[] }) {
  const category = categories.find((c) => c.id === product.category_id);
  const sale = isOnSale(product);
  const href = `/supermarche/${product.id}`;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={href} tabIndex={-1} aria-hidden="true">
        <ProductVisual product={product} slug={category?.slug} className="aspect-square w-full" />
      </Link>
      <div className="absolute left-2 top-2 flex flex-col gap-1">
        {sale && <span className="rounded-full bg-orange px-2.5 py-1 text-[11px] font-bold text-anthracite">Promo</span>}
        {!product.is_available && <span className="rounded-full bg-anthracite px-2.5 py-1 text-[11px] font-bold text-white">Indisponible</span>}
      </div>
      <FavoriteButton product={product} className="absolute right-2 top-2" />
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <p className="text-xs text-zinc-500">{product.brand || category?.name}</p>
        <h3 className="text-sm font-semibold leading-snug text-anthracite sm:text-base">
          <Link href={href} className="line-clamp-2 hover:text-vert-profond">{product.name}</Link>
        </h3>
        <p className="text-xs text-zinc-500">{product.unit}</p>
        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-2">
          <span className="font-titres text-lg font-extrabold text-anthracite">{formatPriceXAF(product.price_cents)}</span>
          {sale && <s className="text-xs text-zinc-500">{formatPriceXAF(product.compare_at_price_cents!)}</s>}
        </div>
        <AddToCart product={product} className="mt-2 w-full" />
      </div>
    </article>
  );
}

export function ProductGrid({ products, categories }: { products: Product[]; categories: Category[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
      {products.map((p) => <ProductCard key={p.id} product={p} categories={categories} />)}
    </div>
  );
}
