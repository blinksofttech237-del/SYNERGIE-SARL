import {
  DEMO_MODE,
  DEMO_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_PROMOTIONS,
  DEMO_BUSINESS_SETTINGS,
  DEMO_BUSINESS_HOURS,
  DEMO_GALLERY,
  DEMO_FAQS,
} from "@/lib/demo-data";
import type {
  Category,
  Product,
  Promotion,
  BusinessSetting,
  BusinessHour,
  GalleryImage,
  FAQ,
} from "@/types";

export { DEMO_MODE };

/**
 * Détermine si Supabase est configuré.
 */
function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

/* ─────────────────────────────────────────────
   Lectures (publiques)
   ───────────────────────────────────────────── */

export async function getCategories({
  type,
  activeOnly = true,
}: { type?: "supermarche" | "boulangerie"; activeOnly?: boolean } = {}): Promise<Category[]> {
  if (!isSupabaseConfigured()) {
    let list = DEMO_CATEGORIES;
    if (type) list = list.filter((c) => c.type === type);
    if (activeOnly) list = list.filter((c) => c.is_active);
    return list.sort((a, b) => a.sort_order - b.sort_order);
  }
  // TODO: requête Supabase quand configuré
  // const supabase = createServerClient();
  // const { data } = await supabase.from("categories").select("*").order("sort_order");
  return DEMO_CATEGORIES;
}

export async function getProducts({
  category,
  featured,
  available,
  search,
  limit,
}: {
  category?: string;
  featured?: boolean;
  available?: boolean;
  search?: string;
  limit?: number;
} = {}): Promise<Product[]> {
  if (!isSupabaseConfigured()) {
    let list = DEMO_PRODUCTS;
    if (category) list = list.filter((p) => p.category_id === category);
    if (featured !== undefined) list = list.filter((p) => p.is_featured === featured);
    if (available !== undefined) list = list.filter((p) => p.is_available === available);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || (p.description || "").toLowerCase().includes(q),
      );
    }
    return list.slice(0, limit);
  }
  return DEMO_PRODUCTS.slice(0, limit);
}

export async function getProduct(id: string): Promise<Product | null> {
  if (!isSupabaseConfigured()) {
    return DEMO_PRODUCTS.find((p) => p.id === id) ?? null;
  }
  return DEMO_PRODUCTS.find((p) => p.id === id) ?? null;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured()) {
    const slugified = (s: string) => s.toLowerCase().replace(/\s+/g, "-");
    return DEMO_PRODUCTS.find((p) => slugified(p.name) === slug) ?? null;
  }
  return null;
}

export async function getPromotions(): Promise<Promotion[]> {
  if (!isSupabaseConfigured()) {
    return DEMO_PROMOTIONS;
  }
  return DEMO_PROMOTIONS;
}

export async function getBusinessSettings(): Promise<BusinessSetting[]> {
  if (!isSupabaseConfigured()) return DEMO_BUSINESS_SETTINGS;
  return DEMO_BUSINESS_SETTINGS;
}

export async function getBusinessSetting(key: string): Promise<string | null> {
  const settings = await getBusinessSettings();
  const s = settings.find((x) => x.key === key);
  return s ? s.value : null;
}

export async function getBusinessHours(): Promise<BusinessHour[]> {
  if (!isSupabaseConfigured()) return DEMO_BUSINESS_HOURS;
  return DEMO_BUSINESS_HOURS;
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  if (!isSupabaseConfigured()) return DEMO_GALLERY;
  return DEMO_GALLERY;
}

export async function getFAQs(): Promise<FAQ[]> {
  if (!isSupabaseConfigured()) {
    return DEMO_FAQS.filter((f) => f.is_published).sort((a, b) => a.sort_order - b.sort_order);
  }
  return DEMO_FAQS.filter((f) => f.is_published).sort((a, b) => a.sort_order - b.sort_order);
}

/* ─────────────────────────────────────────────
   Helpers
   ───────────────────────────────────────────── */

export function formatPriceXAF(cents: number | null): string {
  if (cents === null || cents === undefined) return "Prix sur demande";
  const value = (cents / 100).toLocaleString("fr-FR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return `${value} FCFA`;
}

export function imageUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  // TODO: construire l'URL Supabase Storage quand configuré
  return path;
}
