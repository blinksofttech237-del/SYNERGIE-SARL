import { getPromotions } from "@/lib/data";
import { PromotionsList } from "@/components/promotions/promotions-list";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = {
  title: "Promotions — SYNERGIE SARL",
  description: "Toutes les offres et promotions en cours chez SYNERGIE à Dschang.",
};

export default async function PromotionsPage() {
  const promotions = await getPromotions();

  return (
    <div className="flex flex-col flex-1">
      <section className="bg-orange/10 text-anthracite py-8 border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-titres text-2xl font-bold tracking-tight lg:text-3xl">
            Promotions en cours
          </h1>
          <p className="text-zinc-600 text-sm mt-1">
            Découvrez nos offres spéciales avec leurs dates de validité et
            conditions. Une offre expirée n’est jamais présentée comme active.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {promotions.length > 0 ? (
            <PromotionsList promotions={promotions} activeOnly />
          ) : (
            <div className="text-center py-16 text-zinc-500 text-sm">
              Aucune promotion active pour le moment.
            </div>
          )}
          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link href="/supermarche">Voir le catalogue</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
