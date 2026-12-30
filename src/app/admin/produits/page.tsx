import { getProducts, formatPriceXAF } from "@/lib/data";
import { type Product } from "@/types";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Plus,
  Edit,
  Trash2,
  AlertCircle,
  ChevronRight,
} from "lucide-react";
import { DEMO_MODE } from "@/lib/data";

export default async function AdminProduitsPage() {
  const products = await getProducts();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-titres text-2xl font-bold text-anthracite">
            Gestion des produits
          </h1>
          <p className="text-zinc-600 text-sm">
            Catalogue supermarché et boulangerie. Prix en FCFA.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="orange" asChild>
            <Link href="/admin/produits/nouveau">
              <Plus className="h-3 w-3 mr-2" /> Nouveau produit
            </Link>
          </Button>
        </div>
      </div>

      {DEMO_MODE && (
        <div className="rounded-md bg-orange/5 border border-orange/20 p-3 text-xs text-orange/90">
          <span className="flex items-center gap-1">
            <AlertCircle className="h-3 w-3" />
            Mode démonstration : les modifications ne sont pas persistées.
            Connectez Supabase pour activer le CRUD réel.
          </span>
        </div>
      )}

      <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden">
        <Table products={products} />
      </div>
    </div>
  );
}

function Table({ products }: { products: Product[] }) {
  const headers = [
    "Produit",
    "Catégorie",
    "Prix (FCFA)",
    "Unité",
    "Disponible",
    "Vedette",
    "Mis à jour",
    "Actions",
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-zinc-200 bg-zinc-50">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-medium text-zinc-600">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {products.length > 0 ? (
            products.map((product) => (
              <tr key={product.id} className="hover:bg-zinc-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="font-medium text-anthracite">{product.name}</div>
                  <p className="text-xs text-zinc-500 line-clamp-1">
                    {product.description || ""}
                  </p>
                </td>
                <td className="px-4 py-3 text-zinc-600">{product.category_id}</td>
                <td className="px-4 py-3 font-medium text-vert-profond">
                  {formatPriceXAF(product.price_cents)}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-500">
                  {product.unit || "–"}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cnInline(
                      "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold",
                      product.is_available
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700",
                    )}
                  >
                    {product.is_available ? "Oui" : "Non"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {product.is_featured ? (
                    <span className="text-xs text-vert-profond font-medium">Oui</span>
                  ) : (
                    <span className="text-xs text-zinc-400">Non</span>
                  )}
                </td>
                <td className="px-4 py-3 text-xs text-zinc-500">
                  {new Date(product.updated_at).toLocaleDateString("fr-FR")}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/produits/${product.id}`}
                      className="text-vert-profond hover:underline text-xs"
                    >
                      <ChevronRight className="h-3 w-3 mr-1" /> Voir
                    </Link>
                    <Button variant="outline" size="sm" className="h-8 px-2" asChild disabled>
                      <a href="#" className="text-zinc-400">
                        <Trash2 className="h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} className="px-4 py-8 text-center text-zinc-500 text-sm">
                Aucun produit.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function cnInline(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
