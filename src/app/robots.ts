import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/connexion", "/panier", "/commande", "/compte", "/favoris"] },
    sitemap: "https://synergie-sarl.cm/sitemap.xml",
  };
}
