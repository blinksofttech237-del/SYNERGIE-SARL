import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const DEMO_SESSION_COOKIE = "synergie_demo_session";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_SESSION_COOKIE);
  return NextResponse.json({ ok: true });
}
