export const dynamic = "force-dynamic";

import type { Product } from "@/types";
import { getProduct, getBusinessSetting, formatPriceXAF } from "@/lib/data";
import { DEMO_PRODUCTS } from "@/lib/demo-data";
import { notFound } from "next/navigation";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Phone, ChevronRight } from "lucide-react";
import { WhatsAppIcon as SynergieWhatsApp } from "@/components/icons/whatsapp-icon";
import { cn } from "@/lib/utils";

export const metadata = async ({ params }: { params: { id: string } }) => {
  const product = await getProduct(params.id);
  if (!product) return { title: "Produit introuvable" };
  return {
    title: `${product.name} — SYNERGIE`,
    description: product.description || `Découvrez ${product.name} chez SYNERGIE à Dschang.`,
  };
};

export function generateStaticParams() {
  return DEMO_PRODUCTS.map((p) => ({ id: p.id }));
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);
  if (!product) notFound();

  const whatsapp = await getBusinessSetting("whatsapp");
  const phone = await getBusinessSetting("phone");

  const prefilledMessage = `Bonjour SYNERGIE, je souhaiterais connaître la disponibilité du produit "${product.name}" (quantité : 1). Merci.`;

  return (
    <div className="flex flex-col flex-1">
      <section className="bg-zinc-50 py-8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <nav className="flex gap-1 text-xs text-zinc-500 mb-6">
            <Link
              href="/supermarche"
              className="hover:text-vert-profond transition-colors"
            >
              Supermarché
            </Link>
            <span className="text-zinc-400">/</span>
            <span className="text-zinc-700">{product.name}</span>
          </nav>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="h-80 bg-zinc-100 rounded-xl overflow-hidden border border-zinc-200 flex items-center justify-center">
              <ImagePlaceholder
                width={500}
                height={400}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className={cn(
                  "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold",
                  product.is_available
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700",
                )}>
                  {product.is_available ? "Disponible" : "Indisponible"}
                </span>
                {product.is_featured && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-vert-profond text-white">
                    Vedette
                  </span>
                )}
              </div>
              <h1 className="font-titres text-2xl font-bold text-anthracite lg:text-3xl">
                {product.name}
              </h1>
              <p className="text-zinc-600 text-sm leading-relaxed">
                {product.description || "Aucune description disponible."}
              </p>
              <div className="pt-4 border-t border-zinc-200">
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="font-titres font-bold text-2xl text-vert-profond">
                    {formatPriceXAF(product.price_cents)}
                  </span>
                  {product.unit && (
                    <span className="text-sm text-zinc-500">/ {product.unit}</span>
                  )}
                </div>
                <p className="text-xs text-zinc-500">
                  Devise : FCFA (XAF)
                </p>
              </div>

              <div className="space-y-3">
                <Button
                  variant="orange"
                  className="w-full"
                  asChild
                  disabled={!whatsapp || !product.is_available}
                >
                  <a
                    href={
                      whatsapp
                        ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(prefilledMessage)}`
                        : "#"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SynergieWhatsApp className="h-4 w-4 mr-2" />
                    {whatsapp
                      ? product.is_available
                        ? "Contacter par WhatsApp"
                        : "Demander la disponibilité"
                      : "WhatsApp non configuré"}
                  </a>
                </Button>
                {phone && (
                  <Button variant="outline" className="w-full" asChild>
                    <a href={`tel:${phone}`}>
                      <Phone className="h-4 w-4 mr-2" /> Appeler le magasin
                    </a>
                  </Button>
                )}
                <Button variant="outline" size="sm" asChild>
                  <Link href="/supermarche">
                    <ChevronRight className="h-3 w-3 mr-2" /> Retour au catalogue
                  </Link>
                </Button>
              </div>

              {!whatsapp && (
                <p className="text-xs text-orange/70 italic mt-2">
                  Numéro WhatsApp à configurer dans l’administration.
                </p>
              )}
              {!product.is_available && (
                <p className="text-xs text-red-600 italic mt-2">
                  Ce produit est actuellement indisponible. Contactez-nous pour
                  plus d’informations.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
