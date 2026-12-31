import { getBusinessHours, getBusinessSettings } from "@/lib/data";
import type { BusinessHour } from "@/types";

export interface BusinessInfo {
  phone: string;
  whatsapp: string; // chiffres uniquement (ex. 2376XXXXXXXX)
  email: string;
  address: string;
  hours: string;
}

const DAYS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const time = (t: string | null) => (t ?? "").replace(/^0/, "").replace(":00", "h").replace(":", "h");

/** Regroupe les jours consécutifs ayant les mêmes horaires (semaine à partir du lundi). */
export function formatHours(hours: BusinessHour[]): string {
  const ordered = [...hours].sort((a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7));
  const groups: { from: number; to: number; label: string }[] = [];
  for (const h of ordered) {
    const label = h.is_closed ? "fermé" : `${time(h.open_time)} – ${time(h.close_time)}`;
    const last = groups[groups.length - 1];
    if (last && last.label === label) last.to = h.day;
    else groups.push({ from: h.day, to: h.day, label });
  }
  return groups
    .map((g) => `${DAYS[g.from]}${g.from !== g.to ? `–${DAYS[g.to]}` : ""} : ${g.label}`)
    .join(" · ");
}

/** Coordonnées : paramètres métier, sinon variables d'environnement. Rien n'est inventé. */
export async function getBusinessInfo(): Promise<BusinessInfo> {
  const [settings, hours] = await Promise.all([getBusinessSettings(), getBusinessHours()]);
  const get = (key: string) => settings.find((s) => s.key === key)?.value ?? "";
  return {
    phone: get("phone") || process.env.NEXT_PUBLIC_DEFAULT_PHONE || "",
    whatsapp: (get("whatsapp") || process.env.NEXT_PUBLIC_DEFAULT_WHATSAPP || "").replace(/\D/g, ""),
    email: get("email") || process.env.NEXT_PUBLIC_DEFAULT_EMAIL || "",
    address: get("address") || process.env.NEXT_PUBLIC_DEFAULT_ADDRESS || "Dschang, Ouest, Cameroun",
    hours: formatHours(hours),
  };
}
