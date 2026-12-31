"use client";

import { usePathname } from "next/navigation";

/** Masque l'habillage boutique dans le back-office. */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/admin") ? null : children;
}
