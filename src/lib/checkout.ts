import { z } from "zod";
import { formatPriceXAF } from "@/lib/format";
import type { Product } from "@/types";

export interface CartLine { id: string; qty: number }
export interface CartItem { product: Product; qty: number; total: number }

export const MAX_QTY = 99;

/** Les prix viennent toujours du catalogue, jamais du navigateur. */
export function resolveCart(lines: CartLine[], products: Product[]) {
  const items: CartItem[] = [];
  for (const line of lines) {
    const product = products.find((p) => p.id === line.id);
    if (!product || !product.is_available || product.price_cents === null) continue;
    items.push({ product, qty: line.qty, total: product.price_cents * line.qty });
  }
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const savings = items.reduce(
    (s, i) => s + Math.max(0, (i.product.compare_at_price_cents ?? 0) - i.product.price_cents!) * i.qty,
    0,
  );
  return { items, subtotal, savings, count: items.reduce((s, i) => s + i.qty, 0) };
}

/** Accepte 6XX XX XX XX / 2XX XX XX XX, avec ou sans +237. Retourne null si invalide. */
export function normalizePhone(value: string): string | null {
  let digits = value.replace(/[\s.\-()]/g, "");
  digits = digits.replace(/^(\+|00)?237(?=\d{9}$)/, "");
  return /^[26]\d{8}$/.test(digits) ? `+237${digits}` : null;
}

export const DELIVERY_METHODS = [
  { id: "retrait", label: "Retrait en magasin", hint: "Le magasin vous confirme quand la commande est prête.", needsAddress: false },
  { id: "livraison", label: "Livraison", hint: "Zone desservie et frais confirmés par le magasin avant expédition.", needsAddress: true },
] as const;

export const PAYMENT_METHODS = [
  { id: "especes", label: "Paiement à la réception", hint: "En magasin ou à la livraison, sous réserve de confirmation.", enabled: true },
  { id: "mtn", label: "MTN Mobile Money", hint: "Paiement en ligne bientôt disponible.", enabled: false },
  { id: "orange", label: "Orange Money", hint: "Paiement en ligne bientôt disponible.", enabled: false },
  { id: "carte", label: "Carte bancaire", hint: "Non disponible pour le moment.", enabled: false },
] as const;

export const customerSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom."),
  phone: z.string().refine((v) => normalizePhone(v) !== null, "Numéro camerounais invalide (ex. 6 70 00 00 00)."),
});

export const addressSchema = z.object({
  district: z.string().trim().min(2, "Indiquez votre quartier."),
  landmark: z.string().trim().min(3, "Indiquez un repère proche."),
});

export interface Order {
  ref: string;
  date: string;
  lines: { id: string; name: string; qty: number; total: number }[];
  subtotal: number;
  delivery: "retrait" | "livraison";
  payment: string;
  name: string;
  phone: string;
  district?: string;
  landmark?: string;
  sent: boolean; // true si le client a ouvert WhatsApp avec le récapitulatif
}

export const newOrderRef = () => `SY-${Date.now().toString(36).toUpperCase()}`;

export function orderMessage(o: Order): string {
  return [
    `Bonjour SYNERGIE, voici ma demande de commande ${o.ref} :`,
    ...o.lines.map((l) => `• ${l.qty} × ${l.name} — ${formatPriceXAF(l.total)}`),
    `Sous-total : ${formatPriceXAF(o.subtotal)}`,
    o.delivery === "livraison"
      ? `Livraison : ${o.district}, repère : ${o.landmark} (frais à confirmer)`
      : "Retrait en magasin",
    `Paiement : ${o.payment}`,
    `${o.name} — ${o.phone}`,
    "Merci de confirmer la disponibilité.",
  ].join("\n");
}
