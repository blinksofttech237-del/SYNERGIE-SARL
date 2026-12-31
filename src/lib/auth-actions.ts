"use server";

import { cookies } from "next/headers";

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
