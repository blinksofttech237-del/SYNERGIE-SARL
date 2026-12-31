"use client";

import { useState } from "react";
import { Check, Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { actions, useStore } from "@/lib/store";
import { MAX_QTY } from "@/lib/checkout";
import { useShop } from "@/components/shop/shop-provider";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

export function FavoriteButton({ product, className }: { product: Product; className?: string }) {
  const active = useStore().favorites.includes(product.id);
  return (
    <button
      type="button"
      onClick={() => actions.toggleFavorite(product.id)}
      aria-pressed={active}
      aria-label={`${active ? "Retirer des" : "Ajouter aux"} favoris : ${product.name}`}
      className={cn("flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-105", className)}
    >
      <Heart className={cn("h-5 w-5", active ? "fill-orange text-orange" : "text-anthracite")} />
    </button>
  );
}

export function AddToCart({ product, qty = 1, className, compact }: { product: Product; qty?: number; className?: string; compact?: boolean }) {
  const { notify } = useShop();
  const [added, setAdded] = useState(false);
  const orderable = product.is_available && product.price_cents !== null;

  return (
    <button
      type="button"
      disabled={!orderable}
      onClick={() => {
        actions.add(product.id, qty);
        notify(`${product.name} ajouté au panier`);
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
      }}
      aria-label={orderable ? `Ajouter au panier : ${product.name}` : `${product.name} indisponible à la commande`}
      className={cn(
        "flex h-11 items-center justify-center gap-2 rounded-full bg-vert-profond px-4 text-sm font-semibold text-white transition active:scale-95 hover:bg-vert-fonce disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-500",
        className,
      )}
    >
      {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
      <span className={cn(compact && "max-sm:sr-only")}>
        {!product.is_available ? "Indisponible" : product.price_cents === null ? "Sur demande" : added ? "Ajouté" : "Ajouter"}
      </span>
    </button>
  );
}

export function QuantityInput({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  const button = "flex h-11 w-11 items-center justify-center rounded-full text-anthracite hover:bg-gris disabled:opacity-30";
  return (
    <div className="inline-flex items-center rounded-full border border-zinc-300 bg-white" role="group" aria-label={`Quantité : ${label}`}>
      <button type="button" className={button} disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label="Diminuer">
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={button} disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)} aria-label="Augmenter">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

export function PurchaseBox({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const orderable = product.is_available && product.price_cents !== null;
  return (
    <div className="flex flex-wrap items-center gap-3">
      {orderable && <QuantityInput value={qty} onChange={setQty} label={product.name} />}
      <AddToCart product={product} qty={qty} className="min-w-48 flex-1" />
      <FavoriteButton product={product} className="h-11 w-11 border border-zinc-200" />
    </div>
  );
}
