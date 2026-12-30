import { getCategories } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, AlertCircle, Store } from "lucide-react";
import { DEMO_MODE } from "@/lib/data";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-titres text-2xl font-bold text-anthracite">
            Catégories
          </h1>
          <p className="text-zinc-600 text-sm">
            Catégories du supermarché et de la boulangerie.
          </p>
        </div>
        <Button variant="outline" asChild disabled={DEMO_MODE}>
          <Link href="/admin/categories/nouveau">
            <Plus className="h-3 w-3 mr-2" /> Nouvelle catégorie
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
                <th className="px-4 py-3 font-medium text-zinc-600 w-1/3">Nom</th>
                <th className="px-4 py-3 font-medium text-zinc-600 w-1/6">Type</th>
                <th className="px-4 py-3 font-medium text-zinc-600 w-1/6">Slug</th>
                <th className="px-4 py-3 font-medium text-zinc-600 text-center">Actif</th>
                <th className="px-4 py-3 font-medium text-zinc-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-zinc-50">
                  <td className="px-4 py-3 font-medium text-anthracite">{cat.name}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cnInline(
                        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold",
                        cat.type === "supermarche"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-orange-100 text-orange-700",
                      )}
                    >
                      {cat.type === "supermarche" ? "Supermarché" : "Boulangerie"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-zinc-500">{cat.slug}</td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={cnInline(
                        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700",
                      )}
                    >
                      Oui
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/categories/${cat.id}`}
                      className="text-vert-profond text-xs hover:underline"
                    >
                      <Store className="h-3 w-3 mr-1" /> Voir
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function cnInline(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
