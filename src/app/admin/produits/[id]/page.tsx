"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getProduct } from "@/lib/data";
import type { Product } from "@/types";
import { AlertCircle } from "lucide-react";
import { DEMO_MODE } from "@/lib/data";

export default function EditerProduitPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProduct(params.id).then((p) => {
      setProduct(p);
      setLoading(false);
    });
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh]">
        <p className="text-zinc-500 text-sm">Chargement…</p>
      </div>
    );
  }
  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh] text-center">
        <AlertCircle className="h-8 w-8 text-zinc-400 mb-2" />
        <h2 className="font-bold text-anthracite">Produit introuvable</h2>
        <Button asChild>
          <Link href="/admin/produits">Retour à la liste</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-titres text-2xl font-bold text-anthracite">
            Modifier le produit
          </h1>
          <p className="text-zinc-600 text-sm">{product.name}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/admin/produits">Retour à la liste</Link>
          </Button>
        </div>
      </div>

      {DEMO_MODE && (
        <div className="rounded-md bg-orange/5 border border-orange/20 p-3 text-xs text-orange/90">
          <AlertCircle className="h-3 w-3 mr-1 inline" />
          Mode démonstration : les modifications ne sont pas enregistrées.
        </div>
      )}

      <form className="space-y-5 max-w-2xl" onSubmit={(e) => e.preventDefault()}>
        <div className="grid md:grid-cols-2 gap-5">
          <FormField
            label="Nom du produit *"
            id="name"
            defaultValue={product.name}
            required
          />
          <FormField
            label="Catégorie (ID)"
            id="category_id"
            defaultValue={product.category_id}
            disabled
          />
          <FormField
            label="Description"
            id="description"
            as="textarea"
            rows={3}
            defaultValue={product.description || ""}
          />
          <FormField
            label="Prix (FCFA)"
            id="price_cents"
            type="number"
            defaultValue={String(product.price_cents ?? "")}
            hint="Entier en centimes (ex: 450000 = 4 500,00 FCFA)"
          />
          <FormField
            label="Unité / format"
            id="unit"
            defaultValue={product.unit || ""}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <Label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked={product.is_available}
              className="rounded border-zinc-300 text-vert-profond focus:ring-vert-profond"
              disabled={DEMO_MODE}
            />
            Disponible à la vente
          </Label>
          <Label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked={product.is_featured}
              className="rounded border-zinc-300 text-vert-profond focus:ring-vert-profond"
              disabled={DEMO_MODE}
            />
            Produit vedette
          </Label>
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={DEMO_MODE} className="w-full">
            {DEMO_MODE ? "Aperçu (démo)" : "Enregistrer"}
          </Button>
          <Button variant="outline" asChild>
            <Link href="/admin/produits">Annuler</Link>
          </Button>
        </div>
      </form>
    </div>
  );
}

function FormField({
  label,
  id,
  type = "text",
  defaultValue,
  required,
  as,
  rows,
  hint,
  disabled,
}: {
  label: string;
  id: string;
  type?: string;
  defaultValue?: string;
  required?: boolean;
  as?: "textarea";
  rows?: number;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-red-500" aria-hidden="true"> *</span>}
      </Label>
      {as === "textarea" ? (
        <textarea
          id={id}
          name={id}
          rows={rows ?? 3}
          defaultValue={defaultValue}
          className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-orange focus:outline-none"
          disabled={disabled}
        />
      ) : (
        <Input
          id={id}
          name={id}
          type={type}
          defaultValue={defaultValue}
          disabled={disabled}
        />
      )}
      {hint && <p className="text-xs text-zinc-500">{hint}</p>}
    </div>
  );
}
