import type { Category, Product } from "@/types";
import { getCategories, getProducts, formatPriceXAF } from "@/lib/data";
import { Search } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Catalogue — Supermarché SYNERGIE",
  description: "Découvrez nos produits de supermarché à Dschang : alimentation, boissons, épicerie, produits frais et bien plus.",
};

export default async function SupermarchePage() {
  const [categories, products] = await Promise.all([
    getCategories({ type: "supermarche", activeOnly: true }),
    getProducts({ available: true }),
  ]);

  const searchParams = ""; // pas de search côté serveur pour simplifier (filtre côté client)

  return (
    <div className="flex flex-col flex-1">
      <section className="bg-vert-profond text-white py-8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-titres text-2xl font-bold lg:text-3xl">Supermarché</h1>
          <p className="text-zinc-200 text-sm mt-1">
            Alimentation, boissons, épicerie, produits laitiers, produits frais,
            hygiène et entretien ménager.
          </p>
        </div>
      </section>

      <section className="py-8 bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-end">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="search"
                placeholder="Rechercher un produit…"
                className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-zinc-200 bg-white text-sm focus:ring-2 focus:ring-orange focus:outline-none"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild>
                <a href="/promotions">Voir les promotions</a>
              </Button>
              <Button size="sm" asChild>
                <a href="/contact">Nous contacter</a>
              </Button>
            </div>
          </div>

          {/* Filtres catégories */}
          {categories.length > 0 && (
            <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              <Button
                variant="outline"
                size="sm"
                className="bg-anthracite text-white"
                asChild
              >
                <a href="/supermarche">Toutes les catégories</a>
              </Button>
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant="outline"
                  size="sm"
                  asChild
                >
                  <a href={`/supermarche?category=${cat.slug}`}>{cat.name}</a>
                </Button>
              ))}
            </div>
          )}

          {/* Grille produits */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.length > 0 ? (
              products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-zinc-500 text-sm">
                Aucun produit trouvé.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/supermarche/${product.id}`}
      className="block group"
    >
      <div className="flex flex-col rounded-xl border border-zinc-200 bg-white overflow-hidden hover:shadow-md transition-all">
        <div className="relative h-40 bg-zinc-100 overflow-hidden">
          <ImagePlaceholder
            width={300}
            height={220}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {!product.is_available && (
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold text-white bg-red-600">
              Indisponible
            </span>
          )}
          <div className="absolute bottom-2 right-2 flex gap-1">
            <button
              className="p-1.5 bg-white/90 rounded hover:bg-white transition-colors"
              aria-label="Contacter sur WhatsApp"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-green-500" />
            </button>
          </div>
        </div>
        <div className="p-4 flex flex-col gap-2">
          <h3 className="font-titres font-bold text-base text-anthracite line-clamp-2">
            {product.name}
          </h3>
          <p className="text-xs text-zinc-500 line-clamp-1">
            {product.description || ""}
          </p>
          <div className="mt-auto flex items-baseline gap-2">
            <span className="font-titres font-bold text-lg text-vert-profond">
              {formatPriceXAF(product.price_cents)}
            </span>
            {product.unit && (
              <span className="text-xs text-zinc-400">· {product.unit}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
