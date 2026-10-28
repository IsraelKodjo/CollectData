import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

const COOKIE_NAME = "agri_admin_token";
const SECRET_KEY = new TextEncoder().encode(
  process.env.SESSION_SECRET || "production_secret_key_change_me_in_env_min_32_chars"
);

export async function createSessionToken(): Promise<string> {
  return await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(SECRET_KEY);
}

export async function verifySessionToken(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, SECRET_KEY);
    return true;
  } catch {
    return false;
  }
}

export function verifyAdminPassword(password: string): boolean {
  const configuredPassword = process.env.ADMIN_PASSWORD;
  if (!configuredPassword) {
    // Si la variable n'est pas configurée en prod, bloquer par sécurité
    console.error("ADMIN_PASSWORD n'est pas défini dans les variables d'environnement.");
    return false;
  }
  return password === configuredPassword;
}

export async function isAuthenticatedRequest(req: NextRequest): Promise<boolean> {
  const cookie = req.cookies.get(COOKIE_NAME)?.value;
  if (cookie) {
    const valid = await verifySessionToken(cookie);
    if (valid) return true;
  }

  // Support Authorization: Bearer <token>
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.substring(7);
    return await verifySessionToken(token);
  }

  return false;
}

export function getAuthCookieName(): string {
  return COOKIE_NAME;
}
