import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const DEMO_SESSION_COOKIE = "synergie_demo_session";

export async function POST() {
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
