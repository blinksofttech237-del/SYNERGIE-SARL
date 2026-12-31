"use client";

import { useHydrated, useStore } from "@/lib/store";
import { useShop } from "@/components/shop/shop-provider";
import { ProductGrid } from "@/components/shop/product-card";
import { EmptyState } from "@/components/shop/page-header";

export function Favorites() {
  const { favorites } = useStore();
  const { products, categories } = useShop();
  if (!useHydrated()) return <div className="h-64 animate-pulse rounded-2xl bg-gris" />;
  const list = products.filter((p) => favorites.includes(p.id));
  if (!list.length) return <EmptyState title="Aucun favori" text="Touchez le cœur d’un produit pour le retrouver ici." />;
  return <ProductGrid products={list} categories={categories} />;
}
