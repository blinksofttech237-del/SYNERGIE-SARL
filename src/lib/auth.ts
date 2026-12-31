import { cookies } from "next/headers";
import type { Profile, UserRole } from "@/types";

const DEMO_SESSION_COOKIE = "synergie_demo_session";

/**
 * Server Action : ouvre une session démo (définit le cookie httpOnly).
 * À remplacer par supabase.auth.signInWithPassword en production.
 */
export async function loginDemo() {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_DEMO_ADMIN !== "true") return;
  const cookieStore = await cookies();
  cookieStore.set(DEMO_SESSION_COOKIE, "demo-admin", {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
}

/**
 * Server Action : supprime le cookie de session démo.
 */
export async function logoutDemo() {
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_SESSION_COOKIE);
}

/**
 * Rôle par défaut en mode démonstration (pas de Supabase configuré).
 * À remplacer par Supabase Auth en production.
 */
export const DEMO_USER: Profile = {
  id: "demo-admin-1",
  email: "admin@synergie.cm",
  full_name: "Administrateur (démo)",
  role: "ADMIN",
  created_at: new Date().toISOString(),
};

/**
 * Lit la session utilisateur depuis les cookies.
 * Si Supabase est configuré, à connecter à Supabase Auth.
 * Sinon, mode démo : un utilisateur ADMIN si le cookie démo est présent.
 */
export async function getSession(): Promise<{ user: Profile | null; role: string | null }> {
  const cookieStore = await cookies();
  const token = cookieStore.get(DEMO_SESSION_COOKIE)?.value;

  const demoAllowed = process.env.NODE_ENV !== "production" || process.env.ENABLE_DEMO_ADMIN === "true";
  if (demoAllowed && token === "demo-admin") {
    return { user: DEMO_USER, role: "ADMIN" };
  }

  return { user: null, role: null };
}

/**
 * Vérifie que l'utilisateur a l'un des rôles autorisés.
 */
export function hasRole(userRole: string | null, allowed: string[]): boolean {
  return Boolean(userRole && allowed.includes(userRole));
}

/**
 * Déconnexion (mode démo : supprime le cookie).
 */
export async function signOutDemo() {
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_SESSION_COOKIE);
}

export type { Profile, UserRole };
