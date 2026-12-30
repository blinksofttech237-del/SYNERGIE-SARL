import { getBusinessSettings, getBusinessHours } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MapPin, Clock, Phone } from "lucide-react";
import { WhatsAppIcon as SynergieWhatsApp } from "@/components/icons/whatsapp-icon";

export const metadata = {
  title: "À propos — SYNERGIE SARL",
  description: "Présentation de SYNERGIE SARL, supermarché et boulangerie à Dschang, dans l’Ouest du Cameroun.",
};

export default async function AProposPage() {
  const [settings, hours] = await Promise.all([
    getBusinessSettings(),
    getBusinessHours(),
  ]);
  const map: Record<string, string> = {};
  for (const s of settings) map[s.key] = s.value;

  const name = map.name || "SYNERGIE SARL";
  const address = map.address || "Dschang, Ouest, Cameroun";
  const phone = map.phone || "";
  const whatsapp = map.whatsapp || "";

  return (
    <div className="flex flex-col flex-1">
      <section className="bg-vert-profond text-white py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h1 className="font-titres text-3xl font-bold tracking-tight lg:text-4xl mb-4">
            À propos de {name}
          </h1>
          <p className="text-zinc-200 text-lg max-w-2xl">
            {name} exploite un supermarché généraliste et une boulangerie
            intégrée à Dschang, dans l’Ouest du Cameroun.
          </p>
        </div>
      </section>

      <section className="py-12 bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-titres text-2xl font-bold text-anthracite mb-6">
                Notre activité
              </h2>
              <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                Nous proposons des produits d’alimentation, boissons, épicerie,
                produits laitiers, produits frais, hygiène et beauté, ainsi que
                de l’entretien ménager. Notre boulangerie intégrée propose des
                pains, viennoiseries et pâtisseries (produits à confirmer).
              </p>
              <p className="text-zinc-600 text-sm leading-relaxed">
                Notre priorité est d’attirer les clients vers notre point de
                vente et de faciliter les contacts, par WhatsApp, téléphone ou
                directement en magasin.
              </p>
            </div>
            <div className="space-y-6">
              <EngagementCard
                icon={MapPin}
                title="Local"
                text="Situé à Dschang, au service de la communauté de l’Ouest du Cameroun."
              />
              <EngagementCard
                icon={Clock}
                title="Horaires adaptés"
                text="Ouvert du lundi au samedi, avec des horaires pensés pour nos clients."
              />
              <EngagementCard
                icon={Phone}
                title="Contact direct"
                text="WhatsApp et téléphone pour confirmer la disponibilité des produits."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="font-titres text-2xl font-bold text-anthracite mb-8">
            Engagements
          </h2>
          <p className="text-sm text-zinc-500 max-w-xl mx-auto mb-8">
            Les engagements ci-dessous sont à valider et compléter par
            l’administration SYNERGIE.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-zinc-200 bg-white">
              <h3 className="font-bold text-anthracite mb-2">Qualité</h3>
              <p className="text-sm text-zinc-600">Produits sélectionnés avec soin.</p>
            </div>
            <div className="p-6 rounded-xl border border-zinc-200 bg-white">
              <h3 className="font-bold text-anthracite mb-2">Proximité</h3>
              <p className="text-sm text-zinc-600">Un magasin proche de vous à Dschang.</p>
            </div>
            <div className="p-6 rounded-xl border border-zinc-200 bg-white">
              <h3 className="font-bold text-anthracite mb-2">Transparence</h3>
              <p className="text-sm text-zinc-600">Prix affichés en FCFA, disponibilité claire.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-anthracite text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="font-titres text-2xl font-bold mb-6">Nous contacter</h2>
          <p className="text-zinc-400 text-sm mb-8">
            {address}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp}`}
                className="flex items-center gap-2 px-5 py-2 rounded-lg bg-orange text-white text-sm font-medium hover:bg-orange/90 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SynergieWhatsApp className="h-4 w-4" /> WhatsApp
              </a>
            )}
            {phone && (
              <a href={`tel:${phone}`} className="px-5 py-2 rounded-lg bg-zinc-800 text-white text-sm font-medium hover:bg-zinc-700 transition-colors">
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> Appeler
                </span>
              </a>
            )}
            <Button variant="outline" asChild size="sm">
              <Link href="/contact">Formulaire de contact</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function EngagementCard({
  icon: Icon,
  title,
  text,
}: {
  icon: React.ElementType;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl border border-zinc-200 bg-white">
      <Icon className="h-5 w-5 text-vert-profond" />
      <div>
        <h3 className="font-bold text-anthracite">{title}</h3>
        <p className="text-sm text-zinc-600">{text}</p>
      </div>
    </div>
  );
}
