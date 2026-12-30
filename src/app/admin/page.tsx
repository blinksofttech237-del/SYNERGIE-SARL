import { getProducts, getCategories, getPromotions } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Store, Tag, Clock, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DEMO_MODE } from "@/lib/data";

export default async function AdminDashboard() {
  const [products, categories, promotions] = await Promise.all([
    getProducts(),
    getCategories(),
    getPromotions(),
  ]);

  const available = products.filter((p) => p.is_available).length;
  const unavailable = products.filter((p) => !p.is_available).length;
  const now = new Date();
  const activePromos = promotions.filter(
    (p) =>
      p.status === "active" &&
      new Date(p.start_date) <= now &&
      new Date(p.end_date) >= now,
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-titres text-2xl font-bold text-anthracite">
          Tableau de bord
        </h1>
        <p className="text-zinc-600 text-sm">
          Vue d’ensemble de l’activité SYNERGIE (données actuellement en mode
          démonstration).
        </p>
      </div>

      {DEMO_MODE && (
        <div className="rounded-md bg-orange/5 border border-orange/20 p-4 text-xs text-orange/90">
          <span className="flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            Mode démonstration : aucune base de données réelle n’est connectée.
            Les indicateurs ci-dessous sont calculés sur les données de démo.
          </span>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          title="Produits"
          value={products.length}
          icon={Package}
          subtitle={`${available} disponibles · ${unavailable} indisponibles`}
          href="/admin/produits"
        />
        <StatCard
          title="Catégories"
          value={categories.length}
          icon={Store}
          href="/admin/categories"
        />
        <StatCard
          title="Promotions actives"
          value={activePromos.length}
          icon={Tag}
          href="/admin/promotions"
        />
        <StatCard
          title="Dernière mise à jour"
          value="–"
          icon={Clock}
          subtitle="Aucune base de données connectée"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="font-bold text-anthracite mb-4">Actions rapides</h2>
          <div className="space-y-3">
            <Button variant="outline" className="w-full" asChild>
              <Link href="/admin/produits">Gérer les produits</Link>
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/admin/promotions">Gérer les promotions</Link>
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/admin/contenus">Gérer les contenus</Link>
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6">
          <h2 className="font-bold text-anthracite mb-4">À propos de cette version</h2>
          <p className="text-sm text-zinc-600 mb-3">
            Site public de SYNERGIE SARL — Supermarché & Boulangerie à Dschang.
          </p>
          <p className="text-xs text-zinc-500">
            • Présentation entreprise, supermarché, boulangerie<br />
            • Catalogue produits & promotions<br />
            • Contact WhatsApp, téléphone, adresse, horaires<br />
            • Back-office d’administration (démo)<br />
            • Paiement en ligne : désactivé (préparé pour v2)
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  subtitle,
  href,
}: {
  title: string;
  value: React.ReactNode;
  icon: React.ElementType;
  subtitle?: string;
  href?: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-zinc-500">{title}</p>
          <p className="text-2xl font-bold text-anthracite">{value}</p>
          {subtitle && <p className="text-xs text-zinc-400">{subtitle}</p>}
        </div>
        <div className="h-8 w-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-500">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      {href && (
        <Link
          href={href}
          className="mt-4 block text-xs font-medium text-vert-profond hover:underline"
        >
          Gérer →
        </Link>
      )}
    </div>
  );
}
