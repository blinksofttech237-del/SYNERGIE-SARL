import type { Category, Product } from "@/types";
import { getCategories, getProducts, formatPriceXAF } from "@/lib/data";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ChefHat } from "lucide-react";
import { WhatsAppIcon as SynergieWhatsApp } from "@/components/icons/whatsapp-icon";

export const metadata = {
  title: "Boulangerie — SYNERGIE SARL",
  description: "Pains, viennoiseries et pâtisseries de la boulangerie intégrée SYNERGIE à Dschang.",
};

export default async function BoulangeriePage() {
  const [categories, products] = await Promise.all([
    getCategories({ type: "boulangerie", activeOnly: true }),
    getProducts({ category: undefined, available: true }),
  ]);

  const boulangerieProducts = products.filter((p) => {
    const cat = categories.find((c) => c.id === p.category_id);
    return cat?.type === "boulangerie";
  });

  return (
    <div className="flex flex-col flex-1">
      <section className="bg-orange/10 text-anthracite py-12 border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange text-white text-xs font-semibold mb-6">
            <ChefHat className="h-4 w-4" />
            Boulangerie intégrée
          </div>
          <h1 className="font-titres text-3xl font-bold tracking-tight lg:text-4xl mb-4">
            Notre boulangerie
          </h1>
          <p className="text-lg text-zinc-700 max-w-2xl mx-auto">
            Pains frais, viennoiseries et pâtisseries, préparés chaque matin
            avec soin par notre équipe à Dschang.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-titres text-2xl font-bold text-anthracite mb-8">
            Nos produits de boulangerie
          </h2>
          {boulangerieProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {boulangerieProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-zinc-500 text-sm">
              Aucun produit de boulangerie disponible pour le moment.
              <br />
              Les catégories pains, viennoiseries et pâtisseries sont à
              confirmer et à compléter depuis l’administration.
            </div>
          )}
        </div>
      </section>

      <section className="py-12 bg-creme">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="font-titres text-2xl font-bold text-anthracite mb-6">
            Pains · Viennoiseries · Pâtisseries
          </h2>
          <p className="text-sm text-zinc-600 max-w-xl mx-auto mb-8">
            Ces catégories sont présentées sous réserve de confirmation des
            produits effectivement proposés en boulangerie.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="orange" size="lg" asChild>
              <Link href="/supermarche">Voir le catalogue complet</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/contact">Nous contacter</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/supermarche/${product.id}`} className="block group">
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
        </div>
        <div className="p-4 flex flex-col gap-2">
          <h3 className="font-titres font-bold text-base text-anthracite line-clamp-2">
            {product.name}
          </h3>
          <p className="text-xs text-zinc-500 line-clamp-1">
            {product.description || ""}
          </p>
          <div className="mt-auto flex items-baseline gap-2">
            <span className="font-titres font-bold text-lg text-orange">
              {formatPriceXAF(product.price_cents)}
            </span>
            {product.unit && <span className="text-xs text-zinc-400">· {product.unit}</span>}
          </div>
          {product.is_available && (
            <Button variant="orange" size="sm" className="w-full mt-3" asChild>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`Bonjour SYNERGIE, je souhaiterais commander ${product.name} (boulangerie).`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SynergieWhatsApp className="h-3 w-3 mr-1.5" /> Commander via WhatsApp
              </a>
            </Button>
          )}
        </div>
      </div>
    </Link>
  );
}
