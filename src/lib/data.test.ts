import { describe, it, expect } from "vitest";
import { formatPriceXAF } from "@/lib/data";

describe("formatPriceXAF", () => {
  it("formate un prix en centimes vers FCFA", () => {
    expect(formatPriceXAF(450000)).toMatch(/4\s*500 FCFA/);
    expect(formatPriceXAF(15000)).toMatch(/150 FCFA/);
    expect(formatPriceXAF(8000)).toMatch(/80 FCFA/);
  });

  it("retourne 'Prix sur demande' pour un prix null", () => {
    expect(formatPriceXAF(null)).toBe("Prix sur demande");
  });

  it("arrondit au FCFA entier (pas de centimes)", () => {
    expect(formatPriceXAF(123456)).toMatch(/1\s*235 FCFA/);
  });
});
