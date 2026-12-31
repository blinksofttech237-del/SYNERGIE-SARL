import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Header, MobileNav } from "@/components/layout/header";
import { PublicOnly } from "@/components/layout/public-only";
import { ShopProvider } from "@/components/shop/shop-provider";
import { getCategories, getProducts, DEMO_MODE } from "@/lib/data";
import { getBusinessInfo } from "@/lib/business";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | SYNERGIE SARL",
    default: "SYNERGIE SARL — Supermarché & Boulangerie à Dschang",
  },
  description:
    "Découvrez SYNERGIE, votre supermarché et boulangerie à Dschang, dans l'Ouest du Cameroun. Produits, promotions, horaires et localisation.",
  metadataBase: new URL("https://synergie-sarl.cm"),
  openGraph: {
    siteName: "SYNERGIE SARL",
    locale: "fr_CM",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [products, categories, info] = await Promise.all([
    getProducts(),
    getCategories({ activeOnly: true }),
    getBusinessInfo(),
  ]);

  return (
    <html lang="fr" className={`${manrope.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ShopProvider products={products} categories={categories} info={info}>
          <PublicOnly>
            {DEMO_MODE && (
              <p className="bg-creme px-4 py-1.5 text-center text-xs text-anthracite">
                Site de démonstration : produits et prix d’exemple, non contractuels.
              </p>
            )}
            <Header />
          </PublicOnly>
          <main id="contenu" className="flex-1">{children}</main>
          <PublicOnly>
            <Footer info={info} categories={categories} />
            <div className="h-16 bg-anthracite md:hidden" />
            <MobileNav />
            <WhatsAppButton phone={info.whatsapp} className="bottom-20 md:bottom-5" />
          </PublicOnly>
        </ShopProvider>
      </body>
    </html>
  );
}
