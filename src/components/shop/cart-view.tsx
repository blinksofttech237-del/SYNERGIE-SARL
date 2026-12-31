"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { actions, useHydrated, useStore } from "@/lib/store";
import { resolveCart } from "@/lib/checkout";
import { formatPriceXAF } from "@/lib/format";
import { useShop } from "@/components/shop/shop-provider";
import { AddToCart, QuantityInput } from "@/components/shop/actions";
import { ProductVisual } from "@/components/shop/product-visual";
import { EmptyState } from "@/components/shop/page-header";

export function Totals({ subtotal, savings, delivery }: { subtotal: number; savings: number; delivery?: "retrait" | "livraison" }) {
  const row = "flex justify-between gap-4";
  return (
    <dl className="space-y-2 text-sm">
      <div className={row}><dt>Sous-total</dt><dd className="font-semibold">{formatPriceXAF(subtotal)}</dd></div>
      {savings > 0 && <div className={`${row} text-vert-profond`}><dt>Réductions déjà déduites</dt><dd>{formatPriceXAF(savings)}</dd></div>}
      <div className={row}><dt>Frais de livraison</dt><dd>{delivery === "retrait" ? "Aucun (retrait)" : "À confirmer"}</dd></div>
      <div className={`${row} border-t border-zinc-200 pt-3 text-base font-bold`}>
        <dt>{delivery === "retrait" ? "Total" : "Total hors livraison"}</dt><dd>{formatPriceXAF(subtotal)}</dd>
      </div>
    </dl>
  );
}

export function CartView() {
  const { products, categories } = useShop();
  const store = useStore();
  const hydrated = useHydrated();
  if (!hydrated) return <div className="h-64 animate-pulse rounded-2xl bg-gris" aria-label="Chargement du panier" />;

  const { items, subtotal, savings, count } = resolveCart(store.cart, products);
  if (!items.length) return <EmptyState title="Votre panier est vide" text="Ajoutez des produits pour préparer votre commande." />;

  const inCart = new Set(items.map((i) => i.product.id));
  const suggestions = products.filter((p) => !inCart.has(p.id) && p.is_available && p.price_cents !== null).slice(0, 3);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-6">
        <ul className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200">
          {items.map(({ product, qty, total }) => (
            <li key={product.id} className="flex gap-3 p-3 sm:gap-4 sm:p-4">
              <ProductVisual product={product} slug={categories.find((c) => c.id === product.category_id)?.slug} sizes="96px" className="h-20 w-20 shrink-0 rounded-xl sm:h-24 sm:w-24 [&_span]:hidden" />
              <div className="min-w-0 flex-1">
                <Link href={`/supermarche/${product.id}`} className="font-semibold hover:underline">{product.name}</Link>
                <p className="text-xs text-zinc-500">{formatPriceXAF(product.price_cents)} · {product.unit}</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <QuantityInput value={qty} label={product.name} onChange={(n) => actions.setQty(product.id, n)} />
                  <span className="font-bold">{formatPriceXAF(total)}</span>
                </div>
              </div>
              <button type="button" onClick={() => actions.setQty(product.id, 0)} aria-label={`Retirer ${product.name}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-500 hover:bg-red-50 hover:text-red-700">
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
        {suggestions.length > 0 && (
          <section>
            <h2 className="mb-3 font-bold">Pensez aussi à…</h2>
            <ul className="space-y-2">
              {suggestions.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 rounded-xl bg-gris p-3">
                  <span className="min-w-0 text-sm"><span className="block truncate font-medium">{p.name}</span>{formatPriceXAF(p.price_cents)}</span>
                  <AddToCart product={p} compact />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <aside className="card lg:sticky lg:top-44">
        <h2 className="mb-4 font-bold">Récapitulatif ({count} article{count > 1 ? "s" : ""})</h2>
        <Totals subtotal={subtotal} savings={savings} />
        <Link href="/commande" className="btn-primary mt-5 w-full">Passer la commande</Link>
        <Link href="/supermarche" className="mt-3 block text-center text-sm font-semibold text-vert-profond hover:underline">Continuer mes achats</Link>
      </aside>
    </div>
  );
}
