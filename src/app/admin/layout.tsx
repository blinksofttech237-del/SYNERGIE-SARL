"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon as SynergieWhatsApp } from "@/components/icons/whatsapp-icon";
import {
  LayoutDashboard,
  Package,
  Store,
  ChefHat,
  Tag,
  Users,
  Shield,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

const ADMIN_NAV = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/admin/produits", label: "Produits", icon: Package },
  { href: "/admin/categories", label: "Catégories", icon: Store },
  { href: "/admin/promotions", label: "Promotions", icon: Tag },
  { href: "/admin/contenus", label: "Contenus", icon: FileText },
  { href: "/admin/utilisateurs", label: "Utilisateurs", icon: Users },
  { href: "/admin/journal", label: "Journal", icon: Shield },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden p-2 text-anthracite"
            aria-label="Ouvrir le menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Link href="/admin" className="flex items-center gap-2 font-titres font-bold text-anthracite">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-vert-profond">
              <span className="text-white font-bold text-xs">S</span>
            </span>
            <span>Administration SYNERGIE</span>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild onClick={() => router.push("/")}>
              <a>Voir le site</a>
            </Button>
            <Button variant="destructive" size="sm" onClick={handleLogout}>
              Déconnexion
            </Button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-zinc-200 flex flex-col transform transition-transform duration-300 -translate-x-full md:translate-x-0 md:static md:inset-0",
            sidebarOpen && "translate-x-0"
          )}
          aria-label="Navigation admin"
        >
          <div className="p-4 border-b border-zinc-200">
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
              Navigation
            </p>
          </div>
          <nav className="flex-1 px-3 space-y-0.5">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-vert-profond/10 text-vert-profond"
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                  {isActive && <ChevronRight className="h-3 w-3 ml-auto text-vert-profond" />}
                </Link>
              );
            })}
          </nav>
          <div className="p-4 border-t border-zinc-200">
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">
              Compte
            </p>
            <p className="text-xs text-zinc-500 mb-3">
              Mode démonstration (pas de Supabase configuré)
            </p>
            <Button
              variant="outline"
              className="w-full text-xs"
              onClick={handleLogout}
            >
              <LogOut className="h-3 w-3 mr-2" /> Déconnexion
            </Button>
          </div>
        </aside>

        {/* Overlay sidebar mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/40 md:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Contenu principal */}
        <main className="flex-1 overflow-y-auto bg-zinc-50 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

async function handleLogout() {
  await fetch("/api/auth/demo-logout", { method: "POST" });
  window.location.href = "/connexion";
}

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}
