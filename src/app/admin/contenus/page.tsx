import { getFAQs, getGalleryImages, getBusinessSettings } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertCircle, Image as ImageIcon, HelpCircle, Phone, MapPin, Clock } from "lucide-react";
import { DEMO_MODE } from "@/lib/data";

export default async function AdminContenusPage() {
  const [faqs, gallery, settings] = await Promise.all([
    getFAQs(),
    getGalleryImages(),
    getBusinessSettings(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-titres text-2xl font-bold text-anthracite">
          Contenus
        </h1>
        <p className="text-zinc-600 text-sm">
          Galerie, FAQ, coordonnées et horaires. Administrables.
        </p>
      </div>

      {DEMO_MODE && (
        <div className="rounded-md bg-orange/5 border border-orange/20 p-3 text-xs text-orange/90">
          <AlertCircle className="h-3 w-3 mr-1 inline" />
          Mode démonstration : les modifications ne sont pas persistées.
        </div>
      )}

      {/* FAQ */}
      <section className="rounded-xl border border-zinc-200 bg-white p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-anthracite">Questions fréquentes (FAQ)</h3>
          <Button variant="outline" size="sm" asChild disabled={DEMO_MODE}>
            <Link href="/admin/contenus/faq/nouvelle">Ajouter une question</Link>
          </Button>
        </div>
        <div className="space-y-3">
          {faqs.length > 0 ? (
            faqs.map((faq) => (
              <div key={faq.id} className="border-b border-zinc-100 pb-3 last:border-0">
                <p className="font-medium text-anthracite">{faq.question}</p>
                <p className="text-sm text-zinc-600">{faq.answer}</p>
              </div>
            ))
          ) : (
            <p className="text-zinc-500 text-sm">Aucune FAQ.</p>
          )}
        </div>
      </section>

      {/* Galerie */}
      <section className="rounded-xl border border-zinc-200 bg-white p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-anthracite">Photos de la galerie</h3>
          <Button variant="outline" size="sm" asChild disabled={DEMO_MODE}>
            <Link href="/admin/contenus/galerie/nouvelle">Ajouter une photo</Link>
          </Button>
        </div>
        {gallery.length > 0 ? (
          <div className="grid grid-cols-3 gap-3">
            {gallery.map((img) => (
              <div key={img.id} className="aspect-square rounded-lg border border-zinc-200 bg-zinc-100 overflow-hidden">
                <img
                  src="/images/placeholder.svg"
                  alt={img.alt_text || "Photo"}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-zinc-500 text-sm">Aucune photo de galerie.</p>
        )}
      </section>

      {/* Coordonnées & horaires */}
      <section className="rounded-xl border border-zinc-200 bg-white p-5">
        <h3 className="font-bold text-anthracite mb-4">Coordonnées</h3>
        <div className="space-y-3 text-sm mb-6">
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-zinc-500" />
            <span>Téléphone : </span>
            <span className="font-medium">À configurer</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-4 w-4 rounded-full bg-green-500 text-white flex items-center justify-center text-[10px]" aria-hidden="true">
              W
            </span>
            <span>WhatsApp : </span>
            <span className="font-medium">À configurer</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-zinc-500" />
            <span>Adresse : </span>
            <span className="font-medium">Dschang, Ouest, Cameroun</span>
          </div>
        </div>
        <h3 className="font-bold text-anthracite mb-3">Horaires</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-zinc-600">Lundi – Samedi</span>
            <span className="font-medium">8h – 20h</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-600">Dimanche</span>
            <span className="font-medium text-red-600">Fermé</span>
          </div>
        </div>
        <Button variant="outline" size="sm" asChild disabled={DEMO_MODE}>
          <Link href="/admin/contenus/coordonnes">Modifier les coordonnées</Link>
        </Button>
      </section>
    </div>
  );
}
