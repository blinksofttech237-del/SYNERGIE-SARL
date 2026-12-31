"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { BusinessInfo } from "@/lib/business";
import type { Category, Product } from "@/types";

interface Shop {
  products: Product[];
  categories: Category[];
  info: BusinessInfo;
  notify: (message: string) => void;
}

const ShopContext = createContext<Shop | null>(null);

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop doit être utilisé dans ShopProvider");
  return ctx;
}

export function ShopProvider({ children, products, categories, info }: Omit<Shop, "notify"> & { children: React.ReactNode }) {
  const [toast, setToast] = useState<{ message: string; id: number } | null>(null);
  const notify = useCallback((message: string) => setToast({ message, id: Date.now() }), []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ShopContext.Provider value={{ products, categories, info, notify }}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 md:bottom-6">
        {toast && (
          <div key={toast.id} className="toast pointer-events-auto flex items-center gap-3 rounded-full bg-anthracite py-3 pl-4 pr-5 text-sm text-white shadow-xl">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-orange" />
            <span>{toast.message}</span>
            <Link href="/panier" className="shrink-0 font-semibold text-orange hover:underline">Voir le panier</Link>
          </div>
        )}
      </div>
    </ShopContext.Provider>
  );
}
