import Link from "next/link";
import { ArrowRight, MessageCircle, ShoppingBag, Store } from "lucide-react";
import { getCategories, getProducts, getPromotions } from "@/lib/data";
import { isOnSale } from "@/lib/catalog";
import { ProductGrid } from "@/components/shop/product-card";
import { CategoryGrid } from "@/components/shop/category-grid";
import { PromotionsList } from "@/components/promotions/promotions-list";

export const metadata = {
  title: { absolute: "SYNERGIE SARL — Supermarché & Boulangerie à Dschang" },
  description: "Tout ce dont vous avez besoin, au même endroit. Votre supermarché et votre boulangerie à Dschang.",
};

// Uniquement des avantages vérifiables sur le site. Ajouter les autres après confirmation du magasin.
const ADVANTAGES = [
  { icon: ShoppingBag, title: "Commande simple", text: "Composez votre panier en quelques gestes, sans créer de compte." },
  { icon: Store, title: "Retrait en magasin", text: "Demandez à récupérer vos achats chez SYNERGIE à Dschang." },
  { icon: MessageCircle, title: "Assistance", text: "Une question sur un produit ? Contactez le magasin." },
];

function Section({ title, href, linkLabel, children }: { title: string; href: string; linkLabel: string; children: React.ReactNode }) {
  return (
    <section className="container-page py-8 md:py-12">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className="text-xl font-extrabold md:text-2xl">{title}</h2>
        <Link href={href} className="shrink-0 text-sm font-semibold text-vert-profond hover:underline">{linkLabel}</Link>
      </div>
      {children}
    </section>
  );
}

export default async function Home() {
  const [categories, products, promotions] = await Promise.all([
    getCategories({ activeOnly: true }),
    getProducts(),
    getPromotions(),
  ]);
  const featured = products.filter((p) => p.is_featured && p.is_available).slice(0, 8);
  const sales = products.filter(isOnSale).slice(0, 4);
  const latest = products.filter((p) => !p.is_featured && p.is_available).slice(0, 4);

  return (
    <>
      <section className="container-page pt-4 md:pt-6">
        <div className="relative overflow-hidden rounded-3xl bg-vert-profond px-6 py-10 text-white md:px-12 md:py-20">
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/5" />
          <div aria-hidden="true" className="absolute -bottom-32 right-32 h-72 w-72 rounded-full bg-orange/20" />
          <div className="relative max-w-2xl">
            <p className="text-sm font-semibold text-orange">Supermarché et boulangerie à Dschang</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-6xl">Tout ce dont vous avez besoin, au même endroit.</h1>
            <p className="mt-4 max-w-lg text-base text-white/85 md:text-lg">
              Épicerie, boissons, produits frais, hygiène, entretien et pain : préparez vos courses depuis votre téléphone.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/supermarche" className="btn-primary bg-orange text-anthracite hover:bg-orange/90">
                Découvrir nos produits <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/promotions" className="btn-secondary border-white/40 bg-transparent text-white hover:border-white hover:text-white">
                Voir les promotions
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Section title="Nos rayons" href="/categories" linkLabel="Tous les rayons">
        <CategoryGrid categories={categories.filter((c) => !c.parent_id).slice(0, 8)} />
      </Section>

      {sales.length > 0 && (
        <Section title="Offres à prix réduit" href="/promotions" linkLabel="Voir les promotions">
          <ProductGrid products={sales} categories={categories} />
        </Section>
      )}
      {promotions.length > 0 && (
        <Section title="Promotions du moment" href="/promotions" linkLabel="Toutes les offres">
          <PromotionsList promotions={promotions} activeOnly />
        </Section>
      )}
      {featured.length > 0 && (
        <div className="bg-gris">
          <Section title="Notre sélection" href="/supermarche" linkLabel="Voir tout">
            <ProductGrid products={featured} categories={categories} />
          </Section>
        </div>
      )}
      {latest.length > 0 && (
        <Section title="À découvrir aussi" href="/supermarche" linkLabel="Voir tout">
          <ProductGrid products={latest} categories={categories} />
        </Section>
      )}

      <section className="container-page pb-12 pt-4">
        <ul className="grid gap-4 md:grid-cols-3">
          {ADVANTAGES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 rounded-2xl bg-vert-clair p-5">
              <Icon className="h-6 w-6 shrink-0 text-vert-profond" aria-hidden="true" />
              <div>
                <h2 className="font-bold">{title}</h2>
                <p className="mt-1 text-sm text-zinc-700">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
