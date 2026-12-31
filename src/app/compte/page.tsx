import Link from "next/link";
import { PageHeader } from "@/components/shop/page-header";
import { ProfileForm } from "@/components/shop/account";

export const metadata = { title: "Mon compte", robots: { index: false } };

export default function Page() {
  const links = [
    ["/compte/commandes", "Mes commandes"],
    ["/favoris", "Mes favoris"],
    ["/suivi", "Suivi de commande"],
    ["/contact", "Contact et assistance"],
  ];
  return (
    <>
      <PageHeader title="Mon compte" description="Les comptes en ligne ne sont pas encore ouverts : vos informations restent sur cet appareil." />
      <div className="container-page grid items-start gap-6 py-6 md:grid-cols-2">
        <ul className="card divide-y divide-zinc-100">
          {links.map(([href, label]) => <li key={href}><Link href={href} className="block py-3 text-sm font-semibold hover:text-vert-profond">{label}</Link></li>)}
        </ul>
        <ProfileForm />
      </div>
    </>
  );
}
