import Link from "next/link";
import { PageHeader } from "@/components/shop/page-header";

export const metadata = { title: "Politique de livraison" };

export default function Page() {
  return (
    <>
      <PageHeader title="Politique de livraison" />
      <div className="container-page max-w-3xl space-y-4 py-8 text-sm leading-relaxed text-zinc-700">
        <p className="rounded-xl bg-creme p-4"><strong>Texte à valider.</strong> Les zones desservies, les frais et les délais n’ont pas encore été communiqués.</p>
        <p>Vous pouvez demander une livraison en indiquant votre quartier et un repère. Le magasin vous confirme, avant expédition, si la zone est desservie et à quel tarif.</p>
        <p><Link href="/contact" className="font-semibold text-vert-profond underline">Contacter le magasin</Link></p>
      </div>
    </>
  );
}
