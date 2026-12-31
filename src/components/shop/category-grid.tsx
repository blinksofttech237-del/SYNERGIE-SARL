import Image from "next/image";
import Link from "next/link";
import { CategoryIcon } from "@/components/shop/product-visual";
import type { Category } from "@/types";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
      {categories.map((c) => (
        <li key={c.id}>
          <Link href={`/categorie/${c.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 transition hover:-translate-y-0.5 hover:shadow-lg">
            <span className="relative flex aspect-[4/3] items-center justify-center bg-vert-clair text-vert-profond">
              {c.image ? (
                <Image src={c.image} alt="" fill sizes="(max-width: 640px) 50vw, 280px" className="object-cover" />
              ) : (
                <CategoryIcon slug={c.slug} className="h-12 w-12 transition group-hover:scale-110" />
              )}
            </span>
            <span className="p-3 text-sm font-semibold">{c.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
