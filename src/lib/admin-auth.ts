import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE = "nextiq_admin_session";

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function getAdminSecret(): string | undefined {
  return process.env.ADMIN_SECRET;
}

export function isAdminEnabled(): boolean {
  return process.env.NODE_ENV === "development" || Boolean(getAdminSecret());
}

export function verifyAdminPassword(password: string): boolean {
  const secret = getAdminSecret();
  if (!secret) {
    return process.env.NODE_ENV === "development";
  }
  const a = Buffer.from(hashToken(password));
  const b = Buffer.from(hashToken(secret));
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function createAdminSessionToken(): string {
  const secret = getAdminSecret() ?? "dev";
  return hashToken(`${secret}:session`);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isAdminEnabled()) return false;

  if (process.env.NODE_ENV === "development" && !getAdminSecret()) {
    return true;
  }

  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!session) return false;

  const expected = createAdminSessionToken();
  const a = Buffer.from(session);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
