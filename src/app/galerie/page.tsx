import { getGalleryImages } from "@/lib/data";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = {
  title: "Galerie — SYNERGIE SARL",
  description: "Galerie de photos de SYNERGIE, supermarché et boulangerie à Dschang.",
};

export default async function GaleriePage() {
  const images = await getGalleryImages();

  return (
    <div className="flex flex-col flex-1">
      <section className="py-8 bg-zinc-50 border-b border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-titres text-2xl font-bold text-anthracite">
            Galerie
          </h1>
          <p className="text-zinc-600 text-sm mt-1">
            Photographies du point de vente SYNERGIE à Dschang. Cette galerie
            est administrable depuis le back-office.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {images.length > 0 ? (
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((img) => (
                <div key={img.id} className="aspect-square rounded-xl overflow-hidden border border-zinc-200">
                  <ImagePlaceholder
                    width={400}
                    height={300}
                    alt={img.alt_text || img.title || "Photo SYNERGIE"}
                    className="w-full h-full object-cover"
                    label="Photo à remplacer"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="flex items-center justify-center gap-2 text-zinc-400 mb-4">
                <span className="flex h-2 w-2 rounded-full bg-orange" />
                <span className="text-sm">
                  Mode démonstration : aucune photo de galerie configurée.
                </span>
              </div>
              <p className="text-sm text-zinc-500 max-w-md mx-auto">
                Ajoutez des photos depuis l’administration (galerie
                administrable). Les images doivent être de vraies photographies
                de SYNERGIE.
              </p>
              <div className="mt-6">
                <Button variant="outline" asChild>
                  <Link href="/admin/contenus">Gérer la galerie</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
