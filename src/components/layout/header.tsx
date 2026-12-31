"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Heart, Home, LayoutGrid, MapPin, Menu, Phone, ShoppingCart, Tag, User, X } from "lucide-react";
import { SearchBar } from "@/components/layout/search-bar";
import { useShop } from "@/components/shop/shop-provider";
import { useStore } from "@/lib/store";
import { resolveCart } from "@/lib/checkout";
import { cn } from "@/lib/utils";

function useNavLinks() {
  const { categories } = useShop();
  return [
    ...categories.filter((c) => c.type === "supermarche" && !c.parent_id).map((c) => ({ href: `/categorie/${c.slug}`, label: c.name })),
    { href: "/boulangerie", label: "Boulangerie" },
    { href: "/promotions", label: "Promotions" },
  ];
}

const HELP_LINKS = [
  { href: "/suivi", label: "Suivi de commande" },
  { href: "/livraison", label: "Livraison" },
  { href: "/a-propos", label: "À propos" },
  { href: "/galerie", label: "Galerie" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact et assistance" },
];

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Accueil SYNERGIE SARL">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-vert-profond font-titres font-extrabold text-white">S</span>
      <span className={cn("font-titres text-lg font-extrabold", light ? "text-white" : "text-anthracite")}>SYNERGIE</span>
    </Link>
  );
}

function CartCount() {
  const { products } = useShop();
  const { count } = resolveCart(useStore().cart, products);
  if (!count) return null;
  return (
    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange px-1 text-[11px] font-bold text-anthracite">
      {count > 99 ? "99+" : count}
    </span>
  );
}

const iconLink = "relative flex h-11 w-11 items-center justify-center rounded-full text-anthracite hover:bg-vert-clair";

export function Header() {
  const pathname = usePathname();
  const links = useNavLinks();
  const { info } = useShop();
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => menu.current?.close(), [pathname]);

  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:block focus:p-2">Aller au contenu</a>
      <div className="hidden bg-vert-fonce text-xs text-white md:block">
        <div className="container-page flex h-9 items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />Dschang, Cameroun</span>
            <span className="hidden items-center gap-1.5 lg:flex"><Clock className="h-3.5 w-3.5" />{info.hours}</span>
          </div>
          <div className="flex items-center gap-5">
            {info.phone && <a href={`tel:${info.phone}`} className="flex items-center gap-1.5 hover:underline"><Phone className="h-3.5 w-3.5" />{info.phone}</a>}
            <Link href="/livraison" className="hover:underline">Livraison</Link>
            <Link href="/contact" className="hover:underline">Assistance client</Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white">
        <div className="container-page flex h-16 items-center gap-2 md:h-20 md:gap-6">
          <button type="button" className={cn(iconLink, "-ml-2 lg:hidden")} onClick={() => menu.current?.showModal()} aria-label="Ouvrir le menu">
            <Menu className="h-5 w-5" />
          </button>
          <Logo />
          <SearchBar id="recherche" className="hidden flex-1 md:block" />
          <div className="ml-auto flex items-center gap-1">
            <Link href="/compte" className={cn(iconLink, "max-md:hidden")} aria-label="Mon compte"><User className="h-5 w-5" /></Link>
            <Link href="/favoris" className={iconLink} aria-label="Mes favoris"><Heart className="h-5 w-5" /></Link>
            <Link href="/panier" className={iconLink} aria-label="Mon panier"><ShoppingCart className="h-5 w-5" /><CartCount /></Link>
          </div>
        </div>
        <div className="container-page pb-3 md:hidden">
          <SearchBar id="recherche-mobile" />
        </div>
        <nav aria-label="Catégories" className="hidden border-t border-zinc-100 lg:block">
          <ul className="container-page flex gap-1 overflow-x-auto scrollbar-hide">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className={cn(
                    "block whitespace-nowrap border-b-2 border-transparent px-3 py-3 text-sm font-medium hover:text-vert-profond",
                    pathname === l.href && "border-vert-profond text-vert-profond",
                    l.href === "/promotions" && "font-bold",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <dialog ref={menu} aria-label="Menu" className="m-0 h-dvh max-h-none w-80 max-w-[85vw] p-0 backdrop:bg-black/40" onClick={(e) => e.target === menu.current && menu.current.close()}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-zinc-200 p-4">
            <Logo />
            <button type="button" className={iconLink} onClick={() => menu.current?.close()} aria-label="Fermer le menu"><X className="h-5 w-5" /></button>
          </div>
          <nav className="flex-1 overflow-y-auto p-3" aria-label="Menu principal">
            <p className="px-3 py-2 text-xs font-semibold text-zinc-500">Rayons</p>
            {links.map((l) => <Link key={l.href} href={l.href} onClick={() => menu.current?.close()} className="block rounded-xl px-3 py-3 text-sm font-medium hover:bg-vert-clair">{l.label}</Link>)}
            <p className="mt-3 border-t border-zinc-200 px-3 pb-2 pt-4 text-xs font-semibold text-zinc-500">Aide</p>
            {HELP_LINKS.map((l) => <Link key={l.href} href={l.href} onClick={() => menu.current?.close()} className="block rounded-xl px-3 py-3 text-sm hover:bg-vert-clair">{l.label}</Link>)}
          </nav>
        </div>
      </dialog>
    </>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const items = [
    { href: "/", label: "Accueil", icon: Home },
    { href: "/categories", label: "Rayons", icon: LayoutGrid },
    { href: "/promotions", label: "Promos", icon: Tag },
    { href: "/panier", label: "Panier", icon: ShoppingCart },
    { href: "/compte", label: "Compte", icon: User },
  ];
  return (
    <nav aria-label="Navigation mobile" className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-5">
        {items.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link href={href} aria-current={pathname === href ? "page" : undefined} className={cn("flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium text-zinc-600", pathname === href && "text-vert-profond")}>
              <span className="relative"><Icon className="h-5 w-5" />{href === "/panier" && <CartCount />}</span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
