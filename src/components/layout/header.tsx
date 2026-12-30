"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Store, ChefHat, Tag } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/supermarche", label: "Supermarché" },
  { href: "/boulangerie", label: "Boulangerie" },
  { href: "/promotions", label: "Promotions" },
  { href: "/a-propos", label: "À propos" },
  { href: "/galerie", label: "Galerie" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/[0.9]">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8 xl:px-10">
        {/* Logo / marque */}
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="Accueil SYNERGIE SARL"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-vert-profond">
            <span className="text-white font-titres font-bold text-sm tracking-wide">
              S
            </span>
          </div>
          <span className="font-titres font-bold text-lg text-anthracite tracking-tight">
            SYNERGIE
          </span>
          <span className="text-xs font-medium text-vert-profond uppercase tracking-wider">
            SARL
          </span>
        </Link>

        {/* Navigation desktop */}
        <nav className="ml-10 flex gap-8 items-center text-sm font-medium text-anthracite hidden md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 rounded-md transition-colors",
                pathname === item.href
                  ? "bg-creme text-vert-profond"
                  : "hover:bg-creme hover:text-vert-profond",
              )}
            >
              {item.label === "Supermarché" && <Store className="h-4 w-4" />}
              {item.label === "Boulangerie" && <ChefHat className="h-4 w-4" />}
              {item.label === "Promotions" && <Tag className="h-4 w-4" />}
              {item.label === "Contact" && <Phone className="h-4 w-4" />}
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions droite */}
        <div className="flex items-center gap-3 md:gap-4">
          <a
            href="https://wa.me/"
            className="hidden sm:flex items-center gap-2 rounded-md bg-vert-profond px-3 py-2 text-xs font-medium text-white hover:bg-vert-profond/90 transition-colors"
            aria-label="Contacter sur WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
          <Button variant="outline" size="sm" asChild>
            <a href="/contact" className="text-sm font-medium text-anthracite">
              Nous contacter
            </a>
          </Button>
          <button
            className="md:hidden p-2 text-anthracite"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white">
          <div className="flex items-center justify-between px-4 py-4 border-b border-zinc-100">
            <span className="font-titres font-bold text-lg text-anthracite">
              SYNERGIE SARL
            </span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-anthracite"
              aria-label="Fermer le menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-sm font-medium text-anthracite rounded-lg transition-colors",
                  pathname === item.href
                    ? "bg-creme text-vert-profond font-semibold"
                    : "hover:bg-creme hover:text-vert-profond",
                )}
              >
                {item.label === "Supermarché" && (
                  <Store className="h-5 w-5 text-vert-profond" />
                )}
                {item.label === "Boulangerie" && (
                  <ChefHat className="h-5 w-5 text-vert-profond" />
                )}
                {item.label === "Promotions" && (
                  <Tag className="h-5 w-5 text-vert-profond" />
                )}
                {item.label === "Contact" && (
                  <Phone className="h-5 w-5 text-vert-profond" />
                )}
                {item.label}
              </Link>
            ))}
            <div className="pt-6 border-t border-zinc-100">
              <Button
                variant="orange"
                className="w-full"
                asChild
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-5 w-5 mr-2" /> Contacter par WhatsApp
                </a>
              </Button>
              <Button variant="outline" className="w-full mt-3" asChild>
                <a href="/contact">Nous contacter</a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
