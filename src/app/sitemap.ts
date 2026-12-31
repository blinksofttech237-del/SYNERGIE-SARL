import type { MetadataRoute } from "next";
import { getCategories } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const categories = await getCategories();
  const paths = ["", "/supermarche", "/categories", "/boulangerie", "/promotions", "/a-propos", "/contact", "/faq", ...categories.map((c) => `/categorie/${c.slug}`)];
  return paths.map((p) => ({ url: `https://synergie-sarl.cm${p}` }));
}
