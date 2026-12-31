import Link from "next/link";
import { PageHeader } from "@/components/shop/page-header";

export const metadata = { title: "Conditions générales" };

export default function Page() {
  return (
    <>
      <PageHeader title="Conditions générales" />
      <div className="container-page max-w-3xl space-y-4 py-8 text-sm leading-relaxed text-zinc-700">
        <p className="rounded-xl bg-creme p-4"><strong>Texte à valider.</strong> Les conditions générales de vente de SYNERGIE SARL n’ont pas encore été publiées.</p>
        <p>En attendant : une demande envoyée depuis ce site ne constitue pas une vente. La commande n’est confirmée que par le magasin, qui précise la disponibilité, le montant final et les modalités.</p>
        <p><Link href="/contact" className="font-semibold text-vert-profond underline">Contacter le magasin</Link></p>
      </div>
    </>
  );
}
