import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { Logo } from "@/components/layout/header";
import type { BusinessInfo } from "@/lib/business";
import type { Category } from "@/types";

const HELP = [
  { href: "/contact", label: "Contact et assistance" },
  { href: "/suivi", label: "Suivi de commande" },
  { href: "/faq", label: "FAQ" },
  { href: "/a-propos", label: "À propos" },
  { href: "/galerie", label: "Galerie" },
];
const LEGAL = [
  { href: "/conditions", label: "Conditions générales" },
  { href: "/confidentialite", label: "Politique de confidentialité" },
  { href: "/livraison", label: "Politique de livraison" },
  { href: "/credits", label: "Crédits photos" },
];

export function Footer({ info, categories }: { info: BusinessInfo; categories: Category[] }) {
  const column = (title: string, links: { href: string; label: string }[]) => (
    <div>
      <h2 className="mb-3 text-sm font-bold text-white">{title}</h2>
      <ul className="space-y-2">
        {links.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-white hover:underline">{l.label}</Link></li>)}
      </ul>
    </div>
  );
  return (
    <footer className="bg-anthracite text-sm text-zinc-300">
      <div className="container-page grid grid-cols-2 gap-8 py-12 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-3 leading-relaxed">SYNERGIE SARL, supermarché et boulangerie à Dschang, dans l’Ouest du Cameroun.</p>
        </div>
        {column("Rayons", categories.filter((c) => c.type === "supermarche" && !c.parent_id).map((c) => ({ href: `/categorie/${c.slug}`, label: c.name })))}
        {column("Aide", HELP)}
        {column("Informations légales", LEGAL)}
        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-3 text-sm font-bold text-white">Nous trouver</h2>
          <ul className="space-y-3">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-orange" />{info.address}</li>
            <li className="flex gap-2"><Clock className="h-4 w-4 shrink-0 text-orange" />{info.hours}</li>
            {info.phone && <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-orange" /><a href={`tel:${info.phone}`} className="hover:underline">{info.phone}</a></li>}
            {info.whatsapp && <li className="flex gap-2"><WhatsAppIcon className="h-4 w-4 shrink-0 text-orange" /><a href={`https://wa.me/${info.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp</a></li>}
            {info.email && <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-orange" /><a href={`mailto:${info.email}`} className="hover:underline">{info.email}</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs text-zinc-400">SYNERGIE SARL — Dschang, Cameroun. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
