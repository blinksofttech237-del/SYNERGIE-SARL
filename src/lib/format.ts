export function formatPriceXAF(cents: number | null): string {
  if (cents === null || cents === undefined) return "Prix sur demande";
  const value = (cents / 100).toLocaleString("fr-FR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return `${value} FCFA`;
}
