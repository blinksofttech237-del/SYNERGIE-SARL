"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Product } from "@/types";
import { AlertCircle } from "lucide-react";
import { z } from "zod";
import { DEMO_MODE } from "@/lib/data";

/**
 * Création de produit (mode démo : formulaire affiché, soumission non persistée).
 * À connecter à une Server Action + Supabase en production.
 */
export default function NouveauProduitPage() {
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [loadingCats, setLoadingCats] = useState(true);

  // Chargement des catégories côté client (route handler à préparer)
  // Pour le démo, on affiche un avertissement.

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-titres text-2xl font-bold text-anthracite">
          Nouveau produit
        </h1>
        <p className="text-zinc-600 text-sm">
          Ajoutez un produit au catalogue supermarché ou boulangerie.
        </p>
      </div>

      {DEMO_MODE && (
        <div className="rounded-md bg-orange/5 border border-orange/20 p-3 text-xs text-orange/90">
          <AlertCircle className="h-3 w-3 mr-1 inline" />
          Mode démonstration : ce formulaire n’est pas connecté à une base de
          données. Les données ne sont pas enregistrées.
        </div>
      )}

      <form className="space-y-5 max-w-2xl">
        <div className="grid md:grid-cols-2 gap-5">
          <FormField
            label="Nom du produit *"
            id="name"
            placeholder="Ex: Riz parfumé 5 kg"
            required
          />
          <FormField
            label="Catégorie (ID)"
            id="category_id"
            placeholder="Ex: cat-1"
            disabled
          />
          <FormField
            label="Description"
            id="description"
            as="textarea"
            rows={3}
            placeholder="Décrivez le produit…"
          />
          <FormField
            label="Prix (FCFA)"
            id="price_cents"
            type="number"
            placeholder="450000"
            hint="Entier en centimes (ex: 450000 = 4 500,00 FCFA)"
          />
          <FormField
            label="Unité / format"
            id="unit"
            placeholder="Ex: sac de 5 kg"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <Label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="rounded border-zinc-300 text-vert-profond focus:ring-vert-profond"
            />
            Disponible à la vente
          </Label>
          <Label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="rounded border-zinc-300 text-vert-profond focus:ring-vert-profond"
            />
            Produit vedette
          </Label>
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-600 mb-2">
            Image du produit
          </label>
          <div className="h-48 w-full rounded-xl border-2 border-dashed border-zinc-200 bg-zinc-50 flex flex-col items-center justify-center gap-2">
            <span className="text-zinc-500 text-sm">
              Aucune image sélectionnée (placeholder affiché sur le site)
            </span>
          </div>
          <p className="text-xs text-zinc-500 mt-1">
            À remplacer par une vraie photo depuis l’administration des images.
          </p>
        </div>

        <div className="flex gap-3">
          <Button type="submit" disabled={DEMO_MODE} className="w-full">
            {DEMO_MODE ? "Aperçu (démo)" : "Créer le produit"}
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
  placeholder,
  required,
  as,
  rows,
  hint,
  disabled,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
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
          placeholder={placeholder}
          className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-orange focus:outline-none"
          disabled={disabled}
        />
      ) : (
        <Input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
        />
      )}
      {hint && <p className="text-xs text-zinc-500">{hint}</p>}
    </div>
  );
}
