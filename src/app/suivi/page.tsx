import Link from "next/link";
import { PageHeader } from "@/components/shop/page-header";

export const metadata = { title: "Suivi de commande" };

export default function Page() {
  return (
    <>
      <PageHeader title="Suivi de commande" />
      <div className="container-page max-w-3xl space-y-4 py-8 text-sm leading-relaxed text-zinc-700">
        <p>Le suivi en temps réel n’est pas encore disponible. Pour connaître l’état de votre commande, contactez le magasin avec votre référence.</p>
        <p><Link href="/compte/commandes" className="font-semibold text-vert-profond underline">Retrouver mes références</Link></p>
        <p><Link href="/contact" className="font-semibold text-vert-profond underline">Contacter le magasin</Link></p>
      </div>
    </>
  );
}
