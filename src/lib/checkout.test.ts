import { describe, expect, it } from "vitest";
import { normalizePhone, resolveCart } from "@/lib/checkout";
import { filterProducts } from "@/lib/catalog";
import { parseState } from "@/lib/store";
import { formatHours } from "@/lib/business";
import { DEMO_BUSINESS_HOURS, DEMO_CATEGORIES, DEMO_PRODUCTS } from "@/lib/demo-data";

describe("panier", () => {
  it("calcule le sous-total avec les prix du catalogue", () => {
    const { subtotal, count } = resolveCart([{ id: "prod-1", qty: 2 }, { id: "inconnu", qty: 1 }], DEMO_PRODUCTS);
    expect(subtotal).toBe(900000);
    expect(count).toBe(2);
  });

  it("ignore un stockage corrompu ou des quantités invalides", () => {
    expect(parseState("{oups").cart).toEqual([]);
    expect(parseState('{"cart":[{"id":"prod-1","qty":-3},{"id":"prod-2","qty":1.5}]}').cart).toEqual([]);
  });
});

describe("téléphone camerounais", () => {
  it.each(["6 70 00 00 00", "+237670000000", "00237 670 00 00 00"])("accepte %s", (v) => {
    expect(normalizePhone(v)).toBe("+237670000000");
  });
  it.each(["670000", "570000000", "+33 6 12 34 56 78"])("refuse %s", (v) => {
    expect(normalizePhone(v)).toBeNull();
  });
});

describe("catalogue", () => {
  const ids = (q: Parameters<typeof filterProducts>[2]) => filterProducts(DEMO_PRODUCTS, DEMO_CATEGORIES, q).map((p) => p.id);
  it("cherche sans tenir compte des accents, par nom ou rayon", () => {
    expect(ids({ q: "vegetale" })).toEqual(["prod-2"]);
    expect(ids({ q: "boissons" })).toContain("prod-3");
  });
  it("filtre par rayon et trie par prix", () => {
    // Les produits sans prix sont classés en dernier.
    expect(ids({ category: "epicerie", sort: "prix-asc" }).slice(0, 2)).toEqual(["prod-2", "prod-1"]);
    expect(ids({ category: "inexistant" })).toEqual([]);
  });
});

it("résume les horaires", () => {
  expect(formatHours(DEMO_BUSINESS_HOURS)).toBe("Lun–Sam : 8h – 20h · Dim : fermé");
});
