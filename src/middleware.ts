import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSession } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { user, role } = await getSession();

  // Routes protégées : /admin/*
  if (pathname.startsWith("/admin")) {
    if (!user) {
      return NextResponse.redirect(new URL("/connexion", request.url));
    }
    return NextResponse.next();
  }

  // Si déjà connecté, éviter de revenir sur la page connexion
  if (pathname === "/connexion" && user) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/connexion"],
};
