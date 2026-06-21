import { NextRequest, NextResponse } from "next/server";
import {
  createAdminSessionToken,
  getAdminSecret,
  isAdminEnabled,
  verifyAdminPassword,
  ADMIN_COOKIE,
} from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  if (!isAdminEnabled()) {
    return NextResponse.json({ error: "Admin is disabled" }, { status: 403 });
  }

  const body = (await request.json()) as { password?: string };
  const password = body.password ?? "";

  if (!verifyAdminPassword(password)) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createAdminSessionToken(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(ADMIN_COOKIE);
  return response;
}

export async function GET() {
  return NextResponse.json({
    enabled: isAdminEnabled(),
    requiresPassword: Boolean(getAdminSecret()) || process.env.NODE_ENV !== "development",
  });
}
