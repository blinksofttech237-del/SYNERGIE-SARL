"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useShop } from "@/components/shop/shop-provider";
import { filterProducts } from "@/lib/catalog";
import { formatPriceXAF } from "@/lib/format";
import { cn } from "@/lib/utils";

export function SearchBar({ id, className }: { id: string; className?: string }) {
  const router = useRouter();
  const { products, categories } = useShop();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const results = query.trim().length >= 2 ? filterProducts(products, categories, { q: query }).slice(0, 6) : [];
  const expanded = open && query.trim().length >= 2;

  function go(href: string) {
    setOpen(false);
    setActive(-1);
    (document.activeElement as HTMLElement | null)?.blur();
    router.push(href);
  }

  return (
    <form
      role="search"
      className={cn("relative", className)}
      onSubmit={(e) => {
        e.preventDefault();
        if (results[active]) go(`/supermarche/${results[active].id}`);
        else go(query.trim() ? `/supermarche?q=${encodeURIComponent(query.trim())}` : "/supermarche");
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <label htmlFor={id} className="sr-only">Rechercher un produit, une marque ou une catégorie</label>
      <input
        id={id}
        type="search"
        role="combobox"
        aria-expanded={expanded}
        aria-controls={`${id}-list`}
        aria-activedescendant={results[active] ? `${id}-${results[active].id}` : undefined}
        autoComplete="off"
        value={query}
        placeholder="Rechercher un produit, une marque…"
        onFocus={() => setOpen(true)}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
          if (!results.length) return;
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % results.length); }
          if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a <= 0 ? results.length - 1 : a - 1)); }
        }}
        className="h-11 w-full rounded-full border border-zinc-300 bg-gris pl-5 pr-14 text-base focus:border-vert-profond focus:bg-white sm:text-sm"
      />
      <button type="submit" aria-label="Lancer la recherche" className="absolute right-1 top-1 flex h-9 w-11 items-center justify-center rounded-full bg-vert-profond text-white">
        <Search className="h-4 w-4" />
      </button>
      {expanded && (
        <ul id={`${id}-list`} role="listbox" aria-label="Suggestions" className="absolute inset-x-0 top-12 z-50 overflow-hidden rounded-2xl border border-zinc-200 bg-white py-1 shadow-xl">
          {results.map((p, i) => (
            <li key={p.id} id={`${id}-${p.id}`} role="option" aria-selected={i === active}>
              <button type="button" tabIndex={-1} onClick={() => go(`/supermarche/${p.id}`)} className={cn("flex w-full items-center justify-between gap-3 px-5 py-2.5 text-left text-sm hover:bg-vert-clair", i === active && "bg-vert-clair")}>
                <span className="truncate">{p.name}</span>
                <span className="shrink-0 font-semibold">{formatPriceXAF(p.price_cents)}</span>
              </button>
            </li>
          ))}
          {!results.length && <li className="px-5 py-3 text-sm text-zinc-600">Aucun produit ne correspond.</li>}
        </ul>
      )}
    </form>
  );
}
