import type { Category, Product } from "@/types";

export const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export type Sort = "pertinence" | "prix-asc" | "prix-desc" | "nom";

export interface CatalogQuery {
  q?: string;
  category?: string; // slug
  sort?: Sort;
  promo?: boolean;
  available?: boolean;
}

export const isOnSale = (p: Product) =>
  p.price_cents !== null && (p.compare_at_price_cents ?? 0) > p.price_cents;

/** Identifiants d'une catégorie et de ses sous-catégories. */
export function categoryIds(categories: Category[], slug: string): string[] {
  const root = categories.find((c) => c.slug === slug);
  if (!root) return [];
  return [root.id, ...categories.filter((c) => c.parent_id === root.id).map((c) => c.id)];
}

/** Recherche (nom, marque, catégorie, description), filtres et tri. */
export function filterProducts(products: Product[], categories: Category[], query: CatalogQuery): Product[] {
  const names = new Map(categories.map((c) => [c.id, c.name]));
  const words = normalize(query.q ?? "").split(/\s+/).filter(Boolean);
  const ids = query.category ? categoryIds(categories, query.category) : null;

  const list = products.filter((p) => {
    if (ids && !ids.includes(p.category_id)) return false;
    if (query.promo && !isOnSale(p)) return false;
    if (query.available && !p.is_available) return false;
    const text = normalize([p.name, p.brand, names.get(p.category_id), p.description].join(" "));
    return words.every((w) => text.includes(w));
  });

  const price = (p: Product, fallback: number) => p.price_cents ?? fallback;
  if (query.sort === "prix-asc") list.sort((a, b) => price(a, Infinity) - price(b, Infinity));
  if (query.sort === "prix-desc") list.sort((a, b) => price(b, -1) - price(a, -1));
  if (query.sort === "nom") list.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  return list;
}
