import Link from "next/link";
import type { Product, Promotion } from "@/types";
import { getCategories, getProducts, getPromotions, getBusinessSettings, getBusinessHours, formatPriceXAF, DEMO_MODE } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { PromotionsList } from "@/components/promotions/promotions-list";
import { Phone, MapPin, Clock, ShoppingCart, ChefHat, Store, Tag, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { cn } from "@/lib/utils";

async function getSettingsMap() {
  const settings = await getBusinessSettings();
  const map: Record<string, string> = {};
  for (const s of settings) map[s.key] = s.value;
  return map;
}

export const metadata = {
  title: "Accueil — SYNERGIE SARL",
  description: "Tout ce dont vous avez besoin, au même endroit. Votre supermarché et votre boulangerie à Dschang.",
};

export default async function Home() {
  const [categories, featuredProducts, promotions, settings, businessHours] =
    await Promise.all([
      getCategories({ activeOnly: true }),
      getProducts({ featured: true, available: true, limit: 8 }),
      getPromotions(),
      getSettingsMap(),
      getBusinessHours(),
    ]);

  const whatsapp = settings.whatsapp || "";
  const phone = settings.phone || "";
  const address = settings.address || "Dschang, Ouest, Cameroun";

  const supermarcheCats = categories.filter((c) => c.type === "supermarche");
  const boulangerieCats = categories.filter((c) => c.type === "boulangerie");

  return (
    <div className="flex flex-col flex-1">
      {/* ===== HERO ===== */}
      <section className="relative bg-vert-profond text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmZmIi8+Cjwvc3ZnPg==')]"></div>
        <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 xl:px-10 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange/20 text-orange text-xs font-semibold mb-6">
            <span className="relative -top-px flex h-2 w-2 rounded-full bg-white" />
            Supermarché &amp; Boulangerie — Dschang
          </div>
          <h1 className="font-titres text-4xl font-bold tracking-tight leading-tight mb-4 lg:text-5xl">
            Tout ce dont vous avez besoin,<br />
            <span className="text-orange">au même endroit.</span>
          </h1>
          <p className="text-lg text-zinc-200 max-w-2xl mx-auto lg:mx-auto mb-8 lg:text-xl">
            Découvrez l’univers SYNERGIE : votre supermarché et votre boulangerie à Dschang.
            Produits de qualité, promotions et pain frais tous les jours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button variant="orange" size="lg" asChild>
              <Link href="/supermarche">
                Découvrir nos produits <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="cream" size="lg" asChild>
              <Link href="/boulangerie">
                Découvrir la boulangerie <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          {whatsapp && (
            <p className="mt-6 text-xs text-zinc-300">
              <span className="flex items-center justify-center gap-1">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp : {whatsapp}
              </span>
            </p>
          )}
        </div>
      </section>

      {/* ===== VALEUR / ACCÈS ===== */}
      <section className="py-12 bg-creme">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/supermarche"
              className="group block p-6 rounded-xl border border-zinc-200 bg-white hover:shadow-lg transition-all"
              aria-label="Accéder au supermarché"
            >
              <div className="flex items-center gap-3 mb-3">
                <Store className="h-6 w-6 text-vert-profond" />
                <h3 className="font-titres text-lg font-bold text-anthracite">Supermarché</h3>
              </div>
              <p className="text-sm text-zinc-600 mb-4">
                Alimentation, boissons, épicerie, produits frais, hygiène et
                bien plus encore.
              </p>
              <span className="inline-block text-sm font-semibold text-vert-profond group-hover:underline">
                Voir le catalogue →
              </span>
            </Link>
            <Link
              href="/boulangerie"
              className="group block p-6 rounded-xl border border-zinc-200 bg-white hover:shadow-lg transition-all"
              aria-label="Accéder à la boulangerie"
            >
              <div className="flex items-center gap-3 mb-3">
                <ChefHat className="h-6 w-6 text-orange" />
                <h3 className="font-titres text-lg font-bold text-anthracite">Boulangerie</h3>
              </div>
              <p className="text-sm text-zinc-600 mb-4">
                Pains, viennoiseries et pâtisseries, frais chaque matin.
              </p>
              <span className="inline-block text-sm font-semibold text-orange group-hover:underline">
                Découvrir la boulangerie →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CATÉGORIES ===== */}
      {categories.length > 0 && (
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-titres text-2xl font-bold text-anthracite">Nos catégories</h2>
              <Link href="/supermarche" className="text-sm text-vert-profond hover:underline">
                Voir tout
              </Link>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide sm:overflow-visible sm:flex-wrap sm:gap-4">
              {categories.slice(0, 8).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/supermarche?category=${cat.slug}`}
                  className="whitespace-nowrap px-4 py-2 rounded-full border border-zinc-200 bg-white text-sm font-medium text-anthracite hover:bg-vert-profond hover:text-white transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== PRODUITS VEDETTES ===== */}
      {featuredProducts.length > 0 && (
        <section className="py-12 bg-zinc-50">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-titres text-2xl font-bold text-anthracite">Produits vedettes</h2>
              <Link href="/supermarche" className="text-sm text-vert-profond hover:underline">
                Voir tous les produits
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== PROMOTIONS ===== */}
      {promotions.length > 0 && (
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-titres text-2xl font-bold text-anthracite">Promotions en cours</h2>
              <Link href="/promotions" className="text-sm text-vert-profond hover:underline">
                Voir toutes les offres
              </Link>
            </div>
            <PromotionsList promotions={promotions} activeOnly />
          </div>
        </section>
      )}

      {/* ===== GALERIE EXTRAIT ===== */}
      <section className="py-12 bg-creme">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-titres text-2xl font-bold text-anthracite mb-6">Notre univers en images</h2>
          <p className="text-sm text-zinc-500 mb-8 max-w-md">
            Galerie administrable. Les photos ci-dessous sont des placeholders à
            remplacer par de vraies photographies du point de vente SYNERGIE.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
                <ImagePlaceholder
                  width={400}
                  height={300}
                  alt={`Placeholder galerie SYNERGIE ${i}`}
                  className="w-full h-full"
                  label="Photo à remplacer"
                />
              </div>
            ))}
          </div>
          <div className="mt-6 text-xs text-zinc-400">
            {DEMO_MODE ? (
              <span className="flex items-center gap-1">
                <span className="flex h-2 w-2 rounded-full bg-orange" />
                Mode démonstration : contenus à remplacer par de vraies données SYNERGIE.
              </span>
            ) : null}
          </div>
        </div>
      </section>

      {/* ===== INFOS PRATIQUES ===== */}
      <section className="py-12 bg-anthracite text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-titres text-lg font-bold mb-4">Adresse</h3>
              <p className="text-zinc-400 text-sm">{address}</p>
            </div>
            <div>
              <h3 className="font-titres text-lg font-bold mb-4">Horaires</h3>
              <ul className="text-sm text-zinc-400 space-y-2">
                {businessHours.map((h) => {
                  const jours = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
                  if (h.is_closed) {
                    return (
                      <li key={h.day}>{jours[h.day]} : Fermé</li>
                    );
                  }
                  return (
                    <li key={h.day}>
                      {jours[h.day]} : {h.open_time} – {h.close_time}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h3 className="font-titres text-lg font-bold mb-4">Nous contacter</h3>
              <ul className="text-sm text-zinc-400 space-y-3">
                {phone && (
                  <li className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-orange" />
                    <span>{phone}</span>
                  </li>
                )}
                {whatsapp && (
                  <li className="flex items-center gap-2">
                    <WhatsAppIcon className="h-4 w-4 text-vert-profond" />
                    <a href={`https://wa.me/${whatsapp}`} className="text-orange hover:underline" target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  </li>
                )}
                <li className="mt-4">
                  <Button variant="outline" asChild size="sm">
                    <Link href="/contact">Voir toutes les infos de contact</Link>
                  </Button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/produit/${product.id}`}
      className="block group"
    >
      <CardProduct product={product} />
    </Link>
  );
}

function CardProduct({ product }: { product: Product }) {
  return (
    <div className="flex flex-col rounded-xl border border-zinc-200 bg-white overflow-hidden hover:shadow-md transition-all">
      <div className="relative h-40 bg-zinc-100 overflow-hidden">
        <ImagePlaceholder
          width={300}
          height={220}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.is_featured && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold text-white bg-vert-profond">
            Vedette
          </span>
        )}
        {!product.is_available && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold text-white bg-red-600">
            Indisponible
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-titres font-bold text-base text-anthracite line-clamp-2">{product.name}</h3>
        <p className="text-xs text-zinc-500 line-clamp-2">{product.description || ""}</p>
        <div className="mt-auto flex items-baseline gap-2">
          <span className="font-titres font-bold text-lg text-vert-profond">
            {formatPriceXAF(product.price_cents)}
          </span>
          {product.unit && <span className="text-xs text-zinc-400">· {product.unit}</span>}
        </div>
      </div>
    </div>
  );
}

