"use client";

import { useMemo, useState, useEffect } from "react";
import { Tag } from "lucide-react";
import Link from "next/link";
import { formatPriceXAF } from "@/lib/data";
import type { Promotion } from "@/types";

interface PromotionsListProps {
  promotions: Promotion[];
  activeOnly?: boolean;
}

export function PromotionsList({ promotions, activeOnly = true }: PromotionsListProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const filtered = useMemo(() => {
    if (!now) return promotions;
    if (!activeOnly) return promotions;
    return promotions.filter(
      (p) =>
        p.status === "active" &&
        new Date(p.start_date) <= now &&
        new Date(p.end_date) >= now,
    );
  }, [promotions, activeOnly, now]);

  if (filtered.length === 0) {
    return (
      <p className="text-sm text-zinc-500 text-center py-4">
        Aucune promotion en cours pour le moment.
      </p>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {filtered.map((promo) => (
        <PromoCard key={promo.id} promo={promo} />
      ))}
    </div>
  );
}

function PromoCard({ promo }: { promo: Promotion }) {
  return (
    <div className="rounded-xl border border-orange/20 bg-orange/5 p-4">
      <div className="flex items-center gap-2 mb-2">
        <Tag className="h-4 w-4 text-orange" />
        <span className="text-xs font-semibold text-orange/90 uppercase">
          Promotion
        </span>
      </div>
      <h3 className="font-titres font-bold text-base text-orange/90 mb-1">
        {promo.title}
      </h3>
      <p className="text-xs text-zinc-700 mb-3 line-clamp-2">
        {promo.description || ""}
      </p>
      <div className="flex items-center gap-2 text-xs text-zinc-600 mb-3">
        {promo.discount_type && promo.discount_value !== null && (
          <span>
            {promo.discount_type === "percentage"
              ? `-${promo.discount_value}%`
              : `-${formatPriceXAF(promo.discount_value * 100)}`}
          </span>
        )}
        <span className="text-zinc-400">·</span>
        <span>
          {new Date(promo.start_date).toLocaleDateString("fr-FR")} →{" "}
          {new Date(promo.end_date).toLocaleDateString("fr-FR")}
        </span>
      </div>
      {promo.conditions && (
        <p className="text-[10px] text-zinc-500 italic">{promo.conditions}</p>
      )}
    </div>
  );
}
