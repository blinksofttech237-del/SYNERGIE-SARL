"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

export function CatalogFilters({ count }: { count: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  function set(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    startTransition(() => router.replace(`${pathname}?${next}`, { scroll: false }));
  }

  const toggle = (key: string, label: string) => (
    <label className="flex h-10 cursor-pointer items-center gap-2 text-sm">
      <input type="checkbox" className="h-4 w-4 accent-vert-profond" checked={params.get(key) === "1"} onChange={(e) => set(key, e.target.checked ? "1" : "")} />
      {label}
    </label>
  );

  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-zinc-200 py-2">
      <p className={cn("text-sm text-zinc-600", pending && "animate-pulse")} aria-live="polite">
        {count} produit{count > 1 ? "s" : ""}
        {params.get("q") && <> pour « {params.get("q")} »</>}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        {toggle("promo", "En promotion")}
        {toggle("dispo", "Disponible")}
        <label className="flex items-center gap-2 text-sm">
          <span className="sr-only">Trier par</span>
          <select className="field w-auto" value={params.get("tri") ?? ""} onChange={(e) => set("tri", e.target.value)}>
            <option value="">Pertinence</option>
            <option value="prix-asc">Prix croissant</option>
            <option value="prix-desc">Prix décroissant</option>
            <option value="nom">Nom (A–Z)</option>
          </select>
        </label>
      </div>
    </div>
  );
}
