import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const DEMO_SESSION_COOKIE = "synergie_demo_session";

export async function POST() {
  // La démo donne le rôle ADMIN sans mot de passe : fermée en production par défaut.
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_DEMO_ADMIN !== "true") {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  const cookieStore = await cookies();
  cookieStore.set(DEMO_SESSION_COOKIE, "demo-admin", {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  });
  return NextResponse.json({ ok: true });
}
