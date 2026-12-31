import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getProduct, getProducts } from "@/lib/data";
import { getBusinessInfo } from "@/lib/business";
import { isOnSale } from "@/lib/catalog";
import { formatPriceXAF } from "@/lib/format";
import { PurchaseBox } from "@/components/shop/actions";
import { ProductGrid } from "@/components/shop/product-card";
import { ProductVisual } from "@/components/shop/product-visual";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ id: string }> };

// Rayons complémentaires, en attendant des statistiques de ventes réelles.
const COMPLEMENTS: Record<string, string[]> = {
  epicerie: ["boissons", "produits-frais"],
  boissons: ["epicerie", "viennoiseries"],
  pains: ["produits-laitiers", "epicerie", "boissons"],
  viennoiseries: ["boissons", "produits-laitiers"],
  hygiene: ["entretien", "beaute-cosmetiques"],
};

export async function generateMetadata({ params }: Props) {
  const product = await getProduct((await params).id);
  if (!product) return { title: "Produit introuvable" };
  return { title: product.name, description: product.description || `${product.name} chez SYNERGIE à Dschang.` };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const [product, products, categories, info] = await Promise.all([getProduct(id), getProducts(), getCategories(), getBusinessInfo()]);
  if (!product) notFound();

  const category = categories.find((c) => c.id === product.category_id);
  const others = products.filter((p) => p.id !== product.id && p.is_available);
  const similar = others.filter((p) => p.category_id === product.category_id).slice(0, 4);
  const complementary = others
    .filter((p) => COMPLEMENTS[category?.slug ?? ""]?.includes(categories.find((c) => c.id === p.category_id)?.slug ?? ""))
    .slice(0, 4);
  const sale = isOnSale(product);
  const message = `Bonjour SYNERGIE, je souhaite des informations sur « ${product.name} ».`;
  const specs = [
    ["Marque", product.brand],
    ["Format", product.unit],
    ["Rayon", category?.name],
    ["Référence", product.id],
  ].filter((s): s is [string, string] => Boolean(s[1]));

  return (
    <div className="container-page py-5">
      <nav aria-label="Fil d'Ariane" className="mb-4 flex flex-wrap gap-1.5 text-xs text-zinc-600">
        <Link href="/supermarche" className="hover:underline">Catalogue</Link>
        {category && <><span aria-hidden="true">/</span><Link href={`/categorie/${category.slug}`} className="hover:underline">{category.name}</Link></>}
        <span aria-hidden="true">/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div>
          <ProductVisual product={product} slug={category?.slug} priority sizes="(max-width: 768px) 100vw, 50vw" className="aspect-square w-full rounded-3xl" />
          {(product.images?.length ?? 0) > 1 && (
            <ul className="mt-3 flex gap-3 overflow-x-auto">
              {product.images!.map((image) => (
                <li key={image.id} className="shrink-0">
                  <ProductVisual product={{ ...product, images: [image] }} className="h-20 w-20 rounded-xl" sizes="80px" />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-5">
          <div>
            {product.brand && <p className="text-sm font-semibold text-vert-profond">{product.brand}</p>}
            <h1 className="text-2xl font-extrabold md:text-4xl">{product.name}</h1>
            {product.unit && <p className="mt-1 text-sm text-zinc-600">{product.unit}</p>}
          </div>
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-titres text-3xl font-extrabold">{formatPriceXAF(product.price_cents)}</span>
            {sale && <><s className="text-zinc-500">{formatPriceXAF(product.compare_at_price_cents!)}</s><span className="rounded-full bg-orange px-2.5 py-1 text-xs font-bold">Promo</span></>}
          </div>
          <p className={cn("inline-block rounded-full px-3 py-1 text-xs font-bold", product.is_available ? "bg-vert-clair text-vert-profond" : "bg-red-100 text-red-800")}>
            {product.is_available ? "Disponible" : "Indisponible"}
          </p>
          <PurchaseBox product={product} />
          {info.whatsapp && (
            <a href={`https://wa.me/${info.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full">
              <WhatsAppIcon className="h-4 w-4" /> Poser une question sur WhatsApp
            </a>
          )}
          <div className="border-t border-zinc-200 pt-5">
            <h2 className="font-bold">Description</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700">{product.description || "Aucune description disponible."}</p>
          </div>
          <div className="border-t border-zinc-200 pt-5">
            <h2 className="font-bold">Caractéristiques</h2>
            <dl className="mt-2 divide-y divide-zinc-100 text-sm">
              {specs.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-zinc-600">{k}</dt><dd className="font-medium">{v}</dd></div>)}
            </dl>
          </div>
        </div>
      </div>

      {[["Produits similaires", similar], ["Pour compléter votre panier", complementary]].map(([title, list]) =>
        (list as typeof similar).length > 0 ? (
          <section key={title as string} className="mt-12">
            <h2 className="mb-4 text-xl font-extrabold">{title as string}</h2>
            <ProductGrid products={list as typeof similar} categories={categories} />
          </section>
        ) : null,
      )}
    </div>
  );
}
