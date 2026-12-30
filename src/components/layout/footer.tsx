import Link from "next/link";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { Button } from "@/components/ui/button";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/supermarche", label: "Supermarché" },
  { href: "/boulangerie", label: "Boulangerie" },
  { href: "/promotions", label: "Promotions" },
  { href: "/a-propos", label: "À propos" },
  { href: "/galerie", label: "Galerie" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const FOOTER_LINKS = [
  { group: "Boutique", items: ["/supermarche", "/promotions", "/contact"] },
  { group: "Entreprise", items: ["/a-propos", "/galerie", "/faq"] },
];

export function Footer() {
  // Ces valeurs doivent être configurées dans l'administration (business_settings).
  // Aucun numéro n'est inventé : placeholders à remplacer.
  const phone = process.env.NEXT_PUBLIC_DEFAULT_PHONE || "";
  const whatsapp = process.env.NEXT_PUBLIC_DEFAULT_WHATSAPP || "";
  const email = process.env.NEXT_PUBLIC_DEFAULT_EMAIL || "contact@synergie.cm";
  const address =
    process.env.NEXT_PUBLIC_DEFAULT_ADDRESS || "Dschang, Ouest, Cameroun";

  return (
    <footer className="border-t border-zinc-200 bg-anthracite text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 xl:px-10">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 xl:grid-cols-5">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-vert-profond">
                <span className="text-white font-titres font-bold text-xs tracking-wide">
                  S
                </span>
              </div>
              <span className="font-titres font-bold text-lg text-white tracking-tight">
                SYNERGIE
              </span>
              <span className="text-[10px] font-medium text-vert-profond/80 uppercase tracking-wider">
                SARL
              </span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              Votre supermarché et boulangerie à Dschang. Tout ce dont vous
              avez besoin, au même endroit.
            </p>
            <div className="flex gap-3">
              {whatsapp ? (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  className="flex h-9 w-9 items-center justify-center rounded-md bg-vert-profond text-white transition-colors hover:bg-vert-profond/90"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
              ) : null}
              <a
                href="https://www.facebook.com/"
                className="flex h-9 w-9 items-center justify-center rounded-md bg-zinc-800 text-white transition-colors hover:bg-zinc-700"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <span className="text-[12px]">f</span>
              </a>
            </div>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.group}>
              <h3 className="text-sm font-semibold text-white tracking-tight uppercase mb-4">
                {group.group}
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                {group.items.map((href) => {
                  const label = LINKS.find((l) => l.href === href)?.label || href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      className="transition-colors hover:text-vert-profond/80"
                    >
                      {label}
                    </Link>
                  );
                })}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold text-white tracking-tight uppercase mb-4">
              Informations pratiques
            </h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-vert-profond" />
                <span>{address}</span>
              </li>
              {phone ? (
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-vert-profond" />
                  <span>{phone}</span>
                </li>
              ) : null}
              {whatsapp ? (
                <li className="flex items-center gap-3">
                  <WhatsAppIcon className="h-4 w-4 text-vert-profond" />
                  <a
                    href={`https://wa.me/${whatsapp}`}
                    className="text-orange hover:text-orange/90 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {whatsapp} (WhatsApp)
                  </a>
                </li>
              ) : null}
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-vert-profond" />
                <a
                  href={`mailto:${email}`}
                  className="text-orange hover:text-orange/90 transition-colors"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-vert-profond" />
                <span className="text-sm">Lun–Sam : 8h – 20h · Dim : sur rendez-vous</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-500">
            SYNERGIE SARL — Dschang, Cameroun. Tous droits réservés.
          </p>
          <p className="text-xs text-zinc-500">
            Images à remplacer par des photos réelles du point de vente.
          </p>
        </div>
      </div>
    </footer>
  );
}
