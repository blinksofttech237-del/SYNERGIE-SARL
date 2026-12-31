import Image from "next/image";
import { Apple, Croissant, CupSoda, Home, Milk, Package, ShoppingBasket, Sparkles, SprayCan, Bath, Cake, Wheat } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

const ICONS: Record<string, React.ElementType> = {
  epicerie: ShoppingBasket,
  boissons: CupSoda,
  "produits-frais": Apple,
  "produits-laitiers": Milk,
  hygiene: Bath,
  "beaute-cosmetiques": Sparkles,
  entretien: SprayCan,
  maison: Home,
  pains: Wheat,
  viennoiseries: Croissant,
  patisseries: Cake,
};

export function CategoryIcon({ slug, className }: { slug?: string; className?: string }) {
  const Icon = ICONS[slug ?? ""] ?? Package;
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}

/** Photo du produit si elle existe, sinon une vignette sobre et honnête. */
export function ProductVisual({ product, slug, className, sizes = "(max-width: 640px) 50vw, 280px", priority }: {
  product: Product;
  slug?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const image = product.images?.find((i) => i.is_primary) ?? product.images?.[0];
  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden bg-vert-clair", className)}>
      {image ? (
        <Image src={image.storage_path} alt={image.alt_text || product.name} fill sizes={sizes} priority={priority} className={image.storage_path.startsWith("/images/packs/") ? "bg-white object-contain p-2" : "object-cover"} />
      ) : (
        <div className="flex flex-col items-center gap-2 text-vert-profond/70">
          <CategoryIcon slug={slug} className="h-1/3 min-h-8 w-auto max-h-24" />
          <span className="text-[11px] font-medium text-vert-profond/70">Photo à venir</span>
        </div>
      )}
    </div>
  );
}
