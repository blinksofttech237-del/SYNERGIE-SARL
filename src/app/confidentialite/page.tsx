import Link from "next/link";
import { PageHeader } from "@/components/shop/page-header";

export const metadata = { title: "Politique de confidentialité" };

export default function Page() {
  return (
    <>
      <PageHeader title="Politique de confidentialité" />
      <div className="container-page max-w-3xl space-y-4 py-8 text-sm leading-relaxed text-zinc-700">
        <p className="rounded-xl bg-creme p-4"><strong>Texte à valider</strong> avant la mise en production.</p>
        <p>Le panier, les favoris, vos informations de livraison et l’historique de vos demandes sont enregistrés uniquement dans le navigateur de cet appareil. Vous pouvez effacer vos informations depuis « Mon compte » ou supprimer les données du site dans votre navigateur.</p>
        <p>Si vous envoyez une demande par WhatsApp, son contenu est transmis au magasin par ce service.</p>
        <p>La page Contact affiche une carte fournie par OpenStreetMap.</p>
        <p><Link href="/contact" className="font-semibold text-vert-profond underline">Contacter le magasin</Link></p>
      </div>
    </>
  );
}
