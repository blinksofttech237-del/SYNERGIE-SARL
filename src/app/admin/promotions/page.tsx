import { getPromotions } from "@/lib/data";
import type { Promotion } from "@/types";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, AlertCircle, Tag, Clock } from "lucide-react";
import { DEMO_MODE } from "@/lib/data";

export default async function AdminPromotionsPage() {
  const promotions = await getPromotions();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-titres text-2xl font-bold text-anthracite">
            Promotions
          </h1>
          <p className="text-zinc-600 text-sm">
            Offres, dates de validité, conditions et statut.
          </p>
        </div>
        <Button variant="orange" asChild disabled={DEMO_MODE}>
          <Link href="/admin/promotions/nouvelle">
            <Plus className="h-3 w-3 mr-2" /> Nouvelle promotion
          </Link>
        </Button>
      </div>

      {DEMO_MODE && (
        <div className="rounded-md bg-orange/5 border border-orange/20 p-3 text-xs text-orange/90">
          <AlertCircle className="h-3 w-3 mr-1 inline" />
          Mode démonstration : les modifications ne sont pas persistées.
        </div>
      )}

      <div className="rounded-xl border border-zinc-200 bg-white">
        <div className="border-b border-zinc-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50">
                <th className="px-4 py-3 font-medium text-zinc-600">Titre</th>
                <th className="px-4 py-3 font-medium text-zinc-600">Dates</th>
                <th className="px-4 py-3 font-medium text-zinc-600">Statut</th>
                <th className="px-4 py-3 font-medium text-zinc-600">Conditions</th>
                <th className="px-4 py-3 font-medium text-zinc-600 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {promotions.length > 0 ? (
                promotions.map((promo) => (
                  <tr key={promo.id} className="hover:bg-zinc-50">
                    <td className="px-4 py-3 font-medium text-anthracite">
                      {promo.title}
                    </td>
                    <td className="px-4 py-3 text-xs text-zinc-500">
                      {new Date(promo.start_date).toLocaleDateString("fr-FR")} →{" "}
                      {new Date(promo.end_date).toLocaleDateString("fr-FR")}
                    </td>
                    <td className="px-4 py-3">
                      <PromoStatusBadge status={promo.status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-zinc-500 line-clamp-1">
                      {promo.conditions || "–"}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/promotions/${promo.id}`}
                        className="text-vert-profond text-xs hover:underline"
                      >
                        <Tag className="h-3 w-3 mr-1" /> Voir
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-zinc-500 text-sm">
                    Aucune promotion.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PromoStatusBadge({ status }: { status: string }) {
  const variants: Record<string, string> = {
    active: "bg-green-100 text-green-700",
    scheduled: "bg-blue-100 text-blue-700",
    expired: "bg-red-100 text-red-700",
    archived: "bg-zinc-100 text-zinc-700",
  };
  return (
    <span
      className={cnInline(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold",
        variants[status] || "bg-zinc-100 text-zinc-700",
      )}
    >
      {status}
    </span>
  );
}

function cnInline(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
